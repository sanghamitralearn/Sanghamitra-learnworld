// Multiplication and Division — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch03-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch3MultiplicationDivisionL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-3-multiplication-division";
const CHAPTER_NAME = "Multiplication and Division";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Facts and meaning",
  "C2": "Written multiplication",
  "C3": "Strategies and estimating",
  "C4": "Division",
  "C5": "Problems in context",
  "C6": "Mixed problems and reasoning"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "Use \\(7 × 6\\) to find \\(700 × 6\\).",
    "options": [
      {
        "text": "\\(420\\)",
        "correct": false,
        "feedback": "Chose \\(420\\). That writes one zero too many or too few. \\(7 × 6 = 42\\), so \\(700 × 6 = 4200\\).",
        "misconceptionId": "G4-PLACEVALUE:w1-A"
      },
      {
        "text": "\\(4300\\)",
        "correct": false,
        "feedback": "Chose \\(4300\\). That recalls the table fact wrongly, so one digit of the product is out. \\(7 × 6 = 42\\), so \\(700 × 6 = 4200\\).",
        "misconceptionId": "G4-TABLES:w1-B"
      },
      {
        "text": "\\(4800\\)",
        "correct": false,
        "feedback": "Chose \\(4800\\). That uses the fact one row up or down the table. \\(7 × 6 = 42\\), so \\(700 × 6 = 4200\\).",
        "misconceptionId": "G4-MULTIPLES:w1-C"
      },
      {
        "text": "\\(4200\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 6 = 42\\), so \\(700 × 6 = 4200\\)."
      }
    ],
    "retryHint": "Recall the table fact; with tens or hundreds, multiply the plain numbers and put the zeros back.",
    "backward": "Recalling the \\(6\\) times and \\(7\\) times table facts to know that \\(7 × 6\\) makes \\(42\\), from earlier years.",
    "forward": "In Chapter 4 these tables become factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w1-A",
        "description": "Chose \\(420\\)",
        "rootCause": "Place Value Confused (Digit Value) — That writes one zero too many or too few.",
        "remediation": "\\(7 × 6 = 42\\), so \\(700 × 6 = 4200\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w1-B",
        "description": "Chose \\(4300\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls the table fact wrongly, so one digit of the product is out.",
        "remediation": "\\(7 × 6 = 42\\), so \\(700 × 6 = 4200\\)."
      },
      {
        "misconceptionId": "G4-MULTIPLES:w1-C",
        "description": "Chose \\(4800\\)",
        "rootCause": "Multiple Missed When Counting in a Table — That uses the fact one row up or down the table.",
        "remediation": "\\(7 × 6 = 42\\), so \\(700 × 6 = 4200\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Work out \\(625 ÷ 8\\). Give the quotient and the remainder.",
    "options": [
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). That drops the remainder. \\(8 × 78 = 624\\) and \\(625 − 624 = 1\\), so \\(625 ÷ 8 = 78\\) \\(r\\) \\(1\\).",
        "misconceptionId": "G4-REMAINDER:w2-A"
      },
      {
        "text": "\\(78\\) \\(r\\) \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 78 = 624\\) and \\(625 − 624 = 1\\), so \\(625 ÷ 8 = 78\\) \\(r\\) \\(1\\)."
      },
      {
        "text": "\\(78\\) \\(r\\) \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(78\\) \\(r\\) \\(8\\). That gives the divisor where the leftover belongs. \\(8 × 78 = 624\\) and \\(625 − 624 = 1\\), so \\(625 ÷ 8 = 78\\) \\(r\\) \\(1\\).",
        "misconceptionId": "G4-REMAINDER:w2-C"
      },
      {
        "text": "\\(79\\) \\(r\\) \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(79\\) \\(r\\) \\(1\\). That stops one group early or late, and bends the leftover to match. \\(8 × 78 = 624\\) and \\(625 − 624 = 1\\), so \\(625 ÷ 8 = 78\\) \\(r\\) \\(1\\).",
        "misconceptionId": "G4-REMAINDER:w2-D"
      }
    ],
    "retryHint": "Divide, then write the whole-number answer and the leftover as \"\\(r\\)\".",
    "backward": "Using the \\(8\\) times table to find the biggest multiple below a number and the leftover, from earlier years.",
    "forward": "In Chapter 5 the leftover is written as a part of one whole instead.",
    "misconceptions": [
      {
        "misconceptionId": "G4-REMAINDER:w2-A",
        "description": "Chose \\(78\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That drops the remainder.",
        "remediation": "\\(8 × 78 = 624\\) and \\(625 − 624 = 1\\), so \\(625 ÷ 8 = 78\\) \\(r\\) \\(1\\)."
      },
      {
        "misconceptionId": "G4-REMAINDER:w2-C",
        "description": "Chose \\(78\\) \\(r\\) \\(8\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That gives the divisor where the leftover belongs.",
        "remediation": "\\(8 × 78 = 624\\) and \\(625 − 624 = 1\\), so \\(625 ÷ 8 = 78\\) \\(r\\) \\(1\\)."
      },
      {
        "misconceptionId": "G4-REMAINDER:w2-D",
        "description": "Chose \\(79\\) \\(r\\) \\(1\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That stops one group early or late, and bends the leftover to match.",
        "remediation": "\\(8 × 78 = 624\\) and \\(625 − 624 = 1\\), so \\(625 ÷ 8 = 78\\) \\(r\\) \\(1\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "Use the split method on \\(154 × 5\\): multiply each part of \\(154\\) by \\(5\\) and add.",
    "options": [
      {
        "text": "\\(754\\)",
        "correct": false,
        "feedback": "Chose \\(754\\). That adds the ones part without multiplying it. Split \\(154\\) by place, multiply each part by \\(5\\), add the parts: \\(770\\).",
        "misconceptionId": "G4-SPLIT:w3-A"
      },
      {
        "text": "\\(770\\)",
        "correct": true,
        "feedback": "Correct. Split \\(154\\) by place, multiply each part by \\(5\\), add the parts: \\(770\\)."
      },
      {
        "text": "\\(554\\)",
        "correct": false,
        "feedback": "Chose \\(554\\). That keeps one part whole instead of multiplying it, then puts the two together. Split \\(154\\) by place, multiply each part by \\(5\\), add the parts: \\(770\\).",
        "misconceptionId": "G4-OPSWAP:w3-C"
      },
      {
        "text": "\\(750\\)",
        "correct": false,
        "feedback": "Chose \\(750\\). That leaves the ones part out of the split. Split \\(154\\) by place, multiply each part by \\(5\\), add the parts: \\(770\\).",
        "misconceptionId": "G4-SPLIT:w3-D"
      }
    ],
    "retryHint": "Split the number into tens and ones, multiply each part, then add the parts.",
    "backward": "Splitting a three-digit number such as \\(154\\) into \\(100\\) and \\(50\\) and \\(4\\) and handling each part, from earlier years.",
    "forward": "In Chapter 12 splitting by place is one of the steps you choose between.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SPLIT:w3-A",
        "description": "Chose \\(754\\)",
        "rootCause": "Partial Product Missed or Misplaced — That adds the ones part without multiplying it.",
        "remediation": "Split \\(154\\) by place, multiply each part by \\(5\\), add the parts: \\(770\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:w3-C",
        "description": "Chose \\(554\\)",
        "rootCause": "Wrong Operation Substituted — That keeps one part whole instead of multiplying it, then puts the two together.",
        "remediation": "Split \\(154\\) by place, multiply each part by \\(5\\), add the parts: \\(770\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:w3-D",
        "description": "Chose \\(750\\)",
        "rootCause": "Partial Product Missed or Misplaced — That leaves the ones part out of the split.",
        "remediation": "Split \\(154\\) by place, multiply each part by \\(5\\), add the parts: \\(770\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "\\(6\\) counters at the railway station each issue \\(900\\) tickets in a day. How many tickets is that?",
    "options": [
      {
        "text": "\\(5400\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 900 = 5400\\)."
      },
      {
        "text": "\\(906\\)",
        "correct": false,
        "feedback": "Chose \\(906\\). That adds the two numbers of the story. \\(6 × 900 = 5400\\).",
        "misconceptionId": "G4-WRONGOP:w4-B"
      },
      {
        "text": "\\(5406\\)",
        "correct": false,
        "feedback": "Chose \\(5406\\). That counts the groups right but puts one item too many in each group. \\(6 × 900 = 5400\\).",
        "misconceptionId": "G4-COUNT:w4-C"
      },
      {
        "text": "\\(5410\\)",
        "correct": false,
        "feedback": "Chose \\(5410\\). That writes one digit of the product wrong, so the answer is out in one place. \\(6 × 900 = 5400\\).",
        "misconceptionId": "G4-TABLES:w4-D"
      }
    ],
    "retryHint": "Count the groups, count one group, and multiply the two.",
    "backward": "Reading equal groups as multiplication when each group holds a hundreds number such as \\(900\\), from earlier years.",
    "forward": "In Chapter 12 these stories grow into problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w4-B",
        "description": "Chose \\(906\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers of the story.",
        "remediation": "\\(6 × 900 = 5400\\)."
      },
      {
        "misconceptionId": "G4-COUNT:w4-C",
        "description": "Chose \\(5406\\)",
        "rootCause": "Counting Off-By-One — That counts the groups right but puts one item too many in each group.",
        "remediation": "\\(6 × 900 = 5400\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w4-D",
        "description": "Chose \\(5410\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That writes one digit of the product wrong, so the answer is out in one place.",
        "remediation": "\\(6 × 900 = 5400\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "What is double \\(370\\)?",
    "options": [
      {
        "text": "\\(7400\\)",
        "correct": false,
        "feedback": "Chose \\(7400\\). That is ten times too large or too small. Double \\(370\\) is \\(740\\).",
        "misconceptionId": "G4-PLACEVALUE:w5-A"
      },
      {
        "text": "\\(6140\\)",
        "correct": false,
        "feedback": "Chose \\(6140\\). That doubles or halves each digit on its own, with no carry or regrouping between places. Double \\(370\\) is \\(740\\).",
        "misconceptionId": "G4-CARRY:w5-B"
      },
      {
        "text": "\\(740\\)",
        "correct": true,
        "feedback": "Correct. Double \\(370\\) is \\(740\\)."
      },
      {
        "text": "\\(750\\)",
        "correct": false,
        "feedback": "Chose \\(750\\). That gets one place wrong in the doubling or halving, so the answer is out by a little. Double \\(370\\) is \\(740\\).",
        "misconceptionId": "G4-OTHER:w5-D"
      }
    ],
    "retryHint": "Double or halve place by place, and carry or regroup between places.",
    "backward": "Doubling a multiple of ten by doubling the tens digits and keeping the zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w5-A",
        "description": "Chose \\(7400\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large or too small.",
        "remediation": "Double \\(370\\) is \\(740\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w5-B",
        "description": "Chose \\(6140\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That doubles or halves each digit on its own, with no carry or regrouping between places.",
        "remediation": "Double \\(370\\) is \\(740\\)."
      },
      {
        "misconceptionId": "G4-OTHER:w5-D",
        "description": "Chose \\(750\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That gets one place wrong in the doubling or halving, so the answer is out by a little.",
        "remediation": "Double \\(370\\) is \\(740\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A number multiplied by \\(7\\) gives \\(322\\). What is the number?",
    "options": [
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). That writes one digit of the working wrongly, so the answer is out by a little. \\(322 ÷ 7 = 46\\), because \\(7 × 46 = 322\\).",
        "misconceptionId": "G4-TABLES:w6-A"
      },
      {
        "text": "\\(46\\)",
        "correct": true,
        "feedback": "Correct. \\(322 ÷ 7 = 46\\), because \\(7 × 46 = 322\\)."
      },
      {
        "text": "\\(315\\)",
        "correct": false,
        "feedback": "Chose \\(315\\). That takes the known factor away instead of dividing by it. \\(322 ÷ 7 = 46\\), because \\(7 × 46 = 322\\).",
        "misconceptionId": "G4-OPSWAP:w6-C"
      },
      {
        "text": "\\(47\\)",
        "correct": false,
        "feedback": "Chose \\(47\\). That is a table fact one row off. \\(322 ÷ 7 = 46\\), because \\(7 × 46 = 322\\).",
        "misconceptionId": "G4-TABLES:w6-D"
      }
    ],
    "retryHint": "Undo the sentence: divide the product by the factor you know.",
    "backward": "Using multiplication and division as opposites to find a missing factor from a product, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:w6-A",
        "description": "Chose \\(56\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That writes one digit of the working wrongly, so the answer is out by a little.",
        "remediation": "\\(322 ÷ 7 = 46\\), because \\(7 × 46 = 322\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:w6-C",
        "description": "Chose \\(315\\)",
        "rootCause": "Wrong Operation Substituted — That takes the known factor away instead of dividing by it.",
        "remediation": "\\(322 ÷ 7 = 46\\), because \\(7 × 46 = 322\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w6-D",
        "description": "Chose \\(47\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That is a table fact one row off.",
        "remediation": "\\(322 ÷ 7 = 46\\), because \\(7 × 46 = 322\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "A rectangle of counters holds \\(108\\) counters, with between \\(2\\) and \\(12\\) rows and between \\(2\\) and \\(12\\) in each row. Which pair gives the rows and the number in each row?",
    "options": [
      {
        "text": "\\(10\\) and \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(10\\) and \\(11\\). That takes one number of the pair up and the other down, which changes the product. \\(9 × 12 = 108\\), and no other pair between \\(2\\) and \\(12\\) makes \\(108\\).",
        "misconceptionId": "G4-PAIRS:w7-A"
      },
      {
        "text": "\\(10\\) and \\(13\\)",
        "correct": false,
        "feedback": "Chose \\(10\\) and \\(13\\). That takes both numbers of the pair one step up, so the product is too big. \\(9 × 12 = 108\\), and no other pair between \\(2\\) and \\(12\\) makes \\(108\\).",
        "misconceptionId": "G4-STEPCOUNT:w7-B"
      },
      {
        "text": "\\(9\\) and \\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 12 = 108\\), and no other pair between \\(2\\) and \\(12\\) makes \\(108\\)."
      },
      {
        "text": "\\(88\\) and \\(20\\)",
        "correct": false,
        "feedback": "Chose \\(88\\) and \\(20\\). That picks a pair that adds to the number instead of multiplying to it. \\(9 × 12 = 108\\), and no other pair between \\(2\\) and \\(12\\) makes \\(108\\).",
        "misconceptionId": "G4-OPSWAP:w7-D"
      }
    ],
    "retryHint": "Try each table in turn: which two numbers multiply to make it?",
    "backward": "Finding two numbers from the tables up to \\(12\\) that multiply to make a given product, from earlier years.",
    "forward": "In Chapter 4 a pair like this is called a factor pair.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:w7-A",
        "description": "Chose \\(10\\) and \\(11\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That takes one number of the pair up and the other down, which changes the product.",
        "remediation": "\\(9 × 12 = 108\\), and no other pair between \\(2\\) and \\(12\\) makes \\(108\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w7-B",
        "description": "Chose \\(10\\) and \\(13\\)",
        "rootCause": "Counting Pattern Step Misapplied — That takes both numbers of the pair one step up, so the product is too big.",
        "remediation": "\\(9 × 12 = 108\\), and no other pair between \\(2\\) and \\(12\\) makes \\(108\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:w7-D",
        "description": "Chose \\(88\\) and \\(20\\)",
        "rootCause": "Wrong Operation Substituted — That picks a pair that adds to the number instead of multiplying to it.",
        "remediation": "\\(9 × 12 = 108\\), and no other pair between \\(2\\) and \\(12\\) makes \\(108\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "About how many stacks of \\(8\\) bricks can be made from \\(428\\) bricks? Round \\(428\\) down to the nearest hundred first.",
    "options": [
      {
        "text": "\\(50\\)",
        "correct": true,
        "feedback": "Correct. \\(400\\) is near \\(428\\) and divides evenly: \\(400 ÷ 8 = 50\\)."
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). That rounds to the wrong multiple of the divisor. \\(400\\) is near \\(428\\) and divides evenly: \\(400 ÷ 8 = 50\\).",
        "misconceptionId": "G4-MULTIPLES:w8-B"
      },
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). That works out the exact answer, not the estimate. \\(400\\) is near \\(428\\) and divides evenly: \\(400 ÷ 8 = 50\\).",
        "misconceptionId": "G4-ROUND:w8-C"
      },
      {
        "text": "\\(500\\)",
        "correct": false,
        "feedback": "Chose \\(500\\). That writes one zero too many in the quotient. \\(400\\) is near \\(428\\) and divides evenly: \\(400 ÷ 8 = 50\\).",
        "misconceptionId": "G4-REMAINDER:w8-D"
      }
    ],
    "retryHint": "Change the number to a near one that divides evenly, then divide.",
    "backward": "Rounding a three-digit number down to the nearest \\(100\\) by looking at the tens digit, from Ch1.",
    "forward": "In Chapter 12 estimating a quotient keeps longer divisions in check.",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:w8-B",
        "description": "Chose \\(60\\)",
        "rootCause": "Multiple Missed When Counting in a Table — That rounds to the wrong multiple of the divisor.",
        "remediation": "\\(400\\) is near \\(428\\) and divides evenly: \\(400 ÷ 8 = 50\\)."
      },
      {
        "misconceptionId": "G4-ROUND:w8-C",
        "description": "Chose \\(53\\)",
        "rootCause": "Rounding or Significant Figures Error — That works out the exact answer, not the estimate.",
        "remediation": "\\(400\\) is near \\(428\\) and divides evenly: \\(400 ÷ 8 = 50\\)."
      },
      {
        "misconceptionId": "G4-REMAINDER:w8-D",
        "description": "Chose \\(500\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That writes one zero too many in the quotient.",
        "remediation": "\\(400\\) is near \\(428\\) and divides evenly: \\(400 ÷ 8 = 50\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "□\\(88 × 6 = 1728\\). Name the covered digit.",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). That gets the carry from the column to the right wrong. \\(288 × 6 = 1728\\), so the hidden digit is \\(2\\).",
        "misconceptionId": "G4-CARRY:d1-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That takes a digit from the wrong column. \\(288 × 6 = 1728\\), so the hidden digit is \\(2\\).",
        "misconceptionId": "G4-OTHER:d1-B"
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(288 × 6 = 1728\\), so the hidden digit is \\(2\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That counts the carry as one where the column needs none, so the digit is one out. \\(288 × 6 = 1728\\), so the hidden digit is \\(2\\).",
        "misconceptionId": "G4-CARRY:d1-D"
      }
    ],
    "backward": "Working backwards in a column calculation to find a hidden digit using the opposite operation, from Ch2.",
    "forward": "In Chapter 12 the column method is used inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d1-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That gets the carry from the column to the right wrong.",
        "remediation": "\\(288 × 6 = 1728\\), so the hidden digit is \\(2\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d1-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That takes a digit from the wrong column.",
        "remediation": "\\(288 × 6 = 1728\\), so the hidden digit is \\(2\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d1-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the carry as one where the column needs none, so the digit is one out.",
        "remediation": "\\(288 × 6 = 1728\\), so the hidden digit is \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "At the village mela, \\(31\\) families each spend about ₹ \\(77\\). Rounding both numbers to the nearest ten, about how much is spent?",
    "options": [
      {
        "text": "₹ \\(2400\\)",
        "correct": true,
        "feedback": "Correct. \\(77\\) rounds to \\(80\\) and \\(31\\) to \\(30\\); \\(80 × 30 = 2400\\)."
      },
      {
        "text": "₹ \\(2100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2100\\). That rounds up where the number rounds down, or the reverse. \\(77\\) rounds to \\(80\\) and \\(31\\) to \\(30\\); \\(80 × 30 = 2400\\).",
        "misconceptionId": "G4-ROUND:d2-B"
      },
      {
        "text": "₹ \\(24\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(24\\,000\\). That writes one zero too many or too few in the product. \\(77\\) rounds to \\(80\\) and \\(31\\) to \\(30\\); \\(80 × 30 = 2400\\).",
        "misconceptionId": "G4-PLACEVALUE:d2-C"
      },
      {
        "text": "₹ \\(2480\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2480\\). That rounds only one of the numbers. \\(77\\) rounds to \\(80\\) and \\(31\\) to \\(30\\); \\(80 × 30 = 2400\\).",
        "misconceptionId": "G4-ROUND:d2-D"
      }
    ],
    "backward": "Rounding a two-digit number to the nearest ten by looking at its ones digit, from Ch1.",
    "forward": "In Chapter 12 an estimate is how you check a long answer is sensible.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d2-B",
        "description": "Chose ₹ \\(2100\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds up where the number rounds down, or the reverse.",
        "remediation": "\\(77\\) rounds to \\(80\\) and \\(31\\) to \\(30\\); \\(80 × 30 = 2400\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d2-C",
        "description": "Chose ₹ \\(24\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That writes one zero too many or too few in the product.",
        "remediation": "\\(77\\) rounds to \\(80\\) and \\(31\\) to \\(30\\); \\(80 × 30 = 2400\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d2-D",
        "description": "Chose ₹ \\(2480\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds only one of the numbers.",
        "remediation": "\\(77\\) rounds to \\(80\\) and \\(31\\) to \\(30\\); \\(80 × 30 = 2400\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "Soap bars at a market stall: a pack of \\(6\\) for ₹ \\(84\\), or a pack of \\(10\\) for ₹ \\(120\\). Which pack gives more for each rupee, and why?",
    "options": [
      {
        "text": "The pack of \\(10\\), because it holds more",
        "correct": false,
        "feedback": "Chose \"The pack of \\(10\\), because it holds more\". That picks the bigger pack without comparing the price of one. One from the first costs ₹ \\(84 ÷ 6\\) = ₹ \\(14\\), and one from the second costs ₹ \\(120 ÷ 10\\) = ₹ \\(12\\), so the pack of \\(10\\) is better value.",
        "misconceptionId": "G4-COMPARE:d3-A"
      },
      {
        "text": "The pack of \\(10\\), at ₹ \\(12\\) each",
        "correct": true,
        "feedback": "Correct. One from the first costs ₹ \\(84 ÷ 6\\) = ₹ \\(14\\), and one from the second costs ₹ \\(120 ÷ 10\\) = ₹ \\(12\\), so the pack of \\(10\\) is better value."
      },
      {
        "text": "The pack of \\(6\\), because it costs less in all",
        "correct": false,
        "feedback": "Chose \"The pack of \\(6\\), because it costs less in all\". That picks the cheaper pack without comparing the price of one. One from the first costs ₹ \\(84 ÷ 6\\) = ₹ \\(14\\), and one from the second costs ₹ \\(120 ÷ 10\\) = ₹ \\(12\\), so the pack of \\(10\\) is better value.",
        "misconceptionId": "G4-INCOMPLETE:d3-C"
      },
      {
        "text": "Neither: the two packs cost the same for one",
        "correct": false,
        "feedback": "Chose \"Neither: the two packs cost the same for one\". That assumes the price of one must be the same in both packs. One from the first costs ₹ \\(84 ÷ 6\\) = ₹ \\(14\\), and one from the second costs ₹ \\(120 ÷ 10\\) = ₹ \\(12\\), so the pack of \\(10\\) is better value.",
        "misconceptionId": "G4-CONSTRAINT:d3-D"
      }
    ],
    "backward": "Sharing a total price equally to find the cost of one item in rupees, from earlier years.",
    "forward": "In Chapter 12 comparing value is one step of a longer money problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d3-A",
        "description": "Chose The pack of \\(10\\), because it holds more",
        "rootCause": "Values Not Actually Compared — Because it holds more\".",
        "remediation": "That picks the bigger pack without comparing the price of one. One from the first costs ₹ \\(84 ÷ 6\\) = ₹ \\(14\\), and one from the second costs ₹ \\(120 ÷ 10\\) = ₹ \\(12\\), so the pack of \\(10\\) is better value."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d3-C",
        "description": "Chose The pack of \\(6\\), because it costs less in all",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Because it costs less in all\".",
        "remediation": "That picks the cheaper pack without comparing the price of one. One from the first costs ₹ \\(84 ÷ 6\\) = ₹ \\(14\\), and one from the second costs ₹ \\(120 ÷ 10\\) = ₹ \\(12\\), so the pack of \\(10\\) is better value."
      },
      {
        "misconceptionId": "G4-CONSTRAINT:d3-D",
        "description": "Chose Neither: the two packs cost the same for one",
        "rootCause": "Constraint Not Checked (Optimisation) — That assumes the price of one must be the same in both packs.",
        "remediation": "One from the first costs ₹ \\(84 ÷ 6\\) = ₹ \\(14\\), and one from the second costs ₹ \\(120 ÷ 10\\) = ₹ \\(12\\), so the pack of \\(10\\) is better value."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "To check \\(203 ÷ 8 = 25\\) \\(r\\) \\(3\\), which working should be used?",
    "options": [
      {
        "text": "Work out \\(8 × 25\\) and compare with \\(203\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(8 × 25\\) and compare with \\(203\\)\". That multiplies back but leaves out the remainder. \\(8 × 25 = 200\\), and adding the remainder \\(3\\) gives \\(203\\).",
        "misconceptionId": "G4-REMAINDER:d4-A"
      },
      {
        "text": "Work out \\(8 × 203\\) and compare with \\(25\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(8 × 203\\) and compare with \\(25\\)\". That multiplies by the starting number instead of the answer. \\(8 × 25 = 200\\), and adding the remainder \\(3\\) gives \\(203\\).",
        "misconceptionId": "G4-WRONGOP:d4-B"
      },
      {
        "text": "Work out \\(8 × 25\\), then add \\(3\\), and compare with \\(203\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 25 = 200\\), and adding the remainder \\(3\\) gives \\(203\\)."
      },
      {
        "text": "Work out \\(25 ÷ 8\\) and compare with \\(203\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(25 ÷ 8\\) and compare with \\(203\\)\". That divides again, and the wrong way round, instead of multiplying back. \\(8 × 25 = 200\\), and adding the remainder \\(3\\) gives \\(203\\).",
        "misconceptionId": "G4-OPSWAP:d4-D"
      }
    ],
    "backward": "Checking a subtraction by adding the answer back to the smaller number to get the start, from Ch2.",
    "forward": "In Chapter 5 equal sharing leads to finding parts of quantities.",
    "misconceptions": [
      {
        "misconceptionId": "G4-REMAINDER:d4-A",
        "description": "Chose Work out \\(8 × 25\\) and compare with \\(203\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That multiplies back but leaves out the remainder.",
        "remediation": "\\(8 × 25 = 200\\), and adding the remainder \\(3\\) gives \\(203\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d4-B",
        "description": "Chose Work out \\(8 × 203\\) and compare with \\(25\\)",
        "rootCause": "Wrong Operation Substituted — That multiplies by the starting number instead of the answer.",
        "remediation": "\\(8 × 25 = 200\\), and adding the remainder \\(3\\) gives \\(203\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d4-D",
        "description": "Chose Work out \\(25 ÷ 8\\) and compare with \\(203\\)",
        "rootCause": "Wrong Operation Substituted — That divides again, and the wrong way round, instead of multiplying back.",
        "remediation": "\\(8 × 25 = 200\\), and adding the remainder \\(3\\) gives \\(203\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "Work out \\(30 × 20\\).",
    "options": [
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). That adds the two numbers. \\(30 × 20 = 600\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-WRONGOP:d5-A"
      },
      {
        "text": "\\(600\\)",
        "correct": true,
        "feedback": "Correct. \\(30 × 20 = 600\\): multiply the plain numbers, then put the zeros back."
      },
      {
        "text": "\\(700\\)",
        "correct": false,
        "feedback": "Chose \\(700\\). That recalls the table fact in front of the zeros wrongly. \\(30 × 20 = 600\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-TABLES:d5-C"
      },
      {
        "text": "\\(6000\\)",
        "correct": false,
        "feedback": "Chose \\(6000\\). That writes one zero too many. \\(30 × 20 = 600\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-PLACEVALUE:d5-D"
      }
    ],
    "backward": "Reading a tens number such as \\(30\\) as three tens and how zeros hold the places, from Ch1.",
    "forward": "In Chapter 12 this shift keeps long calculations in the right place.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d5-A",
        "description": "Chose \\(50\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(30 × 20 = 600\\): multiply the plain numbers, then put the zeros back."
      },
      {
        "misconceptionId": "G4-TABLES:d5-C",
        "description": "Chose \\(700\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls the table fact in front of the zeros wrongly.",
        "remediation": "\\(30 × 20 = 600\\): multiply the plain numbers, then put the zeros back."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d5-D",
        "description": "Chose \\(6000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That writes one zero too many.",
        "remediation": "\\(30 × 20 = 600\\): multiply the plain numbers, then put the zeros back."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Two friends disagree over \\(35 × 4 = 138\\). Which working settles it without repeating that multiplication?",
    "options": [
      {
        "text": "Work out \\(35 × 4\\) again, more carefully",
        "correct": false,
        "feedback": "Chose \"Work out \\(35 × 4\\) again, more carefully\". That is a check that repeats the working instead of undoing it. Undo the multiplication with a division to test the claimed answer.",
        "misconceptionId": "G4-INVERSE:d6-A"
      },
      {
        "text": "Work out \\(138 ÷ 35\\) and see whether it gives \\(35\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(138 ÷ 35\\) and see whether it gives \\(35\\)\". That claims a result the check does not give. Undo the multiplication with a division to test the claimed answer.",
        "misconceptionId": "G4-COUNTEREX:d6-B"
      },
      {
        "text": "Work out \\(138 ÷ 4\\) and see whether it gives \\(35\\)",
        "correct": true,
        "feedback": "Correct. Undo the multiplication with a division to test the claimed answer."
      },
      {
        "text": "Work out \\(138 − 4\\) and see whether it gives \\(35\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(138 − 4\\) and see whether it gives \\(35\\)\". That subtracts instead of multiplying back, so it checks nothing. Undo the multiplication with a division to test the claimed answer.",
        "misconceptionId": "G4-OPSWAP:d6-D"
      }
    ],
    "backward": "Testing a claimed answer by using the opposite operation instead of repeating the first one, from Ch2.",
    "forward": "In Chapter 12 checking the answer is the last step of every problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:d6-A",
        "description": "Chose Work out \\(35 × 4\\) again, more carefully",
        "rootCause": "Inverse Operation Not Used to Check — More carefully\".",
        "remediation": "That is a check that repeats the working instead of undoing it. Undo the multiplication with a division to test the claimed answer."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d6-B",
        "description": "Chose Work out \\(138 ÷ 35\\) and see whether it gives \\(35\\)",
        "rootCause": "Claim Accepted Without Checking It — That claims a result the check does not give.",
        "remediation": "Undo the multiplication with a division to test the claimed answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:d6-D",
        "description": "Chose Work out \\(138 − 4\\) and see whether it gives \\(35\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts instead of multiplying back, so it checks nothing.",
        "remediation": "Undo the multiplication with a division to test the claimed answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "\\(75\\) eggs are packed into trays of \\(7\\). Which statement describes the leftover?",
    "options": [
      {
        "text": "\\(10\\) left over",
        "correct": false,
        "feedback": "Chose \\(10\\) left over. That names the number of full groups instead of what is left. \\(75 ÷ 7 = 10\\) \\(r\\) \\(5\\): \\(10\\) full groups, and \\(5\\) left over.",
        "misconceptionId": "G4-REPEAT:d7-A"
      },
      {
        "text": "\\(11\\) full groups, with none left over",
        "correct": false,
        "feedback": "Chose \\(11\\) full groups, with none left over. That counts the leftover as one more full group. \\(75 ÷ 7 = 10\\) \\(r\\) \\(5\\): \\(10\\) full groups, and \\(5\\) left over.",
        "misconceptionId": "G4-REMAINDER:d7-B"
      },
      {
        "text": "\\(7\\) left over",
        "correct": false,
        "feedback": "Chose \\(7\\) left over. That names the size of a group instead of the leftover. \\(75 ÷ 7 = 10\\) \\(r\\) \\(5\\): \\(10\\) full groups, and \\(5\\) left over.",
        "misconceptionId": "G4-REMAINDER:d7-C"
      },
      {
        "text": "\\(5\\) left over",
        "correct": true,
        "feedback": "Correct. \\(75 ÷ 7 = 10\\) \\(r\\) \\(5\\): \\(10\\) full groups, and \\(5\\) left over."
      }
    ],
    "backward": "Dividing a two-digit number by \\(7\\) with the \\(7\\) times table to find full groups and the leftover, from earlier years.",
    "forward": "In Chapter 5 what the leftover means decides how you write it.",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:d7-A",
        "description": "Chose \\(10\\) left over",
        "rootCause": "Repeating Pattern Position Miscounted — That names the number of full groups instead of what is left.",
        "remediation": "\\(75 ÷ 7 = 10\\) \\(r\\) \\(5\\): \\(10\\) full groups, and \\(5\\) left over."
      },
      {
        "misconceptionId": "G4-REMAINDER:d7-B",
        "description": "Chose \\(11\\) full groups, with none left over",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That counts the leftover as one more full group.",
        "remediation": "\\(75 ÷ 7 = 10\\) \\(r\\) \\(5\\): \\(10\\) full groups, and \\(5\\) left over."
      },
      {
        "misconceptionId": "G4-REMAINDER:d7-C",
        "description": "Chose \\(7\\) left over",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That names the size of a group instead of the leftover.",
        "remediation": "\\(75 ÷ 7 = 10\\) \\(r\\) \\(5\\): \\(10\\) full groups, and \\(5\\) left over."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "The savings in a jar were doubled on festival day, then shared equally among \\(4\\) children, giving each ₹ \\(56\\). How much was in the jar?",
    "options": [
      {
        "text": "₹ \\(112\\)",
        "correct": true,
        "feedback": "Correct. Undo in reverse: \\(56 × 4 = 224\\), then halve: \\(112\\)."
      },
      {
        "text": "₹ \\(28\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(28\\). That applies the steps forwards to the result. Undo in reverse: \\(56 × 4 = 224\\), then halve: \\(112\\).",
        "misconceptionId": "G4-STEPCOUNT:d8-B"
      },
      {
        "text": "₹ \\(448\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(448\\). That undoes a multiplication with another multiplication. Undo in reverse: \\(56 × 4 = 224\\), then halve: \\(112\\).",
        "misconceptionId": "G4-INVERSE:d8-C"
      },
      {
        "text": "₹ \\(122\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(122\\). That writes one digit of the answer wrong, so it is out in one place. Undo in reverse: \\(56 × 4 = 224\\), then halve: \\(112\\).",
        "misconceptionId": "G4-INVERSE:d8-D"
      }
    ],
    "backward": "Working backwards from a final amount to the start by undoing each step in reverse order, from Ch2.",
    "forward": "In Chapter 12 working backwards solves problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d8-B",
        "description": "Chose ₹ \\(28\\)",
        "rootCause": "Counting Pattern Step Misapplied — That applies the steps forwards to the result.",
        "remediation": "Undo in reverse: \\(56 × 4 = 224\\), then halve: \\(112\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d8-C",
        "description": "Chose ₹ \\(448\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes a multiplication with another multiplication.",
        "remediation": "Undo in reverse: \\(56 × 4 = 224\\), then halve: \\(112\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d8-D",
        "description": "Chose ₹ \\(122\\)",
        "rootCause": "Inverse Operation Not Used to Check — That writes one digit of the answer wrong, so it is out in one place.",
        "remediation": "Undo in reverse: \\(56 × 4 = 224\\), then halve: \\(112\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "Multiply: \\(900 × 8\\).",
    "options": [
      {
        "text": "\\(7200\\)",
        "correct": true,
        "feedback": "Correct. \\(900 × 8 = 7200\\): multiply the plain numbers, then put the zeros back."
      },
      {
        "text": "\\(908\\)",
        "correct": false,
        "feedback": "Chose \\(908\\). That adds the two numbers. \\(900 × 8 = 7200\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-WRONGOP:d9-B"
      },
      {
        "text": "\\(720\\)",
        "correct": false,
        "feedback": "Chose \\(720\\). That writes one zero too few. \\(900 × 8 = 7200\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-PLACEVALUE:d9-C"
      },
      {
        "text": "\\(7100\\)",
        "correct": false,
        "feedback": "Chose \\(7100\\). That recalls the table fact in front of the zeros wrongly. \\(900 × 8 = 7200\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-TABLES:d9-D"
      }
    ],
    "backward": "Reading \\(900\\) as nine hundreds so that the hundreds digit moves with the answer, from Ch1.",
    "forward": "In Chapter 12 this shift keeps long calculations in the right place.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d9-B",
        "description": "Chose \\(908\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(900 × 8 = 7200\\): multiply the plain numbers, then put the zeros back."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d9-C",
        "description": "Chose \\(720\\)",
        "rootCause": "Place Value Confused (Digit Value) — That writes one zero too few.",
        "remediation": "\\(900 × 8 = 7200\\): multiply the plain numbers, then put the zeros back."
      },
      {
        "misconceptionId": "G4-TABLES:d9-D",
        "description": "Chose \\(7100\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls the table fact in front of the zeros wrongly.",
        "remediation": "\\(900 × 8 = 7200\\): multiply the plain numbers, then put the zeros back."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "\\(6\\) bundles of \\(39\\) sticks and \\(7\\) bundles of \\(15\\) sticks are tied. How many sticks altogether?",
    "options": [
      {
        "text": "\\(349\\)",
        "correct": false,
        "feedback": "Chose \\(349\\). That writes one digit of the product wrong, so the answer is out in one place. \\(6 × 39 = 234\\) and \\(7 × 15 = 105\\); together \\(339\\).",
        "misconceptionId": "G4-TABLES:d10-A"
      },
      {
        "text": "\\(129\\)",
        "correct": false,
        "feedback": "Chose \\(129\\). That adds where the second step takes away, or the reverse. \\(6 × 39 = 234\\) and \\(7 × 15 = 105\\); together \\(339\\).",
        "misconceptionId": "G4-STEPCOUNT:d10-B"
      },
      {
        "text": "\\(234\\)",
        "correct": false,
        "feedback": "Chose \\(234\\). That does the first step and stops. \\(6 × 39 = 234\\) and \\(7 × 15 = 105\\); together \\(339\\).",
        "misconceptionId": "G4-STEPCOUNT:d10-C"
      },
      {
        "text": "\\(339\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 39 = 234\\) and \\(7 × 15 = 105\\); together \\(339\\)."
      }
    ],
    "backward": "Adding two three-digit totals in columns with carrying to get one final answer, from Ch2.",
    "forward": "In Chapter 12 stories like this take three or four steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d10-A",
        "description": "Chose \\(349\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That writes one digit of the product wrong, so the answer is out in one place.",
        "remediation": "\\(6 × 39 = 234\\) and \\(7 × 15 = 105\\); together \\(339\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d10-B",
        "description": "Chose \\(129\\)",
        "rootCause": "Counting Pattern Step Misapplied — That adds where the second step takes away, or the reverse.",
        "remediation": "\\(6 × 39 = 234\\) and \\(7 × 15 = 105\\); together \\(339\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d10-C",
        "description": "Chose \\(234\\)",
        "rootCause": "Counting Pattern Step Misapplied — That does the first step and stops.",
        "remediation": "\\(6 × 39 = 234\\) and \\(7 × 15 = 105\\); together \\(339\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "A store-room tally multiplies \\(54\\) by \\(18\\) in two rows. The ones row is \\(432\\) and the tens row is missing. Which line is it?",
    "options": [
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). That writes the tens row without its end zero. The tens digit of \\(18\\) is \\(1\\), so the tens row is \\(54 × 10 = 540\\).",
        "misconceptionId": "G4-SPLIT:d11-A"
      },
      {
        "text": "\\(540\\)",
        "correct": true,
        "feedback": "Correct. The tens digit of \\(18\\) is \\(1\\), so the tens row is \\(54 × 10 = 540\\)."
      },
      {
        "text": "\\(500\\)",
        "correct": false,
        "feedback": "Chose \\(500\\). That multiplies both tens digits and writes that as the row. The tens digit of \\(18\\) is \\(1\\), so the tens row is \\(54 × 10 = 540\\).",
        "misconceptionId": "G4-WRONGOP:d11-C"
      },
      {
        "text": "\\(432\\)",
        "correct": false,
        "feedback": "Chose \\(432\\). That writes the ones row again in place of the tens row. The tens digit of \\(18\\) is \\(1\\), so the tens row is \\(54 × 10 = 540\\).",
        "misconceptionId": "G4-SPLIT:d11-D"
      }
    ],
    "backward": "Reading the \\(1\\) in \\(18\\) as one ten so that its row is worth ten times as much, from Ch1.",
    "forward": "In Chapter 12 these rows are written out inside longer calculations.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SPLIT:d11-A",
        "description": "Chose \\(54\\)",
        "rootCause": "Partial Product Missed or Misplaced — That writes the tens row without its end zero.",
        "remediation": "The tens digit of \\(18\\) is \\(1\\), so the tens row is \\(54 × 10 = 540\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d11-C",
        "description": "Chose \\(500\\)",
        "rootCause": "Wrong Operation Substituted — That multiplies both tens digits and writes that as the row.",
        "remediation": "The tens digit of \\(18\\) is \\(1\\), so the tens row is \\(54 × 10 = 540\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:d11-D",
        "description": "Chose \\(432\\)",
        "rootCause": "Partial Product Missed or Misplaced — That writes the ones row again in place of the tens row.",
        "remediation": "The tens digit of \\(18\\) is \\(1\\), so the tens row is \\(54 × 10 = 540\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "What is \\(20 × 25\\)? Four twenty-fives make one hundred.",
    "options": [
      {
        "text": "\\(125\\)",
        "correct": false,
        "feedback": "Chose \\(125\\). That takes a quarter of the hundreds twice over instead of once. \\(20 × 100 = 2000\\), and a quarter of that is \\(500\\).",
        "misconceptionId": "G4-DOUBLE:d12-A"
      },
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). That uses twenty of the twenty-five and forgets the five. \\(20 × 100 = 2000\\), and a quarter of that is \\(500\\).",
        "misconceptionId": "G4-INCOMPLETE:d12-B"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). That adds \\(25\\) instead of multiplying by it. \\(20 × 100 = 2000\\), and a quarter of that is \\(500\\).",
        "misconceptionId": "G4-OPSWAP:d12-C"
      },
      {
        "text": "\\(500\\)",
        "correct": true,
        "feedback": "Correct. \\(20 × 100 = 2000\\), and a quarter of that is \\(500\\)."
      }
    ],
    "backward": "Using four quarters of a hundred to make a whole hundred as with ₹ \\(25\\) coins, from earlier years.",
    "forward": "In Chapter 12 quick multiplications like this save time in long problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d12-A",
        "description": "Chose \\(125\\)",
        "rootCause": "Number Counted Twice or Left Out — That takes a quarter of the hundreds twice over instead of once.",
        "remediation": "\\(20 × 100 = 2000\\), and a quarter of that is \\(500\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d12-B",
        "description": "Chose \\(400\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That uses twenty of the twenty-five and forgets the five.",
        "remediation": "\\(20 × 100 = 2000\\), and a quarter of that is \\(500\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d12-C",
        "description": "Chose \\(45\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(25\\) instead of multiplying by it.",
        "remediation": "\\(20 × 100 = 2000\\), and a quarter of that is \\(500\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "\\(3200\\) is how many times \\(800\\)?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(3200 ÷ 800 = 4\\), so \\(3200\\) is \\(4\\) times \\(800\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That uses the fact one row off, so the count of times is one off. \\(3200 ÷ 800 = 4\\), so \\(3200\\) is \\(4\\) times \\(800\\).",
        "misconceptionId": "G4-TABLES:d13-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That recalls one table fact wrongly while dividing. \\(3200 ÷ 800 = 4\\), so \\(3200\\) is \\(4\\) times \\(800\\).",
        "misconceptionId": "G4-TABLES:d13-C"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). That is ten times too large or too small. \\(3200 ÷ 800 = 4\\), so \\(3200\\) is \\(4\\) times \\(800\\).",
        "misconceptionId": "G4-PLACEVALUE:d13-D"
      }
    ],
    "backward": "Dividing hundreds by hundreds by using the \\(8\\) times table and the \\(4\\) times table facts, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d13-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That uses the fact one row off, so the count of times is one off.",
        "remediation": "\\(3200 ÷ 800 = 4\\), so \\(3200\\) is \\(4\\) times \\(800\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d13-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly while dividing.",
        "remediation": "\\(3200 ÷ 800 = 4\\), so \\(3200\\) is \\(4\\) times \\(800\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d13-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large or too small.",
        "remediation": "\\(3200 ÷ 800 = 4\\), so \\(3200\\) is \\(4\\) times \\(800\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Find the digits that make this true: \\(3\\)□ × \\(7 = 22\\)△. Give □ + △.",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That counts the carry as one where the column needs none, so the digit is one out. \\(32 × 7 = 224\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\).",
        "misconceptionId": "G4-CARRY:d14-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That counts a carry of two where the column needs none, so the digit is two out. \\(32 × 7 = 224\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\).",
        "misconceptionId": "G4-CARRY:d14-B"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(32 × 7 = 224\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That gets the carry from the column to the right wrong. \\(32 × 7 = 224\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\).",
        "misconceptionId": "G4-CARRY:d14-D"
      }
    ],
    "backward": "Trying digits in a three-digit multiplication and checking the ones place with the \\(7\\) times table, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d14-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the carry as one where the column needs none, so the digit is one out.",
        "remediation": "\\(32 × 7 = 224\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d14-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts a carry of two where the column needs none, so the digit is two out.",
        "remediation": "\\(32 × 7 = 224\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d14-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That gets the carry from the column to the right wrong.",
        "remediation": "\\(32 × 7 = 224\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "Here is how Uma finds the change when \\(5\\) notebooks at ₹ \\(69\\) each are paid for with ₹ \\(500\\). Step 1: \\(5 × 69 = 345\\); Step 2: the money left is \\(500 − 345 = 155\\); Step 3: the final answer written is ₹ \\(165\\). Which step contains the first error?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 3, where the change found was \\(155\\), but the answer written is \\(165\\).",
        "misconceptionId": "G4-STEP:d15-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the change found was \\(155\\), but the answer written is \\(165\\).",
        "misconceptionId": "G4-STEP:d15-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: the change found was \\(155\\), but the answer written is \\(165\\)."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct; the first mistake comes later, in Step 3, where the change found was \\(155\\), but the answer written is \\(165\\).",
        "misconceptionId": "G4-STEP:d15-D"
      }
    ],
    "backward": "Subtracting a three-digit cost from \\(500\\) with exchanging to find change and checking each line, from Ch2.",
    "forward": "In Chapter 12 these stories grow into problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d15-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 3, where the change found was \\(155\\), but the answer written is \\(165\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d15-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the change found was \\(155\\), but the answer written is \\(165\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d15-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct; the first mistake comes later, in Step 3, where the change found was \\(155\\), but the answer written is \\(165\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "Which wording says how to work out \\(153 × 3\\) by splitting \\(153\\) into hundreds and the rest?",
    "options": [
      {
        "text": "\\(3 × 100\\) and \\(3 × 53\\)",
        "correct": true,
        "feedback": "Correct. \\(153\\) splits into \\(100\\) and \\(53\\), so \\(153 × 3\\) is \\(3 × 100\\) and \\(3 × 53\\), which make \\(300\\) and \\(159\\)."
      },
      {
        "text": "\\(3 × 100\\) and \\(3 × 54\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 100\\) and \\(3 × 54\\). That splits the number into parts that do not add back to it. \\(153\\) splits into \\(100\\) and \\(53\\), so \\(153 × 3\\) is \\(3 × 100\\) and \\(3 × 53\\), which make \\(300\\) and \\(159\\).",
        "misconceptionId": "G4-SPLIT:d16-B"
      },
      {
        "text": "\\(3 × 100\\) only",
        "correct": false,
        "feedback": "Chose \\(3 × 100\\) only. That says only the first part of the split. \\(153\\) splits into \\(100\\) and \\(53\\), so \\(153 × 3\\) is \\(3 × 100\\) and \\(3 × 53\\), which make \\(300\\) and \\(159\\).",
        "misconceptionId": "G4-SPLIT:d16-C"
      },
      {
        "text": "\\(3 × 153\\) added to \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 153\\) added to \\(3\\). That multiplies the whole number and then adds the multiplier, instead of splitting it. \\(153\\) splits into \\(100\\) and \\(53\\), so \\(153 × 3\\) is \\(3 × 100\\) and \\(3 × 53\\), which make \\(300\\) and \\(159\\).",
        "misconceptionId": "G4-WRONGOP:d16-D"
      }
    ],
    "backward": "Splitting a three-digit number into a hundred and a two-digit rest to make easier parts, from earlier years.",
    "forward": "In Chapter 12 this split is written with brackets.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SPLIT:d16-B",
        "description": "Chose \\(3 × 100\\) and \\(3 × 54\\)",
        "rootCause": "Partial Product Missed or Misplaced — That splits the number into parts that do not add back to it.",
        "remediation": "\\(153\\) splits into \\(100\\) and \\(53\\), so \\(153 × 3\\) is \\(3 × 100\\) and \\(3 × 53\\), which make \\(300\\) and \\(159\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:d16-C",
        "description": "Chose \\(3 × 100\\) only",
        "rootCause": "Partial Product Missed or Misplaced — That says only the first part of the split.",
        "remediation": "\\(153\\) splits into \\(100\\) and \\(53\\), so \\(153 × 3\\) is \\(3 × 100\\) and \\(3 × 53\\), which make \\(300\\) and \\(159\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d16-D",
        "description": "Chose \\(3 × 153\\) added to \\(3\\)",
        "rootCause": "Wrong Operation Substituted — That multiplies the whole number and then adds the multiplier, instead of splitting it.",
        "remediation": "\\(153\\) splits into \\(100\\) and \\(53\\), so \\(153 × 3\\) is \\(3 × 100\\) and \\(3 × 53\\), which make \\(300\\) and \\(159\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Use short division to work out \\(318 ÷ 6\\).",
    "options": [
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). That counts one group too few at the last step. \\(318 ÷ 6 = 53\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-STEPCOUNT:d17-A"
      },
      {
        "text": "\\(53\\)",
        "correct": true,
        "feedback": "Correct. \\(318 ÷ 6 = 53\\): divide place by place, carrying each leftover."
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). That gets the last division step wrong, so the final digit of the answer is one out. \\(318 ÷ 6 = 53\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-STEPCOUNT:d17-C"
      },
      {
        "text": "\\(312\\)",
        "correct": false,
        "feedback": "Chose \\(312\\). That subtracts the divisor instead of dividing by it. \\(318 ÷ 6 = 53\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-OPSWAP:d17-D"
      }
    ],
    "backward": "Sharing hundreds then tens then ones equally and exchanging any leftover into the next place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d17-A",
        "description": "Chose \\(52\\)",
        "rootCause": "Counting Pattern Step Misapplied — That counts one group too few at the last step.",
        "remediation": "\\(318 ÷ 6 = 53\\): divide place by place, carrying each leftover."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d17-C",
        "description": "Chose \\(54\\)",
        "rootCause": "Counting Pattern Step Misapplied — That gets the last division step wrong, so the final digit of the answer is one out.",
        "remediation": "\\(318 ÷ 6 = 53\\): divide place by place, carrying each leftover."
      },
      {
        "misconceptionId": "G4-OPSWAP:d17-D",
        "description": "Chose \\(312\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts the divisor instead of dividing by it.",
        "remediation": "\\(318 ÷ 6 = 53\\): divide place by place, carrying each leftover."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "For the exact product \\(27 × 29\\), which way of working is quickest, and why?",
    "options": [
      {
        "text": "Use the column method on the digits, because it works for every pair of numbers",
        "correct": false,
        "feedback": "Chose \"Use the column method on the digits, because it works for every pair of numbers\". That is the column method where a quicker method fits these numbers. \\(29\\) is a near multiple, so round, multiply and adjust.",
        "misconceptionId": "G4-PAIRS:d18-A"
      },
      {
        "text": "Estimate by rounding both numbers, because an estimate is quick to find",
        "correct": false,
        "feedback": "Chose \"Estimate by rounding both numbers, because an estimate is quick to find\". That is an estimate where the exact answer is asked for. \\(29\\) is a near multiple, so round, multiply and adjust.",
        "misconceptionId": "G4-ROUND:d18-B"
      },
      {
        "text": "Use the near multiple: multiply by the round number and adjust, because one number is just under or over it",
        "correct": true,
        "feedback": "Correct. \\(29\\) is a near multiple, so round, multiply and adjust."
      },
      {
        "text": "Split into factors and multiply in easy steps, because every number breaks into small factors",
        "correct": false,
        "feedback": "Chose \"Split into factors and multiply in easy steps, because every number breaks into small factors\". That splits into factors on the claim that every number breaks into small factors, which is not so. \\(29\\) is a near multiple, so round, multiply and adjust.",
        "misconceptionId": "G4-FACTORS:d18-D"
      }
    ],
    "backward": "Using a round number and adjusting by one group as when adding \\(29\\) by adding \\(30\\) first, from Ch2.",
    "forward": "In Chapter 12 choosing the method comes before every long calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d18-A",
        "description": "Chose Use the column method on the digits, because it works for every pair of numbers",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Because it works for every pair of numbers\".",
        "remediation": "That is the column method where a quicker method fits these numbers. \\(29\\) is a near multiple, so round, multiply and adjust."
      },
      {
        "misconceptionId": "G4-ROUND:d18-B",
        "description": "Chose Estimate by rounding both numbers, because an estimate is quick to find",
        "rootCause": "Rounding or Significant Figures Error — Because an estimate is quick to find\".",
        "remediation": "That is an estimate where the exact answer is asked for. \\(29\\) is a near multiple, so round, multiply and adjust."
      },
      {
        "misconceptionId": "G4-FACTORS:d18-D",
        "description": "Chose Split into factors and multiply in easy steps, because every number breaks into small factors",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Because every number breaks into small factors\".",
        "remediation": "That splits into factors on the claim that every number breaks into small factors, which is not so. \\(29\\) is a near multiple, so round, multiply and adjust."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Divide \\(775\\) by \\(31\\) by trying multiples of \\(31\\).",
    "options": [
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). That counts one group too many. \\(31 × 25 = 775\\), so the answer is \\(25\\).",
        "misconceptionId": "G4-TABLES:d19-A"
      },
      {
        "text": "\\(250\\)",
        "correct": false,
        "feedback": "Chose \\(250\\). That is ten times too large or too small. \\(31 × 25 = 775\\), so the answer is \\(25\\).",
        "misconceptionId": "G4-PLACEVALUE:d19-B"
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). That recalls one table fact wrongly at one step. \\(31 × 25 = 775\\), so the answer is \\(25\\).",
        "misconceptionId": "G4-TABLES:d19-C"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. \\(31 × 25 = 775\\), so the answer is \\(25\\)."
      }
    ],
    "backward": "Adding the same two-digit number again and again to list its multiples up to a target, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d19-A",
        "description": "Chose \\(26\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That counts one group too many.",
        "remediation": "\\(31 × 25 = 775\\), so the answer is \\(25\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d19-B",
        "description": "Chose \\(250\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large or too small.",
        "remediation": "\\(31 × 25 = 775\\), so the answer is \\(25\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d19-C",
        "description": "Chose \\(27\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly at one step.",
        "remediation": "\\(31 × 25 = 775\\), so the answer is \\(25\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "Lata works out \\(12 × 19\\) by the near-multiple method. Step 1: \\(12 × 20 = 240\\); Step 2: the adjustment, one group for each item, is written as \\(1\\); Step 3: so the product is \\(240 − 1 = 239\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 2, where the adjustment is one whole group of \\(12\\), not \\(1\\).",
        "misconceptionId": "G4-STEP:d20-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: the adjustment is one whole group of \\(12\\), not \\(1\\).",
        "misconceptionId": "G4-STEP:d20-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 2, where the adjustment is one whole group of \\(12\\), not \\(1\\).",
        "misconceptionId": "G4-STEP:d20-C"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: the adjustment is one whole group of \\(12\\), not \\(1\\)."
      }
    ],
    "backward": "Changing a multiplication by one whole group when one number was rounded up to a tens number, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d20-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 2, where the adjustment is one whole group of \\(12\\), not \\(1\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d20-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: the adjustment is one whole group of \\(12\\), not \\(1\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d20-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 2, where the adjustment is one whole group of \\(12\\), not \\(1\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "\\(3\\) cartons of \\(8\\) sticks and \\(20\\) loose sticks are in a store room. Which pair of sentences gives the total?",
    "options": [
      {
        "text": "\\(3 × 8 = 24\\), then \\(24 + 20 = 44\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 8 = 24\\) for the groups, then \\(24 + 20 = 44\\) for the rest."
      },
      {
        "text": "\\(3 + 8 = 11\\), then \\(11 + 20 = 31\\)",
        "correct": false,
        "feedback": "Chose \\(3 + 8 = 11\\), then \\(11 + 20 = 31\\). That uses the wrong operation for one of the two steps. \\(3 × 8 = 24\\) for the groups, then \\(24 + 20 = 44\\) for the rest.",
        "misconceptionId": "G4-STEPCOUNT:d21-B"
      },
      {
        "text": "\\(8 + 8 = 16\\), then \\(16 + 20 = 36\\)",
        "correct": false,
        "feedback": "Chose \\(8 + 8 = 16\\), then \\(16 + 20 = 36\\). That adds where the story makes equal groups. \\(3 × 8 = 24\\) for the groups, then \\(24 + 20 = 44\\) for the rest.",
        "misconceptionId": "G4-WRONGOP:d21-C"
      },
      {
        "text": "\\(3 × 8 = 24\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 8 = 24\\). That does the first step and offers no second. \\(3 × 8 = 24\\) for the groups, then \\(24 + 20 = 44\\) for the rest.",
        "misconceptionId": "G4-STEPCOUNT:d21-D"
      }
    ],
    "backward": "Reading a story to spot equal groups plus a loose amount and writing a number sentence for each, from earlier years.",
    "forward": "In Chapter 12 the sentences you write here grow longer.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d21-B",
        "description": "Chose \\(3 + 8 = 11\\), then \\(11 + 20 = 31\\)",
        "rootCause": "Counting Pattern Step Misapplied — That uses the wrong operation for one of the two steps.",
        "remediation": "\\(3 × 8 = 24\\) for the groups, then \\(24 + 20 = 44\\) for the rest."
      },
      {
        "misconceptionId": "G4-WRONGOP:d21-C",
        "description": "Chose \\(8 + 8 = 16\\), then \\(16 + 20 = 36\\)",
        "rootCause": "Wrong Operation Substituted — That adds where the story makes equal groups.",
        "remediation": "\\(3 × 8 = 24\\) for the groups, then \\(24 + 20 = 44\\) for the rest."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d21-D",
        "description": "Chose \\(3 × 8 = 24\\)",
        "rootCause": "Counting Pattern Step Misapplied — That does the first step and offers no second.",
        "remediation": "\\(3 × 8 = 24\\) for the groups, then \\(24 + 20 = 44\\) for the rest."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "\\(168\\) sweets go equally to \\(7\\) classes at a school function; each class splits its sweets equally between \\(3\\) tables. How many does a table get?",
    "options": [
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). That multiplies by the second number where the story shares by it. \\(168 ÷ 7 = 24\\) for one of the \\(7\\), then \\(24 ÷ 3 = 8\\) for one of the \\(3\\).",
        "misconceptionId": "G4-WRONGOP:d22-A"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). That shares by the second number and stops. \\(168 ÷ 7 = 24\\) for one of the \\(7\\), then \\(24 ÷ 3 = 8\\) for one of the \\(3\\).",
        "misconceptionId": "G4-INCOMPLETE:d22-B"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(168 ÷ 7 = 24\\) for one of the \\(7\\), then \\(24 ÷ 3 = 8\\) for one of the \\(3\\)."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). That shares by the first number and stops. \\(168 ÷ 7 = 24\\) for one of the \\(7\\), then \\(24 ÷ 3 = 8\\) for one of the \\(3\\).",
        "misconceptionId": "G4-INCOMPLETE:d22-D"
      }
    ],
    "backward": "Sharing a three-digit number equally and then sharing the answer again using the \\(7\\) and \\(3\\) tables, from earlier years.",
    "forward": "In Chapter 5 sharing twice over leads to parts of parts.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d22-A",
        "description": "Chose \\(72\\)",
        "rootCause": "Wrong Operation Substituted — That multiplies by the second number where the story shares by it.",
        "remediation": "\\(168 ÷ 7 = 24\\) for one of the \\(7\\), then \\(24 ÷ 3 = 8\\) for one of the \\(3\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d22-B",
        "description": "Chose \\(56\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That shares by the second number and stops.",
        "remediation": "\\(168 ÷ 7 = 24\\) for one of the \\(7\\), then \\(24 ÷ 3 = 8\\) for one of the \\(3\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d22-D",
        "description": "Chose \\(24\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That shares by the first number and stops.",
        "remediation": "\\(168 ÷ 7 = 24\\) for one of the \\(7\\), then \\(24 ÷ 3 = 8\\) for one of the \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "A post office sells \\(39\\) stamps at ₹ \\(22\\) each. How much money is that?",
    "options": [
      {
        "text": "₹ \\(860\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(860\\). That recalls one table fact wrongly inside a partial product. \\(39 × 2 = 78\\) and \\(39 × 20 = 780\\); added, \\(858\\).",
        "misconceptionId": "G4-TABLES:d23-A"
      },
      {
        "text": "₹ \\(858\\)",
        "correct": true,
        "feedback": "Correct. \\(39 × 2 = 78\\) and \\(39 × 20 = 780\\); added, \\(858\\)."
      },
      {
        "text": "₹ \\(156\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(156\\). That writes the tens partial product without its end zero. \\(39 × 2 = 78\\) and \\(39 × 20 = 780\\); added, \\(858\\).",
        "misconceptionId": "G4-SPLIT:d23-C"
      },
      {
        "text": "₹ \\(758\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(758\\). That gets the last addition of the two partial products wrong. \\(39 × 2 = 78\\) and \\(39 × 20 = 780\\); added, \\(858\\).",
        "misconceptionId": "G4-SPLIT:d23-D"
      }
    ],
    "backward": "Adding a three-digit number to a smaller number in columns with carrying, from Ch2.",
    "forward": "In Chapter 12 two-digit products appear inside longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d23-A",
        "description": "Chose ₹ \\(860\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly inside a partial product.",
        "remediation": "\\(39 × 2 = 78\\) and \\(39 × 20 = 780\\); added, \\(858\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:d23-C",
        "description": "Chose ₹ \\(156\\)",
        "rootCause": "Partial Product Missed or Misplaced — That writes the tens partial product without its end zero.",
        "remediation": "\\(39 × 2 = 78\\) and \\(39 × 20 = 780\\); added, \\(858\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:d23-D",
        "description": "Chose ₹ \\(758\\)",
        "rootCause": "Partial Product Missed or Misplaced — That gets the last addition of the two partial products wrong.",
        "remediation": "\\(39 × 2 = 78\\) and \\(39 × 20 = 780\\); added, \\(858\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "A cycle lamp is priced ₹ \\(252\\) and a valve cap ₹ \\(42\\). The lamp costs how many times as much as the cap?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That uses the fact one row off, so the count of times is one off. \\(252 ÷ 42 = 6\\), so \\(252\\) is \\(6\\) times \\(42\\).",
        "misconceptionId": "G4-TABLES:d24-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That recalls one table fact wrongly while dividing. \\(252 ÷ 42 = 6\\), so \\(252\\) is \\(6\\) times \\(42\\).",
        "misconceptionId": "G4-TABLES:d24-B"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(252 ÷ 42 = 6\\), so \\(252\\) is \\(6\\) times \\(42\\)."
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). That is ten times too large or too small. \\(252 ÷ 42 = 6\\), so \\(252\\) is \\(6\\) times \\(42\\).",
        "misconceptionId": "G4-PLACEVALUE:d24-D"
      }
    ],
    "backward": "Asking how many equal groups of one amount fit in another by using the \\(6\\) times table, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d24-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That uses the fact one row off, so the count of times is one off.",
        "remediation": "\\(252 ÷ 42 = 6\\), so \\(252\\) is \\(6\\) times \\(42\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d24-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly while dividing.",
        "remediation": "\\(252 ÷ 42 = 6\\), so \\(252\\) is \\(6\\) times \\(42\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d24-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large or too small.",
        "remediation": "\\(252 ÷ 42 = 6\\), so \\(252\\) is \\(6\\) times \\(42\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "A bus runs \\(315\\) km in a week and an auto runs \\(45\\) km. The bus runs how many times as far as the auto?",
    "options": [
      {
        "text": "\\(360\\)",
        "correct": false,
        "feedback": "Chose \\(360\\). That adds the two numbers instead of dividing. \\(315 ÷ 45 = 7\\), so \\(315\\) is \\(7\\) times \\(45\\).",
        "misconceptionId": "G4-OPSWAP:r1-A"
      },
      {
        "text": "\\(270\\)",
        "correct": false,
        "feedback": "Chose \\(270\\). That finds the difference of the two numbers. \\(315 ÷ 45 = 7\\), so \\(315\\) is \\(7\\) times \\(45\\).",
        "misconceptionId": "G4-WRONGOP:r1-B"
      },
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). That is ten times too large or too small. \\(315 ÷ 45 = 7\\), so \\(315\\) is \\(7\\) times \\(45\\).",
        "misconceptionId": "G4-PLACEVALUE:r1-C"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(315 ÷ 45 = 7\\), so \\(315\\) is \\(7\\) times \\(45\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many times one number is of another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r1-A",
        "description": "Chose \\(360\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers instead of dividing.",
        "remediation": "\\(315 ÷ 45 = 7\\), so \\(315\\) is \\(7\\) times \\(45\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r1-B",
        "description": "Chose \\(270\\)",
        "rootCause": "Wrong Operation Substituted — That finds the difference of the two numbers.",
        "remediation": "\\(315 ÷ 45 = 7\\), so \\(315\\) is \\(7\\) times \\(45\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r1-C",
        "description": "Chose \\(70\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large or too small.",
        "remediation": "\\(315 ÷ 45 = 7\\), so \\(315\\) is \\(7\\) times \\(45\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "Anil works out \\(6 × 238\\) by splitting \\(238\\) into \\(200\\) and the rest. Which wording says the split correctly?",
    "options": [
      {
        "text": "\\(6 × 200\\) added to \\(38\\)",
        "correct": false,
        "feedback": "Chose \\(6 × 200\\) added to \\(38\\). That multiplies only the hundreds part and adds the rest without multiplying it. \\(238\\) splits into \\(200\\) and \\(38\\), so \\(6 × 238\\) is \\(6 × 200\\) and \\(6 × 38\\), which make \\(1200\\) and \\(228\\).",
        "misconceptionId": "G4-INCOMPLETE:r2-A"
      },
      {
        "text": "\\(6 × 200\\) and \\(6 × 38\\)",
        "correct": true,
        "feedback": "Correct. \\(238\\) splits into \\(200\\) and \\(38\\), so \\(6 × 238\\) is \\(6 × 200\\) and \\(6 × 38\\), which make \\(1200\\) and \\(228\\)."
      },
      {
        "text": "\\(238 × 2\\) and \\(238 × 4\\)",
        "correct": false,
        "feedback": "Chose \\(238 × 2\\) and \\(238 × 4\\). That splits the number being multiplied by instead of the number itself. \\(238\\) splits into \\(200\\) and \\(38\\), so \\(6 × 238\\) is \\(6 × 200\\) and \\(6 × 38\\), which make \\(1200\\) and \\(228\\).",
        "misconceptionId": "G4-SPLIT:r2-C"
      },
      {
        "text": "\\(6 × 200\\) and \\(6 × 40\\)",
        "correct": false,
        "feedback": "Chose \\(6 × 200\\) and \\(6 × 40\\). That splits the number into parts that do not add back to it. \\(238\\) splits into \\(200\\) and \\(38\\), so \\(6 × 238\\) is \\(6 × 200\\) and \\(6 × 38\\), which make \\(1200\\) and \\(228\\).",
        "misconceptionId": "G4-SPLIT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for saying a multiplication split by place in words.",
    "forward": "In Chapter 12 this split is written with brackets.",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r2-A",
        "description": "Chose \\(6 × 200\\) added to \\(38\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That multiplies only the hundreds part and adds the rest without multiplying it.",
        "remediation": "\\(238\\) splits into \\(200\\) and \\(38\\), so \\(6 × 238\\) is \\(6 × 200\\) and \\(6 × 38\\), which make \\(1200\\) and \\(228\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r2-C",
        "description": "Chose \\(238 × 2\\) and \\(238 × 4\\)",
        "rootCause": "Partial Product Missed or Misplaced — That splits the number being multiplied by instead of the number itself.",
        "remediation": "\\(238\\) splits into \\(200\\) and \\(38\\), so \\(6 × 238\\) is \\(6 × 200\\) and \\(6 × 38\\), which make \\(1200\\) and \\(228\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r2-D",
        "description": "Chose \\(6 × 200\\) and \\(6 × 40\\)",
        "rootCause": "Partial Product Missed or Misplaced — That splits the number into parts that do not add back to it.",
        "remediation": "\\(238\\) splits into \\(200\\) and \\(38\\), so \\(6 × 238\\) is \\(6 × 200\\) and \\(6 × 38\\), which make \\(1200\\) and \\(228\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Divide \\(546\\) by \\(21\\) by trying multiples of \\(21\\).",
    "options": [
      {
        "text": "\\(525\\)",
        "correct": false,
        "feedback": "Chose \\(525\\). That takes the divisor away once instead of dividing. \\(21 × 26 = 546\\), so the answer is \\(26\\).",
        "misconceptionId": "G4-OPSWAP:r3-A"
      },
      {
        "text": "\\(26\\)",
        "correct": true,
        "feedback": "Correct. \\(21 × 26 = 546\\), so the answer is \\(26\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). That stops at the round multiple tried first, \\(21 × 20 = 420\\), and ignores the rest. \\(21 × 26 = 546\\), so the answer is \\(26\\).",
        "misconceptionId": "G4-ROUND:r3-C"
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). That counts one group too many. \\(21 × 26 = 546\\), so the answer is \\(26\\).",
        "misconceptionId": "G4-TABLES:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing by a two-digit number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r3-A",
        "description": "Chose \\(525\\)",
        "rootCause": "Wrong Operation Substituted — That takes the divisor away once instead of dividing.",
        "remediation": "\\(21 × 26 = 546\\), so the answer is \\(26\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r3-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Rounding or Significant Figures Error — That stops at the round multiple tried first, \\(21 × 20 = 420\\), and ignores the rest.",
        "remediation": "\\(21 × 26 = 546\\), so the answer is \\(26\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r3-D",
        "description": "Chose \\(27\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That counts one group too many.",
        "remediation": "\\(21 × 26 = 546\\), so the answer is \\(26\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A post office ties \\(5\\) bundles of \\(7\\) letters, and \\(11\\) letters stay loose. Which pair of number sentences gives the total?",
    "options": [
      {
        "text": "\\(5 + 7 = 12\\), then \\(12 + 11 = 23\\)",
        "correct": false,
        "feedback": "Chose \\(5 + 7 = 12\\), then \\(12 + 11 = 23\\). That uses the wrong operation for one of the two steps. \\(5 × 7 = 35\\) for the groups, then \\(35 + 11 = 46\\) for the rest.",
        "misconceptionId": "G4-STEPCOUNT:r4-A"
      },
      {
        "text": "\\(5 × 11 = 55\\), then \\(55 + 7 = 62\\)",
        "correct": false,
        "feedback": "Chose \\(5 × 11 = 55\\), then \\(55 + 7 = 62\\). That multiplies the wrong pair of numbers from the story. \\(5 × 7 = 35\\) for the groups, then \\(35 + 11 = 46\\) for the rest.",
        "misconceptionId": "G4-PAIRS:r4-B"
      },
      {
        "text": "\\(5 × 7 = 35\\), then \\(11 − 35\\) = ?",
        "correct": false,
        "feedback": "Chose \\(5 × 7 = 35\\), then \\(11 − 35\\) = ?. That puts the numbers of one step the wrong way round. \\(5 × 7 = 35\\) for the groups, then \\(35 + 11 = 46\\) for the rest.",
        "misconceptionId": "G4-ROUND:r4-C"
      },
      {
        "text": "\\(5 × 7 = 35\\), then \\(35 + 11 = 46\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 7 = 35\\) for the groups, then \\(35 + 11 = 46\\) for the rest."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the two number sentences a two-step story needs.",
    "forward": "In Chapter 12 the sentences you write here grow longer.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r4-A",
        "description": "Chose \\(5 + 7 = 12\\), then \\(12 + 11 = 23\\)",
        "rootCause": "Counting Pattern Step Misapplied — That uses the wrong operation for one of the two steps.",
        "remediation": "\\(5 × 7 = 35\\) for the groups, then \\(35 + 11 = 46\\) for the rest."
      },
      {
        "misconceptionId": "G4-PAIRS:r4-B",
        "description": "Chose \\(5 × 11 = 55\\), then \\(55 + 7 = 62\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That multiplies the wrong pair of numbers from the story.",
        "remediation": "\\(5 × 7 = 35\\) for the groups, then \\(35 + 11 = 46\\) for the rest."
      },
      {
        "misconceptionId": "G4-ROUND:r4-C",
        "description": "Chose \\(5 × 7 = 35\\), then \\(11 − 35\\) = ?",
        "rootCause": "Rounding or Significant Figures Error — That puts the numbers of one step the wrong way round.",
        "remediation": "\\(5 × 7 = 35\\) for the groups, then \\(35 + 11 = 46\\) for the rest."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "\\(441\\) railway tickets are shared equally among \\(3\\) counters. How many tickets does each counter get?",
    "options": [
      {
        "text": "\\(147\\)",
        "correct": true,
        "feedback": "Correct. \\(441 ÷ 3 = 147\\): divide place by place, carrying each leftover."
      },
      {
        "text": "\\(148\\)",
        "correct": false,
        "feedback": "Chose \\(148\\). That gets the last division step wrong, so the final digit of the answer is one out. \\(441 ÷ 3 = 147\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-STEPCOUNT:r5-B"
      },
      {
        "text": "\\(247\\)",
        "correct": false,
        "feedback": "Chose \\(247\\). That recalls one table fact wrongly at one step. \\(441 ÷ 3 = 147\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-TABLES:r5-C"
      },
      {
        "text": "\\(1470\\)",
        "correct": false,
        "feedback": "Chose \\(1470\\). That is ten times too large or too small. \\(441 ÷ 3 = 147\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-PLACEVALUE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing by one digit with the short method.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r5-B",
        "description": "Chose \\(148\\)",
        "rootCause": "Counting Pattern Step Misapplied — That gets the last division step wrong, so the final digit of the answer is one out.",
        "remediation": "\\(441 ÷ 3 = 147\\): divide place by place, carrying each leftover."
      },
      {
        "misconceptionId": "G4-TABLES:r5-C",
        "description": "Chose \\(247\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly at one step.",
        "remediation": "\\(441 ÷ 3 = 147\\): divide place by place, carrying each leftover."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r5-D",
        "description": "Chose \\(1470\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large or too small.",
        "remediation": "\\(441 ÷ 3 = 147\\): divide place by place, carrying each leftover."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "A stall sells \\(36\\) pens at ₹ \\(25\\) each. Four twenty-fives make one hundred. How much money is that?",
    "options": [
      {
        "text": "₹ \\(61\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(61\\). That adds \\(25\\) instead of multiplying by it. \\(36 × 100 = 3600\\), and a quarter of that is \\(900\\).",
        "misconceptionId": "G4-OPSWAP:r6-A"
      },
      {
        "text": "₹ \\(3600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3600\\). That multiplies by a hundred and forgets to take the quarter. \\(36 × 100 = 3600\\), and a quarter of that is \\(900\\).",
        "misconceptionId": "G4-INCOMPLETE:r6-B"
      },
      {
        "text": "₹ \\(1800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1800\\). That takes half of the hundreds where a quarter is needed. \\(36 × 100 = 3600\\), and a quarter of that is \\(900\\).",
        "misconceptionId": "G4-OTHER:r6-C"
      },
      {
        "text": "₹ \\(900\\)",
        "correct": true,
        "feedback": "Correct. \\(36 × 100 = 3600\\), and a quarter of that is \\(900\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying by \\(25\\) through quarters of a hundred.",
    "forward": "In Chapter 12 quick multiplications like this save time in long problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r6-A",
        "description": "Chose ₹ \\(61\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(25\\) instead of multiplying by it.",
        "remediation": "\\(36 × 100 = 3600\\), and a quarter of that is \\(900\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r6-B",
        "description": "Chose ₹ \\(3600\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That multiplies by a hundred and forgets to take the quarter.",
        "remediation": "\\(36 × 100 = 3600\\), and a quarter of that is \\(900\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r6-C",
        "description": "Chose ₹ \\(1800\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That takes half of the hundreds where a quarter is needed.",
        "remediation": "\\(36 × 100 = 3600\\), and a quarter of that is \\(900\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "\\(360\\) mangoes are packed equally into \\(6\\) crates, then each crate's mangoes are split equally between \\(4\\) baskets. How many mangoes go in one basket?",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). That shares by the two numbers added together. \\(360 ÷ 6 = 60\\) for one of the \\(6\\), then \\(60 ÷ 4 = 15\\) for one of the \\(4\\).",
        "misconceptionId": "G4-OTHER:r7-A"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). That adds at the second step where the story shares. \\(360 ÷ 6 = 60\\) for one of the \\(6\\), then \\(60 ÷ 4 = 15\\) for one of the \\(4\\).",
        "misconceptionId": "G4-STEPCOUNT:r7-B"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). That shares by the second number and stops. \\(360 ÷ 6 = 60\\) for one of the \\(6\\), then \\(60 ÷ 4 = 15\\) for one of the \\(4\\).",
        "misconceptionId": "G4-INCOMPLETE:r7-C"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. \\(360 ÷ 6 = 60\\) for one of the \\(6\\), then \\(60 ÷ 4 = 15\\) for one of the \\(4\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sharing a total twice over.",
    "forward": "In Chapter 5 sharing twice over leads to parts of parts.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r7-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That shares by the two numbers added together.",
        "remediation": "\\(360 ÷ 6 = 60\\) for one of the \\(6\\), then \\(60 ÷ 4 = 15\\) for one of the \\(4\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r7-B",
        "description": "Chose \\(64\\)",
        "rootCause": "Counting Pattern Step Misapplied — That adds at the second step where the story shares.",
        "remediation": "\\(360 ÷ 6 = 60\\) for one of the \\(6\\), then \\(60 ÷ 4 = 15\\) for one of the \\(4\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r7-C",
        "description": "Chose \\(90\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That shares by the second number and stops.",
        "remediation": "\\(360 ÷ 6 = 60\\) for one of the \\(6\\), then \\(60 ÷ 4 = 15\\) for one of the \\(4\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "A farmer packs \\(26\\) baskets with \\(47\\) guavas in each. How many guavas is that in all?",
    "options": [
      {
        "text": "\\(1222\\)",
        "correct": true,
        "feedback": "Correct. \\(47 × 6 = 282\\) and \\(47 × 20 = 940\\); added, \\(1222\\)."
      },
      {
        "text": "\\(282\\)",
        "correct": false,
        "feedback": "Chose \\(282\\). That multiplies by the ones digit only. \\(47 × 6 = 282\\) and \\(47 × 20 = 940\\); added, \\(1222\\).",
        "misconceptionId": "G4-SPLIT:r8-B"
      },
      {
        "text": "\\(940\\)",
        "correct": false,
        "feedback": "Chose \\(940\\). That multiplies by the tens digit only. \\(47 × 6 = 282\\) and \\(47 × 20 = 940\\); added, \\(1222\\).",
        "misconceptionId": "G4-INCOMPLETE:r8-C"
      },
      {
        "text": "\\(1122\\)",
        "correct": false,
        "feedback": "Chose \\(1122\\). That gets the last addition of the two partial products wrong. \\(47 × 6 = 282\\) and \\(47 × 20 = 940\\); added, \\(1222\\).",
        "misconceptionId": "G4-SPLIT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying two two-digit numbers by partial products.",
    "forward": "In Chapter 12 two-digit products appear inside longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SPLIT:r8-B",
        "description": "Chose \\(282\\)",
        "rootCause": "Partial Product Missed or Misplaced — That multiplies by the ones digit only.",
        "remediation": "\\(47 × 6 = 282\\) and \\(47 × 20 = 940\\); added, \\(1222\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r8-C",
        "description": "Chose \\(940\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That multiplies by the tens digit only.",
        "remediation": "\\(47 × 6 = 282\\) and \\(47 × 20 = 940\\); added, \\(1222\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r8-D",
        "description": "Chose \\(1122\\)",
        "rootCause": "Partial Product Missed or Misplaced — That gets the last addition of the two partial products wrong.",
        "remediation": "\\(47 × 6 = 282\\) and \\(47 × 20 = 940\\); added, \\(1222\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Two digits are covered: \\(6\\)□ × \\(8 = 49\\)△. Find □ and △, then add them.",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(62 × 8 = 496\\), so □ is \\(2\\) and △ is \\(6\\), and \\(2 + 6 = 8\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That gives the digit of the product only and forgets to add the box. \\(62 × 8 = 496\\), so □ is \\(2\\) and △ is \\(6\\), and \\(2 + 6 = 8\\).",
        "misconceptionId": "G4-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). That adds the box to the wrong digit of the product, the tens instead of the ones. \\(62 × 8 = 496\\), so □ is \\(2\\) and △ is \\(6\\), and \\(2 + 6 = 8\\).",
        "misconceptionId": "G4-WRONGOP:r9-C"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That counts the carry as one where the column needs none, so the digit is one out. \\(62 × 8 = 496\\), so □ is \\(2\\) and △ is \\(6\\), and \\(2 + 6 = 8\\).",
        "misconceptionId": "G4-CARRY:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding hidden digits in a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r9-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That gives the digit of the product only and forgets to add the box.",
        "remediation": "\\(62 × 8 = 496\\), so □ is \\(2\\) and △ is \\(6\\), and \\(2 + 6 = 8\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r9-C",
        "description": "Chose \\(11\\)",
        "rootCause": "Wrong Operation Substituted — That adds the box to the wrong digit of the product, the tens instead of the ones.",
        "remediation": "\\(62 × 8 = 496\\), so □ is \\(2\\) and △ is \\(6\\), and \\(2 + 6 = 8\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r9-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the carry as one where the column needs none, so the digit is one out.",
        "remediation": "\\(62 × 8 = 496\\), so □ is \\(2\\) and △ is \\(6\\), and \\(2 + 6 = 8\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "A learner multiplies \\(45\\) by \\(8\\) in easy steps: double, double and double again. Step 1: \\(45 × 2 = 90\\); Step 2: \\(90 × 2 = 180\\); Step 3: \\(180 × 2 = 350\\), so the product is \\(350\\). Which step contains the first error?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. That doubts a step that is exact: \\(45 × 2 = 90\\) is correct; the first mistake comes later, in Step 3, where \\(180 × 2 = 360\\), but \\(350\\) is written.",
        "misconceptionId": "G4-STEP:r10-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". That trusts a round-looking answer that is close to the right size. Step 3 is wrong: \\(180 × 2 = 360\\), but \\(350\\) is written, so \\(45 × 8 = 360\\).",
        "misconceptionId": "G4-ROUND:r10-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: \\(180 × 2 = 360\\), but \\(350\\) is written, so \\(45 × 8 = 360\\)."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. That doubts the step that crosses into the hundreds, but \\(90 × 2 = 180\\) is correct; the first mistake is in Step 3, where \\(180 × 2 = 360\\), but \\(350\\) is written.",
        "misconceptionId": "G4-STEP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked strategy calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r10-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — That doubts a step that is exact: \\(45 × 2 = 90\\) is correct; the first mistake comes later, in Step 3, where \\(180 × 2 = 360\\), but \\(350\\) is written.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-ROUND:r10-B",
        "description": "Chose There is no mistake",
        "rootCause": "Rounding or Significant Figures Error — That trusts a round-looking answer that is close to the right size.",
        "remediation": "Step 3 is wrong: \\(180 × 2 = 360\\), but \\(350\\) is written, so \\(45 × 8 = 360\\)."
      },
      {
        "misconceptionId": "G4-STEP:r10-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — That doubts the step that crosses into the hundreds, but \\(90 × 2 = 180\\) is correct; the first mistake is in Step 3, where \\(180 × 2 = 360\\), but \\(350\\) is written.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A learner counts \\(3\\) packs of \\(36\\) pens and \\(7\\) loose pens. Step 1: \\(3 × 36 = 144\\); Step 2: adding the single ones: \\(144 + 7 = 151\\); Step 3: the final answer written is \\(151\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 1, where \\(3 × 36\\) is \\(108\\), not \\(144\\).",
        "misconceptionId": "G4-STEP:r11-A"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: \\(3 × 36\\) is \\(108\\), not \\(144\\)."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is not the first wrong step: the first mistake is already in Step 1, where \\(3 × 36\\) is \\(108\\), not \\(144\\).",
        "misconceptionId": "G4-STEP:r11-C"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: \\(3 × 36\\) is \\(108\\), not \\(144\\).",
        "misconceptionId": "G4-STEP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked story.",
    "forward": "In Chapter 12 these stories grow into problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r11-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 1, where \\(3 × 36\\) is \\(108\\), not \\(144\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r11-C",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is not the first wrong step: the first mistake is already in Step 1, where \\(3 × 36\\) is \\(108\\), not \\(144\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r11-D",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: \\(3 × 36\\) is \\(108\\), not \\(144\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "\\(7 × 600\\) = ? Count the zeros with care.",
    "options": [
      {
        "text": "\\(42\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(42\\,000\\). That writes one zero too many. \\(7 × 600 = 4200\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-PLACEVALUE:r12-A"
      },
      {
        "text": "\\(607\\)",
        "correct": false,
        "feedback": "Chose \\(607\\). That adds the two numbers. \\(7 × 600 = 4200\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-WRONGOP:r12-B"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). That leaves the zeros out altogether. \\(7 × 600 = 4200\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-OTHER:r12-C"
      },
      {
        "text": "\\(4200\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 600 = 4200\\): multiply the plain numbers, then put the zeros back."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying by \\(10\\), \\(100\\) and multiples of ten.",
    "forward": "In Chapter 12 this shift keeps long calculations in the right place.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r12-A",
        "description": "Chose \\(42\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That writes one zero too many.",
        "remediation": "\\(7 × 600 = 4200\\): multiply the plain numbers, then put the zeros back."
      },
      {
        "misconceptionId": "G4-WRONGOP:r12-B",
        "description": "Chose \\(607\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(7 × 600 = 4200\\): multiply the plain numbers, then put the zeros back."
      },
      {
        "misconceptionId": "G4-OTHER:r12-C",
        "description": "Chose \\(42\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That leaves the zeros out altogether.",
        "remediation": "\\(7 × 600 = 4200\\): multiply the plain numbers, then put the zeros back."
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
  title: "Multiplication and Division — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "Table facts and what multiplying means, written multiplication, quick strategies and estimating, division with and without remainders, and problems in context — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> In this diagnostic most questions join two or three ideas: you multiply and then take a second step, work back through a story, or choose a method before you calculate. Before you start, decide what the question is really asking, then plan the order of your steps. There is no time limit: the thinking is the point. A remainder is written like 5 r 3. A box like □ stands for a missing number, and where a question shows two shapes, □ and △, they stand for two different digits.</p><p>A few questions show a learner's working: find the first step that is wrong. A wrong step may use the wrong method even when its arithmetic is right. You will meet all six topics, mixed together.</p>",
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
