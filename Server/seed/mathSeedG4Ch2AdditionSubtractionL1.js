// Addition and Subtraction — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-addition-subtraction-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch2AdditionSubtractionL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-2-addition-subtraction";
const CHAPTER_NAME = "Addition and Subtraction";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Counting and the number line",
  "C2": "Written and mental methods",
  "C3": "Near multiples and several numbers",
  "C4": "Estimating and checking",
  "C5": "Problems in context",
  "C6": "Mixed problems and reasoning"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "The arc on the number line shows one hop. How long is the hop?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 150\" width=\"760\" height=\"150\" role=\"img\" aria-label=\"number line from 0 to 60, marks every 10, only the two ends are labelled; a hop from 20 to 40\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 0 to 60, marks every 10, only the two ends are labelled; a hop from 20 to 40</title>\n<rect width=\"760\" height=\"150\" rx=\"10\" fill=\"#effcf7\"/>\n<line x1=\"26\" y1=\"100\" x2=\"734\" y2=\"100\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<polygon points=\"20,100 30,95 30,105\" fill=\"#103a3a\"/>\n<polygon points=\"740,100 730,95 730,105\" fill=\"#103a3a\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"50.00\" y1=\"94\" x2=\"50.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"160.00\" y1=\"94\" x2=\"160.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"20\" x1=\"270.00\" y1=\"94\" x2=\"270.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"30\" x1=\"380.00\" y1=\"94\" x2=\"380.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"40\" x1=\"490.00\" y1=\"94\" x2=\"490.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"50\" x1=\"600.00\" y1=\"94\" x2=\"600.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"60\" x1=\"710.00\" y1=\"94\" x2=\"710.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"270.0\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"270.00\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">20</text>\n<circle cx=\"490.0\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"490.00\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">40</text>\n<path class=\"hop\" d=\"M 270.00 94 Q 380.00 38.0 490.00 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"490.0,94 484.0,85 495.0,86\" fill=\"#e8501f\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). That is the number at the end of the hop, not its size: \\(40 − 20 = 20\\).",
        "misconceptionId": "G4-NUMLINE:w1-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That counts the marks the hop touches, \\(3\\), not the gaps; the hop crosses \\(2\\) gaps of \\(10\\), so it is \\(20\\) long.",
        "misconceptionId": "G4-NUMLINE:w1-B"
      },
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. The hop goes from \\(20\\) to \\(40\\), so it is \\(40 − 20 = 20\\) long."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Counted the marks the hop touches and gave each one \\(10\\): the marks \\(20\\), \\(30\\) and \\(40\\) make \\(3\\), and \\(3\\) tens is \\(30\\). The hop crosses \\(2\\) gaps of \\(10\\), so it is \\(20\\) long.",
        "misconceptionId": "G4-NUMLINE:w1-D"
      }
    ],
    "retryHint": "The size of a hop is the number of gaps between the marks times the size of one gap, not the number written on a mark.",
    "backward": "Reading marks on a number line, from earlier years.",
    "forward": "In a later chapter counting in equal steps leads to multiplication tables.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:w1-A",
        "description": "Chose \\(40\\)",
        "rootCause": "Number Line Reading Error — That is the number at the end of the hop, not its size: \\(40 − 20 = 20\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:w1-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Number Line Reading Error — That counts the marks the hop touches, \\(3\\), not the gaps; the hop crosses \\(2\\) gaps of \\(10\\), so it is \\(20\\) long.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:w1-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Number Line Reading Error — Counted the marks the hop touches and gave each one \\(10\\): the marks \\(20\\), \\(30\\) and \\(40\\) make \\(3\\), and \\(3\\) tens is \\(30\\).",
        "remediation": "The hop crosses \\(2\\) gaps of \\(10\\), so it is \\(20\\) long."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "A shop bill adds ₹ \\(251\\) and ₹ \\(274\\) to make ₹ \\(525\\). Which calculation checks the bill?",
    "options": [
      {
        "text": "\\(525 + 274\\)",
        "correct": false,
        "feedback": "Chose \\(525 + 274\\). That does not use the inverse of the calculation. To check a sum, take one part from the total: \\(525 − 274 = 251\\).",
        "misconceptionId": "G4-INVERSE:w2-A"
      },
      {
        "text": "\\(525 + 251\\)",
        "correct": false,
        "feedback": "Chose \\(525 + 251\\). That uses the answer given in place of a number from the question, with the wrong operation. To check a sum, take one part from the total: \\(525 − 274 = 251\\).",
        "misconceptionId": "G4-MISSINGPART:w2-B"
      },
      {
        "text": "\\(251 − 525\\)",
        "correct": false,
        "feedback": "Chose \\(251 − 525\\). That takes the total from a part instead of a part from the total. To check a sum, take one part from the total: \\(525 − 274 = 251\\).",
        "misconceptionId": "G4-MISSINGPART:w2-C"
      },
      {
        "text": "\\(525 − 274\\)",
        "correct": true,
        "feedback": "Correct. To check a sum, take one part from the total: \\(525 − 274 = 251\\)."
      }
    ],
    "retryHint": "Use the inverse: a sum is checked by subtracting a part from the total; a difference is checked by adding.",
    "backward": "Checking an answer by doing the inverse, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:w2-A",
        "description": "Chose \\(525 + 274\\)",
        "rootCause": "Inverse Operation Not Used to Check — That does not use the inverse of the calculation.",
        "remediation": "To check a sum, take one part from the total: \\(525 − 274 = 251\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:w2-B",
        "description": "Chose \\(525 + 251\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That uses the answer given in place of a number from the question, with the wrong operation.",
        "remediation": "To check a sum, take one part from the total: \\(525 − 274 = 251\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:w2-C",
        "description": "Chose \\(251 − 525\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That takes the total from a part instead of a part from the total.",
        "remediation": "To check a sum, take one part from the total: \\(525 − 274 = 251\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "A quiz competition has a big prize of ₹ \\(960\\) and a small prize of ₹ \\(351\\). What is the difference in price in rupees?",
    "options": [
      {
        "text": "\\(925\\)",
        "correct": false,
        "feedback": "Chose \\(925\\). That does not line up the places: the ones of the smaller number must sit under the ones of the larger. \\(960 − 351 = 609\\).",
        "misconceptionId": "G4-PLACEVALUE:w3-A"
      },
      {
        "text": "\\(619\\)",
        "correct": false,
        "feedback": "Chose \\(619\\). That borrows but does not reduce the digit next to it. \\(960 − 351 = 609\\).",
        "misconceptionId": "G4-BORROW:w3-B"
      },
      {
        "text": "\\(1311\\)",
        "correct": false,
        "feedback": "Chose \\(1311\\). That adds the two numbers. Here one is taken away from the other. \\(960 − 351 = 609\\).",
        "misconceptionId": "G4-WRONGOP:w3-C"
      },
      {
        "text": "\\(609\\)",
        "correct": true,
        "feedback": "Correct. \\(960 − 351 = 609\\)."
      }
    ],
    "retryHint": "Borrow from the next place when the top digit is smaller, and remember to reduce that place by one.",
    "backward": "Adding and subtracting three-digit numbers with carrying and borrowing, from earlier years.",
    "forward": "In a later chapter the same column methods are used in longer problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w3-A",
        "description": "Chose \\(925\\)",
        "rootCause": "Place Value Confused (Digit Value) — That does not line up the places: the ones of the smaller number must sit under the ones of the larger.",
        "remediation": "\\(960 − 351 = 609\\)."
      },
      {
        "misconceptionId": "G4-BORROW:w3-B",
        "description": "Chose \\(619\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the digit next to it.",
        "remediation": "\\(960 − 351 = 609\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w3-C",
        "description": "Chose \\(1311\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "Here one is taken away from the other. \\(960 − 351 = 609\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "At a fruit stall mangoes cost ₹ \\(287\\) and grapes cost ₹ \\(450\\). What is the total cost of both in rupees?",
    "options": [
      {
        "text": "\\(287\\)",
        "correct": false,
        "feedback": "Chose \\(287\\). That is the price of one item; the bill needs both. The bill is both prices added: \\(287 + 450 = 737\\).",
        "misconceptionId": "G4-MONEY:w4-A"
      },
      {
        "text": "\\(7370\\)",
        "correct": false,
        "feedback": "Chose \\(7370\\). Added with both prices written one place too far left: \\(2870 + 4500 = 7370\\). In their own places, \\(287 + 450 = 737\\).",
        "misconceptionId": "G4-PLACEVALUE:w4-B"
      },
      {
        "text": "\\(737\\)",
        "correct": true,
        "feedback": "Correct. The total cost is both prices added: \\(287 + 450 = 737\\)."
      },
      {
        "text": "\\(727\\)",
        "correct": false,
        "feedback": "Chose \\(727\\). Added the tens as \\(8 + 5 = 12\\) instead of \\(13\\), writing \\(2\\) and carrying \\(1\\), which gives \\(727\\). \\(8 + 5 = 13\\), so write \\(3\\) and carry \\(1\\), and \\(287 + 450 = 737\\).",
        "misconceptionId": "G4-CARRY:w4-D"
      }
    ],
    "retryHint": "Add the two prices; carry from the ones to the tens when the ones reach \\(10\\).",
    "backward": "Working with money in rupees, from earlier years.",
    "forward": "In a later chapter the same column methods are used in longer problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-MONEY:w4-A",
        "description": "Chose \\(287\\)",
        "rootCause": "Money Value Miscounted (Notes and Coins) — That is the price of one item; the bill needs both.",
        "remediation": "The bill is both prices added: \\(287 + 450 = 737\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w4-B",
        "description": "Chose \\(7370\\)",
        "rootCause": "Place Value Confused (Digit Value) — Added with both prices written one place too far left: \\(2870 + 4500 = 7370\\).",
        "remediation": "In their own places, \\(287 + 450 = 737\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w4-D",
        "description": "Chose \\(727\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added the tens as \\(8 + 5 = 12\\) instead of \\(13\\), writing \\(2\\) and carrying \\(1\\), which gives \\(727\\).",
        "remediation": "\\(8 + 5 = 13\\), so write \\(3\\) and carry \\(1\\), and \\(287 + 450 = 737\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "Work out \\(104 − 5\\).",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That writes \\(0\\) for the middle place where \\(9\\) is needed. \\(104 − 5 = 99\\).",
        "misconceptionId": "G4-BORROW:w5-A"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). That borrows \\(1\\) instead of \\(10\\) across the zero. \\(104 − 5 = 99\\).",
        "misconceptionId": "G4-BORROW:w5-B"
      },
      {
        "text": "\\(89\\)",
        "correct": false,
        "feedback": "Chose \\(89\\). Reduced the tens a second time after regrouping across the zero: \\(104\\) becomes \\(0\\) hundreds, \\(9\\) tens and \\(14\\) ones, but the tens was dropped again to \\(8\\), giving \\(89\\). The tens stays \\(9\\), so \\(104 − 5 = 99\\).",
        "misconceptionId": "G4-BORROW:w5-C"
      },
      {
        "text": "\\(99\\)",
        "correct": true,
        "feedback": "Correct. \\(104 − 5 = 99\\)."
      }
    ],
    "retryHint": "Borrow across the zero: the zero becomes \\(9\\) and the next place goes down by one.",
    "backward": "Adding and taking away tens and hundreds, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:w5-A",
        "description": "Chose \\(9\\)",
        "rootCause": "Borrowing Error in Subtraction — That writes \\(0\\) for the middle place where \\(9\\) is needed.",
        "remediation": "\\(104 − 5 = 99\\)."
      },
      {
        "misconceptionId": "G4-BORROW:w5-B",
        "description": "Chose \\(90\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows \\(1\\) instead of \\(10\\) across the zero.",
        "remediation": "\\(104 − 5 = 99\\)."
      },
      {
        "misconceptionId": "G4-BORROW:w5-C",
        "description": "Chose \\(89\\)",
        "rootCause": "Borrowing Error in Subtraction — Reduced the tens a second time after regrouping across the zero: \\(104\\) becomes \\(0\\) hundreds, \\(9\\) tens and \\(14\\) ones, but the tens was dropped again to \\(8\\), giving \\(89\\).",
        "remediation": "The tens stays \\(9\\), so \\(104 − 5 = 99\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "What is the sum of \\(71 + 59 + 29 + 11\\)?",
    "options": [
      {
        "text": "\\(170\\)",
        "correct": true,
        "feedback": "Correct. Pair the numbers that make a round number: \\(59 + 11 = 70\\) and \\(29 + 71 = 100\\). The total is \\(170\\)."
      },
      {
        "text": "\\(159\\)",
        "correct": false,
        "feedback": "Chose \\(159\\). That leaves out one of the numbers. Pair the numbers that make a round number: \\(59 + 11 = 70\\) and \\(29 + 71 = 100\\). The total is \\(170\\).",
        "misconceptionId": "G4-DOUBLE:w6-B"
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). Carried only \\(1\\) out of the ones column where the ones make \\(20\\): \\(1 + 9 + 9 + 1 = 20\\), so write \\(0\\) and carry \\(2\\). A carry of \\(1\\) leaves the tens at \\(16\\), giving \\(160\\); a carry of \\(2\\) makes \\(17\\), so the total is \\(170\\).",
        "misconceptionId": "G4-CARRY:w6-C"
      },
      {
        "text": "\\(241\\)",
        "correct": false,
        "feedback": "Chose \\(241\\). That counts one number twice. Pair the numbers that make a round number: \\(59 + 11 = 70\\) and \\(29 + 71 = 100\\). The total is \\(170\\).",
        "misconceptionId": "G4-DOUBLE:w6-D"
      }
    ],
    "retryHint": "Find the pairs that make a hundred, add them, then add the rest.",
    "backward": "Adding and subtracting in more than one step, from earlier years.",
    "forward": "In a later chapter these methods are used in problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:w6-B",
        "description": "Chose \\(159\\)",
        "rootCause": "Number Counted Twice or Left Out — That leaves out one of the numbers.",
        "remediation": "Pair the numbers that make a round number: \\(59 + 11 = 70\\) and \\(29 + 71 = 100\\). The total is \\(170\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w6-C",
        "description": "Chose \\(160\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried only \\(1\\) out of the ones column where the ones make \\(20\\): \\(1 + 9 + 9 + 1 = 20\\), so write \\(0\\) and carry \\(2\\).",
        "remediation": "A carry of \\(1\\) leaves the tens at \\(16\\), giving \\(160\\); a carry of \\(2\\) makes \\(17\\), so the total is \\(170\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:w6-D",
        "description": "Chose \\(241\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts one number twice.",
        "remediation": "Pair the numbers that make a round number: \\(59 + 11 = 70\\) and \\(29 + 71 = 100\\). The total is \\(170\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "The kabaddi league table shows season points of \\(95\\), \\(68\\), \\(73\\) and \\(64\\). Which grouping gives the same total?",
    "options": [
      {
        "text": "\\(64 + 73 + 68 + 95 + 64\\)",
        "correct": false,
        "feedback": "Chose \\(64 + 73 + 68 + 95 + 64\\). That counts one number twice. Adding in a different order or grouping keeps all of the numbers: \\(95 + 68 + 73 + 64 = 300\\).",
        "misconceptionId": "G4-DOUBLE:w7-A"
      },
      {
        "text": "\\(64 + 73 + 68 − 95\\)",
        "correct": false,
        "feedback": "Chose \\(64 + 73 + 68 − 95\\). That takes one number away instead of adding it. Adding in a different order or grouping keeps all of the numbers: \\(95 + 68 + 73 + 64 = 300\\).",
        "misconceptionId": "G4-OPSWAP:w7-B"
      },
      {
        "text": "\\(64 + 73 + 68\\)",
        "correct": false,
        "feedback": "Chose \\(64 + 73 + 68\\). That leaves out one of the numbers. Adding in a different order or grouping keeps all of the numbers: \\(95 + 68 + 73 + 64 = 300\\).",
        "misconceptionId": "G4-DOUBLE:w7-C"
      },
      {
        "text": "\\((64 + 95) + (68 + 73)\\)",
        "correct": true,
        "feedback": "Correct. Adding in a different order or grouping gives the same total, \\(300\\), because every number is still added once."
      }
    ],
    "retryHint": "The total stays the same in any order if every number is used exactly once.",
    "backward": "Adding numbers in a good order, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:w7-A",
        "description": "Chose \\(64 + 73 + 68 + 95 + 64\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts one number twice.",
        "remediation": "Adding in a different order or grouping keeps all of the numbers: \\(95 + 68 + 73 + 64 = 300\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:w7-B",
        "description": "Chose \\(64 + 73 + 68 − 95\\)",
        "rootCause": "Wrong Operation Substituted — That takes one number away instead of adding it.",
        "remediation": "Adding in a different order or grouping keeps all of the numbers: \\(95 + 68 + 73 + 64 = 300\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:w7-C",
        "description": "Chose \\(64 + 73 + 68\\)",
        "rootCause": "Number Counted Twice or Left Out — That leaves out one of the numbers.",
        "remediation": "Adding in a different order or grouping keeps all of the numbers: \\(95 + 68 + 73 + 64 = 300\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "The bill at a tea stall is ₹ \\(335\\), paid with four ₹ \\(100\\) notes. How much change is due in rupees?",
    "options": [
      {
        "text": "\\(75\\)",
        "correct": false,
        "feedback": "Chose \\(75\\). That borrows but does not reduce the next column. Change = amount paid − cost: \\(400 − 335 = 65\\).",
        "misconceptionId": "G4-BORROW:w8-A"
      },
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). That is the amount paid, not the change. Change = amount paid − cost: \\(400 − 335 = 65\\).",
        "misconceptionId": "G4-MONEY:w8-B"
      },
      {
        "text": "\\(135\\)",
        "correct": false,
        "feedback": "Chose \\(135\\). That takes the smaller digit from the larger in each column. Change = amount paid − cost: \\(400 − 335 = 65\\).",
        "misconceptionId": "G4-BORROW:w8-C"
      },
      {
        "text": "\\(65\\)",
        "correct": true,
        "feedback": "Correct. Change = amount paid − cost: \\(400 − 335 = 65\\)."
      }
    ],
    "retryHint": "Change is the money given take away the price.",
    "backward": "Working with money in rupees, from earlier years.",
    "forward": "In a later chapter the same column methods are used in longer problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:w8-A",
        "description": "Chose \\(75\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the next column.",
        "remediation": "Change = amount paid − cost: \\(400 − 335 = 65\\)."
      },
      {
        "misconceptionId": "G4-MONEY:w8-B",
        "description": "Chose \\(400\\)",
        "rootCause": "Money Value Miscounted (Notes and Coins) — That is the amount paid, not the change.",
        "remediation": "Change = amount paid − cost: \\(400 − 335 = 65\\)."
      },
      {
        "misconceptionId": "G4-BORROW:w8-C",
        "description": "Chose \\(135\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in each column.",
        "remediation": "Change = amount paid − cost: \\(400 − 335 = 65\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "Round \\(895\\) to the nearest ten.",
    "options": [
      {
        "text": "\\(900\\)",
        "correct": true,
        "feedback": "Correct. The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(895\\) rounds to \\(900\\)."
      },
      {
        "text": "\\(800\\)",
        "correct": false,
        "feedback": "Chose \\(800\\). That drops the last digits and always goes down. The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(895\\) rounds to \\(900\\).",
        "misconceptionId": "G4-ROUND:d1-B"
      },
      {
        "text": "\\(9000\\)",
        "correct": false,
        "feedback": "Chose \\(9000\\). Worked one place too far left: \\(895\\) read as \\(8950\\) and rounded to the nearest hundred, and \\(8950\\) rounds to \\(9000\\). In its own places the ones digit decides, so \\(895\\) rounds to \\(900\\).",
        "misconceptionId": "G4-ROUND:d1-C"
      },
      {
        "text": "\\(890\\)",
        "correct": false,
        "feedback": "Chose \\(890\\). That rounds a \\(5\\) down, but a \\(5\\) rounds up. The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(895\\) rounds to \\(900\\).",
        "misconceptionId": "G4-ROUND:d1-D"
      }
    ],
    "backward": "Rounding to the nearest ten and hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d1-B",
        "description": "Chose \\(800\\)",
        "rootCause": "Rounding or Significant Figures Error — That drops the last digits and always goes down.",
        "remediation": "The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(895\\) rounds to \\(900\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d1-C",
        "description": "Chose \\(9000\\)",
        "rootCause": "Rounding or Significant Figures Error — Worked one place too far left: \\(895\\) read as \\(8950\\) and rounded to the nearest hundred, and \\(8950\\) rounds to \\(9000\\).",
        "remediation": "In its own places the ones digit decides, so \\(895\\) rounds to \\(900\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d1-D",
        "description": "Chose \\(890\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds a \\(5\\) down, but a \\(5\\) rounds up.",
        "remediation": "The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(895\\) rounds to \\(900\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "Work out \\(30 + 40 + 60\\).",
    "options": [
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). That reads a number as ten times too big, as if a place were shifted. \\(30 + 40 + 60 = 130\\).",
        "misconceptionId": "G4-PLACEVALUE:d2-A"
      },
      {
        "text": "\\(140\\)",
        "correct": false,
        "feedback": "Chose \\(140\\). Added the tens as \\(3 + 4 + 6 = 14\\) instead of \\(13\\), and \\(14\\) tens is \\(140\\). \\(3 + 4 + 6 = 13\\), so \\(30 + 40 + 60 = 130\\).",
        "misconceptionId": "G4-WRONGOP:d2-B"
      },
      {
        "text": "\\(130\\)",
        "correct": true,
        "feedback": "Correct. Add the tens: \\(3 + 4 + 6 = 13\\) tens, which is \\(130\\)."
      },
      {
        "text": "\\(190\\)",
        "correct": false,
        "feedback": "Chose \\(190\\). That counts one number twice. \\(30 + 40 + 60 = 130\\).",
        "misconceptionId": "G4-DOUBLE:d2-D"
      }
    ],
    "backward": "Adding numbers in a good order, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d2-A",
        "description": "Chose \\(400\\)",
        "rootCause": "Place Value Confused (Digit Value) — That reads a number as ten times too big, as if a place were shifted.",
        "remediation": "\\(30 + 40 + 60 = 130\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d2-B",
        "description": "Chose \\(140\\)",
        "rootCause": "Wrong Operation Substituted — Added the tens as \\(3 + 4 + 6 = 14\\) instead of \\(13\\), and \\(14\\) tens is \\(140\\).",
        "remediation": "\\(3 + 4 + 6 = 13\\), so \\(30 + 40 + 60 = 130\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d2-D",
        "description": "Chose \\(190\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts one number twice.",
        "remediation": "\\(30 + 40 + 60 = 130\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "The book fair saw \\(636\\) visitors on one day and \\(265\\) on the next. How many visitors came in all?",
    "options": [
      {
        "text": "\\(636\\)",
        "correct": false,
        "feedback": "Chose \\(636\\). That is only one of the amounts; both are needed. The story combines the amounts: \\(636 + 265 = 901\\).",
        "misconceptionId": "G4-DOUBLE:d3-A"
      },
      {
        "text": "\\(901\\)",
        "correct": true,
        "feedback": "Correct. The story puts the amounts together: \\(636 + 265 = 901\\)."
      },
      {
        "text": "\\(891\\)",
        "correct": false,
        "feedback": "Chose \\(891\\). That misses a regroup in the sum. The story combines the amounts: \\(636 + 265 = 901\\).",
        "misconceptionId": "G4-CARRY:d3-C"
      },
      {
        "text": "\\(911\\)",
        "correct": false,
        "feedback": "Chose \\(911\\). Counted the regrouped ten twice: the tens make \\(3 + 6 + 1 = 10\\), so write \\(0\\) and carry \\(1\\), but the \\(1\\) was also written in the tens, giving \\(911\\). Written once, \\(636 + 265 = 901\\).",
        "misconceptionId": "G4-CARRY:d3-D"
      }
    ],
    "backward": "Solving addition and subtraction story problems, from earlier years.",
    "forward": "In a later chapter the same column methods are used in longer problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d3-A",
        "description": "Chose \\(636\\)",
        "rootCause": "Number Counted Twice or Left Out — That is only one of the amounts; both are needed.",
        "remediation": "The story combines the amounts: \\(636 + 265 = 901\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d3-C",
        "description": "Chose \\(891\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That misses a regroup in the sum.",
        "remediation": "The story combines the amounts: \\(636 + 265 = 901\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d3-D",
        "description": "Chose \\(911\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Counted the regrouped ten twice: the tens make \\(3 + 6 + 1 = 10\\), so write \\(0\\) and carry \\(1\\), but the \\(1\\) was also written in the tens, giving \\(911\\).",
        "remediation": "Written once, \\(636 + 265 = 901\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "A shop bill has ₹ \\(275\\) for rice and ₹ \\(664\\) for lentils. What is the total bill in rupees?",
    "options": [
      {
        "text": "\\(939\\)",
        "correct": true,
        "feedback": "Correct. \\(275 + 664 = 939\\)."
      },
      {
        "text": "\\(1039\\)",
        "correct": false,
        "feedback": "Chose \\(1039\\). That counts the same carry two times. \\(275 + 664 = 939\\).",
        "misconceptionId": "G4-CARRY:d4-B"
      },
      {
        "text": "\\(1839\\)",
        "correct": false,
        "feedback": "Chose \\(1839\\). That puts a carry in the wrong column, two places up instead of the next place. \\(275 + 664 = 939\\).",
        "misconceptionId": "G4-CARRY:d4-C"
      },
      {
        "text": "\\(949\\)",
        "correct": false,
        "feedback": "Chose \\(949\\). Added the tens as \\(7 + 6 = 14\\) instead of \\(13\\), writing \\(4\\) and carrying \\(1\\), which gives \\(949\\). \\(7 + 6 = 13\\), so \\(275 + 664 = 939\\).",
        "misconceptionId": "G4-CARRY:d4-D"
      }
    ],
    "backward": "Adding and subtracting three-digit numbers with carrying and borrowing, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d4-B",
        "description": "Chose \\(1039\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the same carry two times.",
        "remediation": "\\(275 + 664 = 939\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d4-C",
        "description": "Chose \\(1839\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That puts a carry in the wrong column, two places up instead of the next place.",
        "remediation": "\\(275 + 664 = 939\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d4-D",
        "description": "Chose \\(949\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added the tens as \\(7 + 6 = 14\\) instead of \\(13\\), writing \\(4\\) and carrying \\(1\\), which gives \\(949\\).",
        "remediation": "\\(7 + 6 = 13\\), so \\(275 + 664 = 939\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "A road marks every ten kilometres of a bus route: \\(613\\), \\(623\\), \\(633\\). What does the next milestone show?",
    "options": [
      {
        "text": "\\(634\\)",
        "correct": false,
        "feedback": "Chose \\(634\\). That adds \\(1\\), but the count goes up by \\(10\\) each time: \\(633 + 10 = 643\\).",
        "misconceptionId": "G4-STEPCOUNT:d5-A"
      },
      {
        "text": "\\(623\\)",
        "correct": false,
        "feedback": "Chose \\(623\\). That goes the wrong way: the numbers are going up, so the next number is \\(633 + 10 = 643\\).",
        "misconceptionId": "G4-STEPCOUNT:d5-B"
      },
      {
        "text": "\\(653\\)",
        "correct": false,
        "feedback": "Chose \\(653\\). That goes on two steps from \\(633\\), but only one step is needed: \\(633 + 10 = 643\\).",
        "misconceptionId": "G4-STEPCOUNT:d5-C"
      },
      {
        "text": "\\(643\\)",
        "correct": true,
        "feedback": "Correct. The numbers go up by \\(10\\) each time. \\(633 + 10 = 643\\)."
      }
    ],
    "backward": "Counting on and back in tens and hundreds, from earlier years.",
    "forward": "In a later chapter counting in equal steps leads to multiplication tables.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d5-A",
        "description": "Chose \\(634\\)",
        "rootCause": "Counting Pattern Step Misapplied — That adds \\(1\\), but the count goes up by \\(10\\) each time: \\(633 + 10 = 643\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d5-B",
        "description": "Chose \\(623\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes the wrong way: the numbers are going up, so the next number is \\(633 + 10 = 643\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d5-C",
        "description": "Chose \\(653\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes on two steps from \\(633\\), but only one step is needed: \\(633 + 10 = 643\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A learner checks four sentences about the difference of two three-digit numbers. Which of them is true?",
    "options": [
      {
        "text": "\\(756 − 379 = 737\\)",
        "correct": false,
        "feedback": "Chose \\(756 − 379 = 737\\). Wrote the digits of the answer in the wrong order, setting \\(377\\) down as \\(737\\). Working the columns, \\(16 − 9 = 7\\), then \\(14 − 7 = 7\\), then \\(6 − 3 = 3\\), so \\(756 − 379 = 377\\).",
        "misconceptionId": "G4-DIGITORDER:d6-A"
      },
      {
        "text": "\\(756 − 379 = 377\\)",
        "correct": true,
        "feedback": "Correct. The true sentence is \\(756 − 379 = 377\\)."
      },
      {
        "text": "\\(756 − 379 = 387\\)",
        "correct": false,
        "feedback": "Chose \\(756 − 379 = 387\\). Borrowed for the ones but left the tens digit at \\(5\\), then borrowed again from the hundreds: \\(16 − 9 = 7\\), \\(15 − 7 = 8\\) and \\(6 − 3 = 3\\), giving \\(387\\). The tens drops to \\(4\\), so \\(14 − 7 = 7\\) and \\(756 − 379 = 377\\).",
        "misconceptionId": "G4-BORROW:d6-C"
      },
      {
        "text": "\\(756 − 379 = 1135\\)",
        "correct": false,
        "feedback": "Chose \\(756 − 379 = 1135\\). That uses the opposite operation to the one in the sentence. The true sentence is \\(756 − 379 = 377\\).",
        "misconceptionId": "G4-WRONGOP:d6-D"
      }
    ],
    "backward": "Adding and subtracting in more than one step, from earlier years.",
    "forward": "In a later chapter these methods are used in problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIGITORDER:d6-A",
        "description": "Chose \\(756 − 379 = 737\\)",
        "rootCause": "Digits Arranged in the Wrong Order — Wrote the digits of the answer in the wrong order, setting \\(377\\) down as \\(737\\).",
        "remediation": "Working the columns, \\(16 − 9 = 7\\), then \\(14 − 7 = 7\\), then \\(6 − 3 = 3\\), so \\(756 − 379 = 377\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d6-C",
        "description": "Chose \\(756 − 379 = 387\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed for the ones but left the tens digit at \\(5\\), then borrowed again from the hundreds: \\(16 − 9 = 7\\), \\(15 − 7 = 8\\) and \\(6 − 3 = 3\\), giving \\(387\\).",
        "remediation": "The tens drops to \\(4\\), so \\(14 − 7 = 7\\) and \\(756 − 379 = 377\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d6-D",
        "description": "Chose \\(756 − 379 = 1135\\)",
        "rootCause": "Wrong Operation Substituted — That uses the opposite operation to the one in the sentence.",
        "remediation": "The true sentence is \\(756 − 379 = 377\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "Find the difference between \\(585\\) and \\(18\\).",
    "options": [
      {
        "text": "\\(567\\)",
        "correct": true,
        "feedback": "Correct. \\(585 − 18 = 567\\)."
      },
      {
        "text": "\\(603\\)",
        "correct": false,
        "feedback": "Chose \\(603\\). That adds the two numbers. Here one is taken away from the other. \\(585 − 18 = 567\\).",
        "misconceptionId": "G4-WRONGOP:d7-B"
      },
      {
        "text": "\\(573\\)",
        "correct": false,
        "feedback": "Chose \\(573\\). That takes the smaller digit from the larger in each column, so no borrowing is done. \\(585 − 18 = 567\\).",
        "misconceptionId": "G4-BORROW:d7-C"
      },
      {
        "text": "\\(577\\)",
        "correct": false,
        "feedback": "Chose \\(577\\). That borrows but does not reduce the digit next to it. \\(585 − 18 = 567\\).",
        "misconceptionId": "G4-BORROW:d7-D"
      }
    ],
    "backward": "Adding and subtracting three-digit numbers with carrying and borrowing, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d7-B",
        "description": "Chose \\(603\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "Here one is taken away from the other. \\(585 − 18 = 567\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d7-C",
        "description": "Chose \\(573\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in each column, so no borrowing is done.",
        "remediation": "\\(585 − 18 = 567\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d7-D",
        "description": "Chose \\(577\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the digit next to it.",
        "remediation": "\\(585 − 18 = 567\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Four comparisons are made between a sum and a number. Which one is true?",
    "options": [
      {
        "text": "\\(538 + 435 &gt; 850\\)",
        "correct": true,
        "feedback": "Correct. \\(538 + 435 = 973\\), which is greater than \\(850\\), so \\(538 + 435 &gt; 850\\) is true."
      },
      {
        "text": "\\(538 − 435 &gt; 850\\)",
        "correct": false,
        "feedback": "Chose \\(538 − 435 &gt; 850\\). That uses the opposite operation to the one in the sentence. \\(538 + 435 = 973\\), which is greater than \\(850\\), so \\(538 + 435 &gt; 850\\) is true.",
        "misconceptionId": "G4-WRONGOP:d8-B"
      },
      {
        "text": "\\(538 + 435 = 983\\)",
        "correct": false,
        "feedback": "Chose \\(538 + 435 = 983\\). Counted the carry out of the ones twice in the tens column: \\(3 + 3 + 1 + 1 = 8\\), giving \\(983\\). The carry is added once, \\(3 + 3 + 1 = 7\\), so \\(538 + 435 = 973\\).",
        "misconceptionId": "G4-CARRY:d8-C"
      },
      {
        "text": "\\(538 + 435 = 850\\)",
        "correct": false,
        "feedback": "Chose \\(538 + 435 = 850\\). That says they are equal, but the two values are not the same number. \\(538 + 435 = 973\\), which is greater than \\(850\\), so \\(538 + 435 &gt; 850\\) is true.",
        "misconceptionId": "G4-ORDER:d8-D"
      }
    ],
    "backward": "Finding a missing number in a sentence, from earlier years.",
    "forward": "In a later chapter these methods are used in problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d8-B",
        "description": "Chose \\(538 − 435 &gt; 850\\)",
        "rootCause": "Wrong Operation Substituted — That uses the opposite operation to the one in the sentence.",
        "remediation": "\\(538 + 435 = 973\\), which is greater than \\(850\\), so \\(538 + 435 &gt; 850\\) is true."
      },
      {
        "misconceptionId": "G4-CARRY:d8-C",
        "description": "Chose \\(538 + 435 = 983\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Counted the carry out of the ones twice in the tens column: \\(3 + 3 + 1 + 1 = 8\\), giving \\(983\\).",
        "remediation": "The carry is added once, \\(3 + 3 + 1 = 7\\), so \\(538 + 435 = 973\\)."
      },
      {
        "misconceptionId": "G4-ORDER:d8-D",
        "description": "Chose \\(538 + 435 = 850\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That says they are equal, but the two values are not the same number.",
        "remediation": "\\(538 + 435 = 973\\), which is greater than \\(850\\), so \\(538 + 435 &gt; 850\\) is true."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "A reader notes the pages left after each chapter: \\(895\\), \\(885\\), \\(875\\). How many pages will be left after the next one?",
    "options": [
      {
        "text": "\\(875\\)",
        "correct": false,
        "feedback": "Chose \\(875\\). That is the last number shown. The next number is one step on: \\(875 − 10 = 865\\).",
        "misconceptionId": "G4-STEPCOUNT:d9-A"
      },
      {
        "text": "\\(865\\)",
        "correct": true,
        "feedback": "Correct. The numbers go down by \\(10\\) each time. \\(875 − 10 = 865\\)."
      },
      {
        "text": "\\(855\\)",
        "correct": false,
        "feedback": "Chose \\(855\\). That goes on two steps from \\(875\\), but only one step is needed: \\(875 − 10 = 865\\).",
        "misconceptionId": "G4-STEPCOUNT:d9-C"
      },
      {
        "text": "\\(885\\)",
        "correct": false,
        "feedback": "Chose \\(885\\). That goes the wrong way: the numbers are going down, so the next number is \\(875 − 10 = 865\\).",
        "misconceptionId": "G4-STEPCOUNT:d9-D"
      }
    ],
    "backward": "Counting on and back in tens and hundreds, from earlier years.",
    "forward": "In a later chapter counting in equal steps leads to multiplication tables.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d9-A",
        "description": "Chose \\(875\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is the last number shown.",
        "remediation": "The next number is one step on: \\(875 − 10 = 865\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d9-C",
        "description": "Chose \\(855\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes on two steps from \\(875\\), but only one step is needed: \\(875 − 10 = 865\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d9-D",
        "description": "Chose \\(885\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes the wrong way: the numbers are going down, so the next number is \\(875 − 10 = 865\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "Work out \\(68 + 9\\).",
    "options": [
      {
        "text": "\\(76\\)",
        "correct": false,
        "feedback": "Chose \\(76\\). That adjusts twice. The \\(1\\) is put right once. \\(68 + 9 = 68 + 10 − 1 = 77\\).",
        "misconceptionId": "G4-NEARMULT:d10-A"
      },
      {
        "text": "\\(67\\)",
        "correct": false,
        "feedback": "Chose \\(67\\). Took off the adjusting \\(1\\) without adding the \\(10\\) first: \\(68 − 1 = 67\\). Add the \\(10\\) first, \\(68 + 10 = 78\\), then \\(78 − 1 = 77\\).",
        "misconceptionId": "G4-NEARMULT:d10-B"
      },
      {
        "text": "\\(68\\)",
        "correct": false,
        "feedback": "Chose \\(68\\). That adjusts by \\(10\\), but \\(9\\) is only \\(1\\) less than \\(10\\). \\(68 + 9 = 68 + 10 − 1 = 77\\).",
        "misconceptionId": "G4-NEARMULT:d10-C"
      },
      {
        "text": "\\(77\\)",
        "correct": true,
        "feedback": "Correct. \\(9\\) is \\(1\\) less than \\(10\\). \\(68 + 10 = 78\\), then take away \\(1\\): \\(77\\)."
      }
    ],
    "backward": "Adding numbers in a good order, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEARMULT:d10-A",
        "description": "Chose \\(76\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts twice.",
        "remediation": "The \\(1\\) is put right once. \\(68 + 9 = 68 + 10 − 1 = 77\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d10-B",
        "description": "Chose \\(67\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — Took off the adjusting \\(1\\) without adding the \\(10\\) first: \\(68 − 1 = 67\\).",
        "remediation": "Add the \\(10\\) first, \\(68 + 10 = 78\\), then \\(78 − 1 = 77\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d10-C",
        "description": "Chose \\(68\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts by \\(10\\), but \\(9\\) is only \\(1\\) less than \\(10\\).",
        "remediation": "\\(68 + 9 = 68 + 10 − 1 = 77\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "What is \\(951\\) rounded to the nearest hundred?",
    "options": [
      {
        "text": "\\(1000\\)",
        "correct": true,
        "feedback": "Correct. The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(951\\) rounds to \\(1000\\)."
      },
      {
        "text": "\\(951\\)",
        "correct": false,
        "feedback": "Chose \\(951\\). That is the number itself; the question asks for it rounded. The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(951\\) rounds to \\(1000\\).",
        "misconceptionId": "G4-WRONGQ:d11-B"
      },
      {
        "text": "\\(900\\)",
        "correct": false,
        "feedback": "Chose \\(900\\). That rounds a \\(5\\) down, but a \\(5\\) rounds up. The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(951\\) rounds to \\(1000\\).",
        "misconceptionId": "G4-ROUND:d11-C"
      },
      {
        "text": "\\(10\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,000\\). Worked one place too far left: \\(951\\) read as \\(9510\\) and rounded to the nearest thousand, and \\(9510\\) rounds to \\(10\\,000\\). In its own places the tens digit decides, so \\(951\\) rounds to \\(1000\\).",
        "misconceptionId": "G4-ROUND:d11-D"
      }
    ],
    "backward": "Rounding to the nearest ten and hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d11-B",
        "description": "Chose \\(951\\)",
        "rootCause": "Wrong Value Reported — That is the number itself; the question asks for it rounded.",
        "remediation": "The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(951\\) rounds to \\(1000\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d11-C",
        "description": "Chose \\(900\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds a \\(5\\) down, but a \\(5\\) rounds up.",
        "remediation": "The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(951\\) rounds to \\(1000\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d11-D",
        "description": "Chose \\(10\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — Worked one place too far left: \\(951\\) read as \\(9510\\) and rounded to the nearest thousand, and \\(9510\\) rounds to \\(10\\,000\\).",
        "remediation": "In its own places the tens digit decides, so \\(951\\) rounds to \\(1000\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "In a cricket match one team scored \\(472\\) runs and the other scored \\(164\\) runs. How many more runs did the first team score?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 124\" width=\"760\" height=\"124\" role=\"img\" aria-label=\"bar model: bar first team of 472, bar second team of 164, the gap between the ends of the bars is marked with a question mark\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>bar model: bar first team of 472, bar second team of 164, the gap between the ends of the bars is marked with a question mark</title>\n<rect width=\"760\" height=\"124\" rx=\"10\" fill=\"#fff4d6\"/>\n<rect class=\"bar\" data-value=\"472\" x=\"130\" y=\"18\" width=\"560.00\" height=\"34\" rx=\"3\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"40.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#1d2a3a\">first team</text>\n<text class=\"val\" x=\"410.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#fff4d6\">472</text>\n<rect class=\"bar\" data-value=\"164\" x=\"130\" y=\"70\" width=\"194.58\" height=\"34\" rx=\"3\" fill=\"#1f9a55\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"92.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#1d2a3a\">second team</text>\n<text class=\"val\" x=\"227.3\" y=\"92.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#fff4d6\">164</text>\n<line x1=\"324.6\" y1=\"52\" x2=\"324.6\" y2=\"70\" stroke=\"#e03a24\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><line x1=\"690.0\" y1=\"52\" x2=\"690.0\" y2=\"70\" stroke=\"#e03a24\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/>\n<line x1=\"324.6\" y1=\"61\" x2=\"690.0\" y2=\"61\" stroke=\"#e03a24\" stroke-width=\"2.5\"/>\n<rect x=\"493.3\" y=\"48\" width=\"28\" height=\"26\" rx=\"4\" fill=\"#fff4d6\" stroke=\"#e03a24\" stroke-width=\"2\"/>\n<text x=\"507.3\" y=\"67\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#e03a24\">?</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(308\\)",
        "correct": true,
        "feedback": "Correct. How many more is the difference: \\(472 − 164 = 308\\)."
      },
      {
        "text": "\\(318\\)",
        "correct": false,
        "feedback": "Chose \\(318\\). That borrows but does not reduce the next column. To find how many more, take the smaller from the larger: \\(472 − 164 = 308\\).",
        "misconceptionId": "G4-BORROW:d12-B"
      },
      {
        "text": "\\(636\\)",
        "correct": false,
        "feedback": "Chose \\(636\\). That adds the two numbers, but the question asks for the difference. To find how many more, take the smaller from the larger: \\(472 − 164 = 308\\).",
        "misconceptionId": "G4-WRONGQ:d12-C"
      },
      {
        "text": "\\(312\\)",
        "correct": false,
        "feedback": "Chose \\(312\\). That takes the smaller digit from the larger in each column. To find how many more, take the smaller from the larger: \\(472 − 164 = 308\\).",
        "misconceptionId": "G4-BORROW:d12-D"
      }
    ],
    "backward": "Solving addition and subtraction story problems, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:d12-B",
        "description": "Chose \\(318\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the next column.",
        "remediation": "To find how many more, take the smaller from the larger: \\(472 − 164 = 308\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d12-C",
        "description": "Chose \\(636\\)",
        "rootCause": "Wrong Value Reported — That adds the two numbers, but the question asks for the difference.",
        "remediation": "To find how many more, take the smaller from the larger: \\(472 − 164 = 308\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d12-D",
        "description": "Chose \\(312\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in each column.",
        "remediation": "To find how many more, take the smaller from the larger: \\(472 − 164 = 308\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "What is \\(96 − 9\\)?",
    "options": [
      {
        "text": "\\(97\\)",
        "correct": false,
        "feedback": "Chose \\(97\\). That does not take away the near multiple \\(10\\) first, so it only puts back the \\(1\\). \\(9\\) is just under \\(10\\). \\(96 − 9 = 96 − 10 + 1 = 87\\).",
        "misconceptionId": "G4-NEARMULT:d13-A"
      },
      {
        "text": "\\(87\\)",
        "correct": true,
        "feedback": "Correct. \\(9\\) is \\(1\\) less than \\(10\\). \\(96 − 10 = 86\\), then put back \\(1\\): \\(87\\)."
      },
      {
        "text": "\\(88\\)",
        "correct": false,
        "feedback": "Chose \\(88\\). That adjusts twice. The \\(1\\) is put right once. \\(96 − 9 = 96 − 10 + 1 = 87\\).",
        "misconceptionId": "G4-NEARMULT:d13-C"
      },
      {
        "text": "\\(85\\)",
        "correct": false,
        "feedback": "Chose \\(85\\). That adjusts the wrong way: \\(9\\) is \\(1\\) less than \\(10\\), so the adjustment goes the other way. \\(96 − 9 = 96 − 10 + 1 = 87\\).",
        "misconceptionId": "G4-NEARMULT:d13-D"
      }
    ],
    "backward": "Adding numbers in a good order, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEARMULT:d13-A",
        "description": "Chose \\(97\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That does not take away the near multiple \\(10\\) first, so it only puts back the \\(1\\).",
        "remediation": "\\(9\\) is just under \\(10\\). \\(96 − 9 = 96 − 10 + 1 = 87\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d13-C",
        "description": "Chose \\(88\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts twice.",
        "remediation": "The \\(1\\) is put right once. \\(96 − 9 = 96 − 10 + 1 = 87\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d13-D",
        "description": "Chose \\(85\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts the wrong way: \\(9\\) is \\(1\\) less than \\(10\\), so the adjustment goes the other way.",
        "remediation": "\\(96 − 9 = 96 − 10 + 1 = 87\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "Estimate \\(304 + 269\\) by rounding each number to the nearest ten.",
    "options": [
      {
        "text": "\\(580\\)",
        "correct": false,
        "feedback": "Chose \\(580\\). That rounds the first number the wrong way. Round each number to the nearest ten: \\(300 + 270 = 570\\).",
        "misconceptionId": "G4-ROUND:d14-A"
      },
      {
        "text": "\\(573\\)",
        "correct": false,
        "feedback": "Chose \\(573\\). That is the exact answer, but the question asks for an estimate. Round each number to the nearest ten: \\(300 + 270 = 570\\).",
        "misconceptionId": "G4-WRONGQ:d14-B"
      },
      {
        "text": "\\(570\\)",
        "correct": true,
        "feedback": "Correct. Round each number to the nearest ten: \\(300 + 270 = 570\\)."
      },
      {
        "text": "\\(600\\)",
        "correct": false,
        "feedback": "Chose \\(600\\). That rounds to the nearest hundred, not the nearest ten. Round each number to the nearest ten: \\(300 + 270 = 570\\).",
        "misconceptionId": "G4-ROUND:d14-D"
      }
    ],
    "backward": "Rounding to the nearest ten and hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d14-A",
        "description": "Chose \\(580\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds the first number the wrong way.",
        "remediation": "Round each number to the nearest ten: \\(300 + 270 = 570\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d14-B",
        "description": "Chose \\(573\\)",
        "rootCause": "Wrong Value Reported — That is the exact answer, but the question asks for an estimate.",
        "remediation": "Round each number to the nearest ten: \\(300 + 270 = 570\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d14-D",
        "description": "Chose \\(600\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds to the nearest hundred, not the nearest ten.",
        "remediation": "Round each number to the nearest ten: \\(300 + 270 = 570\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "What number goes in place of ? so that \\(339\\) = ? − \\(179\\) is true?",
    "options": [
      {
        "text": "\\(528\\)",
        "correct": false,
        "feedback": "Chose \\(528\\). Counted the carry out of the ones twice in the tens column: \\(3 + 7 + 1 + 1 = 12\\), writing \\(2\\) and carrying \\(1\\), giving \\(528\\). The carry is added once, \\(3 + 7 + 1 = 11\\), so \\(339 + 179 = 518\\).",
        "misconceptionId": "G4-CARRY:d15-A"
      },
      {
        "text": "\\(518\\)",
        "correct": true,
        "feedback": "Correct. The missing number has \\(179\\) taken away to leave \\(339\\), so it is \\(339 + 179 = 518\\)."
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). That subtracts, but the missing number is the one that has \\(179\\) taken from it, so it is larger. The missing number has \\(179\\) taken away to leave \\(339\\), so it is \\(339 + 179 = 518\\).",
        "misconceptionId": "G4-MISSINGPART:d15-C"
      },
      {
        "text": "\\(508\\)",
        "correct": false,
        "feedback": "Chose \\(508\\). That misses a regroup in the sum. The missing number has \\(179\\) taken away to leave \\(339\\), so it is \\(339 + 179 = 518\\).",
        "misconceptionId": "G4-CARRY:d15-D"
      }
    ],
    "backward": "Adding and subtracting in more than one step, from earlier years.",
    "forward": "In a later chapter these methods are used in problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d15-A",
        "description": "Chose \\(528\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Counted the carry out of the ones twice in the tens column: \\(3 + 7 + 1 + 1 = 12\\), writing \\(2\\) and carrying \\(1\\), giving \\(528\\).",
        "remediation": "The carry is added once, \\(3 + 7 + 1 = 11\\), so \\(339 + 179 = 518\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:d15-C",
        "description": "Chose \\(160\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That subtracts, but the missing number is the one that has \\(179\\) taken from it, so it is larger.",
        "remediation": "The missing number has \\(179\\) taken away to leave \\(339\\), so it is \\(339 + 179 = 518\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d15-D",
        "description": "Chose \\(508\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That misses a regroup in the sum.",
        "remediation": "The missing number has \\(179\\) taken away to leave \\(339\\), so it is \\(339 + 179 = 518\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "A count goes \\(375\\), \\(385\\), \\(395\\), ___, \\(415\\). What number goes in the gap?",
    "options": [
      {
        "text": "\\(305\\)",
        "correct": false,
        "feedback": "Chose \\(305\\). That changes one digit and does not carry across the hundred. \\(395 + 10 = 405\\).",
        "misconceptionId": "G4-CARRY:d16-A"
      },
      {
        "text": "\\(385\\)",
        "correct": false,
        "feedback": "Chose \\(385\\). That goes the wrong way: the count goes up by \\(10\\), so the missing number is \\(395 + 10 = 405\\).",
        "misconceptionId": "G4-MISSINGPART:d16-B"
      },
      {
        "text": "\\(405\\)",
        "correct": true,
        "feedback": "Correct. The count goes up by \\(10\\) each time, so the missing number is \\(395 + 10 = 405\\)."
      },
      {
        "text": "\\(395\\)",
        "correct": false,
        "feedback": "Chose \\(395\\). That is the number before the gap; the gap is one step on: \\(395 + 10 = 405\\).",
        "misconceptionId": "G4-STEPCOUNT:d16-D"
      }
    ],
    "backward": "Counting on and back in tens and hundreds, from earlier years.",
    "forward": "In a later chapter counting in equal steps leads to multiplication tables.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d16-A",
        "description": "Chose \\(305\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That changes one digit and does not carry across the hundred.",
        "remediation": "\\(395 + 10 = 405\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:d16-B",
        "description": "Chose \\(385\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That goes the wrong way: the count goes up by \\(10\\), so the missing number is \\(395 + 10 = 405\\).",
        "remediation": "The missing part is the total take away the part you know; check by adding it back."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d16-D",
        "description": "Chose \\(395\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is the number before the gap; the gap is one step on: \\(395 + 10 = 405\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A library has \\(459\\) books. \\(348\\) more books are added. How many books are in the library now?",
    "options": [
      {
        "text": "\\(807\\)",
        "correct": true,
        "feedback": "Correct. \\(459 + 348 = 807\\)."
      },
      {
        "text": "\\(797\\)",
        "correct": false,
        "feedback": "Chose \\(797\\). That misses a regroup in the sum. \\(459 + 348 = 807\\).",
        "misconceptionId": "G4-CARRY:d17-B"
      },
      {
        "text": "\\(817\\)",
        "correct": false,
        "feedback": "Chose \\(817\\). Counted the regrouped ten twice over: the tens make \\(5 + 4 + 1 = 10\\), so write \\(0\\) and carry \\(1\\), but the \\(1\\) was also left in the tens, giving \\(817\\). Written once, \\(459 + 348 = 807\\).",
        "misconceptionId": "G4-CARRY:d17-C"
      },
      {
        "text": "\\(111\\)",
        "correct": false,
        "feedback": "Chose \\(111\\). That takes the books away, but they are added. \\(459 + 348 = 807\\).",
        "misconceptionId": "G4-WRONGOP:d17-D"
      }
    ],
    "backward": "Solving addition and subtraction story problems, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d17-B",
        "description": "Chose \\(797\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That misses a regroup in the sum.",
        "remediation": "\\(459 + 348 = 807\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d17-C",
        "description": "Chose \\(817\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Counted the regrouped ten twice over: the tens make \\(5 + 4 + 1 = 10\\), so write \\(0\\) and carry \\(1\\), but the \\(1\\) was also left in the tens, giving \\(817\\).",
        "remediation": "Written once, \\(459 + 348 = 807\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d17-D",
        "description": "Chose \\(111\\)",
        "rootCause": "Wrong Operation Substituted — That takes the books away, but they are added.",
        "remediation": "\\(459 + 348 = 807\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "What number goes in the gap in \\(56\\) + ___ = \\(480\\)?",
    "options": [
      {
        "text": "\\(424\\)",
        "correct": true,
        "feedback": "Correct. The missing number is the total take away the part: \\(480 − 56 = 424\\)."
      },
      {
        "text": "\\(434\\)",
        "correct": false,
        "feedback": "Chose \\(434\\). That borrows but does not reduce the next column. \\(480 − 56 = 424\\).",
        "misconceptionId": "G4-BORROW:d18-B"
      },
      {
        "text": "\\(536\\)",
        "correct": false,
        "feedback": "Chose \\(536\\). That adds the two numbers shown. The missing number is the total take away the part: \\(480 − 56 = 424\\).",
        "misconceptionId": "G4-MISSINGPART:d18-C"
      },
      {
        "text": "\\(436\\)",
        "correct": false,
        "feedback": "Chose \\(436\\). That takes the smaller digit from the larger in each column. \\(480 − 56 = 424\\).",
        "misconceptionId": "G4-BORROW:d18-D"
      }
    ],
    "backward": "Adding and subtracting three-digit numbers with carrying and borrowing, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:d18-B",
        "description": "Chose \\(434\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the next column.",
        "remediation": "\\(480 − 56 = 424\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:d18-C",
        "description": "Chose \\(536\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That adds the two numbers shown.",
        "remediation": "The missing number is the total take away the part: \\(480 − 56 = 424\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d18-D",
        "description": "Chose \\(436\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in each column.",
        "remediation": "\\(480 − 56 = 424\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "Look at the number line. A \\(20\\)-hop starts at \\(320\\) and goes back. Where does it land?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 150\" width=\"760\" height=\"150\" role=\"img\" aria-label=\"number line from 290 to 370, marks every 10, the end of the hop is not labelled; a hop from 320 to 300\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 290 to 370, marks every 10, the end of the hop is not labelled; a hop from 320 to 300</title>\n<rect width=\"760\" height=\"150\" rx=\"10\" fill=\"#fff4d6\"/>\n<line x1=\"26\" y1=\"100\" x2=\"734\" y2=\"100\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<polygon points=\"20,100 30,95 30,105\" fill=\"#1d2a3a\"/>\n<polygon points=\"740,100 730,95 730,105\" fill=\"#1d2a3a\"/>\n<line class=\"tick\" data-value=\"290\" x1=\"50.00\" y1=\"94\" x2=\"50.00\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"300\" x1=\"132.50\" y1=\"94\" x2=\"132.50\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"310\" x1=\"215.00\" y1=\"94\" x2=\"215.00\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"320\" x1=\"297.50\" y1=\"94\" x2=\"297.50\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"330\" x1=\"380.00\" y1=\"94\" x2=\"380.00\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"340\" x1=\"462.50\" y1=\"94\" x2=\"462.50\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"350\" x1=\"545.00\" y1=\"94\" x2=\"545.00\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"360\" x1=\"627.50\" y1=\"94\" x2=\"627.50\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"370\" x1=\"710.00\" y1=\"94\" x2=\"710.00\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"297.5\" cy=\"100\" r=\"4.5\" fill=\"#1d2a3a\"/>\n<text class=\"lab\" x=\"297.50\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1d2a3a\">320</text>\n<path class=\"hop\" d=\"M 297.50 94 Q 215.00 58.0 132.50 94\" fill=\"none\" stroke=\"#0b7a9e\" stroke-width=\"2.2\"/>\n<polygon points=\"132.5,94 126.5,85 137.5,86\" fill=\"#0b7a9e\"/>\n<circle cx=\"132.5\" cy=\"100\" r=\"3.5\" fill=\"#0b7a9e\"/>\n<rect x=\"115.5\" y=\"112\" width=\"34\" height=\"24\" rx=\"3\" fill=\"#fff4d6\" stroke=\"#e03a24\" stroke-width=\"2\"/>\n<text class=\"unknown\" x=\"132.5\" y=\"130\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#e03a24\">?</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(310\\)",
        "correct": false,
        "feedback": "Chose \\(310\\). Counted the starting mark as the first step back, so only one gap of \\(10\\) was crossed: \\(320 − 10 = 310\\). The hop is \\(20\\), so it lands on \\(320 − 20 = 300\\).",
        "misconceptionId": "G4-NUMLINE:d19-A"
      },
      {
        "text": "\\(320\\)",
        "correct": false,
        "feedback": "Chose \\(320\\). That is where the hop starts. The hop lands \\(20\\) back from there: \\(320 − 20 = 300\\).",
        "misconceptionId": "G4-NUMLINE:d19-B"
      },
      {
        "text": "\\(300\\)",
        "correct": true,
        "feedback": "Correct. The hop starts at \\(320\\) and goes back \\(20\\): \\(320 − 20 = 300\\)."
      },
      {
        "text": "\\(280\\)",
        "correct": false,
        "feedback": "Chose \\(280\\). Hopped back twice instead of once: \\(320 − 20 − 20 = 280\\). There is one hop, so \\(320 − 20 = 300\\).",
        "misconceptionId": "G4-DOUBLE:d19-D"
      }
    ],
    "backward": "Reading marks on a number line, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d19-A",
        "description": "Chose \\(310\\)",
        "rootCause": "Number Line Reading Error — Counted the starting mark as the first step back, so only one gap of \\(10\\) was crossed: \\(320 − 10 = 310\\).",
        "remediation": "The hop is \\(20\\), so it lands on \\(320 − 20 = 300\\)."
      },
      {
        "misconceptionId": "G4-NUMLINE:d19-B",
        "description": "Chose \\(320\\)",
        "rootCause": "Number Line Reading Error — That is where the hop starts.",
        "remediation": "The hop lands \\(20\\) back from there: \\(320 − 20 = 300\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d19-D",
        "description": "Chose \\(280\\)",
        "rootCause": "Number Counted Twice or Left Out — Hopped back twice instead of once: \\(320 − 20 − 20 = 280\\).",
        "remediation": "There is one hop, so \\(320 − 20 = 300\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "Estimate \\(272 − 241\\) by rounding each number to the nearest ten.",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). That rounds the first number the wrong way. Round each number to the nearest ten: \\(270 − 240 = 30\\).",
        "misconceptionId": "G4-ROUND:d20-A"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. Round each number to the nearest ten: \\(270 − 240 = 30\\)."
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). That rounds to the nearest hundred, not the nearest ten. Round each number to the nearest ten: \\(270 − 240 = 30\\).",
        "misconceptionId": "G4-ROUND:d20-C"
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). That is the exact answer, but the question asks for an estimate. Round each number to the nearest ten: \\(270 − 240 = 30\\).",
        "misconceptionId": "G4-WRONGQ:d20-D"
      }
    ],
    "backward": "Rounding to the nearest ten and hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d20-A",
        "description": "Chose \\(40\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds the first number the wrong way.",
        "remediation": "Round each number to the nearest ten: \\(270 − 240 = 30\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d20-C",
        "description": "Chose \\(100\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds to the nearest hundred, not the nearest ten.",
        "remediation": "Round each number to the nearest ten: \\(270 − 240 = 30\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d20-D",
        "description": "Chose \\(31\\)",
        "rootCause": "Wrong Value Reported — That is the exact answer, but the question asks for an estimate.",
        "remediation": "Round each number to the nearest ten: \\(270 − 240 = 30\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "What is \\(61 + 43 + 39\\)?",
    "options": [
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). That leaves out a whole pair of numbers and keeps only one. Two of the numbers make \\(100\\): \\(61 + 39 = 100\\). Then \\(100 + 43 = 143\\).",
        "misconceptionId": "G4-PAIRS:d21-A"
      },
      {
        "text": "\\(104\\)",
        "correct": false,
        "feedback": "Chose \\(104\\). That leaves out one of the numbers. The pair \\(61 + 39\\) makes \\(100\\), and \\(100 + 43 = 143\\).",
        "misconceptionId": "G4-DOUBLE:d21-B"
      },
      {
        "text": "\\(143\\)",
        "correct": true,
        "feedback": "Correct. Two of the numbers make \\(100\\): \\(61 + 39 = 100\\). Then \\(100 + 43 = 143\\)."
      },
      {
        "text": "\\(186\\)",
        "correct": false,
        "feedback": "Chose \\(186\\). That adds one number twice. The pair \\(61 + 39\\) makes \\(100\\), and \\(100 + 43 = 143\\).",
        "misconceptionId": "G4-DOUBLE:d21-D"
      }
    ],
    "backward": "Adding and taking away tens and hundreds, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d21-A",
        "description": "Chose \\(43\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That leaves out a whole pair of numbers and keeps only one.",
        "remediation": "Two of the numbers make \\(100\\): \\(61 + 39 = 100\\). Then \\(100 + 43 = 143\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d21-B",
        "description": "Chose \\(104\\)",
        "rootCause": "Number Counted Twice or Left Out — That leaves out one of the numbers.",
        "remediation": "The pair \\(61 + 39\\) makes \\(100\\), and \\(100 + 43 = 143\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d21-D",
        "description": "Chose \\(186\\)",
        "rootCause": "Number Counted Twice or Left Out — That adds one number twice.",
        "remediation": "The pair \\(61 + 39\\) makes \\(100\\), and \\(100 + 43 = 143\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "Add \\(280\\) and \\(576\\). Which digit is in the hundreds place of the sum?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That leaves out a carry from one column to the next. \\(280 + 576 = 856\\), and its hundreds digit is \\(8\\).",
        "misconceptionId": "G4-CARRY:d22-A"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(280 + 576 = 856\\), and the hundreds digit of \\(856\\) is \\(8\\)."
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). That puts the digits together without lining the places up, ones to tens. \\(280 + 576 = 856\\), and the hundreds digit of \\(856\\) is \\(8\\).",
        "misconceptionId": "G4-PLACEVALUE:d22-C"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). That works out the difference of the two numbers. Here they are added. \\(280 + 576 = 856\\), and its hundreds digit is \\(8\\).",
        "misconceptionId": "G4-ARITH:d22-D"
      }
    ],
    "backward": "Adding and subtracting three-digit numbers with carrying and borrowing, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d22-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry from one column to the next.",
        "remediation": "\\(280 + 576 = 856\\), and its hundreds digit is \\(8\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d22-C",
        "description": "Chose \\(0\\)",
        "rootCause": "Place Value Confused (Digit Value) — That puts the digits together without lining the places up, ones to tens.",
        "remediation": "\\(280 + 576 = 856\\), and the hundreds digit of \\(856\\) is \\(8\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d22-D",
        "description": "Chose \\(2\\)",
        "rootCause": "Computation Error — That works out the difference of the two numbers.",
        "remediation": "Here they are added. \\(280 + 576 = 856\\), and its hundreds digit is \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Which number must be added to \\(532\\) to make \\(1000\\)?",
    "options": [
      {
        "text": "\\(458\\)",
        "correct": false,
        "feedback": "Chose \\(458\\). Reduced the tens a second time when regrouping across the zeros: \\(1000\\) becomes \\(9\\) hundreds, \\(9\\) tens and \\(10\\) ones, but the tens was dropped again to \\(8\\), so \\(8 − 3 = 5\\) and the answer reads \\(458\\). The tens stays \\(9\\), \\(9 − 3 = 6\\), so \\(1000 − 532 = 468\\).",
        "misconceptionId": "G4-BORROW:d23-A"
      },
      {
        "text": "\\(578\\)",
        "correct": false,
        "feedback": "Chose \\(578\\). That makes \\(10\\) from every digit, but only the last digit makes \\(10\\); the others make \\(9\\). \\(1000 − 532 = 468\\).",
        "misconceptionId": "G4-BORROW:d23-B"
      },
      {
        "text": "\\(68\\)",
        "correct": false,
        "feedback": "Chose \\(68\\). That only reaches the next hundred. \\(1000 − 532 = 468\\).",
        "misconceptionId": "G4-INCOMPLETE:d23-C"
      },
      {
        "text": "\\(468\\)",
        "correct": true,
        "feedback": "Correct. The number needed is \\(1000 − 532 = 468\\)."
      }
    ],
    "backward": "Adding and subtracting in more than one step, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:d23-A",
        "description": "Chose \\(458\\)",
        "rootCause": "Borrowing Error in Subtraction — Reduced the tens a second time when regrouping across the zeros: \\(1000\\) becomes \\(9\\) hundreds, \\(9\\) tens and \\(10\\) ones, but the tens was dropped again to \\(8\\), so \\(8 − 3 = 5\\) and the answer reads \\(458\\).",
        "remediation": "The tens stays \\(9\\), \\(9 − 3 = 6\\), so \\(1000 − 532 = 468\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d23-B",
        "description": "Chose \\(578\\)",
        "rootCause": "Borrowing Error in Subtraction — That makes \\(10\\) from every digit, but only the last digit makes \\(10\\); the others make \\(9\\).",
        "remediation": "\\(1000 − 532 = 468\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d23-C",
        "description": "Chose \\(68\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That only reaches the next hundred.",
        "remediation": "\\(1000 − 532 = 468\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A transport office registers \\(903\\) vehicles on Monday and \\(165\\) vehicles on Tuesday. How many fewer vehicles are registered on Tuesday?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 124\" width=\"760\" height=\"124\" role=\"img\" aria-label=\"bar model: bar Monday of 903, bar Tuesday of 165, the gap between the ends of the bars is marked with a question mark\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>bar model: bar Monday of 903, bar Tuesday of 165, the gap between the ends of the bars is marked with a question mark</title>\n<rect width=\"760\" height=\"124\" rx=\"10\" fill=\"#fff4d6\"/>\n<rect class=\"bar\" data-value=\"903\" x=\"130\" y=\"18\" width=\"560.00\" height=\"34\" rx=\"3\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"40.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#1d2a3a\">Monday</text>\n<text class=\"val\" x=\"410.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#fff4d6\">903</text>\n<rect class=\"bar\" data-value=\"165\" x=\"130\" y=\"70\" width=\"102.33\" height=\"34\" rx=\"3\" fill=\"#1f9a55\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"92.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#1d2a3a\">Tuesday</text>\n<text class=\"val\" x=\"181.2\" y=\"92.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#fff4d6\">165</text>\n<line x1=\"232.3\" y1=\"52\" x2=\"232.3\" y2=\"70\" stroke=\"#e03a24\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><line x1=\"690.0\" y1=\"52\" x2=\"690.0\" y2=\"70\" stroke=\"#e03a24\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/>\n<line x1=\"232.3\" y1=\"61\" x2=\"690.0\" y2=\"61\" stroke=\"#e03a24\" stroke-width=\"2.5\"/>\n<rect x=\"447.2\" y=\"48\" width=\"28\" height=\"26\" rx=\"4\" fill=\"#fff4d6\" stroke=\"#e03a24\" stroke-width=\"2\"/>\n<text x=\"461.2\" y=\"67\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#e03a24\">?</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(903\\)",
        "correct": false,
        "feedback": "Chose \\(903\\). That is the bigger number, not how many more. To find how many fewer, take the smaller from the larger: \\(903 − 165 = 738\\).",
        "misconceptionId": "G4-COMPARE:d24-A"
      },
      {
        "text": "\\(862\\)",
        "correct": false,
        "feedback": "Chose \\(862\\). That takes the smaller digit from the larger in each column. To find how many fewer, take the smaller from the larger: \\(903 − 165 = 738\\).",
        "misconceptionId": "G4-BORROW:d24-B"
      },
      {
        "text": "\\(748\\)",
        "correct": false,
        "feedback": "Chose \\(748\\). That borrows but does not reduce the next column. To find how many fewer, take the smaller from the larger: \\(903 − 165 = 738\\).",
        "misconceptionId": "G4-BORROW:d24-C"
      },
      {
        "text": "\\(738\\)",
        "correct": true,
        "feedback": "Correct. How many fewer is the difference: \\(903 − 165 = 738\\)."
      }
    ],
    "backward": "Solving addition and subtraction story problems, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d24-A",
        "description": "Chose \\(903\\)",
        "rootCause": "Values Not Actually Compared — That is the bigger number, not how many more.",
        "remediation": "To find how many fewer, take the smaller from the larger: \\(903 − 165 = 738\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d24-B",
        "description": "Chose \\(862\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in each column.",
        "remediation": "To find how many fewer, take the smaller from the larger: \\(903 − 165 = 738\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d24-C",
        "description": "Chose \\(748\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the next column.",
        "remediation": "To find how many fewer, take the smaller from the larger: \\(903 − 165 = 738\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "A post office handles \\(368\\) parcels on Monday and \\(292\\) on Tuesday. Round each to the nearest ten to estimate how many more parcels were handled on Monday.",
    "options": [
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). That drops the last digits so every number goes down. Round each number to the nearest ten: \\(370 − 290 = 80\\).",
        "misconceptionId": "G4-ROUND:r1-A"
      },
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). That rounds only one of the numbers. Round each number to the nearest ten: \\(370 − 290 = 80\\).",
        "misconceptionId": "G4-ROUND:r1-B"
      },
      {
        "text": "\\(80\\)",
        "correct": true,
        "feedback": "Correct. Round each number to the nearest ten: \\(370 − 290 = 80\\)."
      },
      {
        "text": "\\(660\\)",
        "correct": false,
        "feedback": "Chose \\(660\\). That adds the rounded numbers, but the question needs the difference. Round each number to the nearest ten: \\(370 − 290 = 80\\).",
        "misconceptionId": "G4-ROUND:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating a difference by rounding to the nearest ten.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r1-A",
        "description": "Chose \\(70\\)",
        "rootCause": "Rounding or Significant Figures Error — That drops the last digits so every number goes down.",
        "remediation": "Round each number to the nearest ten: \\(370 − 290 = 80\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r1-B",
        "description": "Chose \\(78\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds only one of the numbers.",
        "remediation": "Round each number to the nearest ten: \\(370 − 290 = 80\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r1-D",
        "description": "Chose \\(660\\)",
        "rootCause": "Rounding or Significant Figures Error — That adds the rounded numbers, but the question needs the difference.",
        "remediation": "Round each number to the nearest ten: \\(370 − 290 = 80\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "A table of house points shows Red house with \\(16\\) points, Blue house with ___ points and \\(495\\) points in all. How many points does Blue house have?",
    "options": [
      {
        "text": "\\(4790\\)",
        "correct": false,
        "feedback": "Chose \\(4790\\). Subtracted with both numbers written one place too far left: \\(4950 − 160 = 4790\\). In their own places, \\(495 − 16 = 479\\).",
        "misconceptionId": "G4-PLACEVALUE:r2-A"
      },
      {
        "text": "\\(479\\)",
        "correct": true,
        "feedback": "Correct. The missing number is the total take away the part: \\(495 − 16 = 479\\)."
      },
      {
        "text": "\\(489\\)",
        "correct": false,
        "feedback": "Chose \\(489\\). Borrowed for the ones but left the tens digit at \\(9\\): \\(15 − 6 = 9\\) and \\(9 − 1 = 8\\), giving \\(489\\). The tens drops to \\(8\\), so \\(8 − 1 = 7\\) and \\(495 − 16 = 479\\).",
        "misconceptionId": "G4-BORROW:r2-C"
      },
      {
        "text": "\\(79\\)",
        "correct": false,
        "feedback": "Chose \\(79\\). That takes the part from only the last two digits of the total and ignores the rest, so the answer is not the whole total take away the part. \\(495 − 16 = 479\\).",
        "misconceptionId": "G4-MISSINGPART:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing part of a sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r2-A",
        "description": "Chose \\(4790\\)",
        "rootCause": "Place Value Confused (Digit Value) — Subtracted with both numbers written one place too far left: \\(4950 − 160 = 4790\\).",
        "remediation": "In their own places, \\(495 − 16 = 479\\)."
      },
      {
        "misconceptionId": "G4-BORROW:r2-C",
        "description": "Chose \\(489\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed for the ones but left the tens digit at \\(9\\): \\(15 − 6 = 9\\) and \\(9 − 1 = 8\\), giving \\(489\\).",
        "remediation": "The tens drops to \\(8\\), so \\(8 − 1 = 7\\) and \\(495 − 16 = 479\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:r2-D",
        "description": "Chose \\(79\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That takes the part from only the last two digits of the total and ignores the rest, so the answer is not the whole total take away the part.",
        "remediation": "\\(495 − 16 = 479\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "Three cricket batters score \\(35\\), \\(49\\) and \\(65\\) runs. What is their total?",
    "options": [
      {
        "text": "\\(148\\)",
        "correct": false,
        "feedback": "Chose \\(148\\). Added the ones as \\(5 + 9 + 5 = 18\\) instead of \\(19\\), writing \\(8\\) and carrying \\(1\\), which gives \\(148\\). \\(5 + 9 + 5 = 19\\), so the total is \\(149\\).",
        "misconceptionId": "G4-CARRY:r3-A"
      },
      {
        "text": "\\(149\\)",
        "correct": true,
        "feedback": "Correct. Two of the numbers make \\(100\\): \\(35 + 65 = 100\\). Then \\(100 + 49 = 149\\)."
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Wrote the last digit of each column and dropped every carry: \\(5 + 9 + 5 = 19\\) wrote \\(9\\), and \\(3 + 4 + 6 = 13\\) wrote \\(3\\), giving \\(39\\). With the carries, \\(19\\) is \\(9\\) carry \\(1\\) and \\(3 + 4 + 6 + 1 = 14\\), so the total is \\(149\\).",
        "misconceptionId": "G4-CARRY:r3-C"
      },
      {
        "text": "\\(139\\)",
        "correct": false,
        "feedback": "Chose \\(139\\). That treats the pair as making \\(90\\), not \\(100\\). The pair \\(35 + 65\\) makes \\(100\\), and \\(100 + 49 = 149\\).",
        "misconceptionId": "G4-PAIRS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding three numbers by pairing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:r3-A",
        "description": "Chose \\(148\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added the ones as \\(5 + 9 + 5 = 18\\) instead of \\(19\\), writing \\(8\\) and carrying \\(1\\), which gives \\(148\\).",
        "remediation": "\\(5 + 9 + 5 = 19\\), so the total is \\(149\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r3-C",
        "description": "Chose \\(39\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Wrote the last digit of each column and dropped every carry: \\(5 + 9 + 5 = 19\\) wrote \\(9\\), and \\(3 + 4 + 6 = 13\\) wrote \\(3\\), giving \\(39\\).",
        "remediation": "With the carries, \\(19\\) is \\(9\\) carry \\(1\\) and \\(3 + 4 + 6 + 1 = 14\\), so the total is \\(149\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:r3-D",
        "description": "Chose \\(139\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That treats the pair as making \\(90\\), not \\(100\\).",
        "remediation": "The pair \\(35 + 65\\) makes \\(100\\), and \\(100 + 49 = 149\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Which number makes the sentence \\(776 = 237\\) + ? true?",
    "options": [
      {
        "text": "\\(539\\)",
        "correct": true,
        "feedback": "Correct. The missing part is \\(776 − 237 = 539\\)."
      },
      {
        "text": "\\(1013\\)",
        "correct": false,
        "feedback": "Chose \\(1013\\). That adds the two numbers instead of finding the missing part. The missing part is \\(776 − 237 = 539\\).",
        "misconceptionId": "G4-MISSINGPART:r4-B"
      },
      {
        "text": "\\(541\\)",
        "correct": false,
        "feedback": "Chose \\(541\\). That takes the smaller digit from the larger in each column. The missing part is \\(776 − 237 = 539\\).",
        "misconceptionId": "G4-BORROW:r4-C"
      },
      {
        "text": "\\(549\\)",
        "correct": false,
        "feedback": "Chose \\(549\\). That borrows but does not reduce the next column. The missing part is \\(776 − 237 = 539\\).",
        "misconceptionId": "G4-BORROW:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the number that balances a sentence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MISSINGPART:r4-B",
        "description": "Chose \\(1013\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That adds the two numbers instead of finding the missing part.",
        "remediation": "The missing part is \\(776 − 237 = 539\\)."
      },
      {
        "misconceptionId": "G4-BORROW:r4-C",
        "description": "Chose \\(541\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in each column.",
        "remediation": "The missing part is \\(776 − 237 = 539\\)."
      },
      {
        "misconceptionId": "G4-BORROW:r4-D",
        "description": "Chose \\(549\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the next column.",
        "remediation": "The missing part is \\(776 − 237 = 539\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A village mela had \\(747\\) visitors on day one and \\(308\\) on day two. How many fewer came on day two?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 124\" width=\"760\" height=\"124\" role=\"img\" aria-label=\"bar model: bar first day of 747, bar second day of 308, the gap between the ends of the bars is marked with a question mark\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>bar model: bar first day of 747, bar second day of 308, the gap between the ends of the bars is marked with a question mark</title>\n<rect width=\"760\" height=\"124\" rx=\"10\" fill=\"#effcf7\"/>\n<rect class=\"bar\" data-value=\"747\" x=\"130\" y=\"18\" width=\"560.00\" height=\"34\" rx=\"3\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"40.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#103a3a\">first day</text>\n<text class=\"val\" x=\"410.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#effcf7\">747</text>\n<rect class=\"bar\" data-value=\"308\" x=\"130\" y=\"70\" width=\"230.90\" height=\"34\" rx=\"3\" fill=\"#f0642f\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"92.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#103a3a\">second day</text>\n<text class=\"val\" x=\"245.4\" y=\"92.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#effcf7\">308</text>\n<line x1=\"360.9\" y1=\"52\" x2=\"360.9\" y2=\"70\" stroke=\"#e8501f\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><line x1=\"690.0\" y1=\"52\" x2=\"690.0\" y2=\"70\" stroke=\"#e8501f\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/>\n<line x1=\"360.9\" y1=\"61\" x2=\"690.0\" y2=\"61\" stroke=\"#e8501f\" stroke-width=\"2.5\"/>\n<rect x=\"511.4\" y=\"48\" width=\"28\" height=\"26\" rx=\"4\" fill=\"#effcf7\" stroke=\"#e8501f\" stroke-width=\"2\"/>\n<text x=\"525.4\" y=\"67\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#e8501f\">?</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(429\\)",
        "correct": false,
        "feedback": "Chose \\(429\\). Reduced the tens twice after borrowing for the ones: the \\(4\\) tens dropped to \\(2\\) instead of \\(3\\), so \\(2 − 0 = 2\\) and the answer reads \\(429\\). It drops once, \\(3 − 0 = 3\\), so \\(747 − 308 = 439\\).",
        "misconceptionId": "G4-BORROW:r5-A"
      },
      {
        "text": "\\(1055\\)",
        "correct": false,
        "feedback": "Chose \\(1055\\). That adds the two numbers, but the question asks for the difference. To find how many fewer, take the smaller from the larger: \\(747 − 308 = 439\\).",
        "misconceptionId": "G4-WRONGQ:r5-B"
      },
      {
        "text": "\\(449\\)",
        "correct": false,
        "feedback": "Chose \\(449\\). That borrows but does not reduce the next column. To find how many fewer, take the smaller from the larger: \\(747 − 308 = 439\\).",
        "misconceptionId": "G4-BORROW:r5-C"
      },
      {
        "text": "\\(439\\)",
        "correct": true,
        "feedback": "Correct. How many fewer is the difference: \\(747 − 308 = 439\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many fewer one group has.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:r5-A",
        "description": "Chose \\(429\\)",
        "rootCause": "Borrowing Error in Subtraction — Reduced the tens twice after borrowing for the ones: the \\(4\\) tens dropped to \\(2\\) instead of \\(3\\), so \\(2 − 0 = 2\\) and the answer reads \\(429\\).",
        "remediation": "It drops once, \\(3 − 0 = 3\\), so \\(747 − 308 = 439\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:r5-B",
        "description": "Chose \\(1055\\)",
        "rootCause": "Wrong Value Reported — That adds the two numbers, but the question asks for the difference.",
        "remediation": "To find how many fewer, take the smaller from the larger: \\(747 − 308 = 439\\)."
      },
      {
        "misconceptionId": "G4-BORROW:r5-C",
        "description": "Chose \\(449\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the next column.",
        "remediation": "To find how many fewer, take the smaller from the larger: \\(747 − 308 = 439\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "A hop of \\(20\\) is drawn on a number line from \\(180\\), going on. What number is at the end of the hop?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 150\" width=\"760\" height=\"150\" role=\"img\" aria-label=\"number line from 150 to 230, marks every 10, the end of the hop is not labelled; a hop from 180 to 200\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 150 to 230, marks every 10, the end of the hop is not labelled; a hop from 180 to 200</title>\n<rect width=\"760\" height=\"150\" rx=\"10\" fill=\"#effcf7\"/>\n<line x1=\"26\" y1=\"100\" x2=\"734\" y2=\"100\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<polygon points=\"20,100 30,95 30,105\" fill=\"#103a3a\"/>\n<polygon points=\"740,100 730,95 730,105\" fill=\"#103a3a\"/>\n<line class=\"tick\" data-value=\"150\" x1=\"50.00\" y1=\"94\" x2=\"50.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"160\" x1=\"132.50\" y1=\"94\" x2=\"132.50\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"170\" x1=\"215.00\" y1=\"94\" x2=\"215.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"180\" x1=\"297.50\" y1=\"94\" x2=\"297.50\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"190\" x1=\"380.00\" y1=\"94\" x2=\"380.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"200\" x1=\"462.50\" y1=\"94\" x2=\"462.50\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"210\" x1=\"545.00\" y1=\"94\" x2=\"545.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"220\" x1=\"627.50\" y1=\"94\" x2=\"627.50\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"230\" x1=\"710.00\" y1=\"94\" x2=\"710.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"297.5\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"297.50\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">180</text>\n<path class=\"hop\" d=\"M 297.50 94 Q 380.00 38.0 462.50 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"462.5,94 456.5,85 467.5,86\" fill=\"#e8501f\"/>\n<circle cx=\"462.5\" cy=\"100\" r=\"3.5\" fill=\"#e8501f\"/>\n<rect x=\"445.5\" y=\"112\" width=\"34\" height=\"24\" rx=\"3\" fill=\"#effcf7\" stroke=\"#e8501f\" stroke-width=\"2\"/>\n<text class=\"unknown\" x=\"462.5\" y=\"130\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#e8501f\">?</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(380\\)",
        "correct": false,
        "feedback": "Chose \\(380\\). That uses a hop of \\(200\\), but the hop is \\(20\\) long.",
        "misconceptionId": "G4-NUMLINE:r6-A"
      },
      {
        "text": "\\(200\\)",
        "correct": true,
        "feedback": "Correct. The hop starts at \\(180\\) and goes on \\(20\\): \\(180 + 20 = 200\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). That is the size of the hop, not where it lands. \\(180 + 20 = 200\\).",
        "misconceptionId": "G4-NUMLINE:r6-C"
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). That hops the wrong way: this hop goes on, so \\(180 + 20 = 200\\).",
        "misconceptionId": "G4-NUMLINE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading where a hop on a number line lands.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:r6-A",
        "description": "Chose \\(380\\)",
        "rootCause": "Number Line Reading Error — That uses a hop of \\(200\\), but the hop is \\(20\\) long.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:r6-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Number Line Reading Error — That is the size of the hop, not where it lands.",
        "remediation": "\\(180 + 20 = 200\\)."
      },
      {
        "misconceptionId": "G4-NUMLINE:r6-D",
        "description": "Chose \\(160\\)",
        "rootCause": "Number Line Reading Error — That hops the wrong way: this hop goes on, so \\(180 + 20 = 200\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "At a bakery the takings are ₹ \\(324\\) and ₹ \\(157\\). Round each to the nearest ten to estimate the total takings.",
    "options": [
      {
        "text": "\\(470\\)",
        "correct": false,
        "feedback": "Chose \\(470\\). That drops the last digits so every number goes down. Round each number to the nearest ten: \\(320 + 160 = 480\\).",
        "misconceptionId": "G4-ROUND:r7-A"
      },
      {
        "text": "\\(480\\)",
        "correct": true,
        "feedback": "Correct. Round each number to the nearest ten: \\(320 + 160 = 480\\)."
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). That subtracts the rounded numbers, but the question needs the sum. Round each number to the nearest ten: \\(320 + 160 = 480\\).",
        "misconceptionId": "G4-ROUND:r7-C"
      },
      {
        "text": "\\(477\\)",
        "correct": false,
        "feedback": "Chose \\(477\\). That rounds only one of the numbers. Round each number to the nearest ten: \\(320 + 160 = 480\\).",
        "misconceptionId": "G4-ROUND:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating a sum by rounding to the nearest ten.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r7-A",
        "description": "Chose \\(470\\)",
        "rootCause": "Rounding or Significant Figures Error — That drops the last digits so every number goes down.",
        "remediation": "Round each number to the nearest ten: \\(320 + 160 = 480\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r7-C",
        "description": "Chose \\(160\\)",
        "rootCause": "Rounding or Significant Figures Error — That subtracts the rounded numbers, but the question needs the sum.",
        "remediation": "Round each number to the nearest ten: \\(320 + 160 = 480\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r7-D",
        "description": "Chose \\(477\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds only one of the numbers.",
        "remediation": "Round each number to the nearest ten: \\(320 + 160 = 480\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A sweet shop starts with \\(650\\) sweets and sells \\(207\\). How many sweets are left?",
    "options": [
      {
        "text": "\\(650\\)",
        "correct": false,
        "feedback": "Chose \\(650\\). That is the number at the start; the change has not been made. \\(650 − 207 = 443\\).",
        "misconceptionId": "G4-INCOMPLETE:r8-A"
      },
      {
        "text": "\\(453\\)",
        "correct": false,
        "feedback": "Chose \\(453\\). Borrowed for the ones but left the tens digit unchanged at \\(5\\): \\(10 − 7 = 3\\), \\(5 − 0 = 5\\) and \\(6 − 2 = 4\\), giving \\(453\\). The tens drops to \\(4\\), so \\(650 − 207 = 443\\).",
        "misconceptionId": "G4-BORROW:r8-B"
      },
      {
        "text": "\\(443\\)",
        "correct": true,
        "feedback": "Correct. \\(650 − 207 = 443\\)."
      },
      {
        "text": "\\(857\\)",
        "correct": false,
        "feedback": "Chose \\(857\\). That adds, but the sweets are sold, so they are taken away. \\(650 − 207 = 443\\).",
        "misconceptionId": "G4-WRONGOP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the number after a gain or a loss.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r8-A",
        "description": "Chose \\(650\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the number at the start; the change has not been made.",
        "remediation": "\\(650 − 207 = 443\\)."
      },
      {
        "misconceptionId": "G4-BORROW:r8-B",
        "description": "Chose \\(453\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed for the ones but left the tens digit unchanged at \\(5\\): \\(10 − 7 = 3\\), \\(5 − 0 = 5\\) and \\(6 − 2 = 4\\), giving \\(453\\).",
        "remediation": "The tens drops to \\(4\\), so \\(650 − 207 = 443\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r8-D",
        "description": "Chose \\(857\\)",
        "rootCause": "Wrong Operation Substituted — That adds, but the sweets are sold, so they are taken away.",
        "remediation": "\\(650 − 207 = 443\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "At a sweet shop the sales were ₹ \\(127\\) before noon and ₹ \\(719\\) after. Which digit is in the tens place of the total number of rupees?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(127 + 719 = 846\\), and the tens digit of \\(846\\) is \\(4\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). That puts the digits together without lining the places up, ones to tens. \\(127 + 719 = 846\\), and the tens digit of \\(846\\) is \\(4\\).",
        "misconceptionId": "G4-PLACEVALUE:r9-B"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That is a different digit of the sum, not the one in the place the question asks about. \\(127 + 719 = 846\\), and its tens digit is \\(4\\).",
        "misconceptionId": "G4-WRONGQ:r9-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That counts the same carry two times. \\(127 + 719 = 846\\), and its tens digit is \\(4\\).",
        "misconceptionId": "G4-CARRY:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a place in the sum of two numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r9-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Place Value Confused (Digit Value) — That puts the digits together without lining the places up, ones to tens.",
        "remediation": "\\(127 + 719 = 846\\), and the tens digit of \\(846\\) is \\(4\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:r9-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Value Reported — That is a different digit of the sum, not the one in the place the question asks about.",
        "remediation": "\\(127 + 719 = 846\\), and its tens digit is \\(4\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r9-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the same carry two times.",
        "remediation": "\\(127 + 719 = 846\\), and its tens digit is \\(4\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Two school bags together should cost ₹ \\(1000\\) at a bag shop. One costs ₹ \\(344\\). How many rupees does the other cost?",
    "options": [
      {
        "text": "\\(646\\)",
        "correct": false,
        "feedback": "Chose \\(646\\). Dropped the tens a second time when regrouping across the zeros: \\(1000\\) becomes \\(9\\) hundreds, \\(9\\) tens and \\(10\\) ones, but the tens went down again to \\(8\\), so \\(8 − 4 = 4\\) and the answer reads \\(646\\). The tens stays \\(9\\), \\(9 − 4 = 5\\), so \\(1000 − 344 = 656\\).",
        "misconceptionId": "G4-BORROW:r10-A"
      },
      {
        "text": "\\(655\\)",
        "correct": false,
        "feedback": "Chose \\(655\\). That makes \\(9\\) from every digit, but the last digit must make \\(10\\). \\(1000 − 344 = 656\\).",
        "misconceptionId": "G4-BORROW:r10-B"
      },
      {
        "text": "\\(6560\\)",
        "correct": false,
        "feedback": "Chose \\(6560\\). Subtracted with both numbers shifted one place to the left: \\(10\\,000 − 3440 = 6560\\). In their own places, \\(1000 − 344 = 656\\).",
        "misconceptionId": "G4-PLACEVALUE:r10-C"
      },
      {
        "text": "\\(656\\)",
        "correct": true,
        "feedback": "Correct. The number needed is \\(1000 − 344 = 656\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding what to add to reach a target.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:r10-A",
        "description": "Chose \\(646\\)",
        "rootCause": "Borrowing Error in Subtraction — Dropped the tens a second time when regrouping across the zeros: \\(1000\\) becomes \\(9\\) hundreds, \\(9\\) tens and \\(10\\) ones, but the tens went down again to \\(8\\), so \\(8 − 4 = 4\\) and the answer reads \\(646\\).",
        "remediation": "The tens stays \\(9\\), \\(9 − 4 = 5\\), so \\(1000 − 344 = 656\\)."
      },
      {
        "misconceptionId": "G4-BORROW:r10-B",
        "description": "Chose \\(655\\)",
        "rootCause": "Borrowing Error in Subtraction — That makes \\(9\\) from every digit, but the last digit must make \\(10\\).",
        "remediation": "\\(1000 − 344 = 656\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r10-C",
        "description": "Chose \\(6560\\)",
        "rootCause": "Place Value Confused (Digit Value) — Subtracted with both numbers shifted one place to the left: \\(10\\,000 − 3440 = 6560\\).",
        "remediation": "In their own places, \\(1000 − 344 = 656\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "Take \\(99\\) away from \\(396\\).",
    "options": [
      {
        "text": "\\(287\\)",
        "correct": false,
        "feedback": "Chose \\(287\\). Took away \\(100\\) and then \\(9\\) more instead of putting the \\(1\\) back: \\(396 − 100 − 9 = 287\\). \\(99\\) is \\(1\\) less than \\(100\\), so \\(396 − 100 + 1 = 297\\).",
        "misconceptionId": "G4-WRONGOP:r11-A"
      },
      {
        "text": "\\(295\\)",
        "correct": false,
        "feedback": "Chose \\(295\\). That adjusts the wrong way: \\(99\\) is \\(1\\) less than \\(100\\), so the adjustment goes the other way. \\(396 − 99 = 396 − 100 + 1 = 297\\).",
        "misconceptionId": "G4-NEARMULT:r11-B"
      },
      {
        "text": "\\(297\\)",
        "correct": true,
        "feedback": "Correct. \\(99\\) is \\(1\\) less than \\(100\\). \\(396 − 100 = 296\\), then put back \\(1\\): \\(297\\)."
      },
      {
        "text": "\\(296\\)",
        "correct": false,
        "feedback": "Chose \\(296\\). That uses \\(100\\) and forgets to adjust for the \\(1\\). \\(396 − 99 = 396 − 100 + 1 = 297\\).",
        "misconceptionId": "G4-NEARMULT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting a number just under a ten or hundred.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r11-A",
        "description": "Chose \\(287\\)",
        "rootCause": "Wrong Operation Substituted — Took away \\(100\\) and then \\(9\\) more instead of putting the \\(1\\) back: \\(396 − 100 − 9 = 287\\).",
        "remediation": "\\(99\\) is \\(1\\) less than \\(100\\), so \\(396 − 100 + 1 = 297\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:r11-B",
        "description": "Chose \\(295\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts the wrong way: \\(99\\) is \\(1\\) less than \\(100\\), so the adjustment goes the other way.",
        "remediation": "\\(396 − 99 = 396 − 100 + 1 = 297\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:r11-D",
        "description": "Chose \\(296\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That uses \\(100\\) and forgets to adjust for the \\(1\\).",
        "remediation": "\\(396 − 99 = 396 − 100 + 1 = 297\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "A row of a table counts in fifties: \\(750\\), ___, \\(850\\), \\(900\\), \\(950\\). Which number belongs in the gap?",
    "options": [
      {
        "text": "\\(750\\)",
        "correct": false,
        "feedback": "Chose \\(750\\). That is the number before the gap; the gap is one step on: \\(750 + 50 = 800\\).",
        "misconceptionId": "G4-STEPCOUNT:r12-A"
      },
      {
        "text": "\\(850\\)",
        "correct": false,
        "feedback": "Chose \\(850\\). That is the number after the gap; the gap is one step before it: \\(850 − 50 = 800\\).",
        "misconceptionId": "G4-STEPCOUNT:r12-B"
      },
      {
        "text": "\\(800\\)",
        "correct": true,
        "feedback": "Correct. The count goes up by \\(50\\) each time, so the missing number is \\(750 + 50 = 800\\)."
      },
      {
        "text": "\\(1250\\)",
        "correct": false,
        "feedback": "Chose \\(1250\\). That uses a step of \\(500\\) from the number before the gap, but the numbers shown go up by \\(50\\).",
        "misconceptionId": "G4-STEPCOUNT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing term in a counting pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r12-A",
        "description": "Chose \\(750\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is the number before the gap; the gap is one step on: \\(750 + 50 = 800\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r12-B",
        "description": "Chose \\(850\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is the number after the gap; the gap is one step before it: \\(850 − 50 = 800\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r12-D",
        "description": "Chose \\(1250\\)",
        "rootCause": "Counting Pattern Step Misapplied — That uses a step of \\(500\\) from the number before the gap, but the numbers shown go up by \\(50\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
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
  title: "Addition and Subtraction — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "Counting on and back on the number line, written and mental methods, near multiples and adding several numbers, estimating and checking, and problems in context — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: counting on and back and hopping on the number line, column addition and subtraction, adding near multiples and several numbers, estimating and checking, and problems in context. Write your working on paper before you choose. Numbers with five or more digits are written in the Indian style, with commas like 25,000 and 2,50,000.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
