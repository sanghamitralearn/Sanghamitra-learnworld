// Order of Operations and Problem Solving — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch12-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch12OperationsProblemSolvingL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-12-operations-problem-solving";
const CHAPTER_NAME = "Order of Operations and Problem Solving";
const LEVEL = 4;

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
    "tier": "S",
    "question": "Meera works out \\(4 × (6 + 3)\\) in her notebook. What is the answer?",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. Brackets first: \\(6 + 3 = 9\\), and then \\(4 × 9 = 36\\)."
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Multiplied the first two numbers, \\(4 × 6 = 24\\), with the bracket left alone, and then added \\(3\\), \\(24 + 3 = 27\\).",
        "misconceptionId": "G4-BRACKETS:w1-B"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Worked the bracket, \\(6 + 3 = 9\\), and stopped before multiplying by \\(4\\).",
        "misconceptionId": "G4-BRACKETS:w1-C"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added all three numbers together, \\(4 + 6 + 3 = 13\\), and used no multiplying at all.",
        "misconceptionId": "G4-OTHER:w1-D"
      }
    ],
    "retryHint": "Work out the sum inside the brackets first, and then multiply that one number by the number in front.",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:w1-B",
        "description": "Chose \\(27\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Multiplied the first two numbers, \\(4 × 6 = 24\\), with the bracket left alone, and then added \\(3\\), \\(24 + 3 = 27\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:w1-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(6 + 3 = 9\\), and stopped before multiplying by \\(4\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-OTHER:w1-D",
        "description": "Chose \\(13\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Added all three numbers together, \\(4 + 6 + 3 = 13\\), and used no multiplying at all.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "tier": "S",
    "question": "Aarav's train takes \\(40\\) minutes to reach Anand, \\(25\\) minutes more to reach Bharuch and \\(35\\) minutes more to reach Surat. How long is the whole trip?",
    "options": [
      {
        "text": "\\(65\\) minutes",
        "correct": false,
        "feedback": "Chose \\(65\\) minutes. Added only the first two parts, \\(40 + 25 = 65\\), and left out the \\(35\\) minutes to Surat.",
        "misconceptionId": "G4-INCOMPLETE:w2-A"
      },
      {
        "text": "\\(100\\) minutes",
        "correct": true,
        "feedback": "Correct. The whole trip is all three parts added, \\(40 + 25 + 35 = 100\\) minutes."
      },
      {
        "text": "\\(75\\) minutes",
        "correct": false,
        "feedback": "Chose \\(75\\) minutes. Added \\(40 + 35 = 75\\) and left out the \\(25\\) minutes to Bharuch.",
        "misconceptionId": "G4-INCOMPLETE:w2-C"
      },
      {
        "text": "\\(60\\) minutes",
        "correct": false,
        "feedback": "Chose \\(60\\) minutes. Added only the last two parts, \\(25 + 35 = 60\\), and left out the \\(40\\) minutes to Anand.",
        "misconceptionId": "G4-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "Every part of the trip takes time, so add all three parts.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w2-A",
        "description": "Chose \\(65\\) minutes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the first two parts, \\(40 + 25 = 65\\), and left out the \\(35\\) minutes to Surat.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w2-C",
        "description": "Chose \\(75\\) minutes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(40 + 35 = 75\\) and left out the \\(25\\) minutes to Bharuch.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w2-D",
        "description": "Chose \\(60\\) minutes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the last two parts, \\(25 + 35 = 60\\), and left out the \\(40\\) minutes to Anand.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "tier": "S",
    "question": "Diya buys \\(7\\) bus tickets at ₹ \\(19\\) each. How much does she pay?",
    "options": [
      {
        "text": "₹ \\(26\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(26\\). Added the tickets to the price, \\(7 + 19 = 26\\), but each ticket has to be paid for.",
        "misconceptionId": "G4-JOINTAKE:w3-A"
      },
      {
        "text": "₹ \\(140\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(140\\). Rounded \\(19\\) up to \\(20\\) and worked \\(7 × 20 = 140\\), giving the estimate as the exact amount.",
        "misconceptionId": "G4-ROUND:w3-B"
      },
      {
        "text": "₹ \\(133\\)",
        "correct": true,
        "feedback": "Correct. \\(7\\) tickets at ₹ \\(19\\) each cost \\(7 × 19 = 133\\) rupees."
      },
      {
        "text": "₹ \\(12\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(12\\). Took the tickets away from the price, \\(19 − 7 = 12\\), as if the price came down by \\(7\\).",
        "misconceptionId": "G4-OTHER:w3-D"
      }
    ],
    "retryHint": "Each ticket costs the same, so think of \\(7\\) equal prices put together.",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:w3-A",
        "description": "Chose ₹ \\(26\\)",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the tickets to the price, \\(7 + 19 = 26\\), but each ticket has to be paid for.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-ROUND:w3-B",
        "description": "Chose ₹ \\(140\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(19\\) up to \\(20\\) and worked \\(7 × 20 = 140\\), giving the estimate as the exact amount.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-OTHER:w3-D",
        "description": "Chose ₹ \\(12\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the tickets away from the price, \\(19 − 7 = 12\\), as if the price came down by \\(7\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Checking",
    "tier": "S",
    "question": "Tara had ₹ \\(62\\) in her savings box and spent ₹ \\(28\\). She works ₹ \\(62\\) − ₹ \\(28\\) = ₹ \\(34\\) for what is left. Which sum checks it?",
    "options": [
      {
        "text": "₹ \\(34\\) − ₹ \\(28\\) = ₹ \\(6\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(34\\) − ₹ \\(28\\) = ₹ \\(6\\). Took \\(28\\) away from the answer \\(34\\) instead of adding it back, so the check shows \\(6\\) and not the start.",
        "misconceptionId": "G4-OPSWAP:w4-A"
      },
      {
        "text": "₹ \\(62\\) + ₹ \\(28\\) = ₹ \\(90\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(62\\) + ₹ \\(28\\) = ₹ \\(90\\). Added \\(28\\) to the starting amount, which goes further from the answer, when the check adds the spent amount to what is left.",
        "misconceptionId": "G4-WRONGOP:w4-B"
      },
      {
        "text": "₹ \\(62\\) − ₹ \\(28\\) = ₹ \\(34\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(62\\) − ₹ \\(28\\) = ₹ \\(34\\). Repeated the same subtraction, so any error would appear again and nothing is proved.",
        "misconceptionId": "G4-CHECKMETHOD:w4-C"
      },
      {
        "text": "₹ \\(34\\) + ₹ \\(28\\) = ₹ \\(62\\)",
        "correct": true,
        "feedback": "Correct. Adding the answer back to the amount spent gives the start: ₹ \\(34\\) + ₹ \\(28\\) = ₹ \\(62\\)."
      }
    ],
    "retryHint": "To undo a subtraction, do the opposite operation with the answer and the amount taken away.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w4-A",
        "description": "Chose ₹ \\(34\\) − ₹ \\(28\\) = ₹ \\(6\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(28\\) away from the answer \\(34\\) instead of adding it back, so the check shows \\(6\\) and not the start.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:w4-B",
        "description": "Chose ₹ \\(62\\) + ₹ \\(28\\) = ₹ \\(90\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(28\\) to the starting amount, which goes further from the answer, when the check adds the spent amount to what is left.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-CHECKMETHOD:w4-C",
        "description": "Chose ₹ \\(62\\) − ₹ \\(28\\) = ₹ \\(34\\)",
        "rootCause": "Check That Proves Nothing (Same Working Repeated) — Repeated the same subtraction, so any error would appear again and nothing is proved.",
        "remediation": "Check with a different calculation, usually the inverse: check a subtraction by adding, a division by multiplying."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "tier": "S",
    "question": "Sana buys \\(7\\) packets of milk at ₹ \\(14\\) each. How much does she pay?",
    "options": [
      {
        "text": "₹ \\(78\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(78\\). Multiplied \\(7 × 4 = 28\\), wrote \\(8\\) and forgot to carry the \\(2\\), and then \\(7 × 1 = 7\\) gave \\(78\\).",
        "misconceptionId": "G4-CARRY:w5-A"
      },
      {
        "text": "₹ \\(49\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(49\\). Multiplied \\(7 × 7 = 49\\), using the number of packets twice instead of the price of \\(14\\) rupees.",
        "misconceptionId": "G4-WRONGOP:w5-B"
      },
      {
        "text": "₹ \\(21\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(21\\). Added the number of packets and the price, \\(7 + 14 = 21\\), where equal packets are found by multiplying.",
        "misconceptionId": "G4-EQUALGROUPS:w5-C"
      },
      {
        "text": "₹ \\(98\\)",
        "correct": true,
        "feedback": "Correct. Multiplying \\(7 × 4 = 28\\) and \\(7 × 10 = 70\\) gives \\(28 + 70 = 98\\) rupees."
      }
    ],
    "retryHint": "Break \\(14\\) into \\(10\\) and \\(4\\), multiply each part by \\(7\\), and then add the two answers.",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:w5-A",
        "description": "Chose ₹ \\(78\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied \\(7 × 4 = 28\\), wrote \\(8\\) and forgot to carry the \\(2\\), and then \\(7 × 1 = 7\\) gave \\(78\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-WRONGOP:w5-B",
        "description": "Chose ₹ \\(49\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(7 × 7 = 49\\), using the number of packets twice instead of the price of \\(14\\) rupees.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-EQUALGROUPS:w5-C",
        "description": "Chose ₹ \\(21\\)",
        "rootCause": "Addition Instead of Multiplication for Equal Groups — Added the number of packets and the price, \\(7 + 14 = 21\\), where equal packets are found by multiplying.",
        "remediation": "Equal groups (trays, tickets, rows of the same size) are multiplied: number of groups × size of one group."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "S",
    "question": "Meera works out ₹ \\(6 × (2 + 3)\\) for her sports day savings. What is the value?",
    "options": [
      {
        "text": "₹ \\(15\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(15\\). Ignored the brackets, \\(6 × 2 = 12\\) and \\(12 + 3 = 15\\), so the \\(3\\) was added after the multiplying.",
        "misconceptionId": "G4-BRACKETS:w6-A"
      },
      {
        "text": "₹ \\(30\\)",
        "correct": true,
        "feedback": "Correct. The bracket first, \\((2 + 3) = 5\\), and then \\(6 × 5 = 30\\) rupees."
      },
      {
        "text": "₹ \\(11\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(11\\). Added all the numbers, \\(6 + 2 + 3 = 11\\), and did not multiply at all.",
        "misconceptionId": "G4-STOPPED:w6-C"
      },
      {
        "text": "₹ \\(5\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5\\). Worked the bracket, \\((2 + 3) = 5\\), and stopped without multiplying by \\(6\\).",
        "misconceptionId": "G4-BRACKETS:w6-D"
      }
    ],
    "retryHint": "Work out the bracket first, then do the multiplying.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:w6-A",
        "description": "Chose ₹ \\(15\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(6 × 2 = 12\\) and \\(12 + 3 = 15\\), so the \\(3\\) was added after the multiplying.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-STOPPED:w6-C",
        "description": "Chose ₹ \\(11\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added all the numbers, \\(6 + 2 + 3 = 11\\), and did not multiply at all.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-BRACKETS:w6-D",
        "description": "Chose ₹ \\(5\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\((2 + 3) = 5\\), and stopped without multiplying by \\(6\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "S",
    "question": "Rohan works out \\(60 − (16 − 4)\\) at the canteen. What is the answer?",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. Brackets first: \\(16 − 4 = 12\\), and then \\(60 − 12 = 48\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Worked the bracket, \\(16 − 4 = 12\\), and gave it as the answer without taking it away from \\(60\\).",
        "misconceptionId": "G4-BRACKETS:w7-B"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Ignored the brackets and subtracted from the left, \\(60 − 16 = 44\\) and \\(44 − 4 = 40\\).",
        "misconceptionId": "G4-BRACKETS:w7-C"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Added the value of the bracket to \\(60\\), \\(60 + 12 = 72\\), where the sign in front of the bracket is a minus.",
        "misconceptionId": "G4-BRACKETS:w7-D"
      }
    ],
    "retryHint": "Work out the subtraction inside the brackets first, and then take that one number away from \\(60\\).",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:w7-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(16 − 4 = 12\\), and gave it as the answer without taking it away from \\(60\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:w7-C",
        "description": "Chose \\(40\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets and subtracted from the left, \\(60 − 16 = 44\\) and \\(44 − 4 = 40\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:w7-D",
        "description": "Chose \\(72\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added the value of the bracket to \\(60\\), \\(60 + 12 = 72\\), where the sign in front of the bracket is a minus.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "tier": "S",
    "question": "Imran works out ₹ \\(40 − (8 + 7)\\) for a trip. What is the value?",
    "options": [
      {
        "text": "₹ \\(39\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(39\\). Ignored the brackets, \\(40 − 8 = 32\\) and \\(32 + 7 = 39\\), so the \\(7\\) was added instead of taken away.",
        "misconceptionId": "G4-BRACKETS:w8-A"
      },
      {
        "text": "₹ \\(55\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(55\\). Added the bracket to \\(40\\), \\(40 + 15 = 55\\), instead of taking it away.",
        "misconceptionId": "G4-BRACKETS:w8-B"
      },
      {
        "text": "₹ \\(25\\)",
        "correct": true,
        "feedback": "Correct. The bracket first, \\((8 + 7) = 15\\), and then \\(40 − 15 = 25\\) rupees."
      },
      {
        "text": "₹ \\(15\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(15\\). Worked the bracket, \\((8 + 7) = 15\\), and stopped without taking it from \\(40\\).",
        "misconceptionId": "G4-BRACKETS:w8-D"
      }
    ],
    "retryHint": "Work out the bracket first, then take its value away from \\(40\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:w8-A",
        "description": "Chose ₹ \\(39\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(40 − 8 = 32\\) and \\(32 + 7 = 39\\), so the \\(7\\) was added instead of taken away.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:w8-B",
        "description": "Chose ₹ \\(55\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added the bracket to \\(40\\), \\(40 + 15 = 55\\), instead of taking it away.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:w8-D",
        "description": "Chose ₹ \\(15\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\((8 + 7) = 15\\), and stopped without taking it from \\(40\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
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
    "tier": "S",
    "question": "Asha buys \\(6\\) pens and \\(2\\) pencils, each costing ₹ \\(5\\). She writes ₹ \\(5 × (6 + 2)\\). How much does she pay?",
    "options": [
      {
        "text": "₹ \\(32\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(32\\). Ignored the brackets and multiplied the first two numbers, \\(5 × 6 = 30\\), and then added \\(2\\), \\(30 + 2 = 32\\).",
        "misconceptionId": "G4-BRACKETS:d1-A"
      },
      {
        "text": "₹ \\(8\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(8\\). Worked the bracket, \\(6 + 2 = 8\\), and stopped without multiplying the \\(8\\) by ₹ \\(5\\).",
        "misconceptionId": "G4-BRACKETS:d1-B"
      },
      {
        "text": "₹ \\(13\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(13\\). Added the price to the value of the bracket, \\(5 + 8 = 13\\), where the sign in front of the bracket is ×.",
        "misconceptionId": "G4-BRACKETS:d1-C"
      },
      {
        "text": "₹ \\(40\\)",
        "correct": true,
        "feedback": "Correct. Brackets first: \\(6 + 2 = 8\\), and then \\(5 × 8 = 40\\), so she pays ₹ \\(40\\)."
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d1-A",
        "description": "Chose ₹ \\(32\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets and multiplied the first two numbers, \\(5 × 6 = 30\\), and then added \\(2\\), \\(30 + 2 = 32\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d1-B",
        "description": "Chose ₹ \\(8\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(6 + 2 = 8\\), and stopped without multiplying the \\(8\\) by ₹ \\(5\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d1-C",
        "description": "Chose ₹ \\(13\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added the price to the value of the bracket, \\(5 + 8 = 13\\), where the sign in front of the bracket is ×.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "tier": "C",
    "question": "A fare table says: Hyderabad to Kazipet ₹ \\(40\\), Kazipet to Khammam ₹ \\(55\\). Rohan travels from Hyderabad to Khammam and back by the same route. How much does he pay in all?",
    "options": [
      {
        "text": "₹ \\(190\\)",
        "correct": true,
        "feedback": "Correct. One way costs \\(40 + 55 = 95\\), and the way back costs the same, so \\((40 + 55) × 2 = 190\\) rupees."
      },
      {
        "text": "₹ \\(95\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(95\\). Found one way, \\(40 + 55 = 95\\), and did not add the journey back.",
        "misconceptionId": "G4-STOPPED:d2-B"
      },
      {
        "text": "₹ \\(150\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(150\\). Doubled only the second fare, \\(55 × 2 = 110\\), and then added the first, \\(40 + 110 = 150\\).",
        "misconceptionId": "G4-INCOMPLETE:d2-C"
      },
      {
        "text": "₹ \\(80\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(80\\). Doubled only the first fare, \\(40 × 2 = 80\\), and left out the second part of the route.",
        "misconceptionId": "G4-INCOMPLETE:d2-D"
      }
    ],
    "backward": "Reading a table, from Chapter 11.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d2-B",
        "description": "Chose ₹ \\(95\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found one way, \\(40 + 55 = 95\\), and did not add the journey back.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d2-C",
        "description": "Chose ₹ \\(150\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled only the second fare, \\(55 × 2 = 110\\), and then added the first, \\(40 + 110 = 150\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d2-D",
        "description": "Chose ₹ \\(80\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled only the first fare, \\(40 × 2 = 80\\), and left out the second part of the route.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "tier": "T",
    "question": "Zoya's canteen fries \\(7\\) trays of vada in the morning and \\(5\\) trays in the evening. Each tray holds \\(9\\) vada. Which sentence finds all the vada?",
    "options": [
      {
        "text": "\\(7 + 5 × 9\\)",
        "correct": false,
        "feedback": "Chose \\(7 + 5 × 9\\). Left the brackets out, so the multiplying comes first, \\(5 × 9 = 45\\), and \\(7 + 45 = 52\\) does not count the morning vada.",
        "misconceptionId": "G4-BRACKETS:d3-A"
      },
      {
        "text": "\\((7 + 5) × 9\\)",
        "correct": true,
        "feedback": "Correct. All the trays first, \\((7 + 5) = 12\\) trays, and then \\((7 + 5) × 9 = 108\\) vada."
      },
      {
        "text": "\\(7 × 9 + 5\\)",
        "correct": false,
        "feedback": "Chose \\(7 × 9 + 5\\). Multiplied only the morning trays by \\(9\\), \\(7 × 9 = 63\\), and then added the \\(5\\) evening trays as if they were single vada.",
        "misconceptionId": "G4-INCOMPLETE:d3-C"
      },
      {
        "text": "\\((7 + 9) × 5\\)",
        "correct": false,
        "feedback": "Chose \\((7 + 9) × 5\\). Added the morning trays to the vada in a tray, \\((7 + 9) = 16\\), and multiplied by the \\(5\\) evening trays, \\(16 × 5 = 80\\).",
        "misconceptionId": "G4-JOINTAKE:d3-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d3-A",
        "description": "Chose \\(7 + 5 × 9\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Left the brackets out, so the multiplying comes first, \\(5 × 9 = 45\\), and \\(7 + 45 = 52\\) does not count the morning vada.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d3-C",
        "description": "Chose \\(7 × 9 + 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the morning trays by \\(9\\), \\(7 × 9 = 63\\), and then added the \\(5\\) evening trays as if they were single vada.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-JOINTAKE:d3-D",
        "description": "Chose \\((7 + 9) × 5\\)",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the morning trays to the vada in a tray, \\((7 + 9) = 16\\), and multiplied by the \\(5\\) evening trays, \\(16 × 5 = 80\\).",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Checking",
    "tier": "H",
    "question": "Priya's school has \\(4\\) classes of \\(39\\) children, and \\(5\\) are absent. Without working it out exactly, which answer for the children present is too big to be sensible?",
    "options": [
      {
        "text": "\\(148\\) children",
        "correct": false,
        "feedback": "Chose \\(148\\) children. Added the absent children to the estimate, \\(160 + 5 = 165\\), which made \\(148\\) look too small; absent children are taken away, \\(160 − 5 = 155\\), so \\(148\\) is a sensible answer.",
        "misconceptionId": "G4-ROUND:d4-A"
      },
      {
        "text": "\\(151\\) children",
        "correct": false,
        "feedback": "Chose \\(151\\) children. Worked \\(4 × 40 = 160\\) and left out the \\(5\\) absent children, so \\(151\\) looked far from \\(160\\); \\(160 − 5 = 155\\) shows \\(151\\) is a sensible answer.",
        "misconceptionId": "G4-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(166\\) children",
        "correct": true,
        "feedback": "Correct. \\(4 × 40 = 160\\) is more than \\(4 × 39\\), and \\(5\\) children are absent, so fewer than \\(160\\) are present; \\(166\\) is more than \\(160\\), so it is too big to be sensible."
      },
      {
        "text": "\\(154\\) children",
        "correct": false,
        "feedback": "Chose \\(154\\) children. Rounded \\(39\\) down to \\(30\\), so \\(4 × 30 = 120\\) and \\(120 − 5 = 115\\), which made \\(154\\) look too big; rounding \\(39\\) up to \\(40\\) gives \\(160 − 5 = 155\\), so \\(154\\) is a sensible answer.",
        "misconceptionId": "G4-ROUND:d4-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d4-A",
        "description": "Chose \\(148\\) children",
        "rootCause": "Rounding or Significant Figures Error — Added the absent children to the estimate, \\(160 + 5 = 165\\), which made \\(148\\) look too small; absent children are taken away, \\(160 − 5 = 155\\), so \\(148\\) is a sensible answer.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d4-B",
        "description": "Chose \\(151\\) children",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked \\(4 × 40 = 160\\) and left out the \\(5\\) absent children, so \\(151\\) looked far from \\(160\\); \\(160 − 5 = 155\\) shows \\(151\\) is a sensible answer.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-ROUND:d4-D",
        "description": "Chose \\(154\\) children",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(39\\) down to \\(30\\), so \\(4 × 30 = 120\\) and \\(120 − 5 = 115\\), which made \\(154\\) look too big; rounding \\(39\\) up to \\(40\\) gives \\(160 − 5 = 155\\), so \\(154\\) is a sensible answer.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "tier": "C",
    "question": "Each bus ticket costs ₹ \\(30\\) plus a ₹ \\(8\\) booking fee. Rohan books \\(4\\) tickets. How much does he pay?",
    "options": [
      {
        "text": "₹ \\(128\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(128\\). Multiplied the ticket price only, \\(30 × 4 = 120\\), and added the fee once, \\(120 + 8 = 128\\), where every ticket has its own fee.",
        "misconceptionId": "G4-INCOMPLETE:d5-A"
      },
      {
        "text": "₹ \\(152\\)",
        "correct": true,
        "feedback": "Correct. Each ticket with its fee costs \\(30 + 8 = 38\\) rupees, so the total is \\((30 + 8) × 4 = 152\\) rupees."
      },
      {
        "text": "₹ \\(120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(120\\). Found the cost of the \\(4\\) tickets, \\(30 × 4 = 120\\), and left out the booking fee.",
        "misconceptionId": "G4-INCOMPLETE:d5-C"
      },
      {
        "text": "₹ \\(38\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(38\\). Added the price and the fee for one ticket, \\(30 + 8 = 38\\), and gave that as the cost of all \\(4\\) tickets.",
        "misconceptionId": "G4-EQUALGROUPS:d5-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d5-A",
        "description": "Chose ₹ \\(128\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the ticket price only, \\(30 × 4 = 120\\), and added the fee once, \\(120 + 8 = 128\\), where every ticket has its own fee.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d5-C",
        "description": "Chose ₹ \\(120\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the cost of the \\(4\\) tickets, \\(30 × 4 = 120\\), and left out the booking fee.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-EQUALGROUPS:d5-D",
        "description": "Chose ₹ \\(38\\)",
        "rootCause": "Addition Instead of Multiplication for Equal Groups — Added the price and the fee for one ticket, \\(30 + 8 = 38\\), and gave that as the cost of all \\(4\\) tickets.",
        "remediation": "Equal groups (trays, tickets, rows of the same size) are multiplied: number of groups × size of one group."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "T",
    "question": "Ananya has ₹ \\(900\\). She buys a bag for ₹ \\(398\\) and a lunch box for ₹ \\(197\\). Estimate how much is left by rounding each price to the nearest hundred.",
    "options": [
      {
        "text": "₹ \\(700\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(700\\). Ignored the brackets, \\(900 − 400 = 500\\) and \\(500 + 200 = 700\\), so the lunch box was added instead of taken away.",
        "misconceptionId": "G4-BRACKETS:d6-A"
      },
      {
        "text": "₹ \\(305\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(305\\). Worked out the exact amount left, \\(398 + 197 = 595\\) and \\(900 − 595 = 305\\), when an estimate was asked.",
        "misconceptionId": "G4-ROUND:d6-B"
      },
      {
        "text": "₹ \\(500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(500\\). Took only the bag away, \\(900 − 400 = 500\\), and left the lunch box out.",
        "misconceptionId": "G4-INCOMPLETE:d6-C"
      },
      {
        "text": "₹ \\(300\\)",
        "correct": true,
        "feedback": "Correct. The prices round to \\(400\\) and \\(200\\), the bracket is \\((400 + 200) = 600\\), and \\(900 − 600 = 300\\) rupees."
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d6-A",
        "description": "Chose ₹ \\(700\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(900 − 400 = 500\\) and \\(500 + 200 = 700\\), so the lunch box was added instead of taken away.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-ROUND:d6-B",
        "description": "Chose ₹ \\(305\\)",
        "rootCause": "Rounding or Significant Figures Error — Worked out the exact amount left, \\(398 + 197 = 595\\) and \\(900 − 595 = 305\\), when an estimate was asked.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d6-C",
        "description": "Chose ₹ \\(500\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the bag away, \\(900 − 400 = 500\\), and left the lunch box out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "tier": "S",
    "question": "Imran works out \\(20 − 6 × 2\\) in a card game. Which operation does he do first?",
    "options": [
      {
        "text": "multiplying, \\(6 × 2\\)",
        "correct": true,
        "feedback": "Correct. With no brackets, multiplying comes before subtracting, so \\(6 × 2 = 12\\) is worked first and then \\(20 − 12 = 8\\)."
      },
      {
        "text": "subtracting, \\(20 − 6\\)",
        "correct": false,
        "feedback": "Chose subtracting, \\(20 − 6\\). Started at the left with the minus, \\(20 − 6 = 14\\), and then \\(14 × 2 = 28\\), working strictly left to right.",
        "misconceptionId": "G4-BRACKETS:d7-B"
      },
      {
        "text": "subtracting, \\(20 − 2\\)",
        "correct": false,
        "feedback": "Chose subtracting, \\(20 − 2\\). Paired the first number with the last, \\(20 − 2 = 18\\), and then took away \\(6\\) to get \\(12\\), skipping the multiplying.",
        "misconceptionId": "G4-OTHER:d7-C"
      },
      {
        "text": "adding, \\(20 + 6\\)",
        "correct": false,
        "feedback": "Chose adding, \\(20 + 6\\). Read the minus sign as a plus, \\(20 + 6 = 26\\), and then \\(26 × 2 = 52\\), which is not the calculation asked.",
        "misconceptionId": "G4-OTHER:d7-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d7-B",
        "description": "Chose subtracting, \\(20 − 6\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Started at the left with the minus, \\(20 − 6 = 14\\), and then \\(14 × 2 = 28\\), working strictly left to right.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-OTHER:d7-C",
        "description": "Chose subtracting, \\(20 − 2\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Paired the first number with the last, \\(20 − 2 = 18\\), and then took away \\(6\\) to get \\(12\\), skipping the multiplying.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d7-D",
        "description": "Chose adding, \\(20 + 6\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Read the minus sign as a plus, \\(20 + 6 = 26\\), and then \\(26 × 2 = 52\\), which is not the calculation asked.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "tier": "C",
    "question": "A wedding menu has one starter and one main. The caterer offers \\(3\\) starters and \\(4\\) mains. Ravi finds that \\(2\\) of the menus are sold out. How many menus can still be ordered?",
    "options": [
      {
        "text": "\\(12\\) menus",
        "correct": false,
        "feedback": "Chose \\(12\\) menus. Listed every starter with every main, \\(3 × 4 = 12\\), and forgot to take away the \\(2\\) sold-out menus.",
        "misconceptionId": "G4-STOPPED:d8-A"
      },
      {
        "text": "\\(14\\) menus",
        "correct": false,
        "feedback": "Chose \\(14\\) menus. Added the \\(2\\) sold-out menus instead of taking them away, \\(12 + 2 = 14\\).",
        "misconceptionId": "G4-WRONGOP:d8-B"
      },
      {
        "text": "\\(10\\) menus",
        "correct": true,
        "feedback": "Correct. Every starter goes with every main, \\(3 × 4 = 12\\), and \\(12 − 2 = 10\\) menus can still be ordered."
      },
      {
        "text": "\\(6\\) menus",
        "correct": false,
        "feedback": "Chose \\(6\\) menus. Took the \\(2\\) off the mains only, \\(3 × (4 − 2) = 6\\), but \\(2\\) menus are sold out and not \\(2\\) mains.",
        "misconceptionId": "G4-INCOMPLETE:d8-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d8-A",
        "description": "Chose \\(12\\) menus",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Listed every starter with every main, \\(3 × 4 = 12\\), and forgot to take away the \\(2\\) sold-out menus.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-WRONGOP:d8-B",
        "description": "Chose \\(14\\) menus",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) sold-out menus instead of taking them away, \\(12 + 2 = 14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d8-D",
        "description": "Chose \\(6\\) menus",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the \\(2\\) off the mains only, \\(3 × (4 − 2) = 6\\), but \\(2\\) menus are sold out and not \\(2\\) mains.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "tier": "S",
    "question": "Ravi writes \\(48 ÷ 6\\). Which story matches his sentence?",
    "options": [
      {
        "text": "Ravi has \\(6\\) baskets with \\(48\\) mangoes in each basket.",
        "correct": false,
        "feedback": "Chose the story with \\(6\\) baskets of \\(48\\) mangoes. Multiplied the baskets by the mangoes in each, \\(6 × 48 = 288\\), which is the sentence \\(6 × 48\\), not his.",
        "misconceptionId": "G4-STORY:d9-A"
      },
      {
        "text": "Ravi shares \\(48\\) mangoes equally among \\(6\\) children.",
        "correct": true,
        "feedback": "Correct. Sharing \\(48\\) mangoes equally among \\(6\\) children is \\(48 ÷ 6 = 8\\) mangoes each."
      },
      {
        "text": "Ravi has \\(48\\) mangoes and eats \\(6\\).",
        "correct": false,
        "feedback": "Chose the story that eats \\(6\\). Took the mangoes eaten away, \\(48 − 6 = 42\\), which is a take-away and not a sharing.",
        "misconceptionId": "G4-STORY:d9-C"
      },
      {
        "text": "Ravi has \\(48\\) mangoes and buys \\(6\\) more.",
        "correct": false,
        "feedback": "Chose the story that buys \\(6\\) more. Added the mangoes bought, \\(48 + 6 = 54\\), which is a sum and not a sharing.",
        "misconceptionId": "G4-STORY:d9-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STORY:d9-A",
        "description": "Chose Ravi has \\(6\\) baskets with \\(48\\) mangoes in each basket.",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Multiplied the baskets by the mangoes in each, \\(6 × 48 = 288\\), which is the sentence \\(6 × 48\\), not his.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      },
      {
        "misconceptionId": "G4-STORY:d9-C",
        "description": "Chose Ravi has \\(48\\) mangoes and eats \\(6\\).",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Took the mangoes eaten away, \\(48 − 6 = 42\\), which is a take-away and not a sharing.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      },
      {
        "misconceptionId": "G4-STORY:d9-D",
        "description": "Chose Ravi has \\(48\\) mangoes and buys \\(6\\) more.",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Added the mangoes bought, \\(48 + 6 = 54\\), which is a sum and not a sharing.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Checking",
    "tier": "T",
    "question": "Kabir sold \\(35\\) adult tickets and \\(25\\) child tickets at the fair. He rounds each number to the nearest ten and adds. What is his estimate?",
    "options": [
      {
        "text": "\\(70\\) tickets",
        "correct": true,
        "feedback": "Correct. \\(35\\) rounds up to \\(40\\) and \\(25\\) rounds up to \\(30\\), because a \\(5\\) in the ones place rounds up, so the estimate is \\(40 + 30 = 70\\)."
      },
      {
        "text": "\\(60\\) tickets",
        "correct": false,
        "feedback": "Chose \\(60\\) tickets. Added the exact numbers, \\(35 + 25 = 60\\), and gave the total as the estimate, but each number must be rounded first.",
        "misconceptionId": "G4-ESTIMATE:d10-B"
      },
      {
        "text": "\\(50\\) tickets",
        "correct": false,
        "feedback": "Chose \\(50\\) tickets. Rounded \\(35\\) down to \\(30\\) and \\(25\\) down to \\(20\\), but a number ending in \\(5\\) is halfway and rounds up, so the estimate is \\(40 + 30\\).",
        "misconceptionId": "G4-ROUND:d10-C"
      },
      {
        "text": "\\(40\\) tickets",
        "correct": false,
        "feedback": "Chose \\(40\\) tickets. Rounded only \\(35\\) to \\(40\\) and left out the second number, so the estimate has just one part.",
        "misconceptionId": "G4-ROUND:d10-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ESTIMATE:d10-B",
        "description": "Chose \\(60\\) tickets",
        "rootCause": "Estimate and Exact Answer Mixed Up — Added the exact numbers, \\(35 + 25 = 60\\), and gave the total as the estimate, but each number must be rounded first.",
        "remediation": "An estimate rounds every number first and gives the size; an exact answer uses the numbers as given."
      },
      {
        "misconceptionId": "G4-ROUND:d10-C",
        "description": "Chose \\(50\\) tickets",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(35\\) down to \\(30\\) and \\(25\\) down to \\(20\\), but a number ending in \\(5\\) is halfway and rounds up, so the estimate is \\(40 + 30\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d10-D",
        "description": "Chose \\(40\\) tickets",
        "rootCause": "Rounding or Significant Figures Error — Rounded only \\(35\\) to \\(40\\) and left out the second number, so the estimate has just one part.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "tier": "C",
    "question": "Meera's tailor bill is ₹ \\(350\\), and her mother has already paid ₹ \\(120\\) of it. Meera pays the rest with a ₹ \\(500\\) note. How much change does she get?",
    "options": [
      {
        "text": "₹ \\(150\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(150\\). Took the whole bill from the note, \\(500 − 350 = 150\\), and did not allow for the ₹ \\(120\\) already paid.",
        "misconceptionId": "G4-OTHER:d11-A"
      },
      {
        "text": "₹ \\(230\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(230\\). Found the rest of the bill, \\(350 − 120 = 230\\), and gave it as the change instead of taking it from the ₹ \\(500\\) note.",
        "misconceptionId": "G4-WRONGOP:d11-B"
      },
      {
        "text": "₹ \\(30\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(30\\). Took the whole bill from the note, \\(500 − 350 = 150\\), and then took the ₹ \\(120\\) away again, \\(150 − 120 = 30\\), so the ₹ \\(120\\) was spent twice.",
        "misconceptionId": "G4-DOUBLE:d11-C"
      },
      {
        "text": "₹ \\(270\\)",
        "correct": true,
        "feedback": "Correct. The rest of the bill is \\(350 − 120 = 230\\), so the change is \\(500 − 230 = 270\\) rupees."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d11-A",
        "description": "Chose ₹ \\(150\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the whole bill from the note, \\(500 − 350 = 150\\), and did not allow for the ₹ \\(120\\) already paid.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-WRONGOP:d11-B",
        "description": "Chose ₹ \\(230\\)",
        "rootCause": "Wrong Operation Substituted — Found the rest of the bill, \\(350 − 120 = 230\\), and gave it as the change instead of taking it from the ₹ \\(500\\) note.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-DOUBLE:d11-C",
        "description": "Chose ₹ \\(30\\)",
        "rootCause": "Number Counted Twice or Left Out — Took the whole bill from the note, \\(500 − 350 = 150\\), and then took the ₹ \\(120\\) away again, \\(150 − 120 = 30\\), so the ₹ \\(120\\) was spent twice.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Sana buys \\(12\\) kilograms of onions and \\(8\\) kilograms of tomatoes for ₹ \\(600\\) in all. Every kilogram costs the same. What do \\(7\\) kilograms cost?",
    "options": [
      {
        "text": "₹ \\(240\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(240\\). Found the cost of a kilogram, \\(600 ÷ 20 = 30\\), but multiplied by \\(8\\) kilograms, \\(30 × 8 = 240\\), instead of \\(7\\).",
        "misconceptionId": "G4-WRONGOP:d12-A"
      },
      {
        "text": "₹ \\(406\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(406\\). Ignored the brackets, \\(600 ÷ 12 = 50\\) and \\(50 + 8 = 58\\), then multiplied by \\(7\\), \\(58 × 7 = 406\\).",
        "misconceptionId": "G4-BRACKETS:d12-B"
      },
      {
        "text": "₹ \\(210\\)",
        "correct": true,
        "feedback": "Correct. All the kilograms first, \\((12 + 8) = 20\\), then \\(600 ÷ 20 = 30\\) rupees a kilogram, and \\(30 × 7 = 210\\) rupees."
      },
      {
        "text": "₹ \\(350\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(350\\). Shared the money over the onions only, \\(600 ÷ 12 = 50\\), and \\(50 × 7 = 350\\), leaving out the tomatoes.",
        "misconceptionId": "G4-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Length, mass and capacity, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d12-A",
        "description": "Chose ₹ \\(240\\)",
        "rootCause": "Wrong Operation Substituted — Found the cost of a kilogram, \\(600 ÷ 20 = 30\\), but multiplied by \\(8\\) kilograms, \\(30 × 8 = 240\\), instead of \\(7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-BRACKETS:d12-B",
        "description": "Chose ₹ \\(406\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(600 ÷ 12 = 50\\) and \\(50 + 8 = 58\\), then multiplied by \\(7\\), \\(58 × 7 = 406\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d12-D",
        "description": "Chose ₹ \\(350\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared the money over the onions only, \\(600 ÷ 12 = 50\\), and \\(50 × 7 = 350\\), leaving out the tomatoes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "tier": "H",
    "question": "Ishaan works out \\(8 + (9 − 4) × 6\\) for the runs on a scoreboard and writes \\(78\\). What is the right answer?",
    "options": [
      {
        "text": "\\(78\\) runs",
        "correct": false,
        "feedback": "Chose \\(78\\) runs. Worked the bracket, \\(9 − 4 = 5\\), and then went from the left, \\(8 + 5 = 13\\) and \\(13 × 6 = 78\\), so the adding came before the multiplying.",
        "misconceptionId": "G4-BRACKETS:d13-A"
      },
      {
        "text": "\\(30\\) runs",
        "correct": false,
        "feedback": "Chose \\(30\\) runs. Worked the bracket and multiplied, \\(5 × 6 = 30\\), and then never added the \\(8\\).",
        "misconceptionId": "G4-BRACKETS:d13-B"
      },
      {
        "text": "\\(38\\) runs",
        "correct": true,
        "feedback": "Correct. Bracket first: \\(9 − 4 = 5\\); then multiply, \\(5 × 6 = 30\\); then add, \\(8 + 30 = 38\\)."
      },
      {
        "text": "\\(19\\) runs",
        "correct": false,
        "feedback": "Chose \\(19\\) runs. Worked the bracket, \\(9 − 4 = 5\\), but then added the \\(6\\) in place of multiplying, \\(8 + 5 + 6 = 19\\).",
        "misconceptionId": "G4-BRACKETS:d13-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d13-A",
        "description": "Chose \\(78\\) runs",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(9 − 4 = 5\\), and then went from the left, \\(8 + 5 = 13\\) and \\(13 × 6 = 78\\), so the adding came before the multiplying.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d13-B",
        "description": "Chose \\(30\\) runs",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket and multiplied, \\(5 × 6 = 30\\), and then never added the \\(8\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d13-D",
        "description": "Chose \\(19\\) runs",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(9 − 4 = 5\\), but then added the \\(6\\) in place of multiplying, \\(8 + 5 + 6 = 19\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "tier": "T",
    "question": "Kabir thinks of a library card number, adds \\(6\\) and doubles the result. He gets \\(40\\). Ananya's plan to find his number is to take \\(6\\) from \\(40\\) and then halve. Is her plan right, and why?",
    "options": [
      {
        "text": "No, the last step is undone first: halve \\(40\\) to get \\(20\\), then take away \\(6\\)",
        "correct": true,
        "feedback": "Correct. The last step was doubling, so undo it first, \\(40 ÷ 2 = 20\\), and then undo the adding, \\(20 − 6 = 14\\)."
      },
      {
        "text": "Yes, the bracket \\((40 − 6)\\) gives \\(34\\), a whole number",
        "correct": false,
        "feedback": "Chose Yes with \\(34\\). Worked the bracket, \\(40 − 6 = 34\\), and judged the plan by that value without checking the halving.",
        "misconceptionId": "G4-BRACKETS:d14-B"
      },
      {
        "text": "Yes, the plan follows the steps in order: \\((40 − 6) ÷ 2 = 17\\)",
        "correct": false,
        "feedback": "Chose Yes with \\(17\\). Undid the steps in the same order they were done, \\(40 − 6 = 34\\) and \\(34 ÷ 2 = 17\\), instead of the reverse order.",
        "misconceptionId": "G4-WRONGOP:d14-C"
      },
      {
        "text": "No, the \\(6\\) must be added: \\(40 + 6 = 46\\), and then \\(46 ÷ 2 = 23\\)",
        "correct": false,
        "feedback": "Chose No with \\(23\\). Added \\(6\\) where it must be taken away, \\(40 + 6 = 46\\), and then halved, \\(46 ÷ 2 = 23\\).",
        "misconceptionId": "G4-OTHER:d14-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d14-B",
        "description": "Chose Yes, the bracket \\((40 − 6)\\) gives \\(34\\), a whole number",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(40 − 6 = 34\\), and judged the plan by that value without checking the halving.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-WRONGOP:d14-C",
        "description": "Chose Yes, the plan follows the steps in order: \\((40 − 6) ÷ 2 = 17\\)",
        "rootCause": "Wrong Operation Substituted — Undid the steps in the same order they were done, \\(40 − 6 = 34\\) and \\(34 ÷ 2 = 17\\), instead of the reverse order.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:d14-D",
        "description": "Chose No, the \\(6\\) must be added: \\(40 + 6 = 46\\), and then \\(46 ÷ 2 = 23\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(6\\) where it must be taken away, \\(40 + 6 = 46\\), and then halved, \\(46 ÷ 2 = 23\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "tier": "C",
    "question": "Aarav's cricket club has \\(168\\) balls packed in boxes of \\(6\\) balls. He takes \\(9\\) boxes for the nets. How many boxes are left?",
    "options": [
      {
        "text": "\\(37\\) boxes",
        "correct": false,
        "feedback": "Chose \\(37\\) boxes. Found \\(168 ÷ 6 = 28\\) boxes and then added the boxes taken, \\(28 + 9 = 37\\), where they should be taken away.",
        "misconceptionId": "G4-JOINTAKE:d15-A"
      },
      {
        "text": "\\(22\\) boxes",
        "correct": false,
        "feedback": "Chose \\(22\\) boxes. Found \\(168 ÷ 6 = 28\\) boxes and then took \\(6\\) away, \\(28 − 6 = 22\\), using the balls in a box as the boxes taken.",
        "misconceptionId": "G4-OTHER:d15-B"
      },
      {
        "text": "\\(159\\) boxes",
        "correct": false,
        "feedback": "Chose \\(159\\) boxes. Took the \\(9\\) boxes away from the \\(168\\) balls, \\(168 − 9 = 159\\), mixing balls with boxes.",
        "misconceptionId": "G4-OTHER:d15-C"
      },
      {
        "text": "\\(19\\) boxes",
        "correct": true,
        "feedback": "Correct. The balls make \\(168 ÷ 6 = 28\\) boxes, and \\(28 − 9 = 19\\) boxes are left."
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:d15-A",
        "description": "Chose \\(37\\) boxes",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Found \\(168 ÷ 6 = 28\\) boxes and then added the boxes taken, \\(28 + 9 = 37\\), where they should be taken away.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-OTHER:d15-B",
        "description": "Chose \\(22\\) boxes",
        "rootCause": "Not Yet Grouped (Grade 4) — Found \\(168 ÷ 6 = 28\\) boxes and then took \\(6\\) away, \\(28 − 6 = 22\\), using the balls in a box as the boxes taken.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d15-C",
        "description": "Chose \\(159\\) boxes",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the \\(9\\) boxes away from the \\(168\\) balls, \\(168 − 9 = 159\\), mixing balls with boxes.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Checking",
    "tier": "S",
    "question": "Ananya finds the bus fare for two rides as \\(28 + 18\\) = ₹ \\(46\\). Her friend swaps the numbers and works \\(18 + 28\\). What total does her friend get?",
    "options": [
      {
        "text": "₹ \\(10\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(10\\). Subtracted \\(18\\) from \\(28\\), \\(28 − 18 = 10\\), but the friend adds the two fares in the other order.",
        "misconceptionId": "G4-WRONGOP:d16-A"
      },
      {
        "text": "₹ \\(46\\)",
        "correct": true,
        "feedback": "Correct. Swapping the numbers in an addition does not change the total, so \\(18 + 28 = 46\\)."
      },
      {
        "text": "₹ \\(36\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(36\\). Used \\(18\\) twice, so \\(18 + 18 = 36\\) and the \\(28\\) was left out of the swapped sum.",
        "misconceptionId": "G4-INCOMPLETE:d16-C"
      },
      {
        "text": "₹ \\(64\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(64\\). Turned the digits of \\(46\\) around to make \\(64\\), treating a swap of the numbers as a swap of the digits of the answer.",
        "misconceptionId": "G4-OTHER:d16-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d16-A",
        "description": "Chose ₹ \\(10\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(18\\) from \\(28\\), \\(28 − 18 = 10\\), but the friend adds the two fares in the other order.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d16-C",
        "description": "Chose ₹ \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used \\(18\\) twice, so \\(18 + 18 = 36\\) and the \\(28\\) was left out of the swapped sum.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d16-D",
        "description": "Chose ₹ \\(64\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Turned the digits of \\(46\\) around to make \\(64\\), treating a swap of the numbers as a swap of the digits of the answer.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "tier": "H",
    "question": "Dev compares two wedding caterers for \\(25\\) guests. Plan A charges ₹ \\(200\\) a plate. Plan B charges ₹ \\(180\\) a plate and ₹ \\(640\\) for a tent. Which plan costs less, and by how much?",
    "options": [
      {
        "text": "Plan A, by ₹ \\(140\\)",
        "correct": true,
        "feedback": "Correct. Plan A costs \\(25 × 200 = 5\\),\\(000\\) and Plan B costs \\(25 × 180 = 4\\),\\(500\\) plus \\(640\\), which is \\(5\\),\\(140\\), so Plan A is cheaper by \\(5\\),\\(140 − 5\\),\\(000 = 140\\) rupees."
      },
      {
        "text": "Plan B, by ₹ \\(20\\)",
        "correct": false,
        "feedback": "Chose Plan B, by ₹ \\(20\\). Compared the price of one plate in each plan, \\(200 − 180 = 20\\), and forgot to multiply by the guests and add the tent.",
        "misconceptionId": "G4-COMPARE:d17-B"
      },
      {
        "text": "Plan B, by ₹ \\(140\\)",
        "correct": false,
        "feedback": "Chose Plan B, by ₹ \\(140\\). Found both costs, \\(5\\),\\(000\\) and \\(4\\),\\(500 + 640 = 5\\),\\(140\\), but named the larger cost as the one that costs less.",
        "misconceptionId": "G4-COMPARE:d17-C"
      },
      {
        "text": "Plan B, by ₹ \\(500\\)",
        "correct": false,
        "feedback": "Chose Plan B, by ₹ \\(500\\). Found the plates only, \\(25 × 200 = 5\\),\\(000\\) and \\(25 × 180 = 4\\),\\(500\\), and left out the ₹ \\(640\\) for the tent.",
        "misconceptionId": "G4-INCOMPLETE:d17-D"
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d17-B",
        "description": "Chose Plan B, by ₹ \\(20\\)",
        "rootCause": "Values Not Actually Compared — Compared the price of one plate in each plan, \\(200 − 180 = 20\\), and forgot to multiply by the guests and add the tent.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-COMPARE:d17-C",
        "description": "Chose Plan B, by ₹ \\(140\\)",
        "rootCause": "Values Not Actually Compared — Found both costs, \\(5\\),\\(000\\) and \\(4\\),\\(500 + 640 = 5\\),\\(140\\), but named the larger cost as the one that costs less.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d17-D",
        "description": "Chose Plan B, by ₹ \\(500\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the plates only, \\(25 × 200 = 5\\),\\(000\\) and \\(25 × 180 = 4\\),\\(500\\), and left out the ₹ \\(640\\) for the tent.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Tara has ₹ \\(900\\) for a trip. She buys a bag for ₹ \\(450\\) and a raincoat for ₹ \\(270\\). She says half of the money left is ₹ \\(360\\). Is she right, and why?",
    "options": [
      {
        "text": "Yes, because \\(900 − 450 = 450\\), \\(450 + 270 = 720\\), and half of \\(720\\) is ₹ \\(360\\).",
        "correct": false,
        "feedback": "Chose Yes. Ignored the brackets, \\(900 − 450 = 450\\) and \\(450 + 270 = 720\\), so the raincoat was added instead of taken away, and half of \\(720\\) is \\(360\\).",
        "misconceptionId": "G4-BRACKETS:d18-A"
      },
      {
        "text": "No, because \\(900 − 450 = 450\\) is left, and half of \\(450\\) is ₹ \\(225\\).",
        "correct": false,
        "feedback": "Chose No with ₹ \\(225\\). Took only the bag away, \\(900 − 450 = 450\\), and halved that, \\(450 ÷ 2 = 225\\), leaving the raincoat out.",
        "misconceptionId": "G4-INCOMPLETE:d18-B"
      },
      {
        "text": "No, because \\((450 + 270) = 720\\), \\(900 − 720 = 180\\) is left, and half of \\(180\\) is ₹ \\(90\\).",
        "correct": true,
        "feedback": "Correct. She spent \\((450 + 270) = 720\\), so \\(900 − 720 = 180\\) is left, and half of \\(180\\) is \\(90\\) rupees, not \\(360\\)."
      },
      {
        "text": "No, because \\((450 + 270) = 720\\), and \\(900 − 720 = 180\\) is the half she should say.",
        "correct": false,
        "feedback": "Chose No with ₹ \\(180\\). Worked the money left, \\(900 − 720 = 180\\), and stopped there without halving it.",
        "misconceptionId": "G4-STOPPED:d18-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d18-A",
        "description": "Chose Yes, because \\(900 − 450 = 450\\), \\(450 + 270 = 720\\), and half of \\(720\\) is ₹ \\(360\\).",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(900 − 450 = 450\\) and \\(450 + 270 = 720\\), so the raincoat was added instead of taken away, and half of \\(720\\) is \\(360\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d18-B",
        "description": "Chose No, because \\(900 − 450 = 450\\) is left, and half of \\(450\\) is ₹ \\(225\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the bag away, \\(900 − 450 = 450\\), and halved that, \\(450 ÷ 2 = 225\\), leaving the raincoat out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-STOPPED:d18-D",
        "description": "Chose No, because \\((450 + 270) = 720\\), and \\(900 − 720 = 180\\) is the half she should say.",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Worked the money left, \\(900 − 720 = 180\\), and stopped there without halving it.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "tier": "S",
    "question": "Ishaan's school serves a feast on annual day to \\(38\\) guests. Each plate costs ₹ \\(250\\). What is the total cost of the plates?",
    "options": [
      {
        "text": "₹ \\(7\\),\\(500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(7\\),\\(500\\). Multiplied only the \\(3\\) tens of \\(38\\), \\(30 × 250 = 7\\),\\(500\\), and left out the \\(8\\) ones.",
        "misconceptionId": "G4-INCOMPLETE:d19-A"
      },
      {
        "text": "₹ \\(950\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(950\\). Multiplied by \\(25\\) instead of \\(250\\), \\(38 × 25 = 950\\), and so lost the zero of the plate price.",
        "misconceptionId": "G4-WRONGOP:d19-B"
      },
      {
        "text": "₹ \\(288\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(288\\). Added the number of guests and the price of a plate, \\(38 + 250 = 288\\), where the cost is found by multiplying.",
        "misconceptionId": "G4-EQUALGROUPS:d19-C"
      },
      {
        "text": "₹ \\(9\\),\\(500\\)",
        "correct": true,
        "feedback": "Correct. Splitting \\(38\\) into \\(30\\) and \\(8\\) gives \\(30 × 250 = 7\\),\\(500\\) and \\(8 × 250 = 2\\),\\(000\\), so \\(7\\),\\(500 + 2\\),\\(000 = 9\\),\\(500\\) rupees."
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d19-A",
        "description": "Chose ₹ \\(7\\),\\(500\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(3\\) tens of \\(38\\), \\(30 × 250 = 7\\),\\(500\\), and left out the \\(8\\) ones.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:d19-B",
        "description": "Chose ₹ \\(950\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(25\\) instead of \\(250\\), \\(38 × 25 = 950\\), and so lost the zero of the plate price.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-EQUALGROUPS:d19-C",
        "description": "Chose ₹ \\(288\\)",
        "rootCause": "Addition Instead of Multiplication for Equal Groups — Added the number of guests and the price of a plate, \\(38 + 250 = 288\\), where the cost is found by multiplying.",
        "remediation": "Equal groups (trays, tickets, rows of the same size) are multiplied: number of groups × size of one group."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "tier": "H",
    "question": "Kabir and Diya scored \\(78\\) points together at sports day. Diya scored \\(14\\) more points than Kabir. Each point wins ₹ \\(5\\). How much does Diya win?",
    "options": [
      {
        "text": "₹ \\(160\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(160\\). Found Kabir's points instead of Diya's, \\((78 − 14) ÷ 2 = 32\\), and then \\(32 × 5 = 160\\).",
        "misconceptionId": "G4-WRONGOP:d20-A"
      },
      {
        "text": "₹ \\(230\\)",
        "correct": true,
        "feedback": "Correct. Kabir has \\((78 − 14) ÷ 2 = 32\\) points, Diya has \\(32 + 14 = 46\\) points, and \\(46 × 5 = 230\\) rupees."
      },
      {
        "text": "₹ \\(265\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(265\\). Halved \\(78\\) first, \\(78 ÷ 2 = 39\\), and then added the \\(14\\), \\(39 + 14 = 53\\), so \\(53 × 5 = 265\\), though the \\(14\\) comes off before halving.",
        "misconceptionId": "G4-STOPPED:d20-C"
      },
      {
        "text": "₹ \\(390\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(390\\). Paid for all \\(78\\) points, \\(78 × 5 = 390\\), instead of only Diya's points.",
        "misconceptionId": "G4-INCOMPLETE:d20-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d20-A",
        "description": "Chose ₹ \\(160\\)",
        "rootCause": "Wrong Operation Substituted — Found Kabir's points instead of Diya's, \\((78 − 14) ÷ 2 = 32\\), and then \\(32 × 5 = 160\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STOPPED:d20-C",
        "description": "Chose ₹ \\(265\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Halved \\(78\\) first, \\(78 ÷ 2 = 39\\), and then added the \\(14\\), \\(39 + 14 = 53\\), so \\(53 × 5 = 265\\), though the \\(14\\) comes off before halving.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d20-D",
        "description": "Chose ₹ \\(390\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paid for all \\(78\\) points, \\(78 × 5 = 390\\), instead of only Diya's points.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Asha compares two shops for \\(8\\) kilograms of rice. Shop P charges ₹ \\(62\\) a kilogram plus ₹ \\(30\\) for delivery. Shop Q charges ₹ \\(64\\) a kilogram with free delivery. Which shop costs less, and by how much?",
    "options": [
      {
        "text": "Shop P, by ₹ \\(16\\)",
        "correct": false,
        "feedback": "Chose Shop P, by ₹ \\(16\\). Found the rice only, \\(8 × 62 = 496\\) and \\(8 × 64 = 512\\), and left out the ₹ \\(30\\) delivery of Shop P.",
        "misconceptionId": "G4-INCOMPLETE:r1-A"
      },
      {
        "text": "Shop P, by ₹ \\(46\\)",
        "correct": false,
        "feedback": "Chose Shop P, by ₹ \\(46\\). Took the delivery away from Shop P, \\(496 − 30 = 466\\), instead of adding it, and then \\(512 − 466 = 46\\).",
        "misconceptionId": "G4-OPSWAP:r1-B"
      },
      {
        "text": "Shop Q, by ₹ \\(14\\)",
        "correct": true,
        "feedback": "Correct. Shop P costs \\(8 × 62 = 496\\) plus \\(30\\), which is \\(526\\), and Shop Q costs \\(8 × 64 = 512\\), so Shop Q is cheaper by \\(526 − 512 = 14\\) rupees."
      },
      {
        "text": "Shop Q, by ₹ \\(224\\)",
        "correct": false,
        "feedback": "Chose Shop Q, by ₹ \\(224\\). Multiplied the delivery by the \\(8\\) kilograms, \\(30 × 8 = 240\\), so Shop P came to \\(496 + 240 = 736\\) and \\(736 − 512 = 224\\).",
        "misconceptionId": "G4-OTHER:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the cost of two plans and the difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r1-A",
        "description": "Chose Shop P, by ₹ \\(16\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the rice only, \\(8 × 62 = 496\\) and \\(8 × 64 = 512\\), and left out the ₹ \\(30\\) delivery of Shop P.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:r1-B",
        "description": "Chose Shop P, by ₹ \\(46\\)",
        "rootCause": "Wrong Operation Substituted — Took the delivery away from Shop P, \\(496 − 30 = 466\\), instead of adding it, and then \\(512 − 466 = 46\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:r1-D",
        "description": "Chose Shop Q, by ₹ \\(224\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the delivery by the \\(8\\) kilograms, \\(30 × 8 = 240\\), so Shop P came to \\(496 + 240 = 736\\) and \\(736 − 512 = 224\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Sneha's uncle has \\(200\\) kilograms of onions. He sells \\(48\\) kilograms in the morning and \\(36\\) kilograms in the afternoon. Sneha says a quarter of the onions left is \\(47\\) kilograms. Is she right, and why?",
    "options": [
      {
        "text": "Yes, because \\(200 − 48 = 152\\), \\(152 + 36 = 188\\), and a quarter of \\(188\\) is \\(47\\) kilograms.",
        "correct": false,
        "feedback": "Chose Yes. Ignored the brackets, \\(200 − 48 = 152\\) and \\(152 + 36 = 188\\), so the afternoon sales were added instead of taken away, and \\(188 ÷ 4 = 47\\).",
        "misconceptionId": "G4-BRACKETS:r2-A"
      },
      {
        "text": "No, because \\((48 + 36) = 84\\) are sold, and a quarter of \\(84\\) is \\(21\\) kilograms.",
        "correct": false,
        "feedback": "Chose No with \\(21\\) kilograms. Took a quarter of the onions sold, \\(84 ÷ 4 = 21\\), instead of a quarter of the onions left.",
        "misconceptionId": "G4-WRONGOP:r2-B"
      },
      {
        "text": "No, because \\((48 + 36) = 84\\), \\(200 − 84 = 116\\) are left, and half of \\(116\\) is \\(58\\) kilograms.",
        "correct": false,
        "feedback": "Chose No with \\(58\\) kilograms. Divided the \\(116\\) kilograms left by \\(2\\), \\(116 ÷ 2 = 58\\), which is a half and not a quarter.",
        "misconceptionId": "G4-OTHER:r2-C"
      },
      {
        "text": "No, because \\((48 + 36) = 84\\), \\(200 − 84 = 116\\) are left, and a quarter of \\(116\\) is \\(29\\) kilograms.",
        "correct": true,
        "feedback": "Correct. He sold \\((48 + 36) = 84\\), so \\(200 − 84 = 116\\) are left, and \\(116 ÷ 4 = 29\\) kilograms, not \\(47\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the money left after a bracket and then taking a fraction of it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:r2-A",
        "description": "Chose Yes, because \\(200 − 48 = 152\\), \\(152 + 36 = 188\\), and a quarter of \\(188\\) is \\(47\\) kilograms.",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(200 − 48 = 152\\) and \\(152 + 36 = 188\\), so the afternoon sales were added instead of taken away, and \\(188 ÷ 4 = 47\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-WRONGOP:r2-B",
        "description": "Chose No, because \\((48 + 36) = 84\\) are sold, and a quarter of \\(84\\) is \\(21\\) kilograms.",
        "rootCause": "Wrong Operation Substituted — Took a quarter of the onions sold, \\(84 ÷ 4 = 21\\), instead of a quarter of the onions left.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:r2-C",
        "description": "Chose No, because \\((48 + 36) = 84\\), \\(200 − 84 = 116\\) are left, and half of \\(116\\) is \\(58\\) kilograms.",
        "rootCause": "Not Yet Grouped (Grade 4) — Divided the \\(116\\) kilograms left by \\(2\\), \\(116 ÷ 2 = 58\\), which is a half and not a quarter.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Asha's school library buys \\(24\\) books at ₹ \\(135\\) each. What is the total cost of the books?",
    "options": [
      {
        "text": "₹ \\(3\\),\\(240\\)",
        "correct": true,
        "feedback": "Correct. Splitting \\(24\\) into \\(20\\) and \\(4\\) gives \\(20 × 135 = 2\\),\\(700\\) and \\(4 × 135 = 540\\), so \\(2\\),\\(700 + 540 = 3\\),\\(240\\) rupees."
      },
      {
        "text": "₹ \\(2\\),\\(700\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\),\\(700\\). Found \\(20 × 135 = 2\\),\\(700\\) and stopped there, so the \\(4\\) ones of \\(24\\) were never multiplied.",
        "misconceptionId": "G4-STOPPED:r3-B"
      },
      {
        "text": "₹ \\(540\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(540\\). Multiplied only the \\(4\\) ones, \\(4 × 135 = 540\\), and gave that as the total cost.",
        "misconceptionId": "G4-INCOMPLETE:r3-C"
      },
      {
        "text": "₹ \\(810\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(810\\). Treated the \\(2\\) tens as \\(2\\) ones, \\(2 × 135 = 270\\), and then added \\(4 × 135 = 540\\), so the tens part came out ten times too small.",
        "misconceptionId": "G4-WRONGOP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying the number of guests by the price of a plate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r3-B",
        "description": "Chose ₹ \\(2\\),\\(700\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found \\(20 × 135 = 2\\),\\(700\\) and stopped there, so the \\(4\\) ones of \\(24\\) were never multiplied.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r3-C",
        "description": "Chose ₹ \\(540\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(4\\) ones, \\(4 × 135 = 540\\), and gave that as the total cost.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:r3-D",
        "description": "Chose ₹ \\(810\\)",
        "rootCause": "Wrong Operation Substituted — Treated the \\(2\\) tens as \\(2\\) ones, \\(2 × 135 = 270\\), and then added \\(4 × 135 = 540\\), so the tens part came out ten times too small.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "A pen costs ₹ \\(9\\). Dev buys \\(6\\) pens on Monday and \\(8\\) pens on Friday. Which sentence finds what he pays in all?",
    "options": [
      {
        "text": "\\(9 × 6 + 8\\)",
        "correct": false,
        "feedback": "Chose \\(9 × 6 + 8\\). Priced Monday's pens only, \\(9 × 6 = 54\\), and then added Friday's \\(8\\) pens as if they were rupees.",
        "misconceptionId": "G4-INCOMPLETE:r4-A"
      },
      {
        "text": "\\(9 × (6 + 8)\\)",
        "correct": true,
        "feedback": "Correct. All the pens first, \\((6 + 8) = 14\\) pens, and then \\(9 × (6 + 8) = 126\\) rupees."
      },
      {
        "text": "\\(9 + 6 × 8\\)",
        "correct": false,
        "feedback": "Chose \\(9 + 6 × 8\\). Multiplied the two days of pens, \\(6 × 8 = 48\\), and added the price after it, \\(9 + 48 = 57\\).",
        "misconceptionId": "G4-OTHER:r4-C"
      },
      {
        "text": "\\((9 + 6) × 8\\)",
        "correct": false,
        "feedback": "Chose \\((9 + 6) × 8\\). Added the price to Monday's pens, \\((9 + 6) = 15\\), and multiplied by Friday's \\(8\\) pens, \\(15 × 8 = 120\\).",
        "misconceptionId": "G4-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the number sentence with brackets for trays in the morning and in the evening.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r4-A",
        "description": "Chose \\(9 × 6 + 8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Priced Monday's pens only, \\(9 × 6 = 54\\), and then added Friday's \\(8\\) pens as if they were rupees.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:r4-C",
        "description": "Chose \\(9 + 6 × 8\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the two days of pens, \\(6 × 8 = 48\\), and added the price after it, \\(9 + 48 = 57\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:r4-D",
        "description": "Chose \\((9 + 6) × 8\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the price to Monday's pens, \\((9 + 6) = 15\\), and multiplied by Friday's \\(8\\) pens, \\(15 × 8 = 120\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Raju has \\(7\\) sacks of \\(29\\) kilograms of wheat and buys \\(14\\) kilograms more. Without working it out exactly, which answer for the kilograms in all is too big to be sensible?",
    "options": [
      {
        "text": "\\(214\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(214\\) kilograms. Multiplied \\(7\\) by the \\(14\\) kilograms bought, \\(7 × 14 = 98\\), and found \\(214\\) far above it; the sacks hold \\(29\\) kilograms each, so the estimate is \\(7 × 30 = 210\\).",
        "misconceptionId": "G4-ROUND:r5-A"
      },
      {
        "text": "\\(217\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(217\\) kilograms. Took the estimate \\(210 + 14 = 224\\) as the exact answer, so \\(217\\) looked wrong; an estimate only shows the size, and \\(217\\) is below \\(224\\), so it is a sensible answer.",
        "misconceptionId": "G4-ESTIMATE:r5-B"
      },
      {
        "text": "\\(221\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(221\\) kilograms. Rounded \\(29\\) down to \\(20\\), so \\(7 × 20 = 140\\) and \\(140 + 14 = 154\\), which made \\(221\\) look too big; rounding \\(29\\) up to \\(30\\) gives \\(210 + 14 = 224\\).",
        "misconceptionId": "G4-ROUND:r5-C"
      },
      {
        "text": "\\(238\\) kilograms",
        "correct": true,
        "feedback": "Correct. \\(29\\) rounds up to \\(30\\), so \\(7 × 30 = 210\\) and \\(210 + 14 = 224\\), and the sacks hold less than that, so \\(238\\) is too big to be sensible."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the answer that cannot be right by estimating.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r5-A",
        "description": "Chose \\(214\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(7\\) by the \\(14\\) kilograms bought, \\(7 × 14 = 98\\), and found \\(214\\) far above it; the sacks hold \\(29\\) kilograms each, so the estimate is \\(7 × 30 = 210\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ESTIMATE:r5-B",
        "description": "Chose \\(217\\) kilograms",
        "rootCause": "Estimate and Exact Answer Mixed Up — Took the estimate \\(210 + 14 = 224\\) as the exact answer, so \\(217\\) looked wrong; an estimate only shows the size, and \\(217\\) is below \\(224\\), so it is a sensible answer.",
        "remediation": "An estimate rounds every number first and gives the size; an exact answer uses the numbers as given."
      },
      {
        "misconceptionId": "G4-ROUND:r5-C",
        "description": "Chose \\(221\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(29\\) down to \\(20\\), so \\(7 × 20 = 140\\) and \\(140 + 14 = 154\\), which made \\(221\\) look too big; rounding \\(29\\) up to \\(30\\) gives \\(210 + 14 = 224\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A builder's lorry can carry \\(3\\),\\(000\\) kilograms. Kabir loads \\(1\\),\\(720\\) kilograms of sand and then unloads \\(1\\),\\(108\\) kilograms. Rounding each load to the nearest hundred, estimate how much more the lorry can carry.",
    "options": [
      {
        "text": "\\(200\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(200\\) kilograms. Ignored the brackets, \\(3\\),\\(000 − 1\\),\\(700 = 1\\),\\(300\\) and \\(1\\),\\(300 − 1\\),\\(100 = 200\\), so the unloaded sand was taken away twice.",
        "misconceptionId": "G4-BRACKETS:r6-A"
      },
      {
        "text": "\\(2\\),\\(400\\) kilograms",
        "correct": true,
        "feedback": "Correct. The loads round to \\(1\\),\\(700\\) and \\(1\\),\\(100\\), the bracket is (\\(1\\),\\(700 − 1\\),\\(100\\)) = \\(600\\), and \\(3\\),\\(000 − 600 = 2\\),\\(400\\) kilograms."
      },
      {
        "text": "\\(2\\),\\(000\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2\\),\\(000\\) kilograms. Rounded to the nearest thousand, (\\(2\\),\\(000 − 1\\),\\(000\\)) = \\(1\\),\\(000\\), and \\(3\\),\\(000 − 1\\),\\(000 = 2\\),\\(000\\).",
        "misconceptionId": "G4-ROUND:r6-C"
      },
      {
        "text": "\\(600\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(600\\) kilograms. Worked the bracket, (\\(1\\),\\(700 − 1\\),\\(100\\)) = \\(600\\), which is the sand still on the lorry, and stopped before the \\(3\\),\\(000\\).",
        "misconceptionId": "G4-BRACKETS:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating with rounding to the nearest hundred and a bracket that is not at the front.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:r6-A",
        "description": "Chose \\(200\\) kilograms",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(3\\),\\(000 − 1\\),\\(700 = 1\\),\\(300\\) and \\(1\\),\\(300 − 1\\),\\(100 = 200\\), so the unloaded sand was taken away twice.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-ROUND:r6-C",
        "description": "Chose \\(2\\),\\(000\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest thousand, (\\(2\\),\\(000 − 1\\),\\(000\\)) = \\(1\\),\\(000\\), and \\(3\\),\\(000 − 1\\),\\(000 = 2\\),\\(000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-BRACKETS:r6-D",
        "description": "Chose \\(600\\) kilograms",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, (\\(1\\),\\(700 − 1\\),\\(100\\)) = \\(600\\), which is the sand still on the lorry, and stopped before the \\(3\\),\\(000\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Sneha writes \\(7 × 9\\) on the canteen board. Which of these stories fits her sentence?",
    "options": [
      {
        "text": "Sneha has \\(7\\) plates with \\(9\\) idlis on each plate.",
        "correct": true,
        "feedback": "Correct. \\(7\\) plates with \\(9\\) idlis on each plate make \\(7 × 9 = 63\\) idlis."
      },
      {
        "text": "Sneha has \\(9\\) idlis and gives away \\(7\\).",
        "correct": false,
        "feedback": "Chose the story that gives away \\(7\\) idlis. Took the idlis given away from the \\(9\\) she had, \\(9 − 7 = 2\\), which is a take-away and not equal groups.",
        "misconceptionId": "G4-EQUALGROUPS:r7-B"
      },
      {
        "text": "Sneha has \\(7\\) idlis and gets \\(9\\) more.",
        "correct": false,
        "feedback": "Chose the story that gets \\(9\\) more. Put the two numbers together, \\(7 + 9 = 16\\), which is a sum and not equal groups.",
        "misconceptionId": "G4-EQUALGROUPS:r7-C"
      },
      {
        "text": "Sneha has \\(63\\) idlis and shares them equally among \\(9\\) plates.",
        "correct": false,
        "feedback": "Chose the story that shares \\(63\\) idlis among \\(9\\) plates. Divided the idlis into equal plates, \\(63 ÷ 9 = 7\\), which undoes the multiplying instead of showing it.",
        "misconceptionId": "G4-OPSWAP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching a story to a division sentence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-EQUALGROUPS:r7-B",
        "description": "Chose Sneha has \\(9\\) idlis and gives away \\(7\\).",
        "rootCause": "Addition Instead of Multiplication for Equal Groups — Took the idlis given away from the \\(9\\) she had, \\(9 − 7 = 2\\), which is a take-away and not equal groups.",
        "remediation": "Equal groups (trays, tickets, rows of the same size) are multiplied: number of groups × size of one group."
      },
      {
        "misconceptionId": "G4-EQUALGROUPS:r7-C",
        "description": "Chose Sneha has \\(7\\) idlis and gets \\(9\\) more.",
        "rootCause": "Addition Instead of Multiplication for Equal Groups — Put the two numbers together, \\(7 + 9 = 16\\), which is a sum and not equal groups.",
        "remediation": "Equal groups (trays, tickets, rows of the same size) are multiplied: number of groups × size of one group."
      },
      {
        "misconceptionId": "G4-OPSWAP:r7-D",
        "description": "Chose Sneha has \\(63\\) idlis and shares them equally among \\(9\\) plates.",
        "rootCause": "Wrong Operation Substituted — Divided the idlis into equal plates, \\(63 ÷ 9 = 7\\), which undoes the multiplying instead of showing it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Neha's school had \\(75\\) children on Monday and \\(36\\) on Tuesday. She rounds each number to the nearest ten. What is her estimate of how many more came on Monday?",
    "options": [
      {
        "text": "\\(30\\) children",
        "correct": false,
        "feedback": "Chose \\(30\\) children. Rounded \\(75\\) down to \\(70\\), but a number ending in \\(5\\) is halfway and rounds up to \\(80\\), so the estimate is \\(80 − 40\\).",
        "misconceptionId": "G4-ROUND:r8-A"
      },
      {
        "text": "\\(50\\) children",
        "correct": false,
        "feedback": "Chose \\(50\\) children. Rounded \\(36\\) to \\(30\\), dropping the \\(6\\) ones, and so took \\(80 − 30 = 50\\) for the estimate.",
        "misconceptionId": "G4-ROUND:r8-B"
      },
      {
        "text": "\\(40\\) children",
        "correct": true,
        "feedback": "Correct. \\(75\\) rounds up to \\(80\\) and \\(36\\) rounds up to \\(40\\), so the estimate is \\(80 − 40 = 40\\)."
      },
      {
        "text": "\\(120\\) children",
        "correct": false,
        "feedback": "Chose \\(120\\) children. Added the rounded numbers, \\(80 + 40 = 120\\), but how many more came is found by taking away.",
        "misconceptionId": "G4-ROUND:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating by rounding numbers that end in \\(5\\) to the nearest ten.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r8-A",
        "description": "Chose \\(30\\) children",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(75\\) down to \\(70\\), but a number ending in \\(5\\) is halfway and rounds up to \\(80\\), so the estimate is \\(80 − 40\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:r8-B",
        "description": "Chose \\(50\\) children",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(36\\) to \\(30\\), dropping the \\(6\\) ones, and so took \\(80 − 30 = 50\\) for the estimate.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:r8-D",
        "description": "Chose \\(120\\) children",
        "rootCause": "Rounding or Significant Figures Error — Added the rounded numbers, \\(80 + 40 = 120\\), but how many more came is found by taking away.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Diya works out \\(5 + 4 × (9 − 2)\\) for a canteen bill and writes ₹ \\(63\\). What is the right answer?",
    "options": [
      {
        "text": "₹ \\(63\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(63\\). Added first, \\(5 + 4 = 9\\), and then multiplied by the bracket, \\(9 × 7 = 63\\), so the adding was done before the multiplying.",
        "misconceptionId": "G4-BRACKETS:r9-A"
      },
      {
        "text": "₹ \\(33\\)",
        "correct": true,
        "feedback": "Correct. Bracket first: \\(9 − 2 = 7\\); then multiply, \\(4 × 7 = 28\\); then add, \\(5 + 28 = 33\\)."
      },
      {
        "text": "₹ \\(12\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(12\\). Worked the bracket, \\(9 − 2 = 7\\), and added it to the \\(5\\), \\(5 + 7 = 12\\), without ever multiplying by \\(4\\).",
        "misconceptionId": "G4-BRACKETS:r9-C"
      },
      {
        "text": "₹ \\(39\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(39\\). Multiplied \\(4 × 9 = 36\\) before touching the bracket, so \\(5 + 36 = 41\\), and then took away the \\(2\\), \\(41 − 2 = 39\\).",
        "misconceptionId": "G4-BRACKETS:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working the multiplying before the adding when a bracket is in the calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:r9-A",
        "description": "Chose ₹ \\(63\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added first, \\(5 + 4 = 9\\), and then multiplied by the bracket, \\(9 × 7 = 63\\), so the adding was done before the multiplying.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r9-C",
        "description": "Chose ₹ \\(12\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(9 − 2 = 7\\), and added it to the \\(5\\), \\(5 + 7 = 12\\), without ever multiplying by \\(4\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r9-D",
        "description": "Chose ₹ \\(39\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Multiplied \\(4 × 9 = 36\\) before touching the bracket, so \\(5 + 36 = 41\\), and then took away the \\(2\\), \\(41 − 2 = 39\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Tara saves the same amount each week for \\(4\\) weeks and then spends ₹ \\(8\\). She has ₹ \\(24\\) left. Imran's plan to find her weekly saving is to divide \\(24\\) by \\(4\\) and then add \\(8\\). Is his plan right, and why?",
    "options": [
      {
        "text": "Yes, the plan follows the order of the story: \\(24 ÷ 4 = 6\\), \\(6 + 8 = 14\\)",
        "correct": false,
        "feedback": "Chose Yes with \\(14\\). Worked through the story's order, \\(24 ÷ 4 = 6\\) and \\(6 + 8 = 14\\), instead of undoing the last step first.",
        "misconceptionId": "G4-STORY:r10-A"
      },
      {
        "text": "No, the \\(8\\) must be taken away again: \\(24 − 8 = 16\\), and \\(16 ÷ 4 = 4\\)",
        "correct": false,
        "feedback": "Chose No with \\(4\\). Took the \\(8\\) away again instead of adding it back, \\(24 − 8 = 16\\), and then divided, \\(16 ÷ 4 = 4\\).",
        "misconceptionId": "G4-OPSWAP:r10-B"
      },
      {
        "text": "No, the spending is undone first: \\(24 + 8 = 32\\), and then \\(32 ÷ 4 = 8\\)",
        "correct": true,
        "feedback": "Correct. The last step was spending ₹ \\(8\\), so add it back first, \\(24 + 8 = 32\\), and then undo the \\(4\\) weeks, \\(32 ÷ 4 = 8\\) rupees."
      },
      {
        "text": "Yes, dividing by \\(4\\) undoes the saving, so ₹ \\(6\\) is the weekly saving",
        "correct": false,
        "feedback": "Chose Yes with \\(6\\). Divided \\(24\\) by \\(4\\) to undo the saving, \\(24 ÷ 4 = 6\\), and stopped before undoing the spending.",
        "misconceptionId": "G4-STOPPED:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a plan that undoes the steps in the reverse order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STORY:r10-A",
        "description": "Chose Yes, the plan follows the order of the story: \\(24 ÷ 4 = 6\\), \\(6 + 8 = 14\\)",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Worked through the story's order, \\(24 ÷ 4 = 6\\) and \\(6 + 8 = 14\\), instead of undoing the last step first.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      },
      {
        "misconceptionId": "G4-OPSWAP:r10-B",
        "description": "Chose No, the \\(8\\) must be taken away again: \\(24 − 8 = 16\\), and \\(16 ÷ 4 = 4\\)",
        "rootCause": "Wrong Operation Substituted — Took the \\(8\\) away again instead of adding it back, \\(24 − 8 = 16\\), and then divided, \\(16 ÷ 4 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STOPPED:r10-D",
        "description": "Chose Yes, dividing by \\(4\\) undoes the saving, so ₹ \\(6\\) is the weekly saving",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Divided \\(24\\) by \\(4\\) to undo the saving, \\(24 ÷ 4 = 6\\), and stopped before undoing the spending.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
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
  title: "Order of Operations and Problem Solving — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every order of operations and problem solving cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
