// Multiplication and Division — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-multiplication-division-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch3MultiplicationDivisionL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-3-multiplication-division";
const CHAPTER_NAME = "Multiplication and Division";
const LEVEL = 4;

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
    "tier": "S",
    "question": "Quick one: \\(6 × 7\\) = ?",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). That adds the two numbers. \\(6 × 7 = 42\\).",
        "misconceptionId": "G4-WRONGOP:w1-A"
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Used \\(7 × 7 = 49\\) in place of \\(6 × 7\\). \\(6 × 7 = 42\\).",
        "misconceptionId": "G4-TABLES:w1-B"
      },
      {
        "text": "\\(42\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 7 = 42\\)."
      },
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). Took \\(6 × 7\\) as \\(43\\). \\(6 × 7 = 42\\).",
        "misconceptionId": "G4-TABLES:w1-D"
      }
    ],
    "retryHint": "Say the table fact first; if a number carries zeros, put them back at the end.",
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 4 these tables become factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w1-A",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(6 × 7 = 42\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w1-B",
        "description": "Chose \\(49\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Used \\(7 × 7 = 49\\) in place of \\(6 × 7\\).",
        "remediation": "\\(6 × 7 = 42\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w1-D",
        "description": "Chose \\(43\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(6 × 7\\) as \\(43\\).",
        "remediation": "\\(6 × 7 = 42\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Division",
    "tier": "S",
    "question": "Quick one: \\(456 ÷ 3\\) = ?",
    "options": [
      {
        "text": "\\(453\\)",
        "correct": false,
        "feedback": "Chose \\(453\\). That subtracts the divisor instead of dividing by it. \\(456 ÷ 3 = 152\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-OPSWAP:w2-A"
      },
      {
        "text": "\\(152\\)",
        "correct": true,
        "feedback": "Correct. \\(456 ÷ 3 = 152\\): divide place by place, carrying each leftover."
      },
      {
        "text": "\\(153\\)",
        "correct": false,
        "feedback": "Chose \\(153\\). Took \\(3\\) into \\(6\\) as \\(3\\) at the last step. \\(6 ÷ 3 = 2\\), so \\(456 ÷ 3 = 152\\).",
        "misconceptionId": "G4-TABLES:w2-C"
      },
      {
        "text": "\\(252\\)",
        "correct": false,
        "feedback": "Chose \\(252\\). Took \\(3\\) into \\(4\\) as \\(2\\) in the hundreds, so the answer began with a \\(2\\) and read \\(252\\). \\(3\\) goes into \\(4\\) once with \\(1\\) over, so \\(456 ÷ 3 = 152\\).",
        "misconceptionId": "G4-TABLES:w2-D"
      }
    ],
    "retryHint": "Divide place by place from the left, carrying each leftover to the next place.",
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w2-A",
        "description": "Chose \\(453\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts the divisor instead of dividing by it.",
        "remediation": "\\(456 ÷ 3 = 152\\): divide place by place, carrying each leftover."
      },
      {
        "misconceptionId": "G4-TABLES:w2-C",
        "description": "Chose \\(153\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(3\\) into \\(6\\) as \\(3\\) at the last step.",
        "remediation": "\\(6 ÷ 3 = 2\\), so \\(456 ÷ 3 = 152\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w2-D",
        "description": "Chose \\(252\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(3\\) into \\(4\\) as \\(2\\) in the hundreds, so the answer began with a \\(2\\) and read \\(252\\).",
        "remediation": "\\(3\\) goes into \\(4\\) once with \\(1\\) over, so \\(456 ÷ 3 = 152\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "tier": "S",
    "question": "Quick one: \\(437 × 8\\) = ?",
    "options": [
      {
        "text": "\\(3496\\)",
        "correct": true,
        "feedback": "Correct. \\(437 × 8 = 3496\\), working right to left and carrying between columns."
      },
      {
        "text": "\\(3696\\)",
        "correct": false,
        "feedback": "Chose \\(3696\\). That adds one carry twice. \\(437 × 8 = 3496\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:w3-B"
      },
      {
        "text": "\\(3446\\)",
        "correct": false,
        "feedback": "Chose \\(3446\\). That leaves out a carry between columns. \\(437 × 8 = 3496\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-CARRY:w3-C"
      },
      {
        "text": "\\(445\\)",
        "correct": false,
        "feedback": "Chose \\(445\\). That adds the two numbers. \\(437 × 8 = 3496\\), working right to left and carrying between columns.",
        "misconceptionId": "G4-WRONGOP:w3-D"
      }
    ],
    "retryHint": "Multiply the ones first, carry if needed, then the tens, then the hundreds.",
    "backward": "Adding with carrying in columns, from Ch2.",
    "forward": "In Chapter 12 the column method sits inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:w3-B",
        "description": "Chose \\(3696\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That adds one carry twice.",
        "remediation": "\\(437 × 8 = 3496\\), working right to left and carrying between columns."
      },
      {
        "misconceptionId": "G4-CARRY:w3-C",
        "description": "Chose \\(3446\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry between columns.",
        "remediation": "\\(437 × 8 = 3496\\), working right to left and carrying between columns."
      },
      {
        "misconceptionId": "G4-WRONGOP:w3-D",
        "description": "Chose \\(445\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(437 × 8 = 3496\\), working right to left and carrying between columns."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "tier": "S",
    "question": "Quick one: \\(6\\) groups of \\(387\\) = ?",
    "options": [
      {
        "text": "\\(2332\\)",
        "correct": false,
        "feedback": "Chose \\(2332\\). Added the carry wrongly in the tens column, taking \\(48 + 4\\) as \\(53\\). \\(6 × 8 = 48\\) and \\(48 + 4 = 52\\), so \\(6 × 387 = 2322\\).",
        "misconceptionId": "G4-CARRY:w4-A"
      },
      {
        "text": "\\(2328\\)",
        "correct": false,
        "feedback": "Chose \\(2328\\). That counts the groups right but puts one item too many in each group. \\(6 × 387 = 2322\\).",
        "misconceptionId": "G4-COUNT:w4-B"
      },
      {
        "text": "\\(2709\\)",
        "correct": false,
        "feedback": "Chose \\(2709\\). Counted \\(7\\) groups instead of \\(6\\), \\(7 × 387 = 2709\\). \\(6 × 387 = 2322\\).",
        "misconceptionId": "G4-COUNT:w4-C"
      },
      {
        "text": "\\(2322\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 387 = 2322\\)."
      }
    ],
    "retryHint": "Multiply the number of groups by the size of one group.",
    "backward": "Adding the same number again and again, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:w4-A",
        "description": "Chose \\(2332\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added the carry wrongly in the tens column, taking \\(48 + 4\\) as \\(53\\).",
        "remediation": "\\(6 × 8 = 48\\) and \\(48 + 4 = 52\\), so \\(6 × 387 = 2322\\)."
      },
      {
        "misconceptionId": "G4-COUNT:w4-B",
        "description": "Chose \\(2328\\)",
        "rootCause": "Counting Off-By-One — That counts the groups right but puts one item too many in each group.",
        "remediation": "\\(6 × 387 = 2322\\)."
      },
      {
        "misconceptionId": "G4-COUNT:w4-C",
        "description": "Chose \\(2709\\)",
        "rootCause": "Counting Off-By-One — Counted \\(7\\) groups instead of \\(6\\), \\(7 × 387 = 2709\\).",
        "remediation": "\\(6 × 387 = 2322\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "tier": "S",
    "question": "Quick estimate: round \\(42\\) to the nearest ten — about how much is \\(42 × 6\\)?",
    "options": [
      {
        "text": "\\(300\\)",
        "correct": false,
        "feedback": "Chose \\(300\\). Rounded \\(42\\) up to \\(50\\) instead of down to \\(40\\). \\(42\\) rounds to \\(40\\), and \\(40 × 6 = 240\\).",
        "misconceptionId": "G4-ROUND:w5-A"
      },
      {
        "text": "\\(240\\)",
        "correct": true,
        "feedback": "Correct. \\(42\\) rounds to \\(40\\), and \\(40 × 6 = 240\\)."
      },
      {
        "text": "\\(252\\)",
        "correct": false,
        "feedback": "Chose \\(252\\). That works out the exact answer, not the estimate. \\(42\\) rounds to \\(40\\), and \\(40 × 6 = 240\\).",
        "misconceptionId": "G4-ROUND:w5-C"
      },
      {
        "text": "\\(46\\)",
        "correct": false,
        "feedback": "Chose \\(46\\). That adds the rounded numbers instead of multiplying them. \\(42\\) rounds to \\(40\\), and \\(40 × 6 = 240\\).",
        "misconceptionId": "G4-OPSWAP:w5-D"
      }
    ],
    "retryHint": "Round each number as asked, then multiply the rounded numbers.",
    "backward": "Rounding to the nearest ten and hundred, from Ch1.",
    "forward": "In Chapter 12 an estimate is how you check a long answer is sensible.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w5-A",
        "description": "Chose \\(300\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(42\\) up to \\(50\\) instead of down to \\(40\\).",
        "remediation": "\\(42\\) rounds to \\(40\\), and \\(40 × 6 = 240\\)."
      },
      {
        "misconceptionId": "G4-ROUND:w5-C",
        "description": "Chose \\(252\\)",
        "rootCause": "Rounding or Significant Figures Error — That works out the exact answer, not the estimate.",
        "remediation": "\\(42\\) rounds to \\(40\\), and \\(40 × 6 = 240\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:w5-D",
        "description": "Chose \\(46\\)",
        "rootCause": "Wrong Operation Substituted — That adds the rounded numbers instead of multiplying them.",
        "remediation": "\\(42\\) rounds to \\(40\\), and \\(40 × 6 = 240\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "S",
    "question": "Two products race: \\(7 × 6\\) against \\(8 × 5\\). Pick the winner.",
    "options": [
      {
        "text": "\\(8 × 5\\) is greater, because \\(8\\) is the biggest number there",
        "correct": false,
        "feedback": "Chose \\(8 × 5\\) is greater, because \\(8\\) is the biggest number there. That picks the side holding the single biggest number, without working out either product. \\(7 × 6 = 42\\) and \\(8 × 5 = 40\\).",
        "misconceptionId": "G4-INCOMPLETE:w6-A"
      },
      {
        "text": "\\(7 × 6\\) is greater: it makes \\(42\\) against \\(40\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 6 = 42\\) and \\(8 × 5 = 40\\)."
      },
      {
        "text": "\\(8 × 5\\) is greater: it makes \\(45\\)",
        "correct": false,
        "feedback": "Chose \\(8 × 5\\) is greater: it makes \\(45\\). That works out one side and guesses the other. \\(7 × 6 = 42\\) and \\(8 × 5 = 40\\).",
        "misconceptionId": "G4-ARITH:w6-C"
      },
      {
        "text": "The two products are equal",
        "correct": false,
        "feedback": "Chose \"The two products are equal\". Recalled \\(8 × 5\\) as \\(42\\), which makes the two sides look equal. \\(7 × 6 = 42\\) and \\(8 × 5 = 40\\), so \\(7 × 6\\) is the greater.",
        "misconceptionId": "G4-ORDER:w6-D"
      }
    ],
    "retryHint": "Find each product, or compare them by size before working them out.",
    "backward": "Comparing and ordering numbers by place value, from Ch1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w6-A",
        "description": "Chose \\(8 × 5\\) is greater, because \\(8\\) is the biggest number there",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That picks the side holding the single biggest number, without working out either product.",
        "remediation": "\\(7 × 6 = 42\\) and \\(8 × 5 = 40\\)."
      },
      {
        "misconceptionId": "G4-ARITH:w6-C",
        "description": "Chose \\(8 × 5\\) is greater: it makes \\(45\\)",
        "rootCause": "Computation Error — That works out one side and guesses the other.",
        "remediation": "\\(7 × 6 = 42\\) and \\(8 × 5 = 40\\)."
      },
      {
        "misconceptionId": "G4-ORDER:w6-D",
        "description": "Chose The two products are equal",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Recalled \\(8 × 5\\) as \\(42\\), which makes the two sides look equal.",
        "remediation": "\\(7 × 6 = 42\\) and \\(8 × 5 = 40\\), so \\(7 × 6\\) is the greater."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "tier": "S",
    "question": "Quick one: \\(90 × 3\\) = ?",
    "options": [
      {
        "text": "\\(93\\)",
        "correct": false,
        "feedback": "Chose \\(93\\). That adds the two numbers. \\(90 × 3 = 270\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-WRONGOP:w7-A"
      },
      {
        "text": "\\(260\\)",
        "correct": false,
        "feedback": "Chose \\(260\\). Took \\(9 × 3\\) as \\(26\\) in front of the zero, giving \\(26\\) tens. \\(9 × 3 = 27\\), so \\(90 × 3 = 270\\).",
        "misconceptionId": "G4-TABLES:w7-B"
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). That writes one zero too few. \\(90 × 3 = 270\\): multiply the plain numbers, then put the zeros back.",
        "misconceptionId": "G4-PLACEVALUE:w7-C"
      },
      {
        "text": "\\(270\\)",
        "correct": true,
        "feedback": "Correct. \\(90 × 3 = 270\\): multiply the plain numbers, then put the zeros back."
      }
    ],
    "retryHint": "Multiply the plain numbers first, then count every zero back on.",
    "backward": "Place value: a digit moved one place is worth ten times more, from Ch1.",
    "forward": "In Chapter 12 this shift keeps long calculations in the right place.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w7-A",
        "description": "Chose \\(93\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(90 × 3 = 270\\): multiply the plain numbers, then put the zeros back."
      },
      {
        "misconceptionId": "G4-TABLES:w7-B",
        "description": "Chose \\(260\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(9 × 3\\) as \\(26\\) in front of the zero, giving \\(26\\) tens.",
        "remediation": "\\(9 × 3 = 27\\), so \\(90 × 3 = 270\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w7-C",
        "description": "Chose \\(27\\)",
        "rootCause": "Place Value Confused (Digit Value) — That writes one zero too few.",
        "remediation": "\\(90 × 3 = 270\\): multiply the plain numbers, then put the zeros back."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Division",
    "tier": "S",
    "question": "Quick estimate: about how many times does \\(7\\) go into \\(436\\)? Round \\(436\\) down to the nearest ten that \\(7\\) divides exactly.",
    "options": [
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). That rounds to the wrong multiple of the divisor. \\(420\\) is near \\(436\\) and divides evenly: \\(420 ÷ 7 = 60\\).",
        "misconceptionId": "G4-MULTIPLES:w8-A"
      },
      {
        "text": "\\(62\\)",
        "correct": false,
        "feedback": "Chose \\(62\\). That works out the exact answer, not the estimate. \\(420\\) is near \\(436\\) and divides evenly: \\(420 ÷ 7 = 60\\).",
        "misconceptionId": "G4-ROUND:w8-B"
      },
      {
        "text": "\\(600\\)",
        "correct": false,
        "feedback": "Chose \\(600\\). That writes one zero too many in the quotient. \\(420\\) is near \\(436\\) and divides evenly: \\(420 ÷ 7 = 60\\).",
        "misconceptionId": "G4-REMAINDER:w8-C"
      },
      {
        "text": "\\(60\\)",
        "correct": true,
        "feedback": "Correct. \\(420\\) is near \\(436\\) and divides evenly: \\(420 ÷ 7 = 60\\)."
      }
    ],
    "retryHint": "Shift the number to one the divisor fits exactly, then divide.",
    "backward": "Rounding to the nearest ten and hundred, from Ch1.",
    "forward": "In Chapter 12 estimating a quotient keeps longer divisions in check.",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:w8-A",
        "description": "Chose \\(70\\)",
        "rootCause": "Multiple Missed When Counting in a Table — That rounds to the wrong multiple of the divisor.",
        "remediation": "\\(420\\) is near \\(436\\) and divides evenly: \\(420 ÷ 7 = 60\\)."
      },
      {
        "misconceptionId": "G4-ROUND:w8-B",
        "description": "Chose \\(62\\)",
        "rootCause": "Rounding or Significant Figures Error — That works out the exact answer, not the estimate.",
        "remediation": "\\(420\\) is near \\(436\\) and divides evenly: \\(420 ÷ 7 = 60\\)."
      },
      {
        "misconceptionId": "G4-REMAINDER:w8-C",
        "description": "Chose \\(600\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That writes one zero too many in the quotient.",
        "remediation": "\\(420\\) is near \\(436\\) and divides evenly: \\(420 ÷ 7 = 60\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Division",
    "tier": "S",
    "question": "Spot the slip at speed in this division of \\(857\\) by \\(6\\). Step 1: quotient recorded: \\(142\\); Step 2: remainder recorded: \\(4\\); Step 3: test: \\(6\\) by \\(142\\), plus \\(4\\), gives \\(856\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Takes \\(6\\) into \\(17\\) as \\(3\\) at the last step of the division, getting \\(143\\), so Step 1's \\(142\\) looks wrong. \\(6 × 142 = 852\\) and \\(857 − 852 = 5\\), so \\(142\\) is right; the first mistake is Step 2, where the leftover is \\(5\\), not \\(4\\).",
        "misconceptionId": "G4-STEP:d1-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: \\(6 × 142 = 852\\), and \\(857 − 852 = 5\\), so the leftover is \\(5\\), not \\(4\\).",
        "misconceptionId": "G4-STEP:d1-B"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: \\(6 × 142 = 852\\), and \\(857 − 852 = 5\\), so the leftover is \\(5\\), not \\(4\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Blames the last line because the test lands on \\(856\\) instead of \\(857\\). Step 3 multiplies and adds exactly what was recorded; the first mistake is Step 2, where \\(857 − 852 = 5\\), so the leftover is \\(5\\), not \\(4\\).",
        "misconceptionId": "G4-WRONGOP:d1-D"
      }
    ],
    "backward": "Checking a written calculation line by line, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d1-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Takes \\(6\\) into \\(17\\) as \\(3\\) at the last step of the division, getting \\(143\\), so Step 1's \\(142\\) looks wrong.",
        "remediation": "\\(6 × 142 = 852\\) and \\(857 − 852 = 5\\), so \\(142\\) is right; the first mistake is Step 2, where the leftover is \\(5\\), not \\(4\\)."
      },
      {
        "misconceptionId": "G4-STEP:d1-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: \\(6 × 142 = 852\\), and \\(857 − 852 = 5\\), so the leftover is \\(5\\), not \\(4\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-WRONGOP:d1-D",
        "description": "Chose Step 3",
        "rootCause": "Wrong Operation Substituted — Blames the last line because the test lands on \\(856\\) instead of \\(857\\).",
        "remediation": "Step 3 multiplies and adds exactly what was recorded; the first mistake is Step 2, where \\(857 − 852 = 5\\), so the leftover is \\(5\\), not \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "tier": "C",
    "question": "Against the clock: which wording splits \\(367\\) into hundreds and the rest to multiply by \\(9\\)?",
    "options": [
      {
        "text": "\\(367 × 8\\) and \\(367 × 1\\)",
        "correct": false,
        "feedback": "Chose \\(367 × 8\\) and \\(367 × 1\\). That splits the number being multiplied by instead of the number itself. \\(367\\) splits into \\(300\\) and \\(67\\), so \\(367 × 9\\) is \\(9 × 300\\) and \\(9 × 67\\), which make \\(2700\\) and \\(603\\).",
        "misconceptionId": "G4-SPLIT:d2-A"
      },
      {
        "text": "\\(9 × 300\\) only",
        "correct": false,
        "feedback": "Chose \\(9 × 300\\) only. That says only the first part of the split. \\(367\\) splits into \\(300\\) and \\(67\\), so \\(367 × 9\\) is \\(9 × 300\\) and \\(9 × 67\\), which make \\(2700\\) and \\(603\\).",
        "misconceptionId": "G4-SPLIT:d2-B"
      },
      {
        "text": "\\(9 × 300\\) and \\(9 × 67\\)",
        "correct": true,
        "feedback": "Correct. \\(367\\) splits into \\(300\\) and \\(67\\), so \\(367 × 9\\) is \\(9 × 300\\) and \\(9 × 67\\), which make \\(2700\\) and \\(603\\)."
      },
      {
        "text": "\\(9 × 367\\) added to \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9 × 367\\) added to \\(9\\). That multiplies the whole number and then adds the multiplier, instead of splitting it. \\(367\\) splits into \\(300\\) and \\(67\\), so \\(367 × 9\\) is \\(9 × 300\\) and \\(9 × 67\\), which make \\(2700\\) and \\(603\\).",
        "misconceptionId": "G4-WRONGOP:d2-D"
      }
    ],
    "backward": "Breaking a number into hundreds, tens and ones, from earlier years.",
    "forward": "In Chapter 12 this split is written with brackets.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SPLIT:d2-A",
        "description": "Chose \\(367 × 8\\) and \\(367 × 1\\)",
        "rootCause": "Partial Product Missed or Misplaced — That splits the number being multiplied by instead of the number itself.",
        "remediation": "\\(367\\) splits into \\(300\\) and \\(67\\), so \\(367 × 9\\) is \\(9 × 300\\) and \\(9 × 67\\), which make \\(2700\\) and \\(603\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:d2-B",
        "description": "Chose \\(9 × 300\\) only",
        "rootCause": "Partial Product Missed or Misplaced — That says only the first part of the split.",
        "remediation": "\\(367\\) splits into \\(300\\) and \\(67\\), so \\(367 × 9\\) is \\(9 × 300\\) and \\(9 × 67\\), which make \\(2700\\) and \\(603\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d2-D",
        "description": "Chose \\(9 × 367\\) added to \\(9\\)",
        "rootCause": "Wrong Operation Substituted — That multiplies the whole number and then adds the multiplier, instead of splitting it.",
        "remediation": "\\(367\\) splits into \\(300\\) and \\(67\\), so \\(367 × 9\\) is \\(9 × 300\\) and \\(9 × 67\\), which make \\(2700\\) and \\(603\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "tier": "T",
    "question": "Against the clock: which method gets the exact answer for \\(33 × 4\\) quickest, and why?",
    "options": [
      {
        "text": "Split into factors and multiply in easy steps, because it is the first method that was taught",
        "correct": false,
        "feedback": "Chose \"Split into factors and multiply in easy steps, because it is the first method that was taught\". That is the right method with a reason that does not fit these numbers. \\(4\\) splits into easy factors, so multiply in steps.",
        "misconceptionId": "G4-PAIRS:d3-A"
      },
      {
        "text": "Split into factors and multiply in easy steps, because one number breaks into small factors",
        "correct": true,
        "feedback": "Correct. \\(4\\) splits into easy factors, so multiply in steps."
      },
      {
        "text": "Use the column method on the digits, because it works for every pair of numbers",
        "correct": false,
        "feedback": "Chose \"Use the column method on the digits, because it works for every pair of numbers\". That is the column method where a quicker method fits these numbers. \\(4\\) splits into easy factors, so multiply in steps.",
        "misconceptionId": "G4-PAIRS:d3-C"
      },
      {
        "text": "Use the near multiple: multiply by the round number and adjust, because every number is near a round one",
        "correct": false,
        "feedback": "Chose \"Use the near multiple: multiply by the round number and adjust, because every number is near a round one\". That treats a number as a near multiple when it is not one. \\(4\\) splits into easy factors, so multiply in steps.",
        "misconceptionId": "G4-ROUND:d3-D"
      }
    ],
    "backward": "Choosing a quick way to add or subtract, from Ch2.",
    "forward": "In Chapter 12 choosing the method comes before every long calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d3-A",
        "description": "Chose Split into factors and multiply in easy steps, because it is the first method that was taught",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Because it is the first method that was taught\".",
        "remediation": "That is the right method with a reason that does not fit these numbers. \\(4\\) splits into easy factors, so multiply in steps."
      },
      {
        "misconceptionId": "G4-PAIRS:d3-C",
        "description": "Chose Use the column method on the digits, because it works for every pair of numbers",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Because it works for every pair of numbers\".",
        "remediation": "That is the column method where a quicker method fits these numbers. \\(4\\) splits into easy factors, so multiply in steps."
      },
      {
        "misconceptionId": "G4-ROUND:d3-D",
        "description": "Chose Use the near multiple: multiply by the round number and adjust, because every number is near a round one",
        "rootCause": "Rounding or Significant Figures Error — Because every number is near a round one\".",
        "remediation": "That treats a number as a near multiple when it is not one. \\(4\\) splits into easy factors, so multiply in steps."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "tier": "H",
    "question": "Against the clock: \\(91 × 78\\) = ?",
    "options": [
      {
        "text": "\\(7098\\)",
        "correct": true,
        "feedback": "Correct. \\(91 × 8 = 728\\) and \\(91 × 70 = 6370\\); added, \\(7098\\)."
      },
      {
        "text": "\\(7106\\)",
        "correct": false,
        "feedback": "Chose \\(7106\\). Read the \\(91\\) as \\(92\\) in the ones partial product, so \\(92 × 8 = 736\\) and \\(6370 + 736 = 7106\\). \\(91 × 8 = 728\\), so the total is \\(7098\\).",
        "misconceptionId": "G4-SPLIT:d4-B"
      },
      {
        "text": "\\(6098\\)",
        "correct": false,
        "feedback": "Chose \\(6098\\). Added \\(6370 + 728\\) without carrying the thousand out of the hundreds column. \\(3\\) hundreds and \\(7\\) hundreds make \\(10\\) hundreds, so the total is \\(7098\\), not \\(6098\\).",
        "misconceptionId": "G4-CARRY:d4-C"
      },
      {
        "text": "\\(1365\\)",
        "correct": false,
        "feedback": "Chose \\(1365\\). That writes the tens partial product without its end zero. \\(91 × 8 = 728\\) and \\(91 × 70 = 6370\\); added, \\(7098\\).",
        "misconceptionId": "G4-SPLIT:d4-D"
      }
    ],
    "backward": "Adding two partial sums in columns, from Ch2.",
    "forward": "In Chapter 12 two-digit products appear inside longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SPLIT:d4-B",
        "description": "Chose \\(7106\\)",
        "rootCause": "Partial Product Missed or Misplaced — Read the \\(91\\) as \\(92\\) in the ones partial product, so \\(92 × 8 = 736\\) and \\(6370 + 736 = 7106\\).",
        "remediation": "\\(91 × 8 = 728\\), so the total is \\(7098\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d4-C",
        "description": "Chose \\(6098\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added \\(6370 + 728\\) without carrying the thousand out of the hundreds column.",
        "remediation": "\\(3\\) hundreds and \\(7\\) hundreds make \\(10\\) hundreds, so the total is \\(7098\\), not \\(6098\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:d4-D",
        "description": "Chose \\(1365\\)",
        "rootCause": "Partial Product Missed or Misplaced — That writes the tens partial product without its end zero.",
        "remediation": "\\(91 × 8 = 728\\) and \\(91 × 70 = 6370\\); added, \\(7098\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "tier": "C",
    "question": "Against the clock: which pair, each between \\(2\\) and \\(12\\), multiplies to \\(28\\)?",
    "options": [
      {
        "text": "\\(5\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(6\\). That takes one number of the pair up and the other down, which changes the product. \\(4 × 7 = 28\\), and no other pair between \\(2\\) and \\(12\\) makes \\(28\\).",
        "misconceptionId": "G4-PAIRS:d5-A"
      },
      {
        "text": "\\(4\\) and \\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 7 = 28\\), and no other pair between \\(2\\) and \\(12\\) makes \\(28\\)."
      },
      {
        "text": "\\(8\\) and \\(20\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) and \\(20\\). That picks a pair that adds to the number instead of multiplying to it. \\(4 × 7 = 28\\), and no other pair between \\(2\\) and \\(12\\) makes \\(28\\).",
        "misconceptionId": "G4-OPSWAP:d5-C"
      },
      {
        "text": "\\(4\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(8\\). That picks a pair one table row off, so the product is close but wrong. \\(4 × 7 = 28\\), and no other pair between \\(2\\) and \\(12\\) makes \\(28\\).",
        "misconceptionId": "G4-TABLES:d5-D"
      }
    ],
    "backward": "The multiplication tables up to \\(10\\), from earlier years.",
    "forward": "In Chapter 4 a pair like this is called a factor pair.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d5-A",
        "description": "Chose \\(5\\) and \\(6\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That takes one number of the pair up and the other down, which changes the product.",
        "remediation": "\\(4 × 7 = 28\\), and no other pair between \\(2\\) and \\(12\\) makes \\(28\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d5-C",
        "description": "Chose \\(8\\) and \\(20\\)",
        "rootCause": "Wrong Operation Substituted — That picks a pair that adds to the number instead of multiplying to it.",
        "remediation": "\\(4 × 7 = 28\\), and no other pair between \\(2\\) and \\(12\\) makes \\(28\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d5-D",
        "description": "Chose \\(4\\) and \\(8\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That picks a pair one table row off, so the product is close but wrong.",
        "remediation": "\\(4 × 7 = 28\\), and no other pair between \\(2\\) and \\(12\\) makes \\(28\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Division",
    "tier": "C",
    "question": "Against the clock: \\(216 ÷ 24\\) = ?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(24 × 9 = 216\\), so the answer is \\(9\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). That counts one group too many. \\(24 × 9 = 216\\), so the answer is \\(9\\).",
        "misconceptionId": "G4-TABLES:d6-B"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Wrote a zero after the \\(9\\), as if \\(24 × 90 = 216\\). \\(24 × 9 = 216\\), so \\(216 ÷ 24 = 9\\).",
        "misconceptionId": "G4-ZERO:d6-C"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Took \\(24 × 11\\) as \\(216\\). \\(24 × 11\\) is \\(264\\), and it is \\(24 × 9\\) that makes \\(216\\), so the answer is \\(9\\).",
        "misconceptionId": "G4-TABLES:d6-D"
      }
    ],
    "backward": "Counting on in equal jumps along the number line, from Ch1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d6-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That counts one group too many.",
        "remediation": "\\(24 × 9 = 216\\), so the answer is \\(9\\)."
      },
      {
        "misconceptionId": "G4-ZERO:d6-C",
        "description": "Chose \\(90\\)",
        "rootCause": "Zeros Placed Wrongly (Place Value) — Wrote a zero after the \\(9\\), as if \\(24 × 90 = 216\\).",
        "remediation": "\\(24 × 9 = 216\\), so \\(216 ÷ 24 = 9\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d6-D",
        "description": "Chose \\(11\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(24 × 11\\) as \\(216\\).",
        "remediation": "\\(24 × 11\\) is \\(264\\), and it is \\(24 × 9\\) that makes \\(216\\), so the answer is \\(9\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "tier": "S",
    "question": "Against the clock: \\(11\\) dozen is how many? (A dozen is \\(12\\).)",
    "options": [
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). Counted \\(10\\) dozen instead of \\(11\\), \\(10 × 12 = 120\\). \\(11 × 12 = 132\\).",
        "misconceptionId": "G4-DOZEN:d7-A"
      },
      {
        "text": "\\(132\\)",
        "correct": true,
        "feedback": "Correct. \\(11\\) dozen is \\(11 × 12 = 132\\)."
      },
      {
        "text": "\\(142\\)",
        "correct": false,
        "feedback": "Chose \\(142\\). Took \\(12 × 10\\) as \\(130\\) and then added the last \\(12\\). \\(12 × 10 = 120\\), and \\(120 + 12 = 132\\).",
        "misconceptionId": "G4-TABLES:d7-C"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). That adds \\(12\\) instead of multiplying by it. \\(11\\) dozen is \\(11 × 12 = 132\\).",
        "misconceptionId": "G4-OPSWAP:d7-D"
      }
    ],
    "backward": "Counting in twelves, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOZEN:d7-A",
        "description": "Chose \\(120\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — Counted \\(10\\) dozen instead of \\(11\\), \\(10 × 12 = 120\\).",
        "remediation": "\\(11 × 12 = 132\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d7-C",
        "description": "Chose \\(142\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(12 × 10\\) as \\(130\\) and then added the last \\(12\\).",
        "remediation": "\\(12 × 10 = 120\\), and \\(120 + 12 = 132\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d7-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(12\\) instead of multiplying by it.",
        "remediation": "\\(11\\) dozen is \\(11 × 12 = 132\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "tier": "C",
    "question": "Quick check — a classmate has split \\(15\\) as \\(5 × 3\\) to multiply \\(36\\). Step 1: one factor first, recorded as \\(36 × 5 = 180\\); Step 2: the other factor next, recorded as \\(180 × 3 = 540\\); Step 3: result recorded: \\(550\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Multiplies \\(36 × 5\\) as \\(150\\) by dropping the carry, so Step 1's \\(180\\) looks wrong. \\(6 × 5 = 30\\) carries \\(3\\) and \\(3 × 5 + 3 = 18\\), so \\(36 × 5 = 180\\); the first mistake is Step 3, where the \\(540\\) from Step 2 is written as \\(550\\).",
        "misconceptionId": "G4-STEP:d8-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Trebles \\(180\\) without carrying the \\(2\\) out of the tens column, getting \\(340\\), so Step 2's \\(540\\) looks wrong. \\(8 × 3 = 24\\) carries \\(2\\), so \\(180 × 3 = 540\\); the first mistake is Step 3, where \\(540\\) is written as \\(550\\).",
        "misconceptionId": "G4-STEP:d8-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: the second step gave \\(540\\), but the answer written is \\(550\\)."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the second step gave \\(540\\), but the answer written is \\(550\\).",
        "misconceptionId": "G4-STEP:d8-D"
      }
    ],
    "backward": "Checking each step of a worked calculation, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d8-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Multiplies \\(36 × 5\\) as \\(150\\) by dropping the carry, so Step 1's \\(180\\) looks wrong.",
        "remediation": "\\(6 × 5 = 30\\) carries \\(3\\) and \\(3 × 5 + 3 = 18\\), so \\(36 × 5 = 180\\); the first mistake is Step 3, where the \\(540\\) from Step 2 is written as \\(550\\)."
      },
      {
        "misconceptionId": "G4-STEP:d8-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Trebles \\(180\\) without carrying the \\(2\\) out of the tens column, getting \\(340\\), so Step 2's \\(540\\) looks wrong.",
        "remediation": "\\(8 × 3 = 24\\) carries \\(2\\), so \\(180 × 3 = 540\\); the first mistake is Step 3, where \\(540\\) is written as \\(550\\)."
      },
      {
        "misconceptionId": "G4-STEP:d8-D",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the second step gave \\(540\\), but the answer written is \\(550\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "tier": "C",
    "question": "Against the clock: \\(3\\) items cost ₹ \\(81\\). Cost of \\(7\\) items?",
    "options": [
      {
        "text": "₹ \\(27\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(27\\). That finds the cost of one item and stops. One costs ₹ \\(81 ÷ 3\\) = ₹ \\(27\\), so \\(7\\) cost \\(7\\) × ₹ \\(27\\) = ₹ \\(189\\).",
        "misconceptionId": "G4-INCOMPLETE:d9-A"
      },
      {
        "text": "₹ \\(567\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(567\\). That multiplies the total given by the new count without finding one item first. One costs ₹ \\(81 ÷ 3\\) = ₹ \\(27\\), so \\(7\\) cost \\(7\\) × ₹ \\(27\\) = ₹ \\(189\\).",
        "misconceptionId": "G4-MULTIPLES:d9-B"
      },
      {
        "text": "₹ \\(189\\)",
        "correct": true,
        "feedback": "Correct. One costs ₹ \\(81 ÷ 3\\) = ₹ \\(27\\), so \\(7\\) cost \\(7\\) × ₹ \\(27\\) = ₹ \\(189\\)."
      },
      {
        "text": "₹ \\(203\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(203\\). Took \\(81 ÷ 3\\) as \\(29\\) and multiplied that, \\(7 × 29 = 203\\). \\(81 ÷ 3 = 27\\), so \\(7\\) of them cost \\(7 × 27 = 189\\).",
        "misconceptionId": "G4-TABLES:d9-D"
      }
    ],
    "backward": "Working with money in whole rupees, from earlier years.",
    "forward": "In Chapter 12 rates appear inside multi-step problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d9-A",
        "description": "Chose ₹ \\(27\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That finds the cost of one item and stops.",
        "remediation": "One costs ₹ \\(81 ÷ 3\\) = ₹ \\(27\\), so \\(7\\) cost \\(7\\) × ₹ \\(27\\) = ₹ \\(189\\)."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d9-B",
        "description": "Chose ₹ \\(567\\)",
        "rootCause": "Multiple Missed When Counting in a Table — That multiplies the total given by the new count without finding one item first.",
        "remediation": "One costs ₹ \\(81 ÷ 3\\) = ₹ \\(27\\), so \\(7\\) cost \\(7\\) × ₹ \\(27\\) = ₹ \\(189\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d9-D",
        "description": "Chose ₹ \\(203\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(81 ÷ 3\\) as \\(29\\) and multiplied that, \\(7 × 29 = 203\\).",
        "remediation": "\\(81 ÷ 3 = 27\\), so \\(7\\) of them cost \\(7 × 27 = 189\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "T",
    "question": "Against the clock: which check settles whether \\(48 × 7 = 346\\), without multiplying again?",
    "options": [
      {
        "text": "Work out \\(346 ÷ 7\\) and see whether it gives \\(48\\)",
        "correct": true,
        "feedback": "Correct. Undo the multiplication with a division to test the claimed answer."
      },
      {
        "text": "Work out \\(346 − 7\\) and see whether it gives \\(48\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(346 − 7\\) and see whether it gives \\(48\\)\". That subtracts instead of multiplying back, so it checks nothing. Undo the multiplication with a division to test the claimed answer.",
        "misconceptionId": "G4-OPSWAP:d10-B"
      },
      {
        "text": "Work out \\(48 × 7\\) again, more carefully",
        "correct": false,
        "feedback": "Chose \"Work out \\(48 × 7\\) again, more carefully\". That is a check that repeats the working instead of undoing it. Undo the multiplication with a division to test the claimed answer.",
        "misconceptionId": "G4-INVERSE:d10-C"
      },
      {
        "text": "Work out \\(346 ÷ 7\\) and see whether it gives \\(7\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(346 ÷ 7\\) and see whether it gives \\(7\\)\". Compares with the multiplier \\(7\\) instead of with the \\(48\\) that was multiplied. \\(346 ÷ 7\\) should give back \\(48\\) if \\(48 × 7 = 346\\) is right.",
        "misconceptionId": "G4-COMPARE:d10-D"
      }
    ],
    "backward": "Choosing a check that finds an error, from Ch2.",
    "forward": "In Chapter 12 checking the answer is the last step of every problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d10-B",
        "description": "Chose Work out \\(346 − 7\\) and see whether it gives \\(48\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts instead of multiplying back, so it checks nothing.",
        "remediation": "Undo the multiplication with a division to test the claimed answer."
      },
      {
        "misconceptionId": "G4-INVERSE:d10-C",
        "description": "Chose Work out \\(48 × 7\\) again, more carefully",
        "rootCause": "Inverse Operation Not Used to Check — More carefully\".",
        "remediation": "That is a check that repeats the working instead of undoing it. Undo the multiplication with a division to test the claimed answer."
      },
      {
        "misconceptionId": "G4-COMPARE:d10-D",
        "description": "Chose Work out \\(346 ÷ 7\\) and see whether it gives \\(7\\)",
        "rootCause": "Values Not Actually Compared — Compares with the multiplier \\(7\\) instead of with the \\(48\\) that was multiplied.",
        "remediation": "\\(346 ÷ 7\\) should give back \\(48\\) if \\(48 × 7 = 346\\) is right."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "tier": "C",
    "question": "Quick check — a classmate has multiplied \\(569\\) by \\(8\\) like this. Step 1: right-hand column: \\(9\\) by \\(8\\), recorded as \\(81\\); Step 2: middle column: \\(6\\) by \\(8\\) plus the carry \\(8\\), recorded as \\(56\\); Step 3: result recorded: \\(4561\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Carries \\(7\\) from the correct \\(9 × 8 = 72\\) and finds \\(6 × 8 + 7 = 55\\), so Step 2's \\(56\\) looks wrong. The \\(8\\) it carried came from Step 1, which is already wrong: \\(9 × 8 = 72\\), not \\(81\\).",
        "misconceptionId": "G4-STEP:d11-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: \\(9 × 8\\) is \\(72\\), not \\(81\\).",
        "misconceptionId": "G4-STEP:d11-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Multiplies \\(569 × 8\\) independently, gets \\(4552\\), and blames the final line. Steps \\(1\\) and \\(2\\) as recorded do give \\(4561\\); the first mistake is Step 1, where \\(9 × 8 = 72\\), not \\(81\\).",
        "misconceptionId": "G4-WRONGOP:d11-C"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: \\(9 × 8\\) is \\(72\\), not \\(81\\)."
      }
    ],
    "backward": "Checking a written sum line by line, from Ch2.",
    "forward": "In Chapter 12 the column method is used inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d11-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Carries \\(7\\) from the correct \\(9 × 8 = 72\\) and finds \\(6 × 8 + 7 = 55\\), so Step 2's \\(56\\) looks wrong.",
        "remediation": "The \\(8\\) it carried came from Step 1, which is already wrong: \\(9 × 8 = 72\\), not \\(81\\)."
      },
      {
        "misconceptionId": "G4-STEP:d11-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: \\(9 × 8\\) is \\(72\\), not \\(81\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-WRONGOP:d11-C",
        "description": "Chose Step 3",
        "rootCause": "Wrong Operation Substituted — Multiplies \\(569 × 8\\) independently, gets \\(4552\\), and blames the final line.",
        "remediation": "Steps \\(1\\) and \\(2\\) as recorded do give \\(4561\\); the first mistake is Step 1, where \\(9 × 8 = 72\\), not \\(81\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "Division",
    "tier": "T",
    "question": "Against the clock: which working checks \\(252 ÷ 7 = 36\\)?",
    "options": [
      {
        "text": "Work out \\(36 + 7\\) and compare with \\(252\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(36 + 7\\) and compare with \\(252\\)\". That adds the divisor to the answer instead of multiplying by it. \\(7 × 36 = 252\\), which matches the starting number.",
        "misconceptionId": "G4-OPSWAP:d12-A"
      },
      {
        "text": "Work out \\(7 × 36\\) and compare with \\(252\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 36 = 252\\), which matches the starting number."
      },
      {
        "text": "Work out \\(36 ÷ 7\\) and compare with \\(252\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(36 ÷ 7\\) and compare with \\(252\\)\". That divides again, and the wrong way round, instead of multiplying back. \\(7 × 36 = 252\\), which matches the starting number.",
        "misconceptionId": "G4-OPSWAP:d12-C"
      },
      {
        "text": "Work out \\(7 × 252\\) and compare with \\(36\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(7 × 252\\) and compare with \\(36\\)\". That multiplies by the starting number instead of the answer. \\(7 × 36 = 252\\), which matches the starting number.",
        "misconceptionId": "G4-WRONGOP:d12-D"
      }
    ],
    "backward": "Checking an answer by the inverse, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d12-A",
        "description": "Chose Work out \\(36 + 7\\) and compare with \\(252\\)",
        "rootCause": "Wrong Operation Substituted — That adds the divisor to the answer instead of multiplying by it.",
        "remediation": "\\(7 × 36 = 252\\), which matches the starting number."
      },
      {
        "misconceptionId": "G4-OPSWAP:d12-C",
        "description": "Chose Work out \\(36 ÷ 7\\) and compare with \\(252\\)",
        "rootCause": "Wrong Operation Substituted — That divides again, and the wrong way round, instead of multiplying back.",
        "remediation": "\\(7 × 36 = 252\\), which matches the starting number."
      },
      {
        "misconceptionId": "G4-WRONGOP:d12-D",
        "description": "Chose Work out \\(7 × 252\\) and compare with \\(36\\)",
        "rootCause": "Wrong Operation Substituted — That multiplies by the starting number instead of the answer.",
        "remediation": "\\(7 × 36 = 252\\), which matches the starting number."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "H",
    "question": "Against the clock: \\(65 × 3\\) — the first working gives \\(195\\), the second \\(205\\). Which is right?",
    "options": [
      {
        "text": "The second working",
        "correct": false,
        "feedback": "Chose \"The second working\". That picks the working that has the mistake. \\(65 × 3 = 195\\), so the first working is the right one and the other is \\(10\\) too much.",
        "misconceptionId": "G4-COUNTEREX:d13-A"
      },
      {
        "text": "The first working",
        "correct": true,
        "feedback": "Correct. \\(65 × 3 = 195\\), so the first working is the right one and the other is \\(10\\) too much."
      },
      {
        "text": "Both workings are right",
        "correct": false,
        "feedback": "Chose \"Both workings are right\". That says both workings are right when one is not. \\(65 × 3 = 195\\), so the first working is the right one and the other is \\(10\\) too much.",
        "misconceptionId": "G4-COUNTEREX:d13-C"
      },
      {
        "text": "The second working, because its answer looks rounder",
        "correct": false,
        "feedback": "Chose \"The second working, because its answer looks rounder\". That picks a working because its answer looks rounder, not because the arithmetic is right. \\(65 × 3 = 195\\), so the first working is the right one and the other is \\(10\\) too much.",
        "misconceptionId": "G4-ROUND:d13-D"
      }
    ],
    "backward": "Checking a finished answer by working it out again, from Ch2.",
    "forward": "In Chapter 12 you will check longer workings the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:d13-A",
        "description": "Chose The second working",
        "rootCause": "Claim Accepted Without Checking It — That picks the working that has the mistake.",
        "remediation": "\\(65 × 3 = 195\\), so the first working is the right one and the other is \\(10\\) too much."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d13-C",
        "description": "Chose Both workings are right",
        "rootCause": "Claim Accepted Without Checking It — That says both workings are right when one is not.",
        "remediation": "\\(65 × 3 = 195\\), so the first working is the right one and the other is \\(10\\) too much."
      },
      {
        "misconceptionId": "G4-ROUND:d13-D",
        "description": "Chose The second working, because its answer looks rounder",
        "rootCause": "Rounding or Significant Figures Error — Because its answer looks rounder\".",
        "remediation": "That picks a working because its answer looks rounder, not because the arithmetic is right. \\(65 × 3 = 195\\), so the first working is the right one and the other is \\(10\\) too much."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "tier": "C",
    "question": "Against the clock: \\(34 × 12\\) = ? Use easy factors.",
    "options": [
      {
        "text": "\\(408\\)",
        "correct": true,
        "feedback": "Correct. \\(34 × 4 = 136\\), then × \\(3\\) gives \\(408\\)."
      },
      {
        "text": "\\(272\\)",
        "correct": false,
        "feedback": "Chose \\(272\\). Doubled at the second step instead of trebling, \\(136 × 2 = 272\\). \\(34 × 4 = 136\\), then \\(136 × 3 = 408\\).",
        "misconceptionId": "G4-STEPCOUNT:d14-B"
      },
      {
        "text": "\\(136\\)",
        "correct": false,
        "feedback": "Chose \\(136\\). That multiplies by the first factor and stops, leaving the second step out. \\(34 × 4 = 136\\), then × \\(3\\) gives \\(408\\).",
        "misconceptionId": "G4-FACTORS:d14-C"
      },
      {
        "text": "\\(405\\)",
        "correct": false,
        "feedback": "Chose \\(405\\). Took \\(34 × 4\\) as \\(135\\) and trebled that, \\(135 × 3 = 405\\). \\(34 × 4 = 136\\), so \\(136 × 3 = 408\\).",
        "misconceptionId": "G4-TABLES:d14-D"
      }
    ],
    "backward": "Multiplying in easy steps through factors, from earlier years.",
    "forward": "In Chapter 4 the factors you use here are listed for every number.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d14-B",
        "description": "Chose \\(272\\)",
        "rootCause": "Counting Pattern Step Misapplied — Doubled at the second step instead of trebling, \\(136 × 2 = 272\\).",
        "remediation": "\\(34 × 4 = 136\\), then \\(136 × 3 = 408\\)."
      },
      {
        "misconceptionId": "G4-FACTORS:d14-C",
        "description": "Chose \\(136\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — That multiplies by the first factor and stops, leaving the second step out.",
        "remediation": "\\(34 × 4 = 136\\), then × \\(3\\) gives \\(408\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d14-D",
        "description": "Chose \\(405\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(34 × 4\\) as \\(135\\) and trebled that, \\(135 × 3 = 405\\).",
        "remediation": "\\(34 × 4 = 136\\), so \\(136 × 3 = 408\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "tier": "S",
    "question": "Against the clock: \\(21 + 21 + 21 + 21 + 21\\) = ?",
    "options": [
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). That adds the two numbers of the sentence. \\(5\\) groups of \\(21\\) make \\(5 × 21 = 105\\).",
        "misconceptionId": "G4-WRONGOP:d15-A"
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Multiplied by \\(4\\) instead of \\(5\\), leaving one term out. The list holds five of them, so \\(5 × 21 = 105\\).",
        "misconceptionId": "G4-WRONGOP:d15-B"
      },
      {
        "text": "\\(105\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) groups of \\(21\\) make \\(5 × 21 = 105\\)."
      },
      {
        "text": "\\(115\\)",
        "correct": false,
        "feedback": "Chose \\(115\\). Added the tens column as eleven tens instead of ten. The five tens digits make \\(10\\) tens, so \\(5 × 21 = 105\\).",
        "misconceptionId": "G4-WRONGOP:d15-D"
      }
    ],
    "backward": "Adding the same number again and again, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d15-A",
        "description": "Chose \\(26\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers of the sentence.",
        "remediation": "\\(5\\) groups of \\(21\\) make \\(5 × 21 = 105\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d15-B",
        "description": "Chose \\(84\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(4\\) instead of \\(5\\), leaving one term out.",
        "remediation": "The list holds five of them, so \\(5 × 21 = 105\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d15-D",
        "description": "Chose \\(115\\)",
        "rootCause": "Wrong Operation Substituted — Added the tens column as eleven tens instead of ten.",
        "remediation": "The five tens digits make \\(10\\) tens, so \\(5 × 21 = 105\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "tier": "H",
    "question": "A store room holds \\(6\\) packs of \\(38\\) chalk sticks and \\(6\\) loose sticks. How many sticks in all?",
    "options": [
      {
        "text": "\\(228\\)",
        "correct": false,
        "feedback": "Chose \\(228\\). That does the first step and stops. \\(6 × 38 = 228\\), then + \\(6\\) gives \\(234\\).",
        "misconceptionId": "G4-STEPCOUNT:d16-A"
      },
      {
        "text": "\\(222\\)",
        "correct": false,
        "feedback": "Chose \\(222\\). Took the \\(6\\) loose sticks away instead of adding them, \\(228 − 6 = 222\\). \\(6 × 38 = 228\\), and adding the \\(6\\) gives \\(234\\).",
        "misconceptionId": "G4-OPSWAP:d16-B"
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). That puts every number in the story together, whatever each one counts. \\(6 × 38 = 228\\), then + \\(6\\) gives \\(234\\).",
        "misconceptionId": "G4-OTHER:d16-C"
      },
      {
        "text": "\\(234\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 38 = 228\\), then + \\(6\\) gives \\(234\\)."
      }
    ],
    "backward": "Adding and subtracting in columns, from Ch2.",
    "forward": "In Chapter 12 stories like this take three or four steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d16-A",
        "description": "Chose \\(228\\)",
        "rootCause": "Counting Pattern Step Misapplied — That does the first step and stops.",
        "remediation": "\\(6 × 38 = 228\\), then + \\(6\\) gives \\(234\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d16-B",
        "description": "Chose \\(222\\)",
        "rootCause": "Wrong Operation Substituted — Took the \\(6\\) loose sticks away instead of adding them, \\(228 − 6 = 222\\).",
        "remediation": "\\(6 × 38 = 228\\), and adding the \\(6\\) gives \\(234\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d16-C",
        "description": "Chose \\(50\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That puts every number in the story together, whatever each one counts.",
        "remediation": "\\(6 × 38 = 228\\), then + \\(6\\) gives \\(234\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "H",
    "question": "A prize fund is multiplied by \\(3\\) and then ₹ \\(12\\) is added, reaching ₹ \\(105\\). What was the fund at the start?",
    "options": [
      {
        "text": "₹ \\(327\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(327\\). That applies the steps forwards to the result. Undo in reverse: \\(105 − 12 = 93\\), then ÷ \\(3\\) gives \\(31\\).",
        "misconceptionId": "G4-STEPCOUNT:d17-A"
      },
      {
        "text": "₹ \\(31\\)",
        "correct": true,
        "feedback": "Correct. Undo in reverse: \\(105 − 12 = 93\\), then ÷ \\(3\\) gives \\(31\\)."
      },
      {
        "text": "₹ \\(279\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(279\\). That undoes a multiplication with another multiplication. Undo in reverse: \\(105 − 12 = 93\\), then ÷ \\(3\\) gives \\(31\\).",
        "misconceptionId": "G4-INVERSE:d17-C"
      },
      {
        "text": "₹ \\(33\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(33\\). Took \\(3\\) into \\(3\\) as \\(3\\) at the last step of the division. \\(105 − 12 = 93\\) and \\(93 ÷ 3 = 31\\).",
        "misconceptionId": "G4-TABLES:d17-D"
      }
    ],
    "backward": "Undoing a calculation by the inverse, from Ch2.",
    "forward": "In Chapter 12 working backwards solves problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d17-A",
        "description": "Chose ₹ \\(327\\)",
        "rootCause": "Counting Pattern Step Misapplied — That applies the steps forwards to the result.",
        "remediation": "Undo in reverse: \\(105 − 12 = 93\\), then ÷ \\(3\\) gives \\(31\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d17-C",
        "description": "Chose ₹ \\(279\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes a multiplication with another multiplication.",
        "remediation": "Undo in reverse: \\(105 − 12 = 93\\), then ÷ \\(3\\) gives \\(31\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d17-D",
        "description": "Chose ₹ \\(33\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(3\\) into \\(3\\) as \\(3\\) at the last step of the division.",
        "remediation": "\\(105 − 12 = 93\\) and \\(93 ÷ 3 = 31\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "tier": "H",
    "question": "Inspect this change working for \\(5\\) notebooks at ₹ \\(38\\) each, paid with ₹ \\(200\\). Step 1: cost first, recorded as \\(5 × 38 = 190\\); Step 2: change next, recorded as \\(200 + 190 = 390\\); Step 3: result recorded: ₹ \\(390\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: the change takes the cost away: \\(200 − 190 = 10\\), it is not added."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Multiplies \\(5 × 38\\) as \\(150\\) by dropping the carry, so Step 1's \\(190\\) looks wrong. \\(5 × 8 = 40\\) carries \\(4\\) and \\(5 × 3 + 4 = 19\\), so \\(5 × 38 = 190\\); the first mistake is Step 2, where the change takes the cost away: \\(200 − 190 = 10\\).",
        "misconceptionId": "G4-STEP:d18-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: the change takes the cost away: \\(200 − 190 = 10\\), it is not added.",
        "misconceptionId": "G4-STEP:d18-C"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Blames the last line because \\(390\\) cannot be change from \\(200\\). Step 3 only copies the \\(390\\) found in Step 2; the first mistake is Step 2, where the change takes the cost away: \\(200 − 190 = 10\\).",
        "misconceptionId": "G4-STEP:d18-D"
      }
    ],
    "backward": "Checking a written calculation line by line, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d18-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Multiplies \\(5 × 38\\) as \\(150\\) by dropping the carry, so Step 1's \\(190\\) looks wrong.",
        "remediation": "\\(5 × 8 = 40\\) carries \\(4\\) and \\(5 × 3 + 4 = 19\\), so \\(5 × 38 = 190\\); the first mistake is Step 2, where the change takes the cost away: \\(200 − 190 = 10\\)."
      },
      {
        "misconceptionId": "G4-STEP:d18-C",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: the change takes the cost away: \\(200 − 190 = 10\\), it is not added.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d18-D",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Blames the last line because \\(390\\) cannot be change from \\(200\\).",
        "remediation": "Step 3 only copies the \\(390\\) found in Step 2; the first mistake is Step 2, where the change takes the cost away: \\(200 − 190 = 10\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "H",
    "question": "\\(5\\)□ × \\(9 = 50\\)△. What do □ and △ add up to?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Mistook the leftover in the tens column for the box digit: \\(5 × 9 = 45\\) against the \\(50\\) shown, so the box was read as \\(5\\) and \\(5 + 4 = 9\\). \\(56 × 9 = 504\\), so the box is \\(6\\) and \\(6 + 4 = 10\\).",
        "misconceptionId": "G4-REMAINDER:d19-A"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). That counts the carry as one where the column needs none, so the digit is one out. \\(56 × 9 = 504\\), so □ is \\(6\\) and △ is \\(4\\), and \\(6 + 4 = 10\\).",
        "misconceptionId": "G4-CARRY:d19-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That adds the box to the wrong digit of the product, the tens instead of the ones. \\(56 × 9 = 504\\), so □ is \\(6\\) and △ is \\(4\\), and \\(6 + 4 = 10\\).",
        "misconceptionId": "G4-WRONGOP:d19-C"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(56 × 9 = 504\\), so □ is \\(6\\) and △ is \\(4\\), and \\(6 + 4 = 10\\)."
      }
    ],
    "backward": "Finding hidden digits in a written sum, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REMAINDER:d19-A",
        "description": "Chose \\(9\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Mistook the leftover in the tens column for the box digit: \\(5 × 9 = 45\\) against the \\(50\\) shown, so the box was read as \\(5\\) and \\(5 + 4 = 9\\).",
        "remediation": "\\(56 × 9 = 504\\), so the box is \\(6\\) and \\(6 + 4 = 10\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d19-B",
        "description": "Chose \\(11\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the carry as one where the column needs none, so the digit is one out.",
        "remediation": "\\(56 × 9 = 504\\), so □ is \\(6\\) and △ is \\(4\\), and \\(6 + 4 = 10\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d19-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Operation Substituted — That adds the box to the wrong digit of the product, the tens instead of the ones.",
        "remediation": "\\(56 × 9 = 504\\), so □ is \\(6\\) and △ is \\(4\\), and \\(6 + 4 = 10\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Two workings of \\(32 × 5\\) end at \\(170\\) and \\(160\\). Which one is right, and why?",
    "options": [
      {
        "text": "Both workings are right",
        "correct": false,
        "feedback": "Chose \"Both workings are right\". That says both workings are right when one is not. \\(32 × 5 = 160\\), so the second working is the right one and the other is \\(10\\) too much.",
        "misconceptionId": "G4-COUNTEREX:r1-A"
      },
      {
        "text": "The first working",
        "correct": false,
        "feedback": "Chose \"The first working\". That picks the working that has the mistake. \\(32 × 5 = 160\\), so the second working is the right one and the other is \\(10\\) too much.",
        "misconceptionId": "G4-COUNTEREX:r1-B"
      },
      {
        "text": "The second working, because it gives the larger of the two answers",
        "correct": false,
        "feedback": "Chose \"The second working, because it gives the larger of the two answers\". That picks the right working but gives a reason that is not true of it. \\(32 × 5 = 160\\), so the second working is the right one and the other is \\(10\\) too much.",
        "misconceptionId": "G4-COMPARE:r1-C"
      },
      {
        "text": "The second working",
        "correct": true,
        "feedback": "Correct. \\(32 × 5 = 160\\), so the second working is the right one and the other is \\(10\\) too much."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging which of two complete workings is right.",
    "forward": "In Chapter 12 you will check longer workings the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:r1-A",
        "description": "Chose Both workings are right",
        "rootCause": "Claim Accepted Without Checking It — That says both workings are right when one is not.",
        "remediation": "\\(32 × 5 = 160\\), so the second working is the right one and the other is \\(10\\) too much."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r1-B",
        "description": "Chose The first working",
        "rootCause": "Claim Accepted Without Checking It — That picks the working that has the mistake.",
        "remediation": "\\(32 × 5 = 160\\), so the second working is the right one and the other is \\(10\\) too much."
      },
      {
        "misconceptionId": "G4-COMPARE:r1-C",
        "description": "Chose The second working, because it gives the larger of the two answers",
        "rootCause": "Values Not Actually Compared — Because it gives the larger of the two answers\".",
        "remediation": "That picks the right working but gives a reason that is not true of it. \\(32 × 5 = 160\\), so the second working is the right one and the other is \\(10\\) too much."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "From ₹ \\(300\\), Neha sets aside the cost of \\(3\\) tiffins at ₹ \\(45\\) each. How much remains?",
    "options": [
      {
        "text": "₹ \\(175\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(175\\). Multiplied \\(3 × 45\\) as \\(125\\), dropping the carry out of the ones column. \\(3 × 45 = 135\\), and \\(300 − 135 = 165\\).",
        "misconceptionId": "G4-TABLES:r2-A"
      },
      {
        "text": "₹ \\(135\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(135\\). That does the first step and stops. \\(3\\) × ₹ \\(45\\) = ₹ \\(135\\), and ₹ \\(300\\) − ₹ \\(135\\) = ₹ \\(165\\).",
        "misconceptionId": "G4-STEPCOUNT:r2-B"
      },
      {
        "text": "₹ \\(165\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) × ₹ \\(45\\) = ₹ \\(135\\), and ₹ \\(300\\) − ₹ \\(135\\) = ₹ \\(165\\)."
      },
      {
        "text": "₹ \\(765\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(765\\). That does the two steps the other way round. \\(3\\) × ₹ \\(45\\) = ₹ \\(135\\), and ₹ \\(300\\) − ₹ \\(135\\) = ₹ \\(165\\).",
        "misconceptionId": "G4-ROUND:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a story that takes two steps.",
    "forward": "In Chapter 12 stories like this take three or four steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:r2-A",
        "description": "Chose ₹ \\(175\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(3 × 45\\) as \\(125\\), dropping the carry out of the ones column.",
        "remediation": "\\(3 × 45 = 135\\), and \\(300 − 135 = 165\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r2-B",
        "description": "Chose ₹ \\(135\\)",
        "rootCause": "Counting Pattern Step Misapplied — That does the first step and stops.",
        "remediation": "\\(3\\) × ₹ \\(45\\) = ₹ \\(135\\), and ₹ \\(300\\) − ₹ \\(135\\) = ₹ \\(165\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r2-D",
        "description": "Chose ₹ \\(765\\)",
        "rootCause": "Rounding or Significant Figures Error — That does the two steps the other way round.",
        "remediation": "\\(3\\) × ₹ \\(45\\) = ₹ \\(135\\), and ₹ \\(300\\) − ₹ \\(135\\) = ₹ \\(165\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "At speed: how many dozens make \\(240\\)? (A dozen is \\(12\\).)",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. \\(240 ÷ 12 = 20\\) dozens."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Counted \\(21\\) dozen instead of \\(20\\): \\(21 × 12 = 252\\), which is past \\(240\\). \\(240 ÷ 12 = 20\\).",
        "misconceptionId": "G4-DOZEN:r3-B"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). That counts a dozen as ten. \\(240 ÷ 12 = 20\\) dozens.",
        "misconceptionId": "G4-DOZEN:r3-C"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Counted two dozen too many: \\(22 × 12 = 264\\), which is past \\(240\\). \\(240 ÷ 12 = 20\\).",
        "misconceptionId": "G4-DOZEN:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting in dozens.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOZEN:r3-B",
        "description": "Chose \\(21\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — Counted \\(21\\) dozen instead of \\(20\\): \\(21 × 12 = 252\\), which is past \\(240\\).",
        "remediation": "\\(240 ÷ 12 = 20\\)."
      },
      {
        "misconceptionId": "G4-DOZEN:r3-C",
        "description": "Chose \\(24\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — That counts a dozen as ten.",
        "remediation": "\\(240 ÷ 12 = 20\\) dozens."
      },
      {
        "misconceptionId": "G4-DOZEN:r3-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — Counted two dozen too many: \\(22 × 12 = 264\\), which is past \\(240\\).",
        "remediation": "\\(240 ÷ 12 = 20\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A dispute: does \\(104 ÷ 4\\) equal \\(24\\)? Pick the working that settles it.",
    "options": [
      {
        "text": "Work out \\(4 × 24\\) and see whether it gives \\(104\\)",
        "correct": true,
        "feedback": "Correct. Multiply the claimed answer back by the divisor to test it."
      },
      {
        "text": "Work out \\(24 − 4\\) and see whether it gives \\(104\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(24 − 4\\) and see whether it gives \\(104\\)\". That subtracts instead of multiplying back, so it checks nothing. Multiply the claimed answer back by the divisor to test it.",
        "misconceptionId": "G4-OPSWAP:r4-B"
      },
      {
        "text": "Work out \\(4 × 104\\) and see whether it gives \\(24\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(4 × 104\\) and see whether it gives \\(24\\)\". That claims a result the check does not give. Multiply the claimed answer back by the divisor to test it.",
        "misconceptionId": "G4-COUNTEREX:r4-C"
      },
      {
        "text": "Work out \\(104 ÷ 4\\) again, more carefully",
        "correct": false,
        "feedback": "Chose \"Work out \\(104 ÷ 4\\) again, more carefully\". That is a check that repeats the working instead of undoing it. Multiply the claimed answer back by the divisor to test it.",
        "misconceptionId": "G4-INVERSE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the check that settles an answer.",
    "forward": "In Chapter 12 checking the answer is the last step of every problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r4-B",
        "description": "Chose Work out \\(24 − 4\\) and see whether it gives \\(104\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts instead of multiplying back, so it checks nothing.",
        "remediation": "Multiply the claimed answer back by the divisor to test it."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r4-C",
        "description": "Chose Work out \\(4 × 104\\) and see whether it gives \\(24\\)",
        "rootCause": "Claim Accepted Without Checking It — That claims a result the check does not give.",
        "remediation": "Multiply the claimed answer back by the divisor to test it."
      },
      {
        "misconceptionId": "G4-INVERSE:r4-D",
        "description": "Chose Work out \\(104 ÷ 4\\) again, more carefully",
        "rootCause": "Inverse Operation Not Used to Check — More carefully\".",
        "remediation": "That is a check that repeats the working instead of undoing it. Multiply the claimed answer back by the divisor to test it."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Pick the working that tests \\(194 ÷ 9 = 21\\) \\(r\\) \\(5\\) without dividing again.",
    "options": [
      {
        "text": "Work out \\(9 × 26\\) and compare with \\(194\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(9 × 26\\) and compare with \\(194\\)\". That puts the remainder into the multiplication instead of adding it after. \\(9 × 21 = 189\\), and adding the remainder \\(5\\) gives \\(194\\).",
        "misconceptionId": "G4-OPSWAP:r5-A"
      },
      {
        "text": "Work out \\(9 × 21\\) and compare with \\(194\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(9 × 21\\) and compare with \\(194\\)\". That multiplies back but leaves out the remainder. \\(9 × 21 = 189\\), and adding the remainder \\(5\\) gives \\(194\\).",
        "misconceptionId": "G4-REMAINDER:r5-B"
      },
      {
        "text": "Work out \\(9 × 21\\), then add \\(5\\), and compare with \\(194\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 21 = 189\\), and adding the remainder \\(5\\) gives \\(194\\)."
      },
      {
        "text": "Work out \\(9 × 194\\) and compare with \\(21\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(9 × 194\\) and compare with \\(21\\)\". That multiplies by the starting number instead of the answer. \\(9 × 21 = 189\\), and adding the remainder \\(5\\) gives \\(194\\).",
        "misconceptionId": "G4-WRONGOP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the multiplication that checks a division.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r5-A",
        "description": "Chose Work out \\(9 × 26\\) and compare with \\(194\\)",
        "rootCause": "Wrong Operation Substituted — That puts the remainder into the multiplication instead of adding it after.",
        "remediation": "\\(9 × 21 = 189\\), and adding the remainder \\(5\\) gives \\(194\\)."
      },
      {
        "misconceptionId": "G4-REMAINDER:r5-B",
        "description": "Chose Work out \\(9 × 21\\) and compare with \\(194\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — That multiplies back but leaves out the remainder.",
        "remediation": "\\(9 × 21 = 189\\), and adding the remainder \\(5\\) gives \\(194\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r5-D",
        "description": "Chose Work out \\(9 × 194\\) and compare with \\(21\\)",
        "rootCause": "Wrong Operation Substituted — That multiplies by the starting number instead of the answer.",
        "remediation": "\\(9 × 21 = 189\\), and adding the remainder \\(5\\) gives \\(194\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "A workbook shows \\(8\\)□ × \\(7 = 57\\)△. Find □ and △, then add them.",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That counts the carry as one where the column needs none, so the digit is one out. \\(82 × 7 = 574\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\).",
        "misconceptionId": "G4-CARRY:r6-A"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(82 × 7 = 574\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That counts a carry of two where the column needs none, so the digit is two out. \\(82 × 7 = 574\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\).",
        "misconceptionId": "G4-CARRY:r6-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Mistook the leftover in the tens column for the box digit: \\(8 × 7 = 56\\) against the \\(57\\) shown, so the box was read as \\(1\\) and \\(1 + 4 = 5\\). \\(82 × 7 = 574\\), so the box is \\(2\\) and \\(2 + 4 = 6\\).",
        "misconceptionId": "G4-REMAINDER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding hidden digits in a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:r6-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the carry as one where the column needs none, so the digit is one out.",
        "remediation": "\\(82 × 7 = 574\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r6-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts a carry of two where the column needs none, so the digit is two out.",
        "remediation": "\\(82 × 7 = 574\\), so □ is \\(2\\) and △ is \\(4\\), and \\(2 + 4 = 6\\)."
      },
      {
        "misconceptionId": "G4-REMAINDER:r6-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Mistook the leftover in the tens column for the box digit: \\(8 × 7 = 56\\) against the \\(57\\) shown, so the box was read as \\(1\\) and \\(1 + 4 = 5\\).",
        "remediation": "\\(82 × 7 = 574\\), so the box is \\(2\\) and \\(2 + 4 = 6\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "\\(35\\) library books are shelved in equal rows, with between \\(2\\) and \\(12\\) rows and between \\(2\\) and \\(12\\) books in each row. Which pair multiplies to \\(35\\)?",
    "options": [
      {
        "text": "\\(5\\) and \\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 7 = 35\\), and no other pair between \\(2\\) and \\(12\\) makes \\(35\\)."
      },
      {
        "text": "\\(6\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(6\\). That takes one number of the pair up and the other down, which changes the product. \\(5 × 7 = 35\\), and no other pair between \\(2\\) and \\(12\\) makes \\(35\\).",
        "misconceptionId": "G4-PAIRS:r7-B"
      },
      {
        "text": "\\(5\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(8\\). That picks a pair one table row off, so the product is close but wrong. \\(5 × 7 = 35\\), and no other pair between \\(2\\) and \\(12\\) makes \\(35\\).",
        "misconceptionId": "G4-TABLES:r7-C"
      },
      {
        "text": "\\(6\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(8\\). That takes both numbers of the pair one step up, so the product is too big. \\(5 × 7 = 35\\), and no other pair between \\(2\\) and \\(12\\) makes \\(35\\).",
        "misconceptionId": "G4-STEPCOUNT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a pair of numbers that multiply to a given number.",
    "forward": "In Chapter 4 a pair like this is called a factor pair.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:r7-B",
        "description": "Chose \\(6\\) and \\(6\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That takes one number of the pair up and the other down, which changes the product.",
        "remediation": "\\(5 × 7 = 35\\), and no other pair between \\(2\\) and \\(12\\) makes \\(35\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r7-C",
        "description": "Chose \\(5\\) and \\(8\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That picks a pair one table row off, so the product is close but wrong.",
        "remediation": "\\(5 × 7 = 35\\), and no other pair between \\(2\\) and \\(12\\) makes \\(35\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r7-D",
        "description": "Chose \\(6\\) and \\(8\\)",
        "rootCause": "Counting Pattern Step Misapplied — That takes both numbers of the pair one step up, so the product is too big.",
        "remediation": "\\(5 × 7 = 35\\), and no other pair between \\(2\\) and \\(12\\) makes \\(35\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "Pick the quickest method for the exact product \\(57 × 3\\), and the reason why.",
    "options": [
      {
        "text": "Use the column method, because it is the first method that was taught",
        "correct": false,
        "feedback": "Chose \"Use the column method, because it is the first method that was taught\". That is the right method with a reason that does not fit these numbers. Neither number has a special shape, so the column method is the sound choice.",
        "misconceptionId": "G4-PAIRS:r8-A"
      },
      {
        "text": "Estimate by rounding both numbers, because an estimate is quick to find",
        "correct": false,
        "feedback": "Chose \"Estimate by rounding both numbers, because an estimate is quick to find\". That is an estimate where the exact answer is asked for. Neither number has a special shape, so the column method is the sound choice.",
        "misconceptionId": "G4-ROUND:r8-B"
      },
      {
        "text": "Split into factors and multiply in easy steps, because every number breaks into small factors",
        "correct": false,
        "feedback": "Chose \"Split into factors and multiply in easy steps, because every number breaks into small factors\". That splits into factors on the claim that every number breaks into small factors, which is not so. Neither number has a special shape, so the column method is the sound choice.",
        "misconceptionId": "G4-FACTORS:r8-C"
      },
      {
        "text": "Use the column method, because neither number is within two of a round number and neither breaks into two small factors",
        "correct": true,
        "feedback": "Correct. Neither number has a special shape, so the column method is the sound choice."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the quickest method for a product.",
    "forward": "In Chapter 12 choosing the method comes before every long calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:r8-A",
        "description": "Chose Use the column method, because it is the first method that was taught",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Because it is the first method that was taught\".",
        "remediation": "That is the right method with a reason that does not fit these numbers. Neither number has a special shape, so the column method is the sound choice."
      },
      {
        "misconceptionId": "G4-ROUND:r8-B",
        "description": "Chose Estimate by rounding both numbers, because an estimate is quick to find",
        "rootCause": "Rounding or Significant Figures Error — Because an estimate is quick to find\".",
        "remediation": "That is an estimate where the exact answer is asked for. Neither number has a special shape, so the column method is the sound choice."
      },
      {
        "misconceptionId": "G4-FACTORS:r8-C",
        "description": "Chose Split into factors and multiply in easy steps, because every number breaks into small factors",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Because every number breaks into small factors\".",
        "remediation": "That splits into factors on the claim that every number breaks into small factors, which is not so. Neither number has a special shape, so the column method is the sound choice."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A classmate totalled \\(3\\) crates of \\(47\\) apples and \\(7\\) loose apples like this. Step 1: crates first, recorded as \\(3 × 47 = 141\\); Step 2: loose ones next, recorded as \\(141 + 7 = 148\\); Step 3: result recorded: \\(158\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: the total found was \\(148\\), but the answer written is \\(158\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Multiplies \\(3 × 47\\) as \\(121\\) by dropping the carry, so Step 1's \\(141\\) looks wrong. \\(3 × 7 = 21\\) carries \\(2\\) and \\(3 × 4 + 2 = 14\\), so \\(3 × 47 = 141\\); the first mistake is Step 3, where the \\(148\\) from Step 2 is written as \\(158\\).",
        "misconceptionId": "G4-STEP:r9-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the total found was \\(148\\), but the answer written is \\(158\\).",
        "misconceptionId": "G4-STEP:r9-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Adds the \\(7\\) loose apples under the tens, \\(141 + 70 = 211\\), so Step 2's \\(148\\) looks wrong. \\(141 + 7 = 148\\); the first mistake is Step 3, where \\(148\\) is written as \\(158\\).",
        "misconceptionId": "G4-STEP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked story.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r9-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Multiplies \\(3 × 47\\) as \\(121\\) by dropping the carry, so Step 1's \\(141\\) looks wrong.",
        "remediation": "\\(3 × 7 = 21\\) carries \\(2\\) and \\(3 × 4 + 2 = 14\\), so \\(3 × 47 = 141\\); the first mistake is Step 3, where the \\(148\\) from Step 2 is written as \\(158\\)."
      },
      {
        "misconceptionId": "G4-STEP:r9-C",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the total found was \\(148\\), but the answer written is \\(158\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r9-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Adds the \\(7\\) loose apples under the tens, \\(141 + 70 = 211\\), so Step 2's \\(148\\) looks wrong.",
        "remediation": "\\(141 + 7 = 148\\); the first mistake is Step 3, where \\(148\\) is written as \\(158\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Deepa multiplied a number by \\(3\\), then added \\(9\\), and wrote down \\(132\\). Undo the steps: what number did the working start from?",
    "options": [
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). Took \\(3\\) away instead of \\(9\\) before dividing, \\(132 − 3 = 129\\) and \\(129 ÷ 3 = 43\\). Undoing in reverse, \\(132 − 9 = 123\\) and \\(123 ÷ 3 = 41\\).",
        "misconceptionId": "G4-REARRANGE:r10-A"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). That undoes the steps in story order, not reverse order. Undo in reverse: \\(132 − 9 = 123\\), then ÷ \\(3\\) gives \\(41\\).",
        "misconceptionId": "G4-INVERSE:r10-B"
      },
      {
        "text": "\\(369\\)",
        "correct": false,
        "feedback": "Chose \\(369\\). That undoes a multiplication with another multiplication. Undo in reverse: \\(132 − 9 = 123\\), then ÷ \\(3\\) gives \\(41\\).",
        "misconceptionId": "G4-INVERSE:r10-C"
      },
      {
        "text": "\\(41\\)",
        "correct": true,
        "feedback": "Correct. Undo in reverse: \\(132 − 9 = 123\\), then ÷ \\(3\\) gives \\(41\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a result through inverse steps.",
    "forward": "In Chapter 12 working backwards solves problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-REARRANGE:r10-A",
        "description": "Chose \\(43\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Took \\(3\\) away instead of \\(9\\) before dividing, \\(132 − 3 = 129\\) and \\(129 ÷ 3 = 43\\).",
        "remediation": "Undoing in reverse, \\(132 − 9 = 123\\) and \\(123 ÷ 3 = 41\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:r10-B",
        "description": "Chose \\(35\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes the steps in story order, not reverse order.",
        "remediation": "Undo in reverse: \\(132 − 9 = 123\\), then ÷ \\(3\\) gives \\(41\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:r10-C",
        "description": "Chose \\(369\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes a multiplication with another multiplication.",
        "remediation": "Undo in reverse: \\(132 − 9 = 123\\), then ÷ \\(3\\) gives \\(41\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "The partial products of \\(64 × 27\\) are \\(448\\) and \\(1280\\). What is \\(64 × 27\\)?",
    "options": [
      {
        "text": "\\(576\\)",
        "correct": false,
        "feedback": "Chose \\(576\\). That writes the tens partial product without its end zero. \\(64 × 7 = 448\\) and \\(64 × 20 = 1280\\); added, \\(1728\\).",
        "misconceptionId": "G4-SPLIT:r11-A"
      },
      {
        "text": "\\(1735\\)",
        "correct": false,
        "feedback": "Chose \\(1735\\). Read the \\(64\\) as \\(65\\) in the ones partial product, so \\(65 × 7 = 455\\) and \\(1280 + 455 = 1735\\). \\(64 × 7 = 448\\), so the total is \\(1728\\).",
        "misconceptionId": "G4-SPLIT:r11-B"
      },
      {
        "text": "\\(1728\\)",
        "correct": true,
        "feedback": "Correct. \\(64 × 7 = 448\\) and \\(64 × 20 = 1280\\); added, \\(1728\\)."
      },
      {
        "text": "\\(448\\)",
        "correct": false,
        "feedback": "Chose \\(448\\). That multiplies by the ones digit only. \\(64 × 7 = 448\\) and \\(64 × 20 = 1280\\); added, \\(1728\\).",
        "misconceptionId": "G4-SPLIT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying two two-digit numbers by partial products.",
    "forward": "In Chapter 12 two-digit products appear inside longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SPLIT:r11-A",
        "description": "Chose \\(576\\)",
        "rootCause": "Partial Product Missed or Misplaced — That writes the tens partial product without its end zero.",
        "remediation": "\\(64 × 7 = 448\\) and \\(64 × 20 = 1280\\); added, \\(1728\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r11-B",
        "description": "Chose \\(1735\\)",
        "rootCause": "Partial Product Missed or Misplaced — Read the \\(64\\) as \\(65\\) in the ones partial product, so \\(65 × 7 = 455\\) and \\(1280 + 455 = 1735\\).",
        "remediation": "\\(64 × 7 = 448\\), so the total is \\(1728\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r11-D",
        "description": "Chose \\(448\\)",
        "rootCause": "Partial Product Missed or Misplaced — That multiplies by the ones digit only.",
        "remediation": "\\(64 × 7 = 448\\) and \\(64 × 20 = 1280\\); added, \\(1728\\)."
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
  title: "Multiplication and Division — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 40-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every multiplication and division cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 40 minutes for them. Some are quick one-step questions that should take well under a minute; others are longer problems that can take two or three minutes, so plan your time. Some of the timed questions are traps: they look routine but hide a common pitfall. Read each one carefully before you answer. The last three diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. A remainder is written like 5 r 3. A box like □ stands for a missing number, and where a question shows two shapes, □ and △, they stand for two different digits. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 2400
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
