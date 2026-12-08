// Multiplication and Division — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-multiplication-division-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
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
        "feedback": "Chose \\(420\\). Wrote one zero after the \\(42\\) instead of two. \\(7 × 6 = 42\\), and \\(700\\) carries two zeros, so \\(700 × 6 = 4200\\).",
        "misconceptionId": "G4-ZERO:w1-A"
      },
      {
        "text": "\\(4300\\)",
        "correct": false,
        "feedback": "Chose \\(4300\\). Took \\(7 × 6\\) as \\(43\\), giving \\(43\\) hundreds. \\(7 × 6 = 42\\), so \\(700 × 6 = 4200\\).",
        "misconceptionId": "G4-TABLES:w1-B"
      },
      {
        "text": "\\(4800\\)",
        "correct": false,
        "feedback": "Chose \\(4800\\). Used \\(8 × 6 = 48\\) in place of \\(7 × 6 = 42\\). \\(7 × 6 = 42\\), so \\(700 × 6 = 4200\\).",
        "misconceptionId": "G4-TABLES:w1-C"
      },
      {
        "text": "\\(4200\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 6 = 42\\), so \\(700 × 6 = 4200\\)."
      }
    ],
    "retryHint": "Recall the table fact; with tens or hundreds, multiply the plain numbers and put the zeros back.",
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 4 these tables become factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ZERO:w1-A",
        "description": "Chose \\(420\\)",
        "rootCause": "Zeros Placed Wrongly (Place Value) — Wrote one zero after the \\(42\\) instead of two.",
        "remediation": "\\(7 × 6 = 42\\), and \\(700\\) carries two zeros, so \\(700 × 6 = 4200\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w1-B",
        "description": "Chose \\(4300\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(7 × 6\\) as \\(43\\), giving \\(43\\) hundreds.",
        "remediation": "\\(7 × 6 = 42\\), so \\(700 × 6 = 4200\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w1-C",
        "description": "Chose \\(4800\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Used \\(8 × 6 = 48\\) in place of \\(7 × 6 = 42\\).",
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
        "feedback": "Chose \\(79\\) \\(r\\) \\(1\\). Counted one group too many and kept the leftover: \\(8 × 79 = 632\\), which is past \\(625\\). \\(8 × 78 = 624\\) and \\(625 − 624 = 1\\), so \\(625 ÷ 8 = 78\\) \\(r\\) \\(1\\).",
        "misconceptionId": "G4-REMAINDER:w2-D"
      }
    ],
    "retryHint": "Divide, then write the whole-number answer and the leftover as \"\\(r\\)\".",
    "backward": "Sharing small counts with some left over, from earlier years.",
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
        "rootCause": "Remainder Dropped or Misplaced (Division) — Counted one group too many and kept the leftover: \\(8 × 79 = 632\\), which is past \\(625\\).",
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
    "backward": "Breaking a number into hundreds, tens and ones, from earlier years.",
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
    "backward": "Adding the same number again and again, from earlier years.",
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
        "feedback": "Chose \\(7400\\). Wrote an extra zero after doubling. Double \\(37\\) tens is \\(74\\) tens, which is \\(740\\), not \\(7400\\).",
        "misconceptionId": "G4-ZERO:w5-A"
      },
      {
        "text": "\\(6140\\)",
        "correct": false,
        "feedback": "Chose \\(6140\\). Doubled each digit on its own and wrote the results side by side, \\(3\\) to \\(6\\), \\(7\\) to \\(14\\) and \\(0\\) to \\(0\\). Doubling with regrouping gives \\(740\\).",
        "misconceptionId": "G4-PARTIAL:w5-B"
      },
      {
        "text": "\\(740\\)",
        "correct": true,
        "feedback": "Correct. Double \\(370\\) is \\(740\\)."
      },
      {
        "text": "\\(750\\)",
        "correct": false,
        "feedback": "Chose \\(750\\). Doubled \\(70\\) as \\(150\\), taking \\(7 × 2\\) as \\(15\\). Double \\(300\\) is \\(600\\) and double \\(70\\) is \\(140\\), so double \\(370\\) is \\(740\\).",
        "misconceptionId": "G4-OTHER:w5-D"
      }
    ],
    "retryHint": "Double or halve place by place, and carry or regroup between places.",
    "backward": "Doubles and halves of small numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ZERO:w5-A",
        "description": "Chose \\(7400\\)",
        "rootCause": "Zeros Placed Wrongly (Place Value) — Wrote an extra zero after doubling.",
        "remediation": "Double \\(37\\) tens is \\(74\\) tens, which is \\(740\\), not \\(7400\\)."
      },
      {
        "misconceptionId": "G4-PARTIAL:w5-B",
        "description": "Chose \\(6140\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Doubled each digit on its own and wrote the results side by side, \\(3\\) to \\(6\\), \\(7\\) to \\(14\\) and \\(0\\) to \\(0\\).",
        "remediation": "Doubling with regrouping gives \\(740\\)."
      },
      {
        "misconceptionId": "G4-OTHER:w5-D",
        "description": "Chose \\(750\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Doubled \\(70\\) as \\(150\\), taking \\(7 × 2\\) as \\(15\\).",
        "remediation": "Double \\(300\\) is \\(600\\) and double \\(70\\) is \\(140\\), so double \\(370\\) is \\(740\\)."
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
        "feedback": "Chose \\(56\\). Took \\(7\\) into \\(32\\) as \\(5\\) at the first step. \\(7 × 5 = 35\\) is already past \\(32\\), so \\(7\\) goes into \\(32\\) four times and \\(322 ÷ 7 = 46\\).",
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
    "backward": "Checking an answer by the inverse, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:w6-A",
        "description": "Chose \\(56\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(7\\) into \\(32\\) as \\(5\\) at the first step.",
        "remediation": "\\(7 × 5 = 35\\) is already past \\(32\\), so \\(7\\) goes into \\(32\\) four times and \\(322 ÷ 7 = 46\\)."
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
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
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
    "backward": "Rounding to the nearest ten and hundred, from Ch1.",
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
        "feedback": "Chose \\(1\\). Took the carry into the hundreds column as \\(1\\) instead of \\(5\\). \\(88 × 6 = 528\\), so the carry is \\(5\\) and the hidden digit must make the product end in \\(7\\): \\(288 × 6 = 1728\\), so it is \\(2\\).",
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
        "feedback": "Chose \\(3\\). Took \\(6\\) into \\(17\\) as \\(3\\) at the first step of the division. \\(6 × 3 = 18\\) is already past \\(17\\), so \\(6\\) goes into \\(17\\) twice: \\(1728 ÷ 6 = 288\\) and the hidden digit is \\(2\\).",
        "misconceptionId": "G4-TABLES:d1-D"
      }
    ],
    "backward": "Finding a missing digit in a written sum, from Ch2.",
    "forward": "In Chapter 12 the column method is used inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d1-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Took the carry into the hundreds column as \\(1\\) instead of \\(5\\).",
        "remediation": "\\(88 × 6 = 528\\), so the carry is \\(5\\) and the hidden digit must make the product end in \\(7\\): \\(288 × 6 = 1728\\), so it is \\(2\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d1-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That takes a digit from the wrong column.",
        "remediation": "\\(288 × 6 = 1728\\), so the hidden digit is \\(2\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d1-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(6\\) into \\(17\\) as \\(3\\) at the first step of the division.",
        "remediation": "\\(6 × 3 = 18\\) is already past \\(17\\), so \\(6\\) goes into \\(17\\) twice: \\(1728 ÷ 6 = 288\\) and the hidden digit is \\(2\\)."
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
        "feedback": "Chose ₹ \\(2100\\). Rounded \\(77\\) down to \\(70\\) instead of up to \\(80\\). \\(77\\) rounds to \\(80\\) and \\(31\\) to \\(30\\), so \\(80 × 30 = 2400\\).",
        "misconceptionId": "G4-ROUND:d2-B"
      },
      {
        "text": "₹ \\(24\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(24\\,000\\). Wrote three zeros after the \\(24\\) instead of two. \\(8 × 3 = 24\\), and \\(80 × 30\\) carries two zeros, so the product is \\(2400\\).",
        "misconceptionId": "G4-WRONGOP:d2-C"
      },
      {
        "text": "₹ \\(2480\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2480\\). That rounds only one of the numbers. \\(77\\) rounds to \\(80\\) and \\(31\\) to \\(30\\); \\(80 × 30 = 2400\\).",
        "misconceptionId": "G4-ROUND:d2-D"
      }
    ],
    "backward": "Rounding to the nearest ten and hundred, from Ch1.",
    "forward": "In Chapter 12 an estimate is how you check a long answer is sensible.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d2-B",
        "description": "Chose ₹ \\(2100\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(77\\) down to \\(70\\) instead of up to \\(80\\).",
        "remediation": "\\(77\\) rounds to \\(80\\) and \\(31\\) to \\(30\\), so \\(80 × 30 = 2400\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d2-C",
        "description": "Chose ₹ \\(24\\,000\\)",
        "rootCause": "Wrong Operation Substituted — Wrote three zeros after the \\(24\\) instead of two.",
        "remediation": "\\(8 × 3 = 24\\), and \\(80 × 30\\) carries two zeros, so the product is \\(2400\\)."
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
    "backward": "Comparing and ordering numbers by place value, from Ch1.",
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
    "backward": "Checking an answer by the inverse, from Ch2.",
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
        "feedback": "Chose \\(700\\). Took \\(3 × 2\\) as \\(7\\) in front of the zeros, giving \\(7\\) hundreds. \\(3 × 2 = 6\\), so \\(30 × 20 = 600\\).",
        "misconceptionId": "G4-TABLES:d5-C"
      },
      {
        "text": "\\(6000\\)",
        "correct": false,
        "feedback": "Chose \\(6000\\). That writes one zero too many. \\(30 × 20 = 600\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-PLACEVALUE:d5-D"
      }
    ],
    "backward": "Place value: a digit moved one place is worth ten times more, from Ch1.",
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
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(3 × 2\\) as \\(7\\) in front of the zeros, giving \\(7\\) hundreds.",
        "remediation": "\\(3 × 2 = 6\\), so \\(30 × 20 = 600\\)."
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
    "backward": "Choosing a check that finds an error, from Ch2.",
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
    "backward": "Sharing small counts with some left over, from earlier years.",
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
        "feedback": "Chose ₹ \\(122\\). Multiplied \\(56 × 4\\) as \\(244\\) and then halved that. \\(56 × 4 = 224\\), and half of \\(224\\) is \\(112\\).",
        "misconceptionId": "G4-TABLES:d8-D"
      }
    ],
    "backward": "Undoing a calculation by the inverse, from Ch2.",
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
        "misconceptionId": "G4-TABLES:d8-D",
        "description": "Chose ₹ \\(122\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(56 × 4\\) as \\(244\\) and then halved that.",
        "remediation": "\\(56 × 4 = 224\\), and half of \\(224\\) is \\(112\\)."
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
        "feedback": "Chose \\(7100\\). Took \\(9 × 8\\) as \\(71\\) in front of the zeros, giving \\(71\\) hundreds. \\(9 × 8 = 72\\), so \\(900 × 8 = 7200\\).",
        "misconceptionId": "G4-TABLES:d9-D"
      }
    ],
    "backward": "Place value: a digit moved one place is worth ten times more, from Ch1.",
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
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(9 × 8\\) as \\(71\\) in front of the zeros, giving \\(71\\) hundreds.",
        "remediation": "\\(9 × 8 = 72\\), so \\(900 × 8 = 7200\\)."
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
        "feedback": "Chose \\(349\\). Multiplied \\(7 × 15\\) as \\(115\\), carrying \\(4\\) instead of \\(3\\). \\(6 × 39 = 234\\) and \\(7 × 15 = 105\\), which make \\(339\\).",
        "misconceptionId": "G4-TABLES:d10-A"
      },
      {
        "text": "\\(129\\)",
        "correct": false,
        "feedback": "Chose \\(129\\). Took the second product away instead of adding it, \\(234 − 105 = 129\\). The two products are added: \\(234 + 105 = 339\\).",
        "misconceptionId": "G4-OPSWAP:d10-B"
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
    "backward": "Adding and subtracting in columns, from Ch2.",
    "forward": "In Chapter 12 stories like this take three or four steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d10-A",
        "description": "Chose \\(349\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(7 × 15\\) as \\(115\\), carrying \\(4\\) instead of \\(3\\).",
        "remediation": "\\(6 × 39 = 234\\) and \\(7 × 15 = 105\\), which make \\(339\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d10-B",
        "description": "Chose \\(129\\)",
        "rootCause": "Wrong Operation Substituted — Took the second product away instead of adding it, \\(234 − 105 = 129\\).",
        "remediation": "The two products are added: \\(234 + 105 = 339\\)."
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
    "backward": "Adding two partial sums in columns, from Ch2.",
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
    "backward": "Quarters of a hundred, as in prices built from ₹ \\(25\\), from earlier years.",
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
        "feedback": "Chose \\(6\\). Took \\(800 × 6\\) as \\(3200\\). \\(800 × 6\\) is \\(4800\\), and it is \\(800 × 4\\) that makes \\(3200\\), so \\(3200\\) is \\(4\\) times \\(800\\).",
        "misconceptionId": "G4-TABLES:d13-C"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Divided by \\(80\\) instead of \\(800\\), \\(3200 ÷ 80 = 40\\). \\(3200 ÷ 800 = 4\\), so \\(3200\\) is \\(4\\) times \\(800\\).",
        "misconceptionId": "G4-WRONGOP:d13-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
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
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(800 × 6\\) as \\(3200\\).",
        "remediation": "\\(800 × 6\\) is \\(4800\\), and it is \\(800 × 4\\) that makes \\(3200\\), so \\(3200\\) is \\(4\\) times \\(800\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d13-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Wrong Operation Substituted — Divided by \\(80\\) instead of \\(800\\), \\(3200 ÷ 80 = 40\\).",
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
        "feedback": "Chose \\(5\\). Mistook the carry out of the tens column for the box digit: \\(3 × 7 = 21\\) against the \\(22\\) shown, so the box was read as \\(1\\) and \\(1 + 4 = 5\\). \\(32 × 7 = 224\\), so the box is \\(2\\) and \\(2 + 4 = 6\\).",
        "misconceptionId": "G4-CARRY:d14-D"
      }
    ],
    "backward": "Finding hidden digits in a written sum, from Ch2.",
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
        "rootCause": "Carry Missed or Doubled When Adding — Mistook the carry out of the tens column for the box digit: \\(3 × 7 = 21\\) against the \\(22\\) shown, so the box was read as \\(1\\) and \\(1 + 4 = 5\\).",
        "remediation": "\\(32 × 7 = 224\\), so the box is \\(2\\) and \\(2 + 4 = 6\\)."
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
        "feedback": "Chose Step 1. Multiplies \\(5 × 69\\) without the carry, getting \\(305\\), so Step 1's \\(345\\) looks wrong. \\(5 × 9 = 45\\) carries \\(4\\), so \\(5 × 69 = 345\\); the first mistake is Step 3, where the \\(155\\) found in Step 2 is written as \\(165\\).",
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
        "feedback": "Chose Step 2. Subtracts \\(500 − 345\\) without reducing the tens after the borrow, getting \\(165\\), so Step 2's \\(155\\) looks wrong. \\(500 − 345 = 155\\); the first mistake is Step 3, where \\(155\\) is written as \\(165\\).",
        "misconceptionId": "G4-STEP:d15-D"
      }
    ],
    "backward": "Checking a written calculation line by line, from Ch2.",
    "forward": "In Chapter 12 these stories grow into problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d15-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Multiplies \\(5 × 69\\) without the carry, getting \\(305\\), so Step 1's \\(345\\) looks wrong.",
        "remediation": "\\(5 × 9 = 45\\) carries \\(4\\), so \\(5 × 69 = 345\\); the first mistake is Step 3, where the \\(155\\) found in Step 2 is written as \\(165\\)."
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
        "rootCause": "Error Location Misidentified — Subtracts \\(500 − 345\\) without reducing the tens after the borrow, getting \\(165\\), so Step 2's \\(155\\) looks wrong.",
        "remediation": "\\(500 − 345 = 155\\); the first mistake is Step 3, where \\(155\\) is written as \\(165\\)."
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
    "backward": "Breaking a number into hundreds, tens and ones, from earlier years.",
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
        "feedback": "Chose \\(54\\). Took \\(6\\) into \\(18\\) as \\(4\\) at the last step. \\(6 × 4 = 24\\) is past \\(18\\), and \\(18 ÷ 6 = 3\\), so \\(318 ÷ 6 = 53\\).",
        "misconceptionId": "G4-TABLES:d17-C"
      },
      {
        "text": "\\(312\\)",
        "correct": false,
        "feedback": "Chose \\(312\\). That subtracts the divisor instead of dividing by it. \\(318 ÷ 6 = 53\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-OPSWAP:d17-D"
      }
    ],
    "backward": "Breaking a number into hundreds, tens and ones, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d17-A",
        "description": "Chose \\(52\\)",
        "rootCause": "Counting Pattern Step Misapplied — That counts one group too few at the last step.",
        "remediation": "\\(318 ÷ 6 = 53\\): divide place by place, carrying each leftover."
      },
      {
        "misconceptionId": "G4-TABLES:d17-C",
        "description": "Chose \\(54\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(6\\) into \\(18\\) as \\(4\\) at the last step.",
        "remediation": "\\(6 × 4 = 24\\) is past \\(18\\), and \\(18 ÷ 6 = 3\\), so \\(318 ÷ 6 = 53\\)."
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
    "backward": "Choosing a quick way to add or subtract, from Ch2.",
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
        "feedback": "Chose \\(250\\). Wrote a zero after the \\(25\\), matching \\(31 × 250 = 7750\\) instead of \\(775\\). \\(31 × 25 = 775\\), so the answer is \\(25\\).",
        "misconceptionId": "G4-ZERO:d19-B"
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Took \\(31 × 27\\) as \\(775\\). \\(31 × 27\\) is \\(837\\), and it is \\(31 × 25\\) that makes \\(775\\), so the answer is \\(25\\).",
        "misconceptionId": "G4-TABLES:d19-C"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. \\(31 × 25 = 775\\), so the answer is \\(25\\)."
      }
    ],
    "backward": "Counting on in equal jumps along the number line, from Ch1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d19-A",
        "description": "Chose \\(26\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That counts one group too many.",
        "remediation": "\\(31 × 25 = 775\\), so the answer is \\(25\\)."
      },
      {
        "misconceptionId": "G4-ZERO:d19-B",
        "description": "Chose \\(250\\)",
        "rootCause": "Zeros Placed Wrongly (Place Value) — Wrote a zero after the \\(25\\), matching \\(31 × 250 = 7750\\) instead of \\(775\\).",
        "remediation": "\\(31 × 25 = 775\\), so the answer is \\(25\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d19-C",
        "description": "Chose \\(27\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(31 × 27\\) as \\(775\\).",
        "remediation": "\\(31 × 27\\) is \\(837\\), and it is \\(31 × 25\\) that makes \\(775\\), so the answer is \\(25\\)."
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
        "feedback": "Chose Step 1. Writes \\(12 × 20\\) as \\(2400\\), putting two zeros after \\(12 × 2\\), so Step 1's \\(240\\) looks wrong. \\(12 × 2 = 24\\) and one zero gives \\(240\\); the first mistake is Step 2, where the adjustment is one whole group of \\(12\\), not \\(1\\).",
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
        "feedback": "Chose Step 3. Compares the final \\(239\\) with the true product \\(228\\) and blames the last line. The subtraction \\(240 − 1 = 239\\) is carried out as written; the first mistake is Step 2, where the adjustment is one whole group of \\(12\\), not \\(1\\).",
        "misconceptionId": "G4-COMPARE:d20-C"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: the adjustment is one whole group of \\(12\\), not \\(1\\)."
      }
    ],
    "backward": "Multiplying in easy steps through factors or a near multiple, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d20-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Writes \\(12 × 20\\) as \\(2400\\), putting two zeros after \\(12 × 2\\), so Step 1's \\(240\\) looks wrong.",
        "remediation": "\\(12 × 2 = 24\\) and one zero gives \\(240\\); the first mistake is Step 2, where the adjustment is one whole group of \\(12\\), not \\(1\\)."
      },
      {
        "misconceptionId": "G4-STEP:d20-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: the adjustment is one whole group of \\(12\\), not \\(1\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-COMPARE:d20-C",
        "description": "Chose Step 3",
        "rootCause": "Values Not Actually Compared — Compares the final \\(239\\) with the true product \\(228\\) and blames the last line.",
        "remediation": "The subtraction \\(240 − 1 = 239\\) is carried out as written; the first mistake is Step 2, where the adjustment is one whole group of \\(12\\), not \\(1\\)."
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
    "backward": "Choosing the number sentence a story needs, from earlier years.",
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
    "backward": "Sharing small counts equally, from earlier years.",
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
        "feedback": "Chose ₹ \\(860\\). Took \\(9 × 2\\) as \\(20\\) inside the ones partial product, so \\(39 × 2\\) came to \\(80\\) and \\(780 + 80 = 860\\). \\(9 × 2 = 18\\), so \\(39 × 2 = 78\\) and the total is \\(858\\).",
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
        "feedback": "Chose ₹ \\(758\\). Added \\(780 + 78\\) without carrying the ten out of the tens column. \\(8\\) tens and \\(7\\) tens make \\(15\\) tens, so the total is \\(858\\), not \\(758\\).",
        "misconceptionId": "G4-CARRY:d23-D"
      }
    ],
    "backward": "Adding two partial sums in columns, from Ch2.",
    "forward": "In Chapter 12 two-digit products appear inside longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d23-A",
        "description": "Chose ₹ \\(860\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(9 × 2\\) as \\(20\\) inside the ones partial product, so \\(39 × 2\\) came to \\(80\\) and \\(780 + 80 = 860\\).",
        "remediation": "\\(9 × 2 = 18\\), so \\(39 × 2 = 78\\) and the total is \\(858\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:d23-C",
        "description": "Chose ₹ \\(156\\)",
        "rootCause": "Partial Product Missed or Misplaced — That writes the tens partial product without its end zero.",
        "remediation": "\\(39 × 2 = 78\\) and \\(39 × 20 = 780\\); added, \\(858\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d23-D",
        "description": "Chose ₹ \\(758\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added \\(780 + 78\\) without carrying the ten out of the tens column.",
        "remediation": "\\(8\\) tens and \\(7\\) tens make \\(15\\) tens, so the total is \\(858\\), not \\(758\\)."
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
        "feedback": "Chose \\(8\\). Took \\(42 × 8\\) as \\(252\\). \\(42 × 8\\) is \\(336\\), and it is \\(42 × 6\\) that makes \\(252\\), so the lamp costs \\(6\\) times as much.",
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
        "feedback": "Chose \\(60\\). Wrote a zero after the \\(6\\), as if \\(42 × 60 = 252\\). \\(42 × 6 = 252\\), so the lamp costs \\(6\\) times as much.",
        "misconceptionId": "G4-ZERO:d24-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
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
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(42 × 8\\) as \\(252\\).",
        "remediation": "\\(42 × 8\\) is \\(336\\), and it is \\(42 × 6\\) that makes \\(252\\), so the lamp costs \\(6\\) times as much."
      },
      {
        "misconceptionId": "G4-ZERO:d24-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Zeros Placed Wrongly (Place Value) — Wrote a zero after the \\(6\\), as if \\(42 × 60 = 252\\).",
        "remediation": "\\(42 × 6 = 252\\), so the lamp costs \\(6\\) times as much."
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
    "question": "\\(104\\) and \\(13\\) parcels go out on two days at a post office. The larger count is how many times the smaller?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That uses the fact one row off, so the count of times is one off. \\(104 ÷ 13 = 8\\), so \\(104\\) is \\(8\\) times \\(13\\).",
        "misconceptionId": "G4-TABLES:r1-A"
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). Put a zero after the \\(8\\), as if \\(13 × 80 = 104\\). \\(13 × 8 = 104\\), so \\(104\\) is \\(8\\) times \\(13\\).",
        "misconceptionId": "G4-ZERO:r1-B"
      },
      {
        "text": "\\(91\\)",
        "correct": false,
        "feedback": "Chose \\(91\\). That finds the difference of the two numbers. \\(104 ÷ 13 = 8\\), so \\(104\\) is \\(8\\) times \\(13\\).",
        "misconceptionId": "G4-WRONGOP:r1-C"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(104 ÷ 13 = 8\\), so \\(104\\) is \\(8\\) times \\(13\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many times one number is of another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:r1-A",
        "description": "Chose \\(9\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That uses the fact one row off, so the count of times is one off.",
        "remediation": "\\(104 ÷ 13 = 8\\), so \\(104\\) is \\(8\\) times \\(13\\)."
      },
      {
        "misconceptionId": "G4-ZERO:r1-B",
        "description": "Chose \\(80\\)",
        "rootCause": "Zeros Placed Wrongly (Place Value) — Put a zero after the \\(8\\), as if \\(13 × 80 = 104\\).",
        "remediation": "\\(13 × 8 = 104\\), so \\(104\\) is \\(8\\) times \\(13\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r1-C",
        "description": "Chose \\(91\\)",
        "rootCause": "Wrong Operation Substituted — That finds the difference of the two numbers.",
        "remediation": "\\(104 ÷ 13 = 8\\), so \\(104\\) is \\(8\\) times \\(13\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "To work out \\(349 × 4\\), \\(349\\) is split by place. Which wording says the split correctly?",
    "options": [
      {
        "text": "\\(4 × 349\\) added to \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 349\\) added to \\(4\\). That multiplies the whole number and then adds the multiplier, instead of splitting it. \\(349\\) splits into \\(300\\) and \\(49\\), so \\(349 × 4\\) is \\(4 × 300\\) and \\(4 × 49\\), which make \\(1200\\) and \\(196\\).",
        "misconceptionId": "G4-WRONGOP:r2-A"
      },
      {
        "text": "\\(4 × 300\\) and \\(4 × 49\\)",
        "correct": true,
        "feedback": "Correct. \\(349\\) splits into \\(300\\) and \\(49\\), so \\(349 × 4\\) is \\(4 × 300\\) and \\(4 × 49\\), which make \\(1200\\) and \\(196\\)."
      },
      {
        "text": "\\(4 × 300\\) and \\(4 × 50\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 300\\) and \\(4 × 50\\). That splits the number into parts that do not add back to it. \\(349\\) splits into \\(300\\) and \\(49\\), so \\(349 × 4\\) is \\(4 × 300\\) and \\(4 × 49\\), which make \\(1200\\) and \\(196\\).",
        "misconceptionId": "G4-SPLIT:r2-C"
      },
      {
        "text": "\\(349 × 3\\) and \\(349 × 1\\)",
        "correct": false,
        "feedback": "Chose \\(349 × 3\\) and \\(349 × 1\\). That splits the number being multiplied by instead of the number itself. \\(349\\) splits into \\(300\\) and \\(49\\), so \\(349 × 4\\) is \\(4 × 300\\) and \\(4 × 49\\), which make \\(1200\\) and \\(196\\).",
        "misconceptionId": "G4-SPLIT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for saying a multiplication split by place in words.",
    "forward": "In Chapter 12 this split is written with brackets.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r2-A",
        "description": "Chose \\(4 × 349\\) added to \\(4\\)",
        "rootCause": "Wrong Operation Substituted — That multiplies the whole number and then adds the multiplier, instead of splitting it.",
        "remediation": "\\(349\\) splits into \\(300\\) and \\(49\\), so \\(349 × 4\\) is \\(4 × 300\\) and \\(4 × 49\\), which make \\(1200\\) and \\(196\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r2-C",
        "description": "Chose \\(4 × 300\\) and \\(4 × 50\\)",
        "rootCause": "Partial Product Missed or Misplaced — That splits the number into parts that do not add back to it.",
        "remediation": "\\(349\\) splits into \\(300\\) and \\(49\\), so \\(349 × 4\\) is \\(4 × 300\\) and \\(4 × 49\\), which make \\(1200\\) and \\(196\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r2-D",
        "description": "Chose \\(349 × 3\\) and \\(349 × 1\\)",
        "rootCause": "Partial Product Missed or Misplaced — That splits the number being multiplied by instead of the number itself.",
        "remediation": "\\(349\\) splits into \\(300\\) and \\(49\\), so \\(349 × 4\\) is \\(4 × 300\\) and \\(4 × 49\\), which make \\(1200\\) and \\(196\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Work out \\(418 ÷ 16\\). Give the quotient and the remainder.",
    "options": [
      {
        "text": "\\(27\\) \\(r\\) \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(27\\) \\(r\\) \\(2\\). That counts one group too many. \\(16 × 26 = 416\\), and \\(2\\) is left over, so the answer is \\(26\\) \\(r\\) \\(2\\).",
        "misconceptionId": "G4-TABLES:r3-A"
      },
      {
        "text": "\\(26\\) \\(r\\) \\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(16 × 26 = 416\\), and \\(2\\) is left over, so the answer is \\(26\\) \\(r\\) \\(2\\)."
      },
      {
        "text": "\\(28\\) \\(r\\) \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(28\\) \\(r\\) \\(2\\). Took \\(16 × 28\\) as \\(416\\). \\(16 × 28\\) is \\(448\\), and it is \\(16 × 26\\) that makes \\(416\\), so the answer is \\(26\\) with \\(2\\) left over.",
        "misconceptionId": "G4-TABLES:r3-C"
      },
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). That drops the remainder. \\(16 × 26 = 416\\), and \\(2\\) is left over, so the answer is \\(26\\) \\(r\\) \\(2\\).",
        "misconceptionId": "G4-REMAINDER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing by a two-digit number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:r3-A",
        "description": "Chose \\(27\\) \\(r\\) \\(2\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That counts one group too many.",
        "remediation": "\\(16 × 26 = 416\\), and \\(2\\) is left over, so the answer is \\(26\\) \\(r\\) \\(2\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r3-C",
        "description": "Chose \\(28\\) \\(r\\) \\(2\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(16 × 28\\) as \\(416\\).",
        "remediation": "\\(16 × 28\\) is \\(448\\), and it is \\(16 × 26\\) that makes \\(416\\), so the answer is \\(26\\) with \\(2\\) left over."
      },
      {
        "misconceptionId": "G4-REMAINDER:r3-D",
        "description": "Chose \\(26\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That drops the remainder.",
        "remediation": "\\(16 × 26 = 416\\), and \\(2\\) is left over, so the answer is \\(26\\) \\(r\\) \\(2\\)."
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
        "feedback": "Chose \\(148\\). Took \\(3\\) into \\(21\\) as \\(8\\) at the last step. \\(3 × 8 = 24\\) is past \\(21\\), and \\(21 ÷ 3 = 7\\), so \\(441 ÷ 3 = 147\\).",
        "misconceptionId": "G4-TABLES:r5-B"
      },
      {
        "text": "\\(247\\)",
        "correct": false,
        "feedback": "Chose \\(247\\). Took \\(3\\) into \\(4\\) as \\(2\\) at the first step, so the hundreds digit read \\(2\\) and the answer came to \\(247\\). \\(3\\) goes into \\(4\\) once with \\(1\\) over, so \\(441 ÷ 3 = 147\\).",
        "misconceptionId": "G4-TABLES:r5-C"
      },
      {
        "text": "\\(1470\\)",
        "correct": false,
        "feedback": "Chose \\(1470\\). Set a zero after the \\(147\\), as if \\(4410\\) were being shared. \\(441 ÷ 3 = 147\\).",
        "misconceptionId": "G4-ZERO:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing by one digit with the short method.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:r5-B",
        "description": "Chose \\(148\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(3\\) into \\(21\\) as \\(8\\) at the last step.",
        "remediation": "\\(3 × 8 = 24\\) is past \\(21\\), and \\(21 ÷ 3 = 7\\), so \\(441 ÷ 3 = 147\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r5-C",
        "description": "Chose \\(247\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(3\\) into \\(4\\) as \\(2\\) at the first step, so the hundreds digit read \\(2\\) and the answer came to \\(247\\).",
        "remediation": "\\(3\\) goes into \\(4\\) once with \\(1\\) over, so \\(441 ÷ 3 = 147\\)."
      },
      {
        "misconceptionId": "G4-ZERO:r5-D",
        "description": "Chose \\(1470\\)",
        "rootCause": "Zeros Placed Wrongly (Place Value) — Set a zero after the \\(147\\), as if \\(4410\\) were being shared.",
        "remediation": "\\(441 ÷ 3 = 147\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "What is \\(23 × 25\\), counting in quarters of a hundred?",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). That adds \\(25\\) instead of multiplying by it. \\(23 × 100 = 2300\\), and a quarter of that is \\(575\\).",
        "misconceptionId": "G4-OPSWAP:r6-A"
      },
      {
        "text": "\\(2300\\)",
        "correct": false,
        "feedback": "Chose \\(2300\\). That multiplies by a hundred and forgets to take the quarter. \\(23 × 100 = 2300\\), and a quarter of that is \\(575\\).",
        "misconceptionId": "G4-INCOMPLETE:r6-B"
      },
      {
        "text": "\\(460\\)",
        "correct": false,
        "feedback": "Chose \\(460\\). That uses twenty of the twenty-five and forgets the five. \\(23 × 100 = 2300\\), and a quarter of that is \\(575\\).",
        "misconceptionId": "G4-INCOMPLETE:r6-C"
      },
      {
        "text": "\\(575\\)",
        "correct": true,
        "feedback": "Correct. \\(23 × 100 = 2300\\), and a quarter of that is \\(575\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying by \\(25\\) through quarters of a hundred.",
    "forward": "In Chapter 12 quick multiplications like this save time in long problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r6-A",
        "description": "Chose \\(48\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(25\\) instead of multiplying by it.",
        "remediation": "\\(23 × 100 = 2300\\), and a quarter of that is \\(575\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r6-B",
        "description": "Chose \\(2300\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That multiplies by a hundred and forgets to take the quarter.",
        "remediation": "\\(23 × 100 = 2300\\), and a quarter of that is \\(575\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r6-C",
        "description": "Chose \\(460\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That uses twenty of the twenty-five and forgets the five.",
        "remediation": "\\(23 × 100 = 2300\\), and a quarter of that is \\(575\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "\\(330\\) library books are split equally between \\(6\\) rooms, then each room splits its books equally over \\(5\\) shelves. How many on one shelf?",
    "options": [
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). That shares by the second number and stops. \\(330 ÷ 6 = 55\\) for one of the \\(6\\), then \\(55 ÷ 5 = 11\\) for one of the \\(5\\).",
        "misconceptionId": "G4-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). That shares by the first number and stops. \\(330 ÷ 6 = 55\\) for one of the \\(6\\), then \\(55 ÷ 5 = 11\\) for one of the \\(5\\).",
        "misconceptionId": "G4-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). That shares by the two numbers added together. \\(330 ÷ 6 = 55\\) for one of the \\(6\\), then \\(55 ÷ 5 = 11\\) for one of the \\(5\\).",
        "misconceptionId": "G4-OTHER:r7-C"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(330 ÷ 6 = 55\\) for one of the \\(6\\), then \\(55 ÷ 5 = 11\\) for one of the \\(5\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sharing a total twice over.",
    "forward": "In Chapter 5 sharing twice over leads to parts of parts.",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r7-A",
        "description": "Chose \\(66\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That shares by the second number and stops.",
        "remediation": "\\(330 ÷ 6 = 55\\) for one of the \\(6\\), then \\(55 ÷ 5 = 11\\) for one of the \\(5\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r7-B",
        "description": "Chose \\(55\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That shares by the first number and stops.",
        "remediation": "\\(330 ÷ 6 = 55\\) for one of the \\(6\\), then \\(55 ÷ 5 = 11\\) for one of the \\(5\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r7-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That shares by the two numbers added together.",
        "remediation": "\\(330 ÷ 6 = 55\\) for one of the \\(6\\), then \\(55 ÷ 5 = 11\\) for one of the \\(5\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "To find \\(44 × 79\\), Ravi writes the two partial products \\(44 × 9\\) and \\(44 × 70\\). What is the total?",
    "options": [
      {
        "text": "\\(3476\\)",
        "correct": true,
        "feedback": "Correct. \\(44 × 9 = 396\\) and \\(44 × 70 = 3080\\); added, \\(3476\\)."
      },
      {
        "text": "\\(3376\\)",
        "correct": false,
        "feedback": "Chose \\(3376\\). Added \\(3080 + 396\\) without carrying the hundred out of the tens column. \\(9\\) tens and \\(8\\) tens make \\(17\\) tens, so the total is \\(3476\\), not \\(3376\\).",
        "misconceptionId": "G4-CARRY:r8-B"
      },
      {
        "text": "\\(396\\)",
        "correct": false,
        "feedback": "Chose \\(396\\). That multiplies by the ones digit only. \\(44 × 9 = 396\\) and \\(44 × 70 = 3080\\); added, \\(3476\\).",
        "misconceptionId": "G4-SPLIT:r8-C"
      },
      {
        "text": "\\(3485\\)",
        "correct": false,
        "feedback": "Chose \\(3485\\). Read the \\(44\\) as \\(45\\) in the ones partial product, so \\(45 × 9 = 405\\) and \\(3080 + 405 = 3485\\). \\(44 × 9 = 396\\), so the total is \\(3476\\).",
        "misconceptionId": "G4-SPLIT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying two two-digit numbers by partial products.",
    "forward": "In Chapter 12 two-digit products appear inside longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:r8-B",
        "description": "Chose \\(3376\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added \\(3080 + 396\\) without carrying the hundred out of the tens column.",
        "remediation": "\\(9\\) tens and \\(8\\) tens make \\(17\\) tens, so the total is \\(3476\\), not \\(3376\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r8-C",
        "description": "Chose \\(396\\)",
        "rootCause": "Partial Product Missed or Misplaced — That multiplies by the ones digit only.",
        "remediation": "\\(44 × 9 = 396\\) and \\(44 × 70 = 3080\\); added, \\(3476\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r8-D",
        "description": "Chose \\(3485\\)",
        "rootCause": "Partial Product Missed or Misplaced — Read the \\(44\\) as \\(45\\) in the ones partial product, so \\(45 × 9 = 405\\) and \\(3080 + 405 = 3485\\).",
        "remediation": "\\(44 × 9 = 396\\), so the total is \\(3476\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Two digits are covered: \\(5\\)□ × \\(7 = 40\\)△. Find □ and △, then add them.",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. \\(58 × 7 = 406\\), so □ is \\(8\\) and △ is \\(6\\), and \\(8 + 6 = 14\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That adds the box to the wrong digit of the product, the tens instead of the ones. \\(58 × 7 = 406\\), so □ is \\(8\\) and △ is \\(6\\), and \\(8 + 6 = 14\\).",
        "misconceptionId": "G4-WRONGOP:r9-B"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). That counts the carry as one where the column needs none, so the digit is one out. \\(58 × 7 = 406\\), so □ is \\(8\\) and △ is \\(6\\), and \\(8 + 6 = 14\\).",
        "misconceptionId": "G4-CARRY:r9-C"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). That counts a carry of two where the column needs none, so the digit is two out. \\(58 × 7 = 406\\), so □ is \\(8\\) and △ is \\(6\\), and \\(8 + 6 = 14\\).",
        "misconceptionId": "G4-CARRY:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding hidden digits in a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r9-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Operation Substituted — That adds the box to the wrong digit of the product, the tens instead of the ones.",
        "remediation": "\\(58 × 7 = 406\\), so □ is \\(8\\) and △ is \\(6\\), and \\(8 + 6 = 14\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r9-C",
        "description": "Chose \\(15\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the carry as one where the column needs none, so the digit is one out.",
        "remediation": "\\(58 × 7 = 406\\), so □ is \\(8\\) and △ is \\(6\\), and \\(8 + 6 = 14\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r9-D",
        "description": "Chose \\(16\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts a carry of two where the column needs none, so the digit is two out.",
        "remediation": "\\(58 × 7 = 406\\), so □ is \\(8\\) and △ is \\(6\\), and \\(8 + 6 = 14\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "A learner multiplies \\(24\\) by \\(8\\) in easy steps: by \\(2\\), then by \\(4\\). Step 1: \\(24 × 2 = 48\\); Step 2: \\(48 × 4 = 192\\); Step 3: so the product is \\(182\\). Which step contains the first error?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the second step gave \\(192\\), but the answer written is \\(182\\).",
        "misconceptionId": "G4-STEP:r10-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Multiplies \\(48 × 4\\) as \\(182\\), reading \\(16 + 3\\) as \\(18\\), so Step 2's \\(192\\) looks wrong. \\(8 × 4 = 32\\) carries \\(3\\) and \\(4 × 4 + 3 = 19\\), so \\(48 × 4 = 192\\); the first mistake is Step 3, where \\(192\\) is written as \\(182\\).",
        "misconceptionId": "G4-STEP:r10-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: the second step gave \\(192\\), but the answer written is \\(182\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Reads Step 1 as the whole multiplication and expects \\(192\\) there, so the \\(48\\) looks wrong. The split multiplies by \\(2\\) first and \\(24 × 2 = 48\\); the first mistake is Step 3, where the \\(192\\) from Step 2 is written as \\(182\\).",
        "misconceptionId": "G4-STEP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked strategy calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r10-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the second step gave \\(192\\), but the answer written is \\(182\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r10-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Multiplies \\(48 × 4\\) as \\(182\\), reading \\(16 + 3\\) as \\(18\\), so Step 2's \\(192\\) looks wrong.",
        "remediation": "\\(8 × 4 = 32\\) carries \\(3\\) and \\(4 × 4 + 3 = 19\\), so \\(48 × 4 = 192\\); the first mistake is Step 3, where \\(192\\) is written as \\(182\\)."
      },
      {
        "misconceptionId": "G4-STEP:r10-D",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Reads Step 1 as the whole multiplication and expects \\(192\\) there, so the \\(48\\) looks wrong.",
        "remediation": "The split multiplies by \\(2\\) first and \\(24 × 2 = 48\\); the first mistake is Step 3, where the \\(192\\) from Step 2 is written as \\(182\\)."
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
        "feedback": "Chose Step 3. Accepts the \\(144\\) and blames the final line because the total is too big. Step 3 copies the \\(151\\) from Step 2 unchanged; the first mistake is Step 1, where \\(3 × 36 = 108\\), not \\(144\\).",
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
        "feedback": "Chose Step 2. Adds the \\(7\\) loose pens as \\(7\\) tens, getting \\(214\\), so Step 2's \\(151\\) looks wrong. \\(144 + 7 = 151\\) is added correctly; the first mistake is Step 1, where \\(3 × 36 = 108\\), not \\(144\\).",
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
        "rootCause": "Error Location Misidentified — Accepts the \\(144\\) and blames the final line because the total is too big.",
        "remediation": "Step 3 copies the \\(151\\) from Step 2 unchanged; the first mistake is Step 1, where \\(3 × 36 = 108\\), not \\(144\\)."
      },
      {
        "misconceptionId": "G4-STEP:r11-C",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Adds the \\(7\\) loose pens as \\(7\\) tens, getting \\(214\\), so Step 2's \\(151\\) looks wrong.",
        "remediation": "\\(144 + 7 = 151\\) is added correctly; the first mistake is Step 1, where \\(3 × 36 = 108\\), not \\(144\\)."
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
    "question": "\\(3 × 800\\) = ? Count the zeros with care.",
    "options": [
      {
        "text": "\\(24\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(24\\,000\\). That writes one zero too many. \\(3 × 800 = 2400\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-PLACEVALUE:r12-A"
      },
      {
        "text": "\\(803\\)",
        "correct": false,
        "feedback": "Chose \\(803\\). That adds the two numbers. \\(3 × 800 = 2400\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-WRONGOP:r12-B"
      },
      {
        "text": "\\(2500\\)",
        "correct": false,
        "feedback": "Chose \\(2500\\). Took \\(3 × 8\\) as \\(25\\) in front of the zeros, giving \\(25\\) hundreds. \\(3 × 8 = 24\\), so \\(3 × 800 = 2400\\).",
        "misconceptionId": "G4-TABLES:r12-C"
      },
      {
        "text": "\\(2400\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 800 = 2400\\): multiply the plain numbers, then put the zeros back."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying by \\(10\\), \\(100\\) and multiples of ten.",
    "forward": "In Chapter 12 this shift keeps long calculations in the right place.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r12-A",
        "description": "Chose \\(24\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That writes one zero too many.",
        "remediation": "\\(3 × 800 = 2400\\): multiply the plain numbers, then put the zeros back."
      },
      {
        "misconceptionId": "G4-WRONGOP:r12-B",
        "description": "Chose \\(803\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(3 × 800 = 2400\\): multiply the plain numbers, then put the zeros back."
      },
      {
        "misconceptionId": "G4-TABLES:r12-C",
        "description": "Chose \\(2500\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(3 × 8\\) as \\(25\\) in front of the zeros, giving \\(25\\) hundreds.",
        "remediation": "\\(3 × 8 = 24\\), so \\(3 × 800 = 2400\\)."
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
