// Length, Mass and Capacity — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch07-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch7LengthMassCapacityL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-7-length-mass-capacity";
const CHAPTER_NAME = "Length, Mass and Capacity";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Length",
  "C2": "Mass",
  "C3": "Capacity",
  "C4": "Converting between units",
  "C5": "Reading, ordering and rounding measurements",
  "C6": "Measure problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Length",
    "tier": "S",
    "question": "The school playground is \\(24\\) metres wide. The hall is half as wide as the playground. How wide is the hall?",
    "options": [
      {
        "text": "\\(12\\) metres",
        "correct": true,
        "feedback": "Correct. Half of \\(24\\) is \\(24 ÷ 2 = 12\\) m."
      },
      {
        "text": "\\(48\\) metres",
        "correct": false,
        "feedback": "Chose \\(48\\) metres. Doubled the width instead of halving it. \\(24 × 2 = 48\\), but half of \\(24\\) is \\(24 ÷ 2 = 12\\) m.",
        "misconceptionId": "G4-OPSWAP:w1-B"
      },
      {
        "text": "\\(8\\) metres",
        "correct": false,
        "feedback": "Chose \\(8\\) metres. Divided the width by \\(3\\) instead of by \\(2\\). \\(24 ÷ 3 = 8\\), but half needs \\(24 ÷ 2 = 12\\) m.",
        "misconceptionId": "G4-WRONGOP:w1-C"
      },
      {
        "text": "\\(36\\) metres",
        "correct": false,
        "feedback": "Chose \\(36\\) metres. Added the half to the whole width. \\(24 + 12 = 36\\), but the hall is only the half: \\(12\\) m.",
        "misconceptionId": "G4-WRONGQ:w1-D"
      }
    ],
    "retryHint": "Half means share into \\(2\\) equal parts, so decide which operation does that.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w1-B",
        "description": "Chose \\(48\\) metres",
        "rootCause": "Wrong Operation Substituted — Doubled the width instead of halving it.",
        "remediation": "\\(24 × 2 = 48\\), but half of \\(24\\) is \\(24 ÷ 2 = 12\\) m."
      },
      {
        "misconceptionId": "G4-WRONGOP:w1-C",
        "description": "Chose \\(8\\) metres",
        "rootCause": "Wrong Operation Substituted — Divided the width by \\(3\\) instead of by \\(2\\).",
        "remediation": "\\(24 ÷ 3 = 8\\), but half needs \\(24 ÷ 2 = 12\\) m."
      },
      {
        "misconceptionId": "G4-WRONGQ:w1-D",
        "description": "Chose \\(36\\) metres",
        "rootCause": "Wrong Value Reported — Added the half to the whole width.",
        "remediation": "\\(24 + 12 = 36\\), but the hall is only the half: \\(12\\) m."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "tier": "S",
    "question": "A shop teacher asks which fact about units is true. Which statement is true?",
    "options": [
      {
        "text": "\\(1\\) kilometre is \\(100\\) metres.",
        "correct": false,
        "feedback": "Chose \\(1\\) kilometre is \\(100\\) metres. Used \\(100\\), the number of centimetres in a metre, for the metres in a kilometre. A kilometre is \\(1000\\) metres.",
        "misconceptionId": "G4-UNITCONV:w2-A"
      },
      {
        "text": "\\(1\\) litre is \\(1000\\) millilitres.",
        "correct": true,
        "feedback": "Correct. A litre is \\(1000\\) millilitres, since \\(1 × 10 = 10\\) and \\(10 × 100 = 1000\\)."
      },
      {
        "text": "\\(1\\) metre is \\(10\\) centimetres.",
        "correct": false,
        "feedback": "Chose \\(1\\) metre is \\(10\\) centimetres. Used \\(10\\), the number of millimetres in a centimetre, for the centimetres in a metre. A metre is \\(100\\) centimetres.",
        "misconceptionId": "G4-UNITCONV:w2-C"
      },
      {
        "text": "\\(1\\) kilogram is \\(100\\) grams.",
        "correct": false,
        "feedback": "Chose \\(1\\) kilogram is \\(100\\) grams. Used \\(100\\), the number of centimetres in a metre, for the grams in a kilogram. A kilogram is \\(1000\\) grams.",
        "misconceptionId": "G4-UNITCONV:w2-D"
      }
    ],
    "retryHint": "Recall which of the four units has a thousand smaller units in it, then check each statement against that.",
    "backward": "Multiplying and dividing by \\(10\\) and \\(100\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:w2-A",
        "description": "Chose \\(1\\) kilometre is \\(100\\) metres.",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Used \\(100\\), the number of centimetres in a metre, for the metres in a kilometre.",
        "remediation": "A kilometre is \\(1000\\) metres."
      },
      {
        "misconceptionId": "G4-UNITCONV:w2-C",
        "description": "Chose \\(1\\) metre is \\(10\\) centimetres.",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Used \\(10\\), the number of millimetres in a centimetre, for the centimetres in a metre.",
        "remediation": "A metre is \\(100\\) centimetres."
      },
      {
        "misconceptionId": "G4-UNITCONV:w2-D",
        "description": "Chose \\(1\\) kilogram is \\(100\\) grams.",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Used \\(100\\), the number of centimetres in a metre, for the grams in a kilogram.",
        "remediation": "A kilogram is \\(1000\\) grams."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "tier": "S",
    "question": "A packet of sugar has a mass of \\(460\\) grams. A packet of salt is \\(170\\) grams lighter than the sugar packet. What is the mass of the salt packet?",
    "options": [
      {
        "text": "\\(630\\) grams",
        "correct": false,
        "feedback": "Chose \\(630\\) grams. Added the \\(170\\) grams to the sugar, \\(460 + 170 = 630\\). Lighter means take away, so \\(460 − 170 = 290\\).",
        "misconceptionId": "G4-JOINTAKE:w3-A"
      },
      {
        "text": "\\(170\\) grams",
        "correct": false,
        "feedback": "Chose \\(170\\) grams. Gave the difference between the two packets and did not use the mass of the sugar. The salt is the sugar's mass less that difference, \\(460 − 170 = 290\\).",
        "misconceptionId": "G4-OTHER:w3-B"
      },
      {
        "text": "\\(290\\) grams",
        "correct": true,
        "feedback": "Correct. The salt is \\(170\\) grams lighter than the sugar, so \\(460 − 170 = 290\\) grams."
      },
      {
        "text": "\\(310\\) grams",
        "correct": false,
        "feedback": "Chose \\(310\\) grams. Took the tens digits the wrong way round, \\(7 − 6 = 1\\), and did not borrow a hundred. Borrowing gives \\(460 − 170 = 290\\).",
        "misconceptionId": "G4-ROUND:w3-D"
      }
    ],
    "retryHint": "Lighter means less, so start from the mass of the sugar packet and take the difference away.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:w3-A",
        "description": "Chose \\(630\\) grams",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the \\(170\\) grams to the sugar, \\(460 + 170 = 630\\).",
        "remediation": "Lighter means take away, so \\(460 − 170 = 290\\)."
      },
      {
        "misconceptionId": "G4-OTHER:w3-B",
        "description": "Chose \\(170\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Gave the difference between the two packets and did not use the mass of the sugar.",
        "remediation": "The salt is the sugar's mass less that difference, \\(460 − 170 = 290\\)."
      },
      {
        "misconceptionId": "G4-ROUND:w3-D",
        "description": "Chose \\(310\\) grams",
        "rootCause": "Rounding or Significant Figures Error — Took the tens digits the wrong way round, \\(7 − 6 = 1\\), and did not borrow a hundred.",
        "remediation": "Borrowing gives \\(460 − 170 = 290\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "tier": "S",
    "question": "On the sports-day record sheet, one long jump is \\(2.4\\) metres and another is \\(230\\) centimetres. Which jump is longer, and why?",
    "options": [
      {
        "text": "The jump of \\(230\\) centimetres, because \\(230\\) is a bigger number than \\(2.4\\)",
        "correct": false,
        "feedback": "Chose the jump of \\(230\\) centimetres, because \\(230\\) is a bigger number than \\(2.4\\). Compared \\(230\\) with \\(2.4\\) as plain numbers and ignored the units. Changing to centimetres, \\(2.4\\) \\(m = 240\\) cm, which is more than \\(230\\) cm.",
        "misconceptionId": "G4-COMPARE:w4-A"
      },
      {
        "text": "The jump of \\(2.4\\) metres, because \\(2.4\\) metres is \\(2400\\) centimetres",
        "correct": false,
        "feedback": "Chose the jump of \\(2.4\\) metres, because \\(2.4\\) metres is \\(2400\\) centimetres. Multiplied \\(2.4\\) by \\(1000\\) instead of \\(100\\), giving \\(2400\\) cm. A metre is \\(100\\) cm, so \\(2.4 × 100 = 240\\) cm, which is more than \\(230\\) cm.",
        "misconceptionId": "G4-UNITCONV:w4-B"
      },
      {
        "text": "The jump of \\(230\\) centimetres, because \\(2.4\\) metres is only \\(24\\) centimetres",
        "correct": false,
        "feedback": "Chose the jump of \\(230\\) centimetres, because \\(2.4\\) metres is only \\(24\\) centimetres. Worked \\(2.4 × 10 = 24\\), taking a metre as \\(10\\) centimetres. A metre is \\(100\\) cm, so \\(2.4 × 100 = 240\\) cm, which is more than \\(230\\) cm.",
        "misconceptionId": "G4-INCOMPLETE:w4-C"
      },
      {
        "text": "The jump of \\(2.4\\) metres, because \\(2.4\\) metres is \\(240\\) centimetres, which is more than \\(230\\) centimetres",
        "correct": true,
        "feedback": "Correct. \\(2.4\\) \\(m = 2.4 × 100 = 240\\) cm, and \\(240\\) is more than \\(230\\)."
      }
    ],
    "retryHint": "Write both lengths in centimetres before comparing them.",
    "backward": "Comparing and ordering decimals, from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:w4-A",
        "description": "Chose The jump of \\(230\\) centimetres, because \\(230\\) is a bigger number than \\(2.4\\)",
        "rootCause": "Values Not Actually Compared — Because \\(230\\) is a bigger number than \\(2.4\\).",
        "remediation": "Compared \\(230\\) with \\(2.4\\) as plain numbers and ignored the units. Changing to centimetres, \\(2.4\\) \\(m = 240\\) cm, which is more than \\(230\\) cm."
      },
      {
        "misconceptionId": "G4-UNITCONV:w4-B",
        "description": "Chose The jump of \\(2.4\\) metres, because \\(2.4\\) metres is \\(2400\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Because \\(2.4\\) metres is \\(2400\\) centimetres.",
        "remediation": "Multiplied \\(2.4\\) by \\(1000\\) instead of \\(100\\), giving \\(2400\\) cm. A metre is \\(100\\) cm, so \\(2.4 × 100 = 240\\) cm, which is more than \\(230\\) cm."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w4-C",
        "description": "Chose The jump of \\(230\\) centimetres, because \\(2.4\\) metres is only \\(24\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Because \\(2.4\\) metres is only \\(24\\) centimetres.",
        "remediation": "Worked \\(2.4 × 10 = 24\\), taking a metre as \\(10\\) centimetres. A metre is \\(100\\) cm, so \\(2.4 × 100 = 240\\) cm, which is more than \\(230\\) cm."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Capacity",
    "tier": "S",
    "question": "Fish tank A holds \\(19\\) litres of water. Fish tank B holds \\(4\\) litres less than tank A. How much water does tank B hold?",
    "options": [
      {
        "text": "\\(23\\) litres",
        "correct": false,
        "feedback": "Chose \\(23\\) litres. Added \\(4\\) to the \\(19\\) litres instead of taking it away, so \\(19 + 4 = 23\\).",
        "misconceptionId": "G4-OPSWAP:w5-A"
      },
      {
        "text": "\\(5\\) litres",
        "correct": false,
        "feedback": "Chose \\(5\\) litres. Subtracted \\(4\\) from the ones digit only, \\(9 − 4 = 5\\), and dropped the tens digit.",
        "misconceptionId": "G4-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(19\\) litres",
        "correct": false,
        "feedback": "Chose \\(19\\) litres. Gave the capacity of tank A and left out taking away the \\(4\\) litres.",
        "misconceptionId": "G4-INCOMPLETE:w5-C"
      },
      {
        "text": "\\(15\\) litres",
        "correct": true,
        "feedback": "Correct. \"\\(4\\) litres less\" means take \\(4\\) away, \\(19 − 4 = 15\\) litres."
      }
    ],
    "retryHint": "Decide whether the word less means add or take away, then do that to the \\(19\\).",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w5-A",
        "description": "Chose \\(23\\) litres",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) to the \\(19\\) litres instead of taking it away, so \\(19 + 4 = 23\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w5-B",
        "description": "Chose \\(5\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(4\\) from the ones digit only, \\(9 − 4 = 5\\), and dropped the tens digit.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w5-C",
        "description": "Chose \\(19\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the capacity of tank A and left out taking away the \\(4\\) litres.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "tier": "S",
    "question": "A weaver's red cloth is \\(8\\) metres longer than his blue cloth of \\(9\\) metres. How long is the red cloth?",
    "options": [
      {
        "text": "\\(1\\) metre",
        "correct": false,
        "feedback": "Chose \\(1\\) metre. Took \\(8\\) away from \\(9\\) instead of adding, but longer means the red cloth is \\(9 + 8 = 17\\).",
        "misconceptionId": "G4-OPSWAP:w6-A"
      },
      {
        "text": "\\(17\\) metres",
        "correct": true,
        "feedback": "Correct. Red cloth: \\(9 + 8 = 17\\)."
      },
      {
        "text": "\\(7\\) metres",
        "correct": false,
        "feedback": "Chose \\(7\\) metres. Added \\(9\\) and \\(8\\) but forgot the carried ten from \\(9 + 8 = 17\\), so only the \\(7\\) ones were written, but the carry makes it \\(17\\).",
        "misconceptionId": "G4-INCOMPLETE:w6-C"
      },
      {
        "text": "\\(20\\) metres",
        "correct": false,
        "feedback": "Chose \\(20\\) metres. Rounded \\(9\\) to \\(10\\) and \\(8\\) to \\(10\\) before adding, so \\(10 + 10 = 20\\), but the exact lengths give \\(9 + 8 = 17\\).",
        "misconceptionId": "G4-ROUND:w6-D"
      }
    ],
    "retryHint": "Longer than means more, so start from the blue cloth and add the extra length.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w6-A",
        "description": "Chose \\(1\\) metre",
        "rootCause": "Wrong Operation Substituted — Took \\(8\\) away from \\(9\\) instead of adding, but longer means the red cloth is \\(9 + 8 = 17\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w6-C",
        "description": "Chose \\(7\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(9\\) and \\(8\\) but forgot the carried ten from \\(9 + 8 = 17\\), so only the \\(7\\) ones were written, but the carry makes it \\(17\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-ROUND:w6-D",
        "description": "Chose \\(20\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(9\\) to \\(10\\) and \\(8\\) to \\(10\\) before adding, so \\(10 + 10 = 20\\), but the exact lengths give \\(9 + 8 = 17\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Length",
    "tier": "S",
    "question": "A ribbon is \\(62\\) centimetres long. A second ribbon is \\(25\\) centimetres longer than the first. How long is the second ribbon?",
    "options": [
      {
        "text": "\\(87\\) centimetres",
        "correct": true,
        "feedback": "Correct. Longer by \\(25\\) means add: \\(62 + 25 = 87\\) cm."
      },
      {
        "text": "\\(82\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(82\\) centimetres. Added only the \\(20\\) of the \\(25\\) and left out the \\(5\\) ones. \\(62 + 20 = 82\\), but the whole \\(25\\) is added: \\(62 + 25 = 87\\) cm.",
        "misconceptionId": "G4-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(37\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(37\\) centimetres. Took \\(25\\) away from \\(62\\) instead of adding it. \\(62 − 25 = 37\\), but longer means \\(62 + 25 = 87\\) cm.",
        "misconceptionId": "G4-OPSWAP:w7-C"
      },
      {
        "text": "\\(67\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(67\\) centimetres. Added only the \\(5\\) ones of the \\(25\\) and left out the \\(20\\). \\(62 + 5 = 67\\), but the whole \\(25\\) is added: \\(62 + 25 = 87\\) cm.",
        "misconceptionId": "G4-INCOMPLETE:w7-D"
      }
    ],
    "retryHint": "Longer by an amount means adding that amount to the first length, tens and ones both.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w7-B",
        "description": "Chose \\(82\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the \\(20\\) of the \\(25\\) and left out the \\(5\\) ones.",
        "remediation": "\\(62 + 20 = 82\\), but the whole \\(25\\) is added: \\(62 + 25 = 87\\) cm."
      },
      {
        "misconceptionId": "G4-OPSWAP:w7-C",
        "description": "Chose \\(37\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Took \\(25\\) away from \\(62\\) instead of adding it.",
        "remediation": "\\(62 − 25 = 37\\), but longer means \\(62 + 25 = 87\\) cm."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w7-D",
        "description": "Chose \\(67\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the \\(5\\) ones of the \\(25\\) and left out the \\(20\\).",
        "remediation": "\\(62 + 5 = 67\\), but the whole \\(25\\) is added: \\(62 + 25 = 87\\) cm."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Mass",
    "tier": "S",
    "question": "At a post office, two parcels have masses of \\(1800\\) grams and \\(2700\\) grams. A third parcel has the same mass as the other two together. How many grams does the third parcel weigh?",
    "options": [
      {
        "text": "\\(900\\) grams",
        "correct": false,
        "feedback": "Chose \\(900\\) grams. Took \\(1800\\) away from \\(2700\\) instead of adding, but together means the total, so \\(1800 + 2700 = 4500\\).",
        "misconceptionId": "G4-OPSWAP:w8-A"
      },
      {
        "text": "\\(3500\\) grams",
        "correct": false,
        "feedback": "Chose \\(3500\\) grams. Added \\(1800\\) and \\(2700\\) but forgot the carry from \\(8 + 7 = 15\\) hundreds, so \\(1 + 2\\) thousands and \\(5\\) hundreds gives \\(3500\\), but the carry makes it \\(4500\\).",
        "misconceptionId": "G4-CARRY:w8-B"
      },
      {
        "text": "\\(4500\\) grams",
        "correct": true,
        "feedback": "Correct. Third parcel: \\(1800 + 2700 = 4500\\)."
      },
      {
        "text": "\\(5400\\) grams",
        "correct": false,
        "feedback": "Chose \\(5400\\) grams. Doubled the heavier parcel, \\(2 × 2700 = 5400\\), but the third parcel equals the two different parcels together, \\(1800 + 2700 = 4500\\).",
        "misconceptionId": "G4-OTHER:w8-D"
      }
    ],
    "retryHint": "Together means add the two masses.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w8-A",
        "description": "Chose \\(900\\) grams",
        "rootCause": "Wrong Operation Substituted — Took \\(1800\\) away from \\(2700\\) instead of adding, but together means the total, so \\(1800 + 2700 = 4500\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-CARRY:w8-B",
        "description": "Chose \\(3500\\) grams",
        "rootCause": "Carry Missed or Doubled When Adding — Added \\(1800\\) and \\(2700\\) but forgot the carry from \\(8 + 7 = 15\\) hundreds, so \\(1 + 2\\) thousands and \\(5\\) hundreds gives \\(3500\\), but the carry makes it \\(4500\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-OTHER:w8-D",
        "description": "Chose \\(5400\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Doubled the heavier parcel, \\(2 × 2700 = 5400\\), but the third parcel equals the two different parcels together, \\(1800 + 2700 = 4500\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Length",
    "tier": "S",
    "question": "Kiran walks \\(35\\) metres from the school gate to the bus stop, then \\(18\\) metres more to the shop. How far does he walk in all?",
    "options": [
      {
        "text": "\\(17\\) metres",
        "correct": false,
        "feedback": "Chose \\(17\\) metres. Took \\(18\\) away from \\(35\\) instead of adding. \\(35 − 18 = 17\\), but the two walks together are \\(35 + 18 = 53\\) m.",
        "misconceptionId": "G4-OPSWAP:d1-A"
      },
      {
        "text": "\\(43\\) metres",
        "correct": false,
        "feedback": "Chose \\(43\\) metres. Added the ones, \\(5 + 8 = 13\\), but wrote \\(3\\) and did not carry the \\(1\\) ten. \\(35 + 18 = 53\\) m.",
        "misconceptionId": "G4-CARRY:d1-B"
      },
      {
        "text": "\\(55\\) metres",
        "correct": false,
        "feedback": "Chose \\(55\\) metres. Rounded \\(18\\) up to \\(20\\) and added \\(35 + 20 = 55\\), without taking the \\(2\\) back. \\(35 + 18 = 53\\) m.",
        "misconceptionId": "G4-ROUND:d1-C"
      },
      {
        "text": "\\(53\\) metres",
        "correct": true,
        "feedback": "Correct. The two walks are added: \\(35 + 18 = 53\\) m."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d1-A",
        "description": "Chose \\(17\\) metres",
        "rootCause": "Wrong Operation Substituted — Took \\(18\\) away from \\(35\\) instead of adding.",
        "remediation": "\\(35 − 18 = 17\\), but the two walks together are \\(35 + 18 = 53\\) m."
      },
      {
        "misconceptionId": "G4-CARRY:d1-B",
        "description": "Chose \\(43\\) metres",
        "rootCause": "Carry Missed or Doubled When Adding — Added the ones, \\(5 + 8 = 13\\), but wrote \\(3\\) and did not carry the \\(1\\) ten.",
        "remediation": "\\(35 + 18 = 53\\) m."
      },
      {
        "misconceptionId": "G4-ROUND:d1-C",
        "description": "Chose \\(55\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(18\\) up to \\(20\\) and added \\(35 + 20 = 55\\), without taking the \\(2\\) back.",
        "remediation": "\\(35 + 18 = 53\\) m."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "tier": "S",
    "question": "Tanvi says that \\(5\\) kilometres is \\(5000\\) metres. Is she right, and why?",
    "options": [
      {
        "text": "Yes, because a kilometre is \\(1000\\) metres, and \\(5 × 1000 = 5000\\).",
        "correct": true,
        "feedback": "Correct. \\(1\\) kilometre is \\(1000\\) metres, so \\(5 × 10 = 50\\) and \\(50 × 100 = 5000\\)."
      },
      {
        "text": "No, because a kilometre is \\(100\\) metres, so \\(5\\) kilometres is \\(500\\) metres.",
        "correct": false,
        "feedback": "Chose No, with \\(500\\) metres. Multiplied \\(5\\) by \\(100\\) as if a kilometre were \\(100\\) metres, which is the centimetres in a metre. A kilometre is \\(1000\\) metres, so Tanvi is right.",
        "misconceptionId": "G4-UNITCONV:d2-B"
      },
      {
        "text": "No, because a kilometre is \\(10\\) metres, so \\(5\\) kilometres is \\(50\\) metres.",
        "correct": false,
        "feedback": "Chose No, with \\(50\\) metres. Multiplied \\(5\\) by \\(10\\) and stopped, as if a kilometre were \\(10\\) metres. A kilometre is \\(1000\\) metres, so \\(5 × 1000 = 5000\\) and Tanvi is right.",
        "misconceptionId": "G4-UNITCONV:d2-C"
      },
      {
        "text": "No, because a kilometre is \\(10\\,000\\) metres, so \\(5\\) kilometres is \\(50\\,000\\) metres.",
        "correct": false,
        "feedback": "Chose No, with \\(50\\,000\\) metres. Multiplied \\(5\\) by \\(10\\,000\\), putting four zeros after the \\(5\\) where \\(1000\\) has three. A kilometre is \\(1000\\) metres, so \\(5 × 1000 = 5000\\) and Tanvi is right.",
        "misconceptionId": "G4-UNITCONV:d2-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\) and \\(100\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d2-B",
        "description": "Chose No, because a kilometre is \\(100\\) metres, so \\(5\\) kilometres is \\(500\\) metres.",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — With \\(500\\) metres.",
        "remediation": "Multiplied \\(5\\) by \\(100\\) as if a kilometre were \\(100\\) metres, which is the centimetres in a metre. A kilometre is \\(1000\\) metres, so Tanvi is right."
      },
      {
        "misconceptionId": "G4-UNITCONV:d2-C",
        "description": "Chose No, because a kilometre is \\(10\\) metres, so \\(5\\) kilometres is \\(50\\) metres.",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — With \\(50\\) metres.",
        "remediation": "Multiplied \\(5\\) by \\(10\\) and stopped, as if a kilometre were \\(10\\) metres. A kilometre is \\(1000\\) metres, so \\(5 × 1000 = 5000\\) and Tanvi is right."
      },
      {
        "misconceptionId": "G4-UNITCONV:d2-D",
        "description": "Chose No, because a kilometre is \\(10\\,000\\) metres, so \\(5\\) kilometres is \\(50\\,000\\) metres.",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — With \\(50\\,000\\) metres.",
        "remediation": "Multiplied \\(5\\) by \\(10\\,000\\), putting four zeros after the \\(5\\) where \\(1000\\) has three. A kilometre is \\(1000\\) metres, so \\(5 × 1000 = 5000\\) and Tanvi is right."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "tier": "T",
    "question": "Two empty baskets weigh \\(3\\) kilograms each. A porter fills both baskets with vegetables and puts them on one scale, which reads \\(29\\) kilograms. What is the mass of the vegetables alone?",
    "options": [
      {
        "text": "\\(29\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(29\\) kilograms. Gave the reading of the scale as the mass of the vegetables. The reading includes both baskets, so \\(29 − 6 = 23\\).",
        "misconceptionId": "G4-OTHER:d3-A"
      },
      {
        "text": "\\(23\\) kilograms",
        "correct": true,
        "feedback": "Correct. The two baskets weigh \\(3 + 3 = 6\\) kilograms, and the vegetables are \\(29 − 6 = 23\\) kilograms."
      },
      {
        "text": "\\(26\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(26\\) kilograms. Took away the mass of one basket only, \\(29 − 3 = 26\\). Both baskets are on the scale, so \\(3 + 3 = 6\\) and \\(29 − 6 = 23\\).",
        "misconceptionId": "G4-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(32\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(32\\) kilograms. Added one basket to the reading, \\(29 + 3 = 32\\). The baskets are already in the reading, so they are taken away, \\(29 − 6 = 23\\).",
        "misconceptionId": "G4-OTHER:d3-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d3-A",
        "description": "Chose \\(29\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Gave the reading of the scale as the mass of the vegetables.",
        "remediation": "The reading includes both baskets, so \\(29 − 6 = 23\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d3-C",
        "description": "Chose \\(26\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away the mass of one basket only, \\(29 − 3 = 26\\).",
        "remediation": "Both baskets are on the scale, so \\(3 + 3 = 6\\) and \\(29 − 6 = 23\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d3-D",
        "description": "Chose \\(32\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Added one basket to the reading, \\(29 + 3 = 32\\).",
        "remediation": "The baskets are already in the reading, so they are taken away, \\(29 − 6 = 23\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "tier": "H",
    "question": "Ravi's cloth is \\(1.2\\) metres long. Sana's cloth is \\(25\\) centimetres longer than Ravi's. Tarun's cloth is \\(1.5\\) metres long. Which list shows the three cloths from shortest to longest?",
    "options": [
      {
        "text": "Sana, Ravi, Tarun",
        "correct": false,
        "feedback": "Chose Sana, Ravi, Tarun. Used \\(25\\) centimetres as the length of Sana's cloth, forgetting to add it to Ravi's \\(120\\) cm. Sana's cloth is \\(120 + 25 = 145\\) cm.",
        "misconceptionId": "G4-INCOMPLETE:d4-A"
      },
      {
        "text": "Ravi, Tarun, Sana",
        "correct": false,
        "feedback": "Chose Ravi, Tarun, Sana. Added \\(1.2\\) and \\(25\\) as plain numbers, \\(1.2 + 25 = 26.2\\), and took Sana's cloth as the longest. In centimetres Sana's cloth is \\(120 + 25 = 145\\) cm, shorter than Tarun's \\(150\\) cm.",
        "misconceptionId": "G4-OTHER:d4-B"
      },
      {
        "text": "Ravi, Sana, Tarun",
        "correct": true,
        "feedback": "Correct. Ravi \\(1.2\\) \\(m = 120\\) cm. Sana \\(120 + 25 = 145\\) cm. Tarun \\(1.5\\) \\(m = 150\\) cm. Shortest first: Ravi, Sana, Tarun."
      },
      {
        "text": "Tarun, Sana, Ravi",
        "correct": false,
        "feedback": "Chose Tarun, Sana, Ravi. Listed the cloths from longest to shortest, which is the reverse of what was asked. Shortest first is \\(120\\), \\(145\\), \\(150\\) centimetres.",
        "misconceptionId": "G4-JOINTAKE:d4-D"
      }
    ],
    "backward": "Comparing and ordering decimals, from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d4-A",
        "description": "Chose Sana, Ravi, Tarun",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used \\(25\\) centimetres as the length of Sana's cloth, forgetting to add it to Ravi's \\(120\\) cm.",
        "remediation": "Sana's cloth is \\(120 + 25 = 145\\) cm."
      },
      {
        "misconceptionId": "G4-OTHER:d4-B",
        "description": "Chose Ravi, Tarun, Sana",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(1.2\\) and \\(25\\) as plain numbers, \\(1.2 + 25 = 26.2\\), and took Sana's cloth as the longest.",
        "remediation": "In centimetres Sana's cloth is \\(120 + 25 = 145\\) cm, shorter than Tarun's \\(150\\) cm."
      },
      {
        "misconceptionId": "G4-JOINTAKE:d4-D",
        "description": "Chose Tarun, Sana, Ravi",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Listed the cloths from longest to shortest, which is the reverse of what was asked.",
        "remediation": "Shortest first is \\(120\\), \\(145\\), \\(150\\) centimetres."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Capacity",
    "tier": "C",
    "question": "Raju says that \\(3\\) buckets of \\(9\\) litres hold more milk than one \\(26\\)-litre milk can. Is Raju right, and why?",
    "options": [
      {
        "text": "No, because \\(3\\) buckets hold only \\(12\\) litres.",
        "correct": false,
        "feedback": "Chose No with \\(12\\) litres. Added \\(9 + 3 = 12\\) instead of multiplying, so the buckets looked smaller than the can.",
        "misconceptionId": "G4-OPSWAP:d5-A"
      },
      {
        "text": "Yes, because \\(3\\) buckets hold \\(27\\) litres, more than the can.",
        "correct": true,
        "feedback": "Correct. \\(3 × 9 = 27\\) litres, and \\(27\\) is more than \\(26\\), so Raju is right."
      },
      {
        "text": "No, because \\(3\\) buckets hold only \\(18\\) litres.",
        "correct": false,
        "feedback": "Chose No with \\(18\\) litres. Multiplied \\(9\\) by \\(2\\) instead of \\(3\\), so \\(2 × 9 = 18\\), which looked smaller than the can.",
        "misconceptionId": "G4-WRONGOP:d5-C"
      },
      {
        "text": "No, because \\(3\\) buckets hold \\(27\\) litres, less than the can.",
        "correct": false,
        "feedback": "Chose No with \\(27\\) litres. Found \\(3 × 9 = 27\\) correctly, then said \\(27\\) is less than \\(26\\) after comparing the ones digits the wrong way round. Both numbers have \\(2\\) tens, and \\(7\\) ones is more than \\(6\\) ones, so \\(27\\) is more than \\(26\\) and Raju is right.",
        "misconceptionId": "G4-ROUND:d5-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d5-A",
        "description": "Chose No, because \\(3\\) buckets hold only \\(12\\) litres.",
        "rootCause": "Wrong Operation Substituted — Added \\(9 + 3 = 12\\) instead of multiplying, so the buckets looked smaller than the can.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:d5-C",
        "description": "Chose No, because \\(3\\) buckets hold only \\(18\\) litres.",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(9\\) by \\(2\\) instead of \\(3\\), so \\(2 × 9 = 18\\), which looked smaller than the can.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-ROUND:d5-D",
        "description": "Chose No, because \\(3\\) buckets hold \\(27\\) litres, less than the can.",
        "rootCause": "Rounding or Significant Figures Error — Found \\(3 × 9 = 27\\) correctly, then said \\(27\\) is less than \\(26\\) after comparing the ones digits the wrong way round.",
        "remediation": "Both numbers have \\(2\\) tens, and \\(7\\) ones is more than \\(6\\) ones, so \\(27\\) is more than \\(26\\) and Raju is right."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "tier": "T",
    "question": "A tailor has a cloth of \\(9\\) metres. He cuts off a piece of \\(2.5\\) metres and a piece of \\(190\\) centimetres. How many centimetres of cloth are left?",
    "options": [
      {
        "text": "\\(440\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(440\\) centimetres. Added \\(250\\) and \\(190\\) to get \\(440\\), the cloth cut off, but the question asks what is left, so \\(900 − 440 = 460\\).",
        "misconceptionId": "G4-WRONGQ:d6-A"
      },
      {
        "text": "\\(685\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(685\\) centimetres. Changed \\(2.5\\) metres to \\(25\\) centimetres by multiplying by \\(10\\) only, so \\(900 − 25 − 190 = 685\\), but metres to centimetres needs × \\(100\\), giving \\(250\\) and \\(460\\).",
        "misconceptionId": "G4-UNITCONV:d6-B"
      },
      {
        "text": "\\(650\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(650\\) centimetres. Took \\(250\\) from \\(900\\) and left out the \\(190\\) centimetre piece, so \\(900 − 250 = 650\\), but both pieces are cut, giving \\(900 − 440 = 460\\).",
        "misconceptionId": "G4-INCOMPLETE:d6-C"
      },
      {
        "text": "\\(460\\) centimetres",
        "correct": true,
        "feedback": "Correct. Cloth: \\(9\\) \\(m = 900\\) cm; piece: \\(2.5\\) \\(m = 250\\) cm (× \\(10\\), then × \\(100\\)); cut: \\(250 + 190 = 440\\); left: \\(900 − 440 = 460\\)."
      }
    ],
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d6-A",
        "description": "Chose \\(440\\) centimetres",
        "rootCause": "Wrong Value Reported — Added \\(250\\) and \\(190\\) to get \\(440\\), the cloth cut off, but the question asks what is left, so \\(900 − 440 = 460\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-UNITCONV:d6-B",
        "description": "Chose \\(685\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Changed \\(2.5\\) metres to \\(25\\) centimetres by multiplying by \\(10\\) only, so \\(900 − 25 − 190 = 685\\), but metres to centimetres needs × \\(100\\), giving \\(250\\) and \\(460\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d6-C",
        "description": "Chose \\(650\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(250\\) from \\(900\\) and left out the \\(190\\) centimetre piece, so \\(900 − 250 = 650\\), but both pieces are cut, giving \\(900 − 440 = 460\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Length",
    "tier": "S",
    "question": "A carpenter's plank is \\(7\\) feet long. A beam is \\(3\\) times as long as the plank. How long is the beam?",
    "options": [
      {
        "text": "\\(21\\) feet",
        "correct": true,
        "feedback": "Correct. Three times as long means \\(7 × 3 = 21\\) feet."
      },
      {
        "text": "\\(10\\) feet",
        "correct": false,
        "feedback": "Chose \\(10\\) feet. Added \\(3\\) to the length instead of multiplying by \\(3\\). \\(7 + 3 = 10\\), but \\(3\\) times as long is \\(7 × 3 = 21\\) feet.",
        "misconceptionId": "G4-OPSWAP:d7-B"
      },
      {
        "text": "\\(14\\) feet",
        "correct": false,
        "feedback": "Chose \\(14\\) feet. Multiplied by \\(2\\) instead of \\(3\\), taking three times as long to mean twice. \\(7 × 2 = 14\\), but \\(7 × 3 = 21\\) feet.",
        "misconceptionId": "G4-WRONGOP:d7-C"
      },
      {
        "text": "\\(4\\) feet",
        "correct": false,
        "feedback": "Chose \\(4\\) feet. Took \\(3\\) away from the length instead of multiplying. \\(7 − 3 = 4\\), but \\(3\\) times as long is \\(7 × 3 = 21\\) feet.",
        "misconceptionId": "G4-OPSWAP:d7-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d7-B",
        "description": "Chose \\(10\\) feet",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) to the length instead of multiplying by \\(3\\).",
        "remediation": "\\(7 + 3 = 10\\), but \\(3\\) times as long is \\(7 × 3 = 21\\) feet."
      },
      {
        "misconceptionId": "G4-WRONGOP:d7-C",
        "description": "Chose \\(14\\) feet",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(2\\) instead of \\(3\\), taking three times as long to mean twice.",
        "remediation": "\\(7 × 2 = 14\\), but \\(7 × 3 = 21\\) feet."
      },
      {
        "misconceptionId": "G4-OPSWAP:d7-D",
        "description": "Chose \\(4\\) feet",
        "rootCause": "Wrong Operation Substituted — Took \\(3\\) away from the length instead of multiplying.",
        "remediation": "\\(7 − 3 = 4\\), but \\(3\\) times as long is \\(7 × 3 = 21\\) feet."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "tier": "C",
    "question": "A bottle holds \\(1.5\\) litres of water. A water can holds \\(3000\\) millilitres more than the bottle. How many millilitres does the water can hold?",
    "options": [
      {
        "text": "\\(3150\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(3150\\) millilitres. Changed \\(1.5\\) litres to \\(150\\) millilitres by multiplying by \\(100\\) instead of \\(1000\\), then added \\(3000\\). The bottle holds \\(1500\\) millilitres, and \\(1500 + 3000 = 4500\\).",
        "misconceptionId": "G4-UNITCONV:d8-A"
      },
      {
        "text": "\\(4005\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(4005\\) millilitres. Wrote \\(1.5\\) litres as \\(1\\) thousand and \\(5\\), which puts the \\(5\\) in the ones place, then added \\(3000\\). The \\(0.5\\) litre is \\(500\\) millilitres, so the bottle holds \\(1500\\) and \\(1500 + 3000 = 4500\\).",
        "misconceptionId": "G4-OTHER:d8-B"
      },
      {
        "text": "\\(4500\\) millilitres",
        "correct": true,
        "feedback": "Correct. \\(1.5\\) litres is \\(1.5 × 10 = 15\\), then \\(15 × 100 = 1500\\) millilitres, and the water can holds \\(1500 + 3000 = 4500\\) millilitres."
      },
      {
        "text": "\\(1500\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(1500\\) millilitres. Took the bottle's \\(1500\\) millilitres away from the \\(3000\\), instead of adding. The water can holds more than the bottle: \\(1500 + 3000 = 4500\\).",
        "misconceptionId": "G4-OPSWAP:d8-D"
      }
    ],
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d8-A",
        "description": "Chose \\(3150\\) millilitres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Changed \\(1.5\\) litres to \\(150\\) millilitres by multiplying by \\(100\\) instead of \\(1000\\), then added \\(3000\\).",
        "remediation": "The bottle holds \\(1500\\) millilitres, and \\(1500 + 3000 = 4500\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d8-B",
        "description": "Chose \\(4005\\) millilitres",
        "rootCause": "Not Yet Grouped (Grade 4) — Wrote \\(1.5\\) litres as \\(1\\) thousand and \\(5\\), which puts the \\(5\\) in the ones place, then added \\(3000\\).",
        "remediation": "The \\(0.5\\) litre is \\(500\\) millilitres, so the bottle holds \\(1500\\) and \\(1500 + 3000 = 4500\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d8-D",
        "description": "Chose \\(1500\\) millilitres",
        "rootCause": "Wrong Operation Substituted — Took the bottle's \\(1500\\) millilitres away from the \\(3000\\), instead of adding.",
        "remediation": "The water can holds more than the bottle: \\(1500 + 3000 = 4500\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Mass",
    "tier": "H",
    "question": "A crate of tomatoes is twice as heavy as a crate of onions. Together the two crates weigh \\(30\\) kilograms. What is the mass of the crate of tomatoes?",
    "options": [
      {
        "text": "\\(10\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(10\\) kilograms. Shared the \\(30\\) into three equal parts, \\(30 ÷ 3 = 10\\), and gave one part. That is the crate of onions, and the tomatoes are \\(2\\) parts, \\(2 × 10 = 20\\).",
        "misconceptionId": "G4-OTHER:d9-A"
      },
      {
        "text": "\\(20\\) kilograms",
        "correct": true,
        "feedback": "Correct. The onions are \\(1\\) part and the tomatoes \\(2\\) parts, so \\(3\\) equal parts make \\(30\\) kilograms. One part is \\(30 ÷ 3 = 10\\), and the tomatoes are \\(2 × 10 = 20\\) kilograms."
      },
      {
        "text": "\\(15\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(15\\) kilograms. Shared the \\(30\\) between two crates, \\(30 ÷ 2 = 15\\). The crates are not equal, the tomatoes are \\(2\\) parts and the onions \\(1\\) part, so \\(30 ÷ 3 = 10\\) and \\(2 × 10 = 20\\).",
        "misconceptionId": "G4-OTHER:d9-C"
      },
      {
        "text": "\\(60\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(60\\) kilograms. Doubled the total, \\(30 × 2 = 60\\). The tomatoes are twice the onions only, so \\(30 ÷ 3 = 10\\) and \\(2 × 10 = 20\\).",
        "misconceptionId": "G4-INCOMPLETE:d9-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d9-A",
        "description": "Chose \\(10\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Shared the \\(30\\) into three equal parts, \\(30 ÷ 3 = 10\\), and gave one part.",
        "remediation": "That is the crate of onions, and the tomatoes are \\(2\\) parts, \\(2 × 10 = 20\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d9-C",
        "description": "Chose \\(15\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Shared the \\(30\\) between two crates, \\(30 ÷ 2 = 15\\).",
        "remediation": "The crates are not equal, the tomatoes are \\(2\\) parts and the onions \\(1\\) part, so \\(30 ÷ 3 = 10\\) and \\(2 × 10 = 20\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d9-D",
        "description": "Chose \\(60\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled the total, \\(30 × 2 = 60\\).",
        "remediation": "The tomatoes are twice the onions only, so \\(30 ÷ 3 = 10\\) and \\(2 × 10 = 20\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "tier": "T",
    "question": "Three bags are weighed on a kitchen weighing machine: \\(2.6\\) kilograms, \\(2400\\) grams and \\(2\\) kilograms \\(850\\) grams. How many grams heavier is the heaviest bag than the lightest bag?",
    "options": [
      {
        "text": "\\(450\\) grams",
        "correct": true,
        "feedback": "Correct. In grams: \\(2.6\\) kg = \\(2600\\), \\(2400\\), and \\(2\\) kg \\(850\\) \\(g = 2850\\). Heaviest \\(2850\\) and lightest \\(2400\\), so \\(2850 − 2400 = 450\\) g."
      },
      {
        "text": "\\(250\\) grams",
        "correct": false,
        "feedback": "Chose \\(250\\) grams. Subtracted \\(2850 − 2600 = 250\\), taking \\(2.6\\) kilograms as the lightest bag because it is printed first. The lightest is \\(2400\\) g, and \\(2850 − 2400 = 450\\).",
        "misconceptionId": "G4-OTHER:d10-B"
      },
      {
        "text": "\\(5250\\) grams",
        "correct": false,
        "feedback": "Chose \\(5250\\) grams. Added the heaviest and the lightest, \\(2850 + 2400 = 5250\\), but the question asks how much heavier, which is a difference. \\(2850 − 2400 = 450\\).",
        "misconceptionId": "G4-WRONGQ:d10-C"
      },
      {
        "text": "\\(515\\) grams",
        "correct": false,
        "feedback": "Chose \\(515\\) grams. Wrote \\(2\\) kilograms \\(850\\) grams as \\(2085\\) grams, treating \\(850\\) as \\(85\\), so the lightest looked like \\(2085\\) g. Then \\(2600 − 2085 = 515\\), but \\(2\\) kg \\(850\\) g is \\(2850\\) g and the lightest is \\(2400\\) g: \\(2850 − 2400 = 450\\).",
        "misconceptionId": "G4-UNITCONV:d10-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d10-B",
        "description": "Chose \\(250\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted \\(2850 − 2600 = 250\\), taking \\(2.6\\) kilograms as the lightest bag because it is printed first.",
        "remediation": "The lightest is \\(2400\\) g, and \\(2850 − 2400 = 450\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d10-C",
        "description": "Chose \\(5250\\) grams",
        "rootCause": "Wrong Value Reported — Added the heaviest and the lightest, \\(2850 + 2400 = 5250\\), but the question asks how much heavier, which is a difference.",
        "remediation": "\\(2850 − 2400 = 450\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d10-D",
        "description": "Chose \\(515\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Wrote \\(2\\) kilograms \\(850\\) grams as \\(2085\\) grams, treating \\(850\\) as \\(85\\), so the lightest looked like \\(2085\\) g.",
        "remediation": "Then \\(2600 − 2085 = 515\\), but \\(2\\) kg \\(850\\) g is \\(2850\\) g and the lightest is \\(2400\\) g: \\(2850 − 2400 = 450\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Capacity",
    "tier": "C",
    "question": "A fish tank holds \\(12\\) litres more than a bucket, and \\(5\\) litres less than a water can. The bucket holds \\(10\\) litres. How much does the water can hold?",
    "options": [
      {
        "text": "\\(17\\) litres",
        "correct": false,
        "feedback": "Chose \\(17\\) litres. Subtracted \\(5\\) from the tank's \\(22\\) litres, \\(22 − 5 = 17\\), though the can holds more than the tank.",
        "misconceptionId": "G4-OTHER:d11-A"
      },
      {
        "text": "\\(22\\) litres",
        "correct": false,
        "feedback": "Chose \\(22\\) litres. Added \\(10 + 12 = 22\\) to find the tank and stopped, giving the tank's capacity instead of the can's.",
        "misconceptionId": "G4-STOPPED:d11-B"
      },
      {
        "text": "\\(15\\) litres",
        "correct": false,
        "feedback": "Chose \\(15\\) litres. Added \\(5\\) to the bucket's \\(10\\) litres, \\(10 + 5 = 15\\), and left out the \\(12\\) litres.",
        "misconceptionId": "G4-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(27\\) litres",
        "correct": true,
        "feedback": "Correct. Tank: \\(10 + 12 = 22\\) litres. Can: \\(22 + 5 = 27\\) litres."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d11-A",
        "description": "Chose \\(17\\) litres",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted \\(5\\) from the tank's \\(22\\) litres, \\(22 − 5 = 17\\), though the can holds more than the tank.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-STOPPED:d11-B",
        "description": "Chose \\(22\\) litres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added \\(10 + 12 = 22\\) to find the tank and stopped, giving the tank's capacity instead of the can's.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d11-C",
        "description": "Chose \\(15\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(5\\) to the bucket's \\(10\\) litres, \\(10 + 5 = 15\\), and left out the \\(12\\) litres.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "tier": "S",
    "question": "At a school camp, a water tank holds \\(4\\) times as much as a drum of \\(150\\) litres. How many litres does the tank hold?",
    "options": [
      {
        "text": "\\(154\\) litres",
        "correct": false,
        "feedback": "Chose \\(154\\) litres. Added \\(4\\) to \\(150\\) instead of multiplying, but \\(4\\) times as much means \\(4 × 150 = 600\\).",
        "misconceptionId": "G4-OPSWAP:d12-A"
      },
      {
        "text": "\\(400\\) litres",
        "correct": false,
        "feedback": "Chose \\(400\\) litres. Multiplied \\(4\\) by only the \\(100\\) in \\(150\\) and left out the \\(50\\), so \\(4 × 100 = 400\\), but \\(4 × 50 = 200\\) must be added to give \\(600\\).",
        "misconceptionId": "G4-INCOMPLETE:d12-B"
      },
      {
        "text": "\\(600\\) litres",
        "correct": true,
        "feedback": "Correct. Tank: \\(4 × 150 = 4 × 100 + 4 × 50 = 400 + 200 = 600\\)."
      },
      {
        "text": "\\(300\\) litres",
        "correct": false,
        "feedback": "Chose \\(300\\) litres. Doubled \\(150\\) instead of taking \\(4\\) times, so \\(2 × 150 = 300\\), but \\(4\\) times as much means \\(4 × 150 = 600\\).",
        "misconceptionId": "G4-WRONGOP:d12-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d12-A",
        "description": "Chose \\(154\\) litres",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) to \\(150\\) instead of multiplying, but \\(4\\) times as much means \\(4 × 150 = 600\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d12-B",
        "description": "Chose \\(400\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(4\\) by only the \\(100\\) in \\(150\\) and left out the \\(50\\), so \\(4 × 100 = 400\\), but \\(4 × 50 = 200\\) must be added to give \\(600\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:d12-D",
        "description": "Chose \\(300\\) litres",
        "rootCause": "Wrong Operation Substituted — Doubled \\(150\\) instead of taking \\(4\\) times, so \\(2 × 150 = 300\\), but \\(4\\) times as much means \\(4 × 150 = 600\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Length",
    "tier": "H",
    "question": "In a race on the school playground, Asha runs \\(15\\) metres. Bela runs \\(4\\) metres further than Asha. Charu runs twice as far as Bela. How much further does Charu run than Asha?",
    "options": [
      {
        "text": "\\(38\\) metres",
        "correct": false,
        "feedback": "Chose \\(38\\) metres. Found how far Charu runs, \\(19 × 2 = 38\\), and never took away Asha's distance. \\(38 − 15 = 23\\) m.",
        "misconceptionId": "G4-STOPPED:d13-A"
      },
      {
        "text": "\\(15\\) metres",
        "correct": false,
        "feedback": "Chose \\(15\\) metres. Left out the \\(4\\) metres, so Bela runs \\(15\\) and Charu \\(15 × 2 = 30\\), and \\(30 − 15 = 15\\). Bela runs \\(19\\), Charu runs \\(38\\), and \\(38 − 15 = 23\\) m.",
        "misconceptionId": "G4-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(23\\) metres",
        "correct": true,
        "feedback": "Correct. Bela runs \\(15 + 4 = 19\\) m, Charu runs \\(19 × 2 = 38\\) m, and \\(38 − 15 = 23\\) m."
      },
      {
        "text": "\\(53\\) metres",
        "correct": false,
        "feedback": "Chose \\(53\\) metres. Added Charu's \\(38\\) and Asha's \\(15\\) instead of taking one from the other. \\(38 − 15 = 23\\) m.",
        "misconceptionId": "G4-WRONGOP:d13-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d13-A",
        "description": "Chose \\(38\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found how far Charu runs, \\(19 × 2 = 38\\), and never took away Asha's distance.",
        "remediation": "\\(38 − 15 = 23\\) m."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d13-B",
        "description": "Chose \\(15\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the \\(4\\) metres, so Bela runs \\(15\\) and Charu \\(15 × 2 = 30\\), and \\(30 − 15 = 15\\).",
        "remediation": "Bela runs \\(19\\), Charu runs \\(38\\), and \\(38 − 15 = 23\\) m."
      },
      {
        "misconceptionId": "G4-WRONGOP:d13-D",
        "description": "Chose \\(53\\) metres",
        "rootCause": "Wrong Operation Substituted — Added Charu's \\(38\\) and Asha's \\(15\\) instead of taking one from the other.",
        "remediation": "\\(38 − 15 = 23\\) m."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "tier": "T",
    "question": "A grocer sells a customer \\(3\\) kilograms of rice and \\(750\\) grams of dal. How many grams does the customer buy in all?",
    "options": [
      {
        "text": "\\(3750\\) grams",
        "correct": true,
        "feedback": "Correct. \\(3\\) kilograms is \\(3 × 10 = 30\\) and \\(30 × 100 = 3000\\) grams, and \\(3000 + 750 = 3750\\)."
      },
      {
        "text": "\\(753\\) grams",
        "correct": false,
        "feedback": "Chose \\(753\\) grams. Added \\(3\\) and \\(750\\) without changing the kilograms to grams first. The \\(3\\) kilograms is \\(3000\\) grams, and \\(3000 + 750 = 3750\\).",
        "misconceptionId": "G4-INCOMPLETE:d14-B"
      },
      {
        "text": "\\(3000\\) grams",
        "correct": false,
        "feedback": "Chose \\(3000\\) grams. Changed the rice to \\(3000\\) grams and left out the dal. The dal adds \\(750\\), so \\(3000 + 750 = 3750\\).",
        "misconceptionId": "G4-INCOMPLETE:d14-C"
      },
      {
        "text": "\\(3075\\) grams",
        "correct": false,
        "feedback": "Chose \\(3075\\) grams. Added \\(3000\\) and \\(75\\), using \\(75\\) for the dal instead of \\(750\\). The dal is \\(750\\) grams, so \\(3000 + 750 = 3750\\).",
        "misconceptionId": "G4-WRONGOP:d14-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\) and \\(100\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d14-B",
        "description": "Chose \\(753\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(3\\) and \\(750\\) without changing the kilograms to grams first.",
        "remediation": "The \\(3\\) kilograms is \\(3000\\) grams, and \\(3000 + 750 = 3750\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d14-C",
        "description": "Chose \\(3000\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed the rice to \\(3000\\) grams and left out the dal.",
        "remediation": "The dal adds \\(750\\), so \\(3000 + 750 = 3750\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d14-D",
        "description": "Chose \\(3075\\) grams",
        "rootCause": "Wrong Operation Substituted — Added \\(3000\\) and \\(75\\), using \\(75\\) for the dal instead of \\(750\\).",
        "remediation": "The dal is \\(750\\) grams, so \\(3000 + 750 = 3750\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Mass",
    "tier": "C",
    "question": "Kavya says that \\(3\\) packets of \\(250\\) grams each weigh more than one parcel of \\(720\\) grams. Is she right, and why?",
    "options": [
      {
        "text": "No, because \\(250\\) grams is less than \\(720\\) grams.",
        "correct": false,
        "feedback": "Chose No, because \\(250\\) grams is less than \\(720\\) grams. Compared one packet with the parcel and did not multiply by \\(3\\). Three packets weigh \\(3 × 250 = 750\\) grams, which is more than \\(720\\).",
        "misconceptionId": "G4-STOPPED:d15-A"
      },
      {
        "text": "No, because \\(3\\) packets weigh \\(75\\) grams, which is less than \\(720\\) grams.",
        "correct": false,
        "feedback": "Chose No, because \\(3\\) packets weigh \\(75\\) grams. Multiplied \\(3 × 25 = 75\\) and dropped the zero of \\(250\\). Three packets weigh \\(3 × 250 = 750\\) grams, which is more than \\(720\\).",
        "misconceptionId": "G4-OTHER:d15-B"
      },
      {
        "text": "Yes, because \\(3\\) packets weigh \\(850\\) grams, which is more than \\(720\\) grams.",
        "correct": false,
        "feedback": "Chose Yes, because \\(3\\) packets weigh \\(850\\) grams. Multiplied \\(3 × 250\\) and added the carried \\(1\\) from the tens twice, so the hundreds came to \\(8\\). The carry is added once, so \\(3 × 250 = 750\\), which is still more than \\(720\\).",
        "misconceptionId": "G4-DOUBLE:d15-C"
      },
      {
        "text": "Yes, because \\(3\\) packets weigh \\(750\\) grams, which is more than \\(720\\) grams.",
        "correct": true,
        "feedback": "Correct. Three packets weigh \\(3 × 250 = 750\\) grams, and \\(750\\) is more than \\(720\\), so Kavya is right."
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d15-A",
        "description": "Chose No, because \\(250\\) grams is less than \\(720\\) grams.",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Compared one packet with the parcel and did not multiply by \\(3\\).",
        "remediation": "Three packets weigh \\(3 × 250 = 750\\) grams, which is more than \\(720\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d15-B",
        "description": "Chose No, because \\(3\\) packets weigh \\(75\\) grams, which is less than \\(720\\) grams.",
        "rootCause": "Not Yet Grouped (Grade 4) — Because \\(3\\) packets weigh \\(75\\) grams.",
        "remediation": "Multiplied \\(3 × 25 = 75\\) and dropped the zero of \\(250\\). Three packets weigh \\(3 × 250 = 750\\) grams, which is more than \\(720\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d15-C",
        "description": "Chose Yes, because \\(3\\) packets weigh \\(850\\) grams, which is more than \\(720\\) grams.",
        "rootCause": "Number Counted Twice or Left Out — Because \\(3\\) packets weigh \\(850\\) grams.",
        "remediation": "Multiplied \\(3 × 250\\) and added the carried \\(1\\) from the tens twice, so the hundreds came to \\(8\\). The carry is added once, so \\(3 × 250 = 750\\), which is still more than \\(720\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "tier": "S",
    "question": "Mia says \\(1.5\\) metres is shorter than \\(120\\) centimetres, because \\(1.5\\) is smaller than \\(120\\). Is Mia right, and why?",
    "options": [
      {
        "text": "Yes, because \\(1.5\\) is smaller than \\(120\\)",
        "correct": false,
        "feedback": "Chose yes, because \\(1.5\\) is smaller than \\(120\\). Compared \\(1.5\\) with \\(120\\) as plain numbers and ignored the units. \\(1.5\\) \\(m = 150\\) cm, which is more than \\(120\\) cm, so Mia is not right.",
        "misconceptionId": "G4-COMPARE:d16-A"
      },
      {
        "text": "No, because \\(1.5\\) metres is \\(150\\) centimetres, which is more than \\(120\\) centimetres",
        "correct": true,
        "feedback": "Correct. \\(1.5\\) \\(m = 1.5 × 100 = 150\\) cm, and \\(150\\) is more than \\(120\\)."
      },
      {
        "text": "Yes, because \\(1.5\\) metres is only \\(105\\) centimetres",
        "correct": false,
        "feedback": "Chose yes, because \\(1.5\\) metres is only \\(105\\) centimetres. Wrote the \\(5\\) tenths as \\(5\\) centimetres, so \\(1.5\\) metres became \\(1\\) metre \\(5\\) centimetres, \\(100 + 5 = 105\\) cm. Five tenths of a metre is \\(50\\) cm, so \\(1.5 × 100 = 150\\) cm, which is more than \\(120\\) cm.",
        "misconceptionId": "G4-INCOMPLETE:d16-C"
      },
      {
        "text": "No, because \\(1.5\\) metres is \\(1500\\) centimetres, which is more than \\(120\\) centimetres",
        "correct": false,
        "feedback": "Chose no, because \\(1.5\\) metres is \\(1500\\) centimetres, which is more than \\(120\\) centimetres. Multiplied \\(1.5\\) by \\(1000\\) instead of \\(100\\), giving \\(1500\\) cm. A metre is \\(100\\) cm, so \\(1.5 × 100 = 150\\) cm, which is more than \\(120\\) cm.",
        "misconceptionId": "G4-UNITCONV:d16-D"
      }
    ],
    "backward": "Comparing and ordering decimals, from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d16-A",
        "description": "Chose Yes, because \\(1.5\\) is smaller than \\(120\\)",
        "rootCause": "Values Not Actually Compared — Because \\(1.5\\) is smaller than \\(120\\).",
        "remediation": "Compared \\(1.5\\) with \\(120\\) as plain numbers and ignored the units. \\(1.5\\) \\(m = 150\\) cm, which is more than \\(120\\) cm, so Mia is not right."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d16-C",
        "description": "Chose Yes, because \\(1.5\\) metres is only \\(105\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Because \\(1.5\\) metres is only \\(105\\) centimetres.",
        "remediation": "Wrote the \\(5\\) tenths as \\(5\\) centimetres, so \\(1.5\\) metres became \\(1\\) metre \\(5\\) centimetres, \\(100 + 5 = 105\\) cm. Five tenths of a metre is \\(50\\) cm, so \\(1.5 × 100 = 150\\) cm, which is more than \\(120\\) cm."
      },
      {
        "misconceptionId": "G4-UNITCONV:d16-D",
        "description": "Chose No, because \\(1.5\\) metres is \\(1500\\) centimetres, which is more than \\(120\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Because \\(1.5\\) metres is \\(1500\\) centimetres, which is more than \\(120\\) centimetres.",
        "remediation": "Multiplied \\(1.5\\) by \\(1000\\) instead of \\(100\\), giving \\(1500\\) cm. A metre is \\(100\\) cm, so \\(1.5 × 100 = 150\\) cm, which is more than \\(120\\) cm."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Capacity",
    "tier": "H",
    "question": "A milk can and a jug together hold \\(30\\) litres. The can holds \\(4\\) litres more than the jug. How much does the can hold?",
    "options": [
      {
        "text": "\\(17\\) litres",
        "correct": true,
        "feedback": "Correct. Take away the extra \\(4\\): \\(30 − 4 = 26\\). Share in two: \\(26 ÷ 2 = 13\\) litres for the jug. The can holds \\(4\\) more: \\(13 + 4 = 17\\) litres."
      },
      {
        "text": "\\(26\\) litres",
        "correct": false,
        "feedback": "Chose \\(26\\) litres. Subtracted \\(30 − 4 = 26\\) and gave that, without sharing it into two equal parts.",
        "misconceptionId": "G4-INCOMPLETE:d17-B"
      },
      {
        "text": "\\(13\\) litres",
        "correct": false,
        "feedback": "Chose \\(13\\) litres. Took away \\(4\\) and shared the rest in two, \\(30 − 4 = 26\\) and \\(26 ÷ 2 = 13\\), which is the jug, and stopped before adding the \\(4\\) for the can.",
        "misconceptionId": "G4-STOPPED:d17-C"
      },
      {
        "text": "\\(15\\) litres",
        "correct": false,
        "feedback": "Chose \\(15\\) litres. Shared \\(30\\) equally into two, \\(30 ÷ 2 = 15\\), and ignored that the can holds \\(4\\) litres more.",
        "misconceptionId": "G4-INCOMPLETE:d17-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d17-B",
        "description": "Chose \\(26\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(30 − 4 = 26\\) and gave that, without sharing it into two equal parts.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-STOPPED:d17-C",
        "description": "Chose \\(13\\) litres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away \\(4\\) and shared the rest in two, \\(30 − 4 = 26\\) and \\(26 ÷ 2 = 13\\), which is the jug, and stopped before adding the \\(4\\) for the can.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d17-D",
        "description": "Chose \\(15\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared \\(30\\) equally into two, \\(30 ÷ 2 = 15\\), and ignored that the can holds \\(4\\) litres more.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "tier": "H",
    "question": "A parcel costs ₹ \\(30\\) for the first kilogram. Each further \\(500\\) grams costs ₹ \\(10\\). Parcel masses are always a whole number of \\(500\\) grams. Rani pays ₹ \\(90\\) for her parcel. What is the mass of her parcel in grams?",
    "options": [
      {
        "text": "\\(4500\\) grams",
        "correct": false,
        "feedback": "Chose \\(4500\\) grams. Divided all of ₹ \\(90\\) by ₹ \\(10\\) to get \\(9\\) steps and multiplied by \\(500\\), but the first kilogram cost ₹ \\(30\\) and is not made of steps, so \\(1000 + 6 × 500 = 4000\\).",
        "misconceptionId": "G4-UNITCONV:d18-A"
      },
      {
        "text": "\\(7000\\) grams",
        "correct": false,
        "feedback": "Chose \\(7000\\) grams. Counted the \\(6\\) further steps as \\(6\\) whole kilograms and added the first kilogram, but each step is only \\(500\\) grams, so \\(1000 + 6 × 500 = 4000\\).",
        "misconceptionId": "G4-UNITCONV:d18-B"
      },
      {
        "text": "\\(4000\\) grams",
        "correct": true,
        "feedback": "Correct. Left after the first kilogram: \\(90 − 30 = 60\\); steps of \\(500\\) grams: \\(60 ÷ 10 = 6\\); \\(6 × 500 = 3000\\); add the first kilogram: \\(1000 + 3000 = 4000\\)."
      },
      {
        "text": "\\(3000\\) grams",
        "correct": false,
        "feedback": "Chose \\(3000\\) grams. Found \\(6\\) steps of \\(500\\) grams, \\(6 × 500 = 3000\\), and stopped, leaving out the first kilogram, so \\(1000 + 3000 = 4000\\).",
        "misconceptionId": "G4-UNITCONV:d18-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a first-block price plus a price for each further block.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d18-A",
        "description": "Chose \\(4500\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Divided all of ₹ \\(90\\) by ₹ \\(10\\) to get \\(9\\) steps and multiplied by \\(500\\), but the first kilogram cost ₹ \\(30\\) and is not made of steps, so \\(1000 + 6 × 500 = 4000\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
      },
      {
        "misconceptionId": "G4-UNITCONV:d18-B",
        "description": "Chose \\(7000\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Counted the \\(6\\) further steps as \\(6\\) whole kilograms and added the first kilogram, but each step is only \\(500\\) grams, so \\(1000 + 6 × 500 = 4000\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
      },
      {
        "misconceptionId": "G4-UNITCONV:d18-D",
        "description": "Chose \\(3000\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Found \\(6\\) steps of \\(500\\) grams, \\(6 × 500 = 3000\\), and stopped, leaving out the first kilogram, so \\(1000 + 3000 = 4000\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Mass",
    "tier": "H",
    "question": "Three sacks of vegetables, A, B and C, are weighed in pairs. A and B weigh \\(18\\) kilograms together, B and C weigh \\(21\\) kilograms together, and A and C weigh \\(19\\) kilograms together. What is the mass of the heaviest sack?",
    "options": [
      {
        "text": "\\(29\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(29\\) kilograms. Added the three pair masses and shared them between two, \\(58 ÷ 2 = 29\\), and stopped. That is the mass of all three sacks, and the heaviest is \\(29 − 18 = 11\\).",
        "misconceptionId": "G4-STOPPED:d19-A"
      },
      {
        "text": "\\(58\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(58\\) kilograms. Added the three pair masses, \\(18 + 21 + 19 = 58\\), and stopped. Every sack is counted twice in that, so all three weigh \\(58 ÷ 2 = 29\\), and the heaviest is \\(29 − 18 = 11\\).",
        "misconceptionId": "G4-STOPPED:d19-B"
      },
      {
        "text": "\\(10\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(10\\) kilograms. Took the pair A and C from the three sacks together, \\(29 − 19 = 10\\). That finds sack B, and the heaviest sack is C, \\(29 − 18 = 11\\).",
        "misconceptionId": "G4-OTHER:d19-C"
      },
      {
        "text": "\\(11\\) kilograms",
        "correct": true,
        "feedback": "Correct. The three pairs add to \\(18 + 21 + 19 = 58\\), so every sack is counted twice and all three weigh \\(58 ÷ 2 = 29\\) kilograms. Sack C is \\(29 − 18 = 11\\) kilograms, which is the heaviest of \\(8\\), \\(10\\) and \\(11\\)."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d19-A",
        "description": "Chose \\(29\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the three pair masses and shared them between two, \\(58 ÷ 2 = 29\\), and stopped.",
        "remediation": "That is the mass of all three sacks, and the heaviest is \\(29 − 18 = 11\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:d19-B",
        "description": "Chose \\(58\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the three pair masses, \\(18 + 21 + 19 = 58\\), and stopped.",
        "remediation": "Every sack is counted twice in that, so all three weigh \\(58 ÷ 2 = 29\\), and the heaviest is \\(29 − 18 = 11\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d19-C",
        "description": "Chose \\(10\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the pair A and C from the three sacks together, \\(29 − 19 = 10\\).",
        "remediation": "That finds sack B, and the heaviest sack is C, \\(29 − 18 = 11\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "tier": "H",
    "question": "Ali's cloth is \\(1.2\\) metres long. Bo's cloth is \\(85\\) centimetres long. Cara's cloth is Ali's and Bo's joined end to end. Dev's cloth is \\(2\\) metres \\(10\\) centimetres long. Whose cloth is the longest?",
    "options": [
      {
        "text": "Ali",
        "correct": false,
        "feedback": "Chose Ali. Changed \\(1.2\\) metres to \\(1200\\) centimetres by multiplying by \\(1000\\) instead of \\(100\\), which made Ali's cloth look the longest. \\(1.2 × 100 = 120\\) cm, and Dev's \\(210\\) cm is longer.",
        "misconceptionId": "G4-UNITCONV:d20-A"
      },
      {
        "text": "Dev",
        "correct": true,
        "feedback": "Correct. Ali \\(1.2\\) \\(m = 120\\) cm. Cara \\(120 + 85 = 205\\) cm. Dev \\(2\\) m \\(10\\) cm = \\(210\\) cm. Bo is \\(85\\) cm. The longest is Dev, \\(210\\) cm."
      },
      {
        "text": "Cara",
        "correct": false,
        "feedback": "Chose Cara. Added \\(1.2\\) and \\(85\\) as plain numbers, \\(1.2 + 85 = 86.2\\), which made Cara's cloth look the longest. In centimetres \\(120 + 85 = 205\\), which is less than Dev's \\(210\\) cm.",
        "misconceptionId": "G4-OTHER:d20-C"
      },
      {
        "text": "Bo",
        "correct": false,
        "feedback": "Chose Bo. Picked the biggest number printed, \\(85\\), and ignored the units. Bo's cloth is \\(85\\) cm, the shortest of the four.",
        "misconceptionId": "G4-UNITCHOICE:d20-D"
      }
    ],
    "backward": "Comparing and ordering decimals, from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d20-A",
        "description": "Chose Ali",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Changed \\(1.2\\) metres to \\(1200\\) centimetres by multiplying by \\(1000\\) instead of \\(100\\), which made Ali's cloth look the longest.",
        "remediation": "\\(1.2 × 100 = 120\\) cm, and Dev's \\(210\\) cm is longer."
      },
      {
        "misconceptionId": "G4-OTHER:d20-C",
        "description": "Chose Cara",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(1.2\\) and \\(85\\) as plain numbers, \\(1.2 + 85 = 86.2\\), which made Cara's cloth look the longest.",
        "remediation": "In centimetres \\(120 + 85 = 205\\), which is less than Dev's \\(210\\) cm."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:d20-D",
        "description": "Chose Bo",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the biggest number printed, \\(85\\), and ignored the units.",
        "remediation": "Bo's cloth is \\(85\\) cm, the shortest of the four."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A small fish tank and a big fish tank together hold \\(44\\) litres. The small tank holds \\(6\\) litres less than the big tank. How much does the big tank hold?",
    "options": [
      {
        "text": "\\(19\\) litres",
        "correct": false,
        "feedback": "Chose \\(19\\) litres. Took away \\(6\\) and shared the rest in two, \\(44 − 6 = 38\\) and \\(38 ÷ 2 = 19\\), which is the small tank, and stopped before adding the \\(6\\).",
        "misconceptionId": "G4-STOPPED:r1-A"
      },
      {
        "text": "\\(28\\) litres",
        "correct": false,
        "feedback": "Chose \\(28\\) litres. Shared \\(44\\) in two, \\(44 ÷ 2 = 22\\), then added the whole difference, \\(22 + 6 = 28\\), instead of sharing the difference too.",
        "misconceptionId": "G4-WRONGOP:r1-B"
      },
      {
        "text": "\\(25\\) litres",
        "correct": true,
        "feedback": "Correct. \\(44 − 6 = 38\\) for two equal parts, \\(38 ÷ 2 = 19\\) litres for the small tank, then \\(19 + 6 = 25\\) litres."
      },
      {
        "text": "\\(16\\) litres",
        "correct": false,
        "feedback": "Chose \\(16\\) litres. Shared \\(44\\) in two, \\(44 ÷ 2 = 22\\), then took away the whole difference, \\(22 − 6 = 16\\), instead of sharing the difference too.",
        "misconceptionId": "G4-WRONGOP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a capacity from a total and a difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r1-A",
        "description": "Chose \\(19\\) litres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away \\(6\\) and shared the rest in two, \\(44 − 6 = 38\\) and \\(38 ÷ 2 = 19\\), which is the small tank, and stopped before adding the \\(6\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-WRONGOP:r1-B",
        "description": "Chose \\(28\\) litres",
        "rootCause": "Wrong Operation Substituted — Shared \\(44\\) in two, \\(44 ÷ 2 = 22\\), then added the whole difference, \\(22 + 6 = 28\\), instead of sharing the difference too.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:r1-D",
        "description": "Chose \\(16\\) litres",
        "rootCause": "Wrong Operation Substituted — Shared \\(44\\) in two, \\(44 ÷ 2 = 22\\), then took away the whole difference, \\(22 − 6 = 16\\), instead of sharing the difference too.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "An electrician pays ₹ \\(90\\) for the first \\(2\\) metres of wire. Each further \\(50\\) centimetres costs ₹ \\(15\\). Wire is sold only in whole lots of \\(50\\) centimetres. He pays ₹ \\(210\\) in all. How many centimetres of wire did he buy?",
    "options": [
      {
        "text": "\\(700\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(700\\) centimetres. Divided all of ₹ \\(210\\) by ₹ \\(15\\) to get \\(14\\) lots and multiplied by \\(50\\), but the first \\(2\\) metres cost ₹ \\(90\\) and are not made of lots, so \\(200 + 8 × 50 = 600\\).",
        "misconceptionId": "G4-OTHER:r2-A"
      },
      {
        "text": "\\(402\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(402\\) centimetres. Found \\(8\\) lots, \\(8 × 50 = 400\\), and added the \\(2\\) metres as \\(2\\) centimetres, but \\(2\\) metres is \\(200\\) centimetres, so \\(400 + 200 = 600\\).",
        "misconceptionId": "G4-UNITCONV:r2-B"
      },
      {
        "text": "\\(208\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(208\\) centimetres. Added the \\(8\\) further lots to the first \\(200\\) centimetres without multiplying by \\(50\\), so \\(200 + 8 = 208\\), but each lot is \\(50\\) centimetres, giving \\(200 + 400 = 600\\).",
        "misconceptionId": "G4-JOINTAKE:r2-C"
      },
      {
        "text": "\\(600\\) centimetres",
        "correct": true,
        "feedback": "Correct. Left after the first \\(2\\) metres: \\(210 − 90 = 120\\); lots of \\(50\\) centimetres: \\(120 ÷ 15 = 8\\); \\(8 × 50 = 400\\); add the first \\(200\\) centimetres: \\(200 + 400 = 600\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a price paid to the amount bought, with a first-block price plus a price for each further block.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r2-A",
        "description": "Chose \\(700\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Divided all of ₹ \\(210\\) by ₹ \\(15\\) to get \\(14\\) lots and multiplied by \\(50\\), but the first \\(2\\) metres cost ₹ \\(90\\) and are not made of lots, so \\(200 + 8 × 50 = 600\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-UNITCONV:r2-B",
        "description": "Chose \\(402\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Found \\(8\\) lots, \\(8 × 50 = 400\\), and added the \\(2\\) metres as \\(2\\) centimetres, but \\(2\\) metres is \\(200\\) centimetres, so \\(400 + 200 = 600\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
      },
      {
        "misconceptionId": "G4-JOINTAKE:r2-C",
        "description": "Chose \\(208\\) centimetres",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the \\(8\\) further lots to the first \\(200\\) centimetres without multiplying by \\(50\\), so \\(200 + 8 = 208\\), but each lot is \\(50\\) centimetres, giving \\(200 + 400 = 600\\).",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "Three suitcases, X, Y and Z, are weighed in pairs at a bus stand. X and Y weigh \\(22\\) kilograms together, Y and Z weigh \\(27\\) kilograms together, and X and Z weigh \\(25\\) kilograms together. What is the mass of the lightest suitcase?",
    "options": [
      {
        "text": "\\(10\\) kilograms",
        "correct": true,
        "feedback": "Correct. The three pairs add to \\(22 + 27 + 25 = 74\\), so each suitcase is counted twice and all three weigh \\(74 ÷ 2 = 37\\) kilograms. Suitcase X is \\(37 − 27 = 10\\) kilograms, which is the lightest of \\(10\\), \\(12\\) and \\(15\\)."
      },
      {
        "text": "\\(11\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(11\\) kilograms. Halved the smallest pair total, \\(22 ÷ 2 = 11\\), as if the two suitcases in that pair were equal. They are not equal, so find all three first, \\(37\\), and the lightest is \\(37 − 27 = 10\\).",
        "misconceptionId": "G4-OTHER:r3-B"
      },
      {
        "text": "\\(12\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(12\\) kilograms. Took the pair X and Z from the three suitcases together, \\(37 − 25 = 12\\). That finds suitcase Y, and the lightest is X, \\(37 − 27 = 10\\).",
        "misconceptionId": "G4-OTHER:r3-C"
      },
      {
        "text": "\\(22\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(22\\) kilograms. Picked the smallest pair total as the lightest suitcase. A pair holds two suitcases, so the pairs add to \\(22 + 27 + 25 = 74\\), all three weigh \\(74 ÷ 2 = 37\\), and the lightest is \\(37 − 27 = 10\\).",
        "misconceptionId": "G4-UNITCHOICE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the heaviest of three sacks from their pair totals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r3-B",
        "description": "Chose \\(11\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Halved the smallest pair total, \\(22 ÷ 2 = 11\\), as if the two suitcases in that pair were equal.",
        "remediation": "They are not equal, so find all three first, \\(37\\), and the lightest is \\(37 − 27 = 10\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r3-C",
        "description": "Chose \\(12\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the pair X and Z from the three suitcases together, \\(37 − 25 = 12\\).",
        "remediation": "That finds suitcase Y, and the lightest is X, \\(37 − 27 = 10\\)."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:r3-D",
        "description": "Chose \\(22\\) kilograms",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the smallest pair total as the lightest suitcase.",
        "remediation": "A pair holds two suitcases, so the pairs add to \\(22 + 27 + 25 = 74\\), all three weigh \\(74 ÷ 2 = 37\\), and the lightest is \\(37 − 27 = 10\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A seller weighs \\(6\\) identical empty baskets and the oranges packed in them on one scale, which reads \\(36\\) kilograms. The oranges alone weigh \\(30\\) kilograms. What is the mass of one empty basket?",
    "options": [
      {
        "text": "\\(6\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(6\\) kilograms. Found the mass of all \\(6\\) empty baskets, \\(36 − 30 = 6\\), and did not share it among the baskets. One basket is \\(6 ÷ 6 = 1\\) kg.",
        "misconceptionId": "G4-STOPPED:r4-A"
      },
      {
        "text": "\\(1\\) kilogram",
        "correct": true,
        "feedback": "Correct. The \\(6\\) baskets weigh \\(36 − 30 = 6\\) kilograms together, so one basket is \\(6 ÷ 6 = 1\\) kilogram."
      },
      {
        "text": "\\(11\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(11\\) kilograms. Added the two masses, \\(36 + 30 = 66\\), and shared that among the \\(6\\) baskets, \\(66 ÷ 6 = 11\\). The baskets are the difference, \\(36 − 30 = 6\\), so one basket is \\(6 ÷ 6 = 1\\) kg.",
        "misconceptionId": "G4-OTHER:r4-C"
      },
      {
        "text": "\\(5\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(5\\) kilograms. Shared the \\(30\\) kilograms of oranges among the \\(6\\) baskets, \\(30 ÷ 6 = 5\\), which is the oranges in one basket. The baskets are \\(36 − 30 = 6\\) kg together, so one basket is \\(6 ÷ 6 = 1\\) kg.",
        "misconceptionId": "G4-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for separating the mass of empty baskets from the mass of their contents on a scale reading.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r4-A",
        "description": "Chose \\(6\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the mass of all \\(6\\) empty baskets, \\(36 − 30 = 6\\), and did not share it among the baskets.",
        "remediation": "One basket is \\(6 ÷ 6 = 1\\) kg."
      },
      {
        "misconceptionId": "G4-OTHER:r4-C",
        "description": "Chose \\(11\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the two masses, \\(36 + 30 = 66\\), and shared that among the \\(6\\) baskets, \\(66 ÷ 6 = 11\\).",
        "remediation": "The baskets are the difference, \\(36 − 30 = 6\\), so one basket is \\(6 ÷ 6 = 1\\) kg."
      },
      {
        "misconceptionId": "G4-OTHER:r4-D",
        "description": "Chose \\(5\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Shared the \\(30\\) kilograms of oranges among the \\(6\\) baskets, \\(30 ÷ 6 = 5\\), which is the oranges in one basket.",
        "remediation": "The baskets are \\(36 − 30 = 6\\) kg together, so one basket is \\(6 ÷ 6 = 1\\) kg."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "On a kitchen weighing machine, sack P weighs \\(2.4\\) kilograms. Sack Q weighs \\(350\\) grams more than sack P. Sack R weighs \\(2\\) kilograms \\(900\\) grams. Which list shows the sacks from heaviest to lightest?",
    "options": [
      {
        "text": "R, P, Q",
        "correct": false,
        "feedback": "Chose R, P, Q. Subtracted \\(350\\) grams from sack P instead of adding it, so Q looked like \\(2050\\) g. Sack Q weighs \\(2400 + 350 = 2750\\) g, so the order is R, Q, P.",
        "misconceptionId": "G4-OPSWAP:r5-A"
      },
      {
        "text": "Q, R, P",
        "correct": false,
        "feedback": "Chose Q, R, P. Added \\(2.4\\) and \\(350\\) as plain numbers, \\(2.4 + 350 = 352.4\\), and took Q as the heaviest. In grams Q is \\(2400 + 350 = 2750\\) g, lighter than R's \\(2900\\) g.",
        "misconceptionId": "G4-OTHER:r5-B"
      },
      {
        "text": "Q, P, R",
        "correct": false,
        "feedback": "Chose Q, P, R. Wrote \\(2\\) kilograms \\(900\\) grams as \\(2090\\) grams, treating \\(900\\) as \\(90\\), so R looked light. Sack R is \\(2 × 1000 + 900 = 2900\\) g, the heaviest.",
        "misconceptionId": "G4-UNITCONV:r5-C"
      },
      {
        "text": "R, Q, P",
        "correct": true,
        "feedback": "Correct. P = \\(2.4\\) kg = \\(2400\\) g. Q = \\(2400 + 350 = 2750\\) g. R = \\(2\\) kg \\(900\\) \\(g = 2900\\) g. Heaviest first: R, Q, P."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a measure from a comparison and then ordering.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r5-A",
        "description": "Chose R, P, Q",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(350\\) grams from sack P instead of adding it, so Q looked like \\(2050\\) g.",
        "remediation": "Sack Q weighs \\(2400 + 350 = 2750\\) g, so the order is R, Q, P."
      },
      {
        "misconceptionId": "G4-OTHER:r5-B",
        "description": "Chose Q, R, P",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(2.4\\) and \\(350\\) as plain numbers, \\(2.4 + 350 = 352.4\\), and took Q as the heaviest.",
        "remediation": "In grams Q is \\(2400 + 350 = 2750\\) g, lighter than R's \\(2900\\) g."
      },
      {
        "misconceptionId": "G4-UNITCONV:r5-C",
        "description": "Chose Q, P, R",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Wrote \\(2\\) kilograms \\(900\\) grams as \\(2090\\) grams, treating \\(900\\) as \\(90\\), so R looked light.",
        "remediation": "Sack R is \\(2 × 1000 + 900 = 2900\\) g, the heaviest."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "The airline limit for a suitcase is \\(23\\) kilograms. Rohit packs clothes of \\(14\\,000\\) grams and shoes of \\(3.5\\) kilograms. How many grams can he still add?",
    "options": [
      {
        "text": "\\(6000\\) grams",
        "correct": false,
        "feedback": "Chose \\(6000\\) grams. Changed \\(3.5\\) kilograms to \\(3000\\) grams, dropping the half kilogram, so \\(23\\,000 − 17\\,000 = 6000\\), but \\(3.5\\) kilograms is \\(3500\\) grams, giving \\(5500\\).",
        "misconceptionId": "G4-OTHER:r6-A"
      },
      {
        "text": "\\(5500\\) grams",
        "correct": true,
        "feedback": "Correct. Limit: \\(23\\) kg = \\(23\\,000\\) g; shoes: \\(3.5\\) kg = \\(3500\\) g (× \\(10\\), then × \\(100\\)); packed: \\(14\\,000 + 3500 = 17\\,500\\); room left: \\(23\\,000 − 17\\,500 = 5500\\)."
      },
      {
        "text": "\\(8650\\) grams",
        "correct": false,
        "feedback": "Chose \\(8650\\) grams. Changed \\(3.5\\) kilograms to \\(350\\) grams by multiplying by \\(100\\) only, so \\(23\\,000 − 14\\,000 − 350 = 8650\\), but kilograms to grams needs × \\(1000\\), giving \\(3500\\) and \\(5500\\).",
        "misconceptionId": "G4-UNITCONV:r6-C"
      },
      {
        "text": "\\(17\\,500\\) grams",
        "correct": false,
        "feedback": "Chose \\(17\\,500\\) grams. Added \\(14\\,000\\) and \\(3500\\) to get \\(17\\,500\\), the amount packed, but the question asks what can still be added, so \\(23\\,000 − 17\\,500 = 5500\\).",
        "misconceptionId": "G4-WRONGQ:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a mixed pair of units, then taking the amounts away from a total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r6-A",
        "description": "Chose \\(6000\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Changed \\(3.5\\) kilograms to \\(3000\\) grams, dropping the half kilogram, so \\(23\\,000 − 17\\,000 = 6000\\), but \\(3.5\\) kilograms is \\(3500\\) grams, giving \\(5500\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-UNITCONV:r6-C",
        "description": "Chose \\(8650\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Changed \\(3.5\\) kilograms to \\(350\\) grams by multiplying by \\(100\\) only, so \\(23\\,000 − 14\\,000 − 350 = 8650\\), but kilograms to grams needs × \\(1000\\), giving \\(3500\\) and \\(5500\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
      },
      {
        "misconceptionId": "G4-WRONGQ:r6-D",
        "description": "Chose \\(17\\,500\\) grams",
        "rootCause": "Wrong Value Reported — Added \\(14\\,000\\) and \\(3500\\) to get \\(17\\,500\\), the amount packed, but the question asks what can still be added, so \\(23\\,000 − 17\\,500 = 5500\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "A weaver has two rolls of cloth. The red roll is three times as long as the blue roll. Together the two rolls measure \\(24\\) metres. What is the length of the red roll?",
    "options": [
      {
        "text": "\\(18\\) metres",
        "correct": true,
        "feedback": "Correct. The blue roll is \\(1\\) part and the red roll is \\(3\\) parts, so \\(4\\) equal parts make \\(24\\) metres. One part is \\(24 ÷ 4 = 6\\), and the red roll is \\(3 × 6 = 18\\) metres."
      },
      {
        "text": "\\(8\\) metres",
        "correct": false,
        "feedback": "Chose \\(8\\) metres. Shared the \\(24\\) into \\(3\\) equal parts, \\(24 ÷ 3 = 8\\), counting only the \\(3\\) in three times. The blue roll is one more part, so there are \\(4\\) parts, \\(24 ÷ 4 = 6\\) and \\(3 × 6 = 18\\).",
        "misconceptionId": "G4-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(9\\) metres",
        "correct": false,
        "feedback": "Chose \\(9\\) metres. Shared the \\(24\\) into \\(4\\) equal parts, \\(24 ÷ 4 = 6\\), and then added \\(3\\) to one part instead of multiplying. Red is three times the blue, so \\(3 × 6 = 18\\).",
        "misconceptionId": "G4-OPSWAP:r7-C"
      },
      {
        "text": "\\(12\\) metres",
        "correct": false,
        "feedback": "Chose \\(12\\) metres. Split the \\(24\\) into two halves, \\(24 ÷ 2 = 12\\), treating both rolls as the same length. The red roll is the longer one, so \\(24 ÷ 4 = 6\\) and \\(3 × 6 = 18\\).",
        "misconceptionId": "G4-OTHER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sharing a total into equal parts to find one of two crates.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r7-B",
        "description": "Chose \\(8\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared the \\(24\\) into \\(3\\) equal parts, \\(24 ÷ 3 = 8\\), counting only the \\(3\\) in three times.",
        "remediation": "The blue roll is one more part, so there are \\(4\\) parts, \\(24 ÷ 4 = 6\\) and \\(3 × 6 = 18\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r7-C",
        "description": "Chose \\(9\\) metres",
        "rootCause": "Wrong Operation Substituted — Shared the \\(24\\) into \\(4\\) equal parts, \\(24 ÷ 4 = 6\\), and then added \\(3\\) to one part instead of multiplying.",
        "remediation": "Red is three times the blue, so \\(3 × 6 = 18\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r7-D",
        "description": "Chose \\(12\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Split the \\(24\\) into two halves, \\(24 ÷ 2 = 12\\), treating both rolls as the same length.",
        "remediation": "The red roll is the longer one, so \\(24 ÷ 4 = 6\\) and \\(3 × 6 = 18\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "A carpenter has three planks: \\(3.5\\) metres, \\(205\\) centimetres and \\(3\\) metres \\(90\\) centimetres. He cuts the longest plank down to the length of the shortest. How many centimetres does he cut off?",
    "options": [
      {
        "text": "\\(355\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(355\\) centimetres. Multiplied \\(3.5\\) by \\(10\\) instead of \\(100\\) and took the shortest piece as \\(35\\) cm, so \\(390 − 35 = 355\\). \\(3.5\\) \\(m = 350\\) cm, the shortest piece is \\(205\\) cm, and \\(390 − 205 = 185\\).",
        "misconceptionId": "G4-UNITCONV:r8-A"
      },
      {
        "text": "\\(145\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(145\\) centimetres. Subtracted the shortest from the middle piece, \\(350 − 205 = 145\\), instead of from the longest. The longest is \\(390\\) cm, so \\(390 − 205 = 185\\).",
        "misconceptionId": "G4-WRONGOP:r8-B"
      },
      {
        "text": "\\(185\\) centimetres",
        "correct": true,
        "feedback": "Correct. In centimetres: \\(3.5\\) \\(m = 350\\), \\(205\\), and \\(3\\) m \\(90\\) cm = \\(390\\). Longest \\(390\\) and shortest \\(205\\), so \\(390 − 205 = 185\\) cm."
      },
      {
        "text": "\\(40\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(40\\) centimetres. Subtracted the middle piece from the longest, \\(390 − 350 = 40\\), instead of the shortest. The shortest is \\(205\\) cm, so \\(390 − 205 = 185\\).",
        "misconceptionId": "G4-WRONGOP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a difference between the longest and shortest of three mixed-unit measures.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:r8-A",
        "description": "Chose \\(355\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(3.5\\) by \\(10\\) instead of \\(100\\) and took the shortest piece as \\(35\\) cm, so \\(390 − 35 = 355\\).",
        "remediation": "\\(3.5\\) \\(m = 350\\) cm, the shortest piece is \\(205\\) cm, and \\(390 − 205 = 185\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r8-B",
        "description": "Chose \\(145\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Subtracted the shortest from the middle piece, \\(350 − 205 = 145\\), instead of from the longest.",
        "remediation": "The longest is \\(390\\) cm, so \\(390 − 205 = 185\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r8-D",
        "description": "Chose \\(40\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Subtracted the middle piece from the longest, \\(390 − 350 = 40\\), instead of the shortest.",
        "remediation": "The shortest is \\(205\\) cm, so \\(390 − 205 = 185\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "A craft teacher has a red ribbon that is \\(25\\) centimetres long. A blue ribbon is \\(13\\) centimetres longer than the red ribbon. A green ribbon is half as long as the blue ribbon. How much shorter is the green ribbon than the red ribbon?",
    "options": [
      {
        "text": "\\(19\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(19\\) centimetres. Found the length of the green ribbon, \\(38 ÷ 2 = 19\\), and stopped before comparing it with the red ribbon. \\(25 − 19 = 6\\) cm.",
        "misconceptionId": "G4-STOPPED:r9-A"
      },
      {
        "text": "\\(6\\) centimetres",
        "correct": true,
        "feedback": "Correct. Blue is \\(25 + 13 = 38\\) cm, green is \\(38 ÷ 2 = 19\\) cm, and \\(25 − 19 = 6\\) cm."
      },
      {
        "text": "\\(13\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(13\\) centimetres. Took the red ribbon away from the blue ribbon, \\(38 − 25 = 13\\), instead of comparing green with red. \\(25 − 19 = 6\\) cm.",
        "misconceptionId": "G4-WRONGOP:r9-C"
      },
      {
        "text": "\\(51\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(51\\) centimetres. Doubled the blue ribbon instead of halving it. \\(38 × 2 = 76\\) and \\(76 − 25 = 51\\), but half of \\(38\\) is \\(19\\), so \\(25 − 19 = 6\\) cm.",
        "misconceptionId": "G4-OPSWAP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building a length from comparison clues.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r9-A",
        "description": "Chose \\(19\\) centimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the length of the green ribbon, \\(38 ÷ 2 = 19\\), and stopped before comparing it with the red ribbon.",
        "remediation": "\\(25 − 19 = 6\\) cm."
      },
      {
        "misconceptionId": "G4-WRONGOP:r9-C",
        "description": "Chose \\(13\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Took the red ribbon away from the blue ribbon, \\(38 − 25 = 13\\), instead of comparing green with red.",
        "remediation": "\\(25 − 19 = 6\\) cm."
      },
      {
        "misconceptionId": "G4-OPSWAP:r9-D",
        "description": "Chose \\(51\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Doubled the blue ribbon instead of halving it.",
        "remediation": "\\(38 × 2 = 76\\) and \\(76 − 25 = 51\\), but half of \\(38\\) is \\(19\\), so \\(25 − 19 = 6\\) cm."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A courier packs \\(2\\) kilograms of books and a \\(450\\) gram toy into one parcel. What is the mass of the parcel in grams?",
    "options": [
      {
        "text": "\\(650\\) grams",
        "correct": false,
        "feedback": "Chose \\(650\\) grams. Changed \\(2\\) kilograms to \\(200\\) grams by multiplying by \\(100\\), then added \\(450\\). A kilogram is \\(1000\\) grams, so \\(2000 + 450 = 2450\\).",
        "misconceptionId": "G4-UNITCONV:r10-A"
      },
      {
        "text": "\\(1550\\) grams",
        "correct": false,
        "feedback": "Chose \\(1550\\) grams. Took the toy away from the books, \\(2000 − 450\\), where both go into the parcel. Packing together means adding: \\(2000 + 450 = 2450\\).",
        "misconceptionId": "G4-OTHER:r10-B"
      },
      {
        "text": "\\(2450\\) grams",
        "correct": true,
        "feedback": "Correct. \\(2\\) kilograms is \\(2 × 10 = 20\\) and \\(20 × 100 = 2000\\) grams, and \\(2000 + 450 = 2450\\)."
      },
      {
        "text": "\\(452\\) grams",
        "correct": false,
        "feedback": "Chose \\(452\\) grams. Added \\(2\\) and \\(450\\) with no change of unit, so kilograms were mixed with grams. The books are \\(2000\\) grams, and \\(2000 + 450 = 2450\\).",
        "misconceptionId": "G4-OTHER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing kilograms to grams, then adding an amount in grams.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:r10-A",
        "description": "Chose \\(650\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Changed \\(2\\) kilograms to \\(200\\) grams by multiplying by \\(100\\), then added \\(450\\).",
        "remediation": "A kilogram is \\(1000\\) grams, so \\(2000 + 450 = 2450\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r10-B",
        "description": "Chose \\(1550\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the toy away from the books, \\(2000 − 450\\), where both go into the parcel.",
        "remediation": "Packing together means adding: \\(2000 + 450 = 2450\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r10-D",
        "description": "Chose \\(452\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(2\\) and \\(450\\) with no change of unit, so kilograms were mixed with grams.",
        "remediation": "The books are \\(2000\\) grams, and \\(2000 + 450 = 2450\\)."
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
  title: "Length, Mass and Capacity — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 35-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every length, mass and capacity cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 35 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 2100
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
