// Multiplication and Division — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch03-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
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
        "feedback": "Chose \\(49\\). That uses the fact one row up or down the table. \\(6 × 7 = 42\\).",
        "misconceptionId": "G4-MULTIPLES:w1-B"
      },
      {
        "text": "\\(42\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 7 = 42\\)."
      },
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). That recalls the table fact wrongly, so one digit of the product is out. \\(6 × 7 = 42\\).",
        "misconceptionId": "G4-TABLES:w1-D"
      }
    ],
    "retryHint": "Say the table fact first; if a number carries zeros, put them back at the end.",
    "backward": "Knowing that six sevens make \\(42\\) from the \\(6\\) times table, from earlier years.",
    "forward": "In Chapter 4 these tables become factors and multiples.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w1-A",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "\\(6 × 7 = 42\\)."
      },
      {
        "misconceptionId": "G4-MULTIPLES:w1-B",
        "description": "Chose \\(49\\)",
        "rootCause": "Multiple Missed When Counting in a Table — That uses the fact one row up or down the table.",
        "remediation": "\\(6 × 7 = 42\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w1-D",
        "description": "Chose \\(43\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls the table fact wrongly, so one digit of the product is out.",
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
        "feedback": "Chose \\(153\\). That gets the last division step wrong, so the final digit of the answer is one out. \\(456 ÷ 3 = 152\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-STEPCOUNT:w2-C"
      },
      {
        "text": "\\(252\\)",
        "correct": false,
        "feedback": "Chose \\(252\\). That recalls one table fact wrongly at one step. \\(456 ÷ 3 = 152\\): divide place by place, carrying each leftover.",
        "misconceptionId": "G4-TABLES:w2-D"
      }
    ],
    "retryHint": "Divide place by place from the left, carrying each leftover to the next place.",
    "backward": "Dividing a three-digit number by \\(3\\) one place at a time with table facts, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w2-A",
        "description": "Chose \\(453\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts the divisor instead of dividing by it.",
        "remediation": "\\(456 ÷ 3 = 152\\): divide place by place, carrying each leftover."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w2-C",
        "description": "Chose \\(153\\)",
        "rootCause": "Counting Pattern Step Misapplied — That gets the last division step wrong, so the final digit of the answer is one out.",
        "remediation": "\\(456 ÷ 3 = 152\\): divide place by place, carrying each leftover."
      },
      {
        "misconceptionId": "G4-TABLES:w2-D",
        "description": "Chose \\(252\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly at one step.",
        "remediation": "\\(456 ÷ 3 = 152\\): divide place by place, carrying each leftover."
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
    "backward": "Adding in columns with carrying across the ones and tens and hundreds places, from Ch2.",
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
        "feedback": "Chose \\(2332\\). That writes one digit of the product wrong, so the answer is out in one place. \\(6 × 387 = 2322\\).",
        "misconceptionId": "G4-TABLES:w4-A"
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
        "feedback": "Chose \\(2709\\). That counts one group too many or too few. \\(6 × 387 = 2322\\).",
        "misconceptionId": "G4-TABLES:w4-C"
      },
      {
        "text": "\\(2322\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 387 = 2322\\)."
      }
    ],
    "retryHint": "Multiply the number of groups by the size of one group.",
    "backward": "Adding the same three-digit number six times as equal groups before using multiplication, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:w4-A",
        "description": "Chose \\(2332\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That writes one digit of the product wrong, so the answer is out in one place.",
        "remediation": "\\(6 × 387 = 2322\\)."
      },
      {
        "misconceptionId": "G4-COUNT:w4-B",
        "description": "Chose \\(2328\\)",
        "rootCause": "Counting Off-By-One — That counts the groups right but puts one item too many in each group.",
        "remediation": "\\(6 × 387 = 2322\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w4-C",
        "description": "Chose \\(2709\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That counts one group too many or too few.",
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
        "feedback": "Chose \\(300\\). That rounds up where the number rounds down, or the reverse. \\(42\\) rounds to \\(40\\), and \\(40 × 6 = 240\\).",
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
    "backward": "Rounding \\(42\\) to the nearest ten by using the ones digit before multiplying by \\(6\\), from Ch1.",
    "forward": "In Chapter 12 an estimate is how you check a long answer is sensible.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w5-A",
        "description": "Chose \\(300\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds up where the number rounds down, or the reverse.",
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
        "feedback": "Chose \"The two products are equal\". That calls the two products equal after a slip in one of them. \\(7 × 6 = 42\\) and \\(8 × 5 = 40\\).",
        "misconceptionId": "G4-ARITH:w6-D"
      }
    ],
    "retryHint": "Find each product, or compare them by size before working them out.",
    "backward": "Comparing two two-digit numbers by reading the tens first and then the ones, from Ch1.",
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
        "misconceptionId": "G4-ARITH:w6-D",
        "description": "Chose The two products are equal",
        "rootCause": "Computation Error — That calls the two products equal after a slip in one of them.",
        "remediation": "\\(7 × 6 = 42\\) and \\(8 × 5 = 40\\)."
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
        "feedback": "Chose \\(260\\). That recalls the table fact in front of the zeros wrongly. \\(90 × 3 = 270\\): multiply the plain numbers, then put the zeros back.",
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
    "backward": "Reading \\(90\\) as nine tens and using the \\(9\\) times table fact for \\(9 × 3\\), from Ch1.",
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
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls the table fact in front of the zeros wrongly.",
        "remediation": "\\(90 × 3 = 270\\): multiply the plain numbers, then put the zeros back."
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
    "backward": "Rounding a three-digit number to a nearby ten that a times table fact divides exactly, from Ch1.",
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
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 2, where \\(6 × 142 = 852\\), and \\(857 − 852 = 5\\), so the leftover is \\(5\\), not \\(4\\).",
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
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 2, where \\(6 × 142 = 852\\), and \\(857 − 852 = 5\\), so the leftover is \\(5\\), not \\(4\\).",
        "misconceptionId": "G4-STEP:d1-D"
      }
    ],
    "backward": "Subtracting full groups from a three-digit number to find what is left over, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d1-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 2, where \\(6 × 142 = 852\\), and \\(857 − 852 = 5\\), so the leftover is \\(5\\), not \\(4\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d1-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: \\(6 × 142 = 852\\), and \\(857 − 852 = 5\\), so the leftover is \\(5\\), not \\(4\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d1-D",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 2, where \\(6 × 142 = 852\\), and \\(857 − 852 = 5\\), so the leftover is \\(5\\), not \\(4\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
    "backward": "Writing a three-digit number as hundreds plus a two-digit rest so each part is worked separately, from earlier years.",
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
    "backward": "Multiplying by \\(4\\) through doubling twice because \\(4\\) is \\(2 × 2\\), from earlier years.",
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
        "feedback": "Chose \\(7106\\). That recalls one table fact wrongly inside a partial product. \\(91 × 8 = 728\\) and \\(91 × 70 = 6370\\); added, \\(7098\\).",
        "misconceptionId": "G4-TABLES:d4-B"
      },
      {
        "text": "\\(6098\\)",
        "correct": false,
        "feedback": "Chose \\(6098\\). That gets the last addition of the two partial products wrong. \\(91 × 8 = 728\\) and \\(91 × 70 = 6370\\); added, \\(7098\\).",
        "misconceptionId": "G4-SPLIT:d4-C"
      },
      {
        "text": "\\(1365\\)",
        "correct": false,
        "feedback": "Chose \\(1365\\). That writes the tens partial product without its end zero. \\(91 × 8 = 728\\) and \\(91 × 70 = 6370\\); added, \\(7098\\).",
        "misconceptionId": "G4-SPLIT:d4-D"
      }
    ],
    "backward": "Adding two partial answers in columns when one of them is a four-digit number, from Ch2.",
    "forward": "In Chapter 12 two-digit products appear inside longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d4-B",
        "description": "Chose \\(7106\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly inside a partial product.",
        "remediation": "\\(91 × 8 = 728\\) and \\(91 × 70 = 6370\\); added, \\(7098\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:d4-C",
        "description": "Chose \\(6098\\)",
        "rootCause": "Partial Product Missed or Misplaced — That gets the last addition of the two partial products wrong.",
        "remediation": "\\(91 × 8 = 728\\) and \\(91 × 70 = 6370\\); added, \\(7098\\)."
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
    "backward": "Using the \\(4\\) times table and \\(7\\) times table to find which pair makes \\(28\\), from earlier years.",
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
        "feedback": "Chose \\(90\\). That is ten times too large or too small. \\(24 × 9 = 216\\), so the answer is \\(9\\).",
        "misconceptionId": "G4-PLACEVALUE:d6-C"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). That recalls one table fact wrongly at one step. \\(24 × 9 = 216\\), so the answer is \\(9\\).",
        "misconceptionId": "G4-TABLES:d6-D"
      }
    ],
    "backward": "Building up a two-digit number in equal jumps until a target total is reached, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d6-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That counts one group too many.",
        "remediation": "\\(24 × 9 = 216\\), so the answer is \\(9\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d6-C",
        "description": "Chose \\(90\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large or too small.",
        "remediation": "\\(24 × 9 = 216\\), so the answer is \\(9\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d6-D",
        "description": "Chose \\(11\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly at one step.",
        "remediation": "\\(24 × 9 = 216\\), so the answer is \\(9\\)."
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
        "feedback": "Chose \\(120\\). That counts one dozen too many or too few. \\(11\\) dozen is \\(11 × 12 = 132\\).",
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
        "feedback": "Chose \\(142\\). That writes one digit of the answer wrong, so it is out in one place. \\(11\\) dozen is \\(11 × 12 = 132\\).",
        "misconceptionId": "G4-DOZEN:d7-C"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). That adds \\(12\\) instead of multiplying by it. \\(11\\) dozen is \\(11 × 12 = 132\\).",
        "misconceptionId": "G4-OPSWAP:d7-D"
      }
    ],
    "backward": "Knowing that a dozen means twelve and counting in twelves, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOZEN:d7-A",
        "description": "Chose \\(120\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — That counts one dozen too many or too few.",
        "remediation": "\\(11\\) dozen is \\(11 × 12 = 132\\)."
      },
      {
        "misconceptionId": "G4-DOZEN:d7-C",
        "description": "Chose \\(142\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — That writes one digit of the answer wrong, so it is out in one place.",
        "remediation": "\\(11\\) dozen is \\(11 × 12 = 132\\)."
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
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 3, where the second step gave \\(540\\), but the answer written is \\(550\\).",
        "misconceptionId": "G4-STEP:d8-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct; the first mistake comes later, in Step 3, where the second step gave \\(540\\), but the answer written is \\(550\\).",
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
    "backward": "Reading the result of one line carefully and carrying it correctly into the next line, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d8-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 3, where the second step gave \\(540\\), but the answer written is \\(550\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d8-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct; the first mistake comes later, in Step 3, where the second step gave \\(540\\), but the answer written is \\(550\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
        "feedback": "Chose ₹ \\(203\\). That recalls one table fact wrongly in the first step. One costs ₹ \\(81 ÷ 3\\) = ₹ \\(27\\), so \\(7\\) cost \\(7\\) × ₹ \\(27\\) = ₹ \\(189\\).",
        "misconceptionId": "G4-TABLES:d9-D"
      }
    ],
    "backward": "Dividing a total price by the number of items to find the cost of one, from earlier years.",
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
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That recalls one table fact wrongly in the first step.",
        "remediation": "One costs ₹ \\(81 ÷ 3\\) = ₹ \\(27\\), so \\(7\\) cost \\(7\\) × ₹ \\(27\\) = ₹ \\(189\\)."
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
        "feedback": "Chose \"Work out \\(346 ÷ 7\\) and see whether it gives \\(7\\)\". That is the right kind of check, but it compares with the claimed answer instead of with the number you started from. Undo the multiplication with a division to test the claimed answer.",
        "misconceptionId": "G4-COMPARE:d10-D"
      }
    ],
    "backward": "Checking an addition by taking one part away to see whether the other part is left, from Ch2.",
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
        "rootCause": "Values Not Actually Compared — That is the right kind of check, but it compares with the claimed answer instead of with the number you started from.",
        "remediation": "Undo the multiplication with a division to test the claimed answer."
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
        "feedback": "Chose Step 2. Step 2 is not the first wrong step: the first mistake is already in Step 1, where \\(9 × 8\\) is \\(72\\), not \\(81\\).",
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
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 1, where \\(9 × 8\\) is \\(72\\), not \\(81\\).",
        "misconceptionId": "G4-STEP:d11-C"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: \\(9 × 8\\) is \\(72\\), not \\(81\\)."
      }
    ],
    "backward": "Carrying tens to the next column when a column total goes above nine, from Ch2.",
    "forward": "In Chapter 12 the column method is used inside problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d11-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is not the first wrong step: the first mistake is already in Step 1, where \\(9 × 8\\) is \\(72\\), not \\(81\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d11-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: \\(9 × 8\\) is \\(72\\), not \\(81\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d11-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 1, where \\(9 × 8\\) is \\(72\\), not \\(81\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
    "backward": "Writing a related multiplication fact to match a division as a fact family, from earlier years.",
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
    "backward": "Rounding to \\(70 × 3\\) to tell which of two answers is sensible, from Ch1.",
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
        "feedback": "Chose \\(272\\). That doubles where the second step trebles, or the reverse. \\(34 × 4 = 136\\), then × \\(3\\) gives \\(408\\).",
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
        "feedback": "Chose \\(405\\). That recalls the first multiplication wrongly. \\(34 × 4 = 136\\), then × \\(3\\) gives \\(408\\).",
        "misconceptionId": "G4-OTHER:d14-D"
      }
    ],
    "backward": "Multiplying by \\(4\\) through repeated doubling and then multiplying by \\(3\\) in easy steps, from earlier years.",
    "forward": "In Chapter 4 the factors you use here are listed for every number.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d14-B",
        "description": "Chose \\(272\\)",
        "rootCause": "Counting Pattern Step Misapplied — That doubles where the second step trebles, or the reverse.",
        "remediation": "\\(34 × 4 = 136\\), then × \\(3\\) gives \\(408\\)."
      },
      {
        "misconceptionId": "G4-FACTORS:d14-C",
        "description": "Chose \\(136\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — That multiplies by the first factor and stops, leaving the second step out.",
        "remediation": "\\(34 × 4 = 136\\), then × \\(3\\) gives \\(408\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d14-D",
        "description": "Chose \\(405\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That recalls the first multiplication wrongly.",
        "remediation": "\\(34 × 4 = 136\\), then × \\(3\\) gives \\(408\\)."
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
        "feedback": "Chose \\(84\\). That multiplies by one more or one fewer than the number of terms. \\(5\\) groups of \\(21\\) make \\(5 × 21 = 105\\).",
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
        "feedback": "Chose \\(115\\). That adds one of the equal numbers wrongly, so the total is out by a little. \\(5\\) groups of \\(21\\) make \\(5 × 21 = 105\\).",
        "misconceptionId": "G4-WRONGOP:d15-D"
      }
    ],
    "backward": "Adding five equal groups of \\(21\\) as repeated addition to see the link with multiplying, from earlier years.",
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
        "rootCause": "Wrong Operation Substituted — That multiplies by one more or one fewer than the number of terms.",
        "remediation": "\\(5\\) groups of \\(21\\) make \\(5 × 21 = 105\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d15-D",
        "description": "Chose \\(115\\)",
        "rootCause": "Wrong Operation Substituted — That adds one of the equal numbers wrongly, so the total is out by a little.",
        "remediation": "\\(5\\) groups of \\(21\\) make \\(5 × 21 = 105\\)."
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
        "feedback": "Chose \\(222\\). That adds where the second step takes away, or the reverse. \\(6 × 38 = 228\\), then + \\(6\\) gives \\(234\\).",
        "misconceptionId": "G4-STEPCOUNT:d16-B"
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
    "backward": "Adding a loose number to a three-digit total with carrying in columns, from Ch2.",
    "forward": "In Chapter 12 stories like this take three or four steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d16-A",
        "description": "Chose \\(228\\)",
        "rootCause": "Counting Pattern Step Misapplied — That does the first step and stops.",
        "remediation": "\\(6 × 38 = 228\\), then + \\(6\\) gives \\(234\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d16-B",
        "description": "Chose \\(222\\)",
        "rootCause": "Counting Pattern Step Misapplied — That adds where the second step takes away, or the reverse.",
        "remediation": "\\(6 × 38 = 228\\), then + \\(6\\) gives \\(234\\)."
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
        "feedback": "Chose ₹ \\(33\\). That writes one digit of the answer wrong, so it is out in one place. Undo in reverse: \\(105 − 12 = 93\\), then ÷ \\(3\\) gives \\(31\\).",
        "misconceptionId": "G4-INVERSE:d17-D"
      }
    ],
    "backward": "Taking away the added amount first because subtraction undoes addition on three-digit numbers, from Ch2.",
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
        "misconceptionId": "G4-INVERSE:d17-D",
        "description": "Chose ₹ \\(33\\)",
        "rootCause": "Inverse Operation Not Used to Check — That writes one digit of the answer wrong, so it is out in one place.",
        "remediation": "Undo in reverse: \\(105 − 12 = 93\\), then ÷ \\(3\\) gives \\(31\\)."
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
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 2, where the change takes the cost away: \\(200 − 190 = 10\\), it is not added.",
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
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 2, where the change takes the cost away: \\(200 − 190 = 10\\), it is not added.",
        "misconceptionId": "G4-STEP:d18-D"
      }
    ],
    "backward": "Finding change by subtracting the cost from the money paid with three-digit amounts, from Ch2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d18-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 2, where the change takes the cost away: \\(200 − 190 = 10\\), it is not added.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 2, where the change takes the cost away: \\(200 − 190 = 10\\), it is not added.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
        "feedback": "Chose \\(9\\). That gets the carry from the column to the right wrong. \\(56 × 9 = 504\\), so □ is \\(6\\) and △ is \\(4\\), and \\(6 + 4 = 10\\).",
        "misconceptionId": "G4-CARRY:d19-A"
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
    "backward": "Finding a missing digit by using the \\(9\\) times table on the ones digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d19-A",
        "description": "Chose \\(9\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That gets the carry from the column to the right wrong.",
        "remediation": "\\(56 × 9 = 504\\), so □ is \\(6\\) and △ is \\(4\\), and \\(6 + 4 = 10\\)."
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
    "question": "Two workings of \\(74 × 4\\) end at \\(296\\) and \\(286\\). Which one is right, and why?",
    "options": [
      {
        "text": "Neither working is right",
        "correct": false,
        "feedback": "Chose \"Neither working is right\". That throws out both workings when one of them is right. \\(74 × 4 = 296\\), so the first working is the right one and the other is \\(10\\) too little.",
        "misconceptionId": "G4-COUNTEREX:r1-A"
      },
      {
        "text": "The second working",
        "correct": false,
        "feedback": "Chose \"The second working\". That picks the working that has the mistake. \\(74 × 4 = 296\\), so the first working is the right one and the other is \\(10\\) too little.",
        "misconceptionId": "G4-COUNTEREX:r1-B"
      },
      {
        "text": "The first working, because it is the one written first",
        "correct": false,
        "feedback": "Chose \"The first working, because it is the one written first\". That picks the right working but gives a reason that is not true of it. \\(74 × 4 = 296\\), so the first working is the right one and the other is \\(10\\) too little.",
        "misconceptionId": "G4-OTHER:r1-C"
      },
      {
        "text": "The first working",
        "correct": true,
        "feedback": "Correct. \\(74 × 4 = 296\\), so the first working is the right one and the other is \\(10\\) too little."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging which of two complete workings is right.",
    "forward": "In Chapter 12 you will check longer workings the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:r1-A",
        "description": "Chose Neither working is right",
        "rootCause": "Claim Accepted Without Checking It — That throws out both workings when one of them is right.",
        "remediation": "\\(74 × 4 = 296\\), so the first working is the right one and the other is \\(10\\) too little."
      },
      {
        "misconceptionId": "G4-COUNTEREX:r1-B",
        "description": "Chose The second working",
        "rootCause": "Claim Accepted Without Checking It — That picks the working that has the mistake.",
        "remediation": "\\(74 × 4 = 296\\), so the first working is the right one and the other is \\(10\\) too little."
      },
      {
        "misconceptionId": "G4-OTHER:r1-C",
        "description": "Chose The first working, because it is the one written first",
        "rootCause": "Not Yet Grouped (Grade 4) — Because it is the one written first\".",
        "remediation": "That picks the right working but gives a reason that is not true of it. \\(74 × 4 = 296\\), so the first working is the right one and the other is \\(10\\) too little."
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
        "feedback": "Chose ₹ \\(175\\). That writes one digit of the product wrong, so the answer is out in one place. \\(3\\) × ₹ \\(45\\) = ₹ \\(135\\), and ₹ \\(300\\) − ₹ \\(135\\) = ₹ \\(165\\).",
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
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That writes one digit of the product wrong, so the answer is out in one place.",
        "remediation": "\\(3\\) × ₹ \\(45\\) = ₹ \\(135\\), and ₹ \\(300\\) − ₹ \\(135\\) = ₹ \\(165\\)."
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
    "question": "At speed: \\(9\\) dozen is how many? (A dozen is \\(12\\).)",
    "options": [
      {
        "text": "\\(108\\)",
        "correct": true,
        "feedback": "Correct. \\(9\\) dozen is \\(9 × 12 = 108\\)."
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). That counts a dozen as ten. \\(9\\) dozen is \\(9 × 12 = 108\\).",
        "misconceptionId": "G4-DOZEN:r3-B"
      },
      {
        "text": "\\(98\\)",
        "correct": false,
        "feedback": "Chose \\(98\\). That forgets to carry the ten from \\(9 × 2 = 18\\), so the tens digit is one short. \\(9\\) dozen is \\(9 × 12 = 108\\).",
        "misconceptionId": "G4-CARRY:r3-C"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). That adds \\(12\\) instead of multiplying by it. \\(9\\) dozen is \\(9 × 12 = 108\\).",
        "misconceptionId": "G4-OPSWAP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting in dozens.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOZEN:r3-B",
        "description": "Chose \\(90\\)",
        "rootCause": "Dozen Counted as Ten (Unit Conversion) — That counts a dozen as ten.",
        "remediation": "\\(9\\) dozen is \\(9 × 12 = 108\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r3-C",
        "description": "Chose \\(98\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That forgets to carry the ten from \\(9 × 2 = 18\\), so the tens digit is one short.",
        "remediation": "\\(9\\) dozen is \\(9 × 12 = 108\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r3-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(12\\) instead of multiplying by it.",
        "remediation": "\\(9\\) dozen is \\(9 × 12 = 108\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Arjun says \\(63 × 9 = 576\\). Pick the working that settles whether he is right.",
    "options": [
      {
        "text": "Work out \\(576 ÷ 9\\) and see whether it gives \\(63\\)",
        "correct": true,
        "feedback": "Correct. Undo the multiplication with a division to test the claimed answer."
      },
      {
        "text": "Round \\(63\\) to \\(60\\), work out \\(60 × 9\\) and see whether it is near \\(576\\)",
        "correct": false,
        "feedback": "Chose \"Round \\(63\\) to \\(60\\), work out \\(60 × 9\\) and see whether it is near \\(576\\)\". That is an estimate, and being near does not show that the exact answer is right. Undo the multiplication with a division to test the claimed answer.",
        "misconceptionId": "G4-ARITH:r4-B"
      },
      {
        "text": "Work out \\(576 × 9\\) and see whether it gives \\(63\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(576 × 9\\) and see whether it gives \\(63\\)\". That multiplies the claimed answer again instead of dividing it back. Undo the multiplication with a division to test the claimed answer.",
        "misconceptionId": "G4-OPSWAP:r4-C"
      },
      {
        "text": "Work out \\(63 × 9\\) again, more carefully",
        "correct": false,
        "feedback": "Chose \"Work out \\(63 × 9\\) again, more carefully\". That is a check that repeats the working instead of undoing it. Undo the multiplication with a division to test the claimed answer.",
        "misconceptionId": "G4-INVERSE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the check that settles an answer.",
    "forward": "In Chapter 12 checking the answer is the last step of every problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ARITH:r4-B",
        "description": "Chose Round \\(63\\) to \\(60\\), work out \\(60 × 9\\) and see whether it is near \\(576\\)",
        "rootCause": "Computation Error — Work out \\(60 × 9\\) and see whether it is near \\(576\\)\".",
        "remediation": "That is an estimate, and being near does not show that the exact answer is right. Undo the multiplication with a division to test the claimed answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:r4-C",
        "description": "Chose Work out \\(576 × 9\\) and see whether it gives \\(63\\)",
        "rootCause": "Wrong Operation Substituted — That multiplies the claimed answer again instead of dividing it back.",
        "remediation": "Undo the multiplication with a division to test the claimed answer."
      },
      {
        "misconceptionId": "G4-INVERSE:r4-D",
        "description": "Chose Work out \\(63 × 9\\) again, more carefully",
        "rootCause": "Inverse Operation Not Used to Check — More carefully\".",
        "remediation": "That is a check that repeats the working instead of undoing it. Undo the multiplication with a division to test the claimed answer."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Division",
    "question": "Zoya shares \\(144\\) stickers equally among \\(8\\) friends and says each friend gets \\(18\\). Pick the working that checks her answer.",
    "options": [
      {
        "text": "Work out \\(8 × 18\\) and compare with \\(8\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(8 × 18\\) and compare with \\(8\\)\". That multiplies back but compares with the number of friends instead of the starting number. \\(8 × 18 = 144\\), which matches the starting number.",
        "misconceptionId": "G4-COMPARE:r5-A"
      },
      {
        "text": "Work out \\(144 − 8\\) and compare with \\(18\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(144 − 8\\) and compare with \\(18\\)\". That takes the divisor away from the starting number instead of multiplying back. \\(8 × 18 = 144\\), which matches the starting number.",
        "misconceptionId": "G4-OPSWAP:r5-B"
      },
      {
        "text": "Work out \\(8 × 18\\) and compare with \\(144\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 18 = 144\\), which matches the starting number."
      },
      {
        "text": "Work out \\(8 × 18\\) and compare with \\(18\\)",
        "correct": false,
        "feedback": "Chose \"Work out \\(8 × 18\\) and compare with \\(18\\)\". That multiplies back but compares with the claimed answer itself, which can never settle anything. \\(8 × 18 = 144\\), which matches the starting number.",
        "misconceptionId": "G4-COMPARE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the multiplication that checks a division.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:r5-A",
        "description": "Chose Work out \\(8 × 18\\) and compare with \\(8\\)",
        "rootCause": "Values Not Actually Compared — That multiplies back but compares with the number of friends instead of the starting number.",
        "remediation": "\\(8 × 18 = 144\\), which matches the starting number."
      },
      {
        "misconceptionId": "G4-OPSWAP:r5-B",
        "description": "Chose Work out \\(144 − 8\\) and compare with \\(18\\)",
        "rootCause": "Wrong Operation Substituted — That takes the divisor away from the starting number instead of multiplying back.",
        "remediation": "\\(8 × 18 = 144\\), which matches the starting number."
      },
      {
        "misconceptionId": "G4-COMPARE:r5-D",
        "description": "Chose Work out \\(8 × 18\\) and compare with \\(18\\)",
        "rootCause": "Values Not Actually Compared — That multiplies back but compares with the claimed answer itself, which can never settle anything.",
        "remediation": "\\(8 × 18 = 144\\), which matches the starting number."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "A workbook shows \\(3\\)□ × \\(8 = 26\\)△. Find □ and △, then add them.",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That gives the digit of the product only and forgets to add the box. \\(33 × 8 = 264\\), so □ is \\(3\\) and △ is \\(4\\), and \\(3 + 4 = 7\\).",
        "misconceptionId": "G4-INCOMPLETE:r6-A"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(33 × 8 = 264\\), so □ is \\(3\\) and △ is \\(4\\), and \\(3 + 4 = 7\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That counts a carry of two where the column needs none, so the digit is two out. \\(33 × 8 = 264\\), so □ is \\(3\\) and △ is \\(4\\), and \\(3 + 4 = 7\\).",
        "misconceptionId": "G4-CARRY:r6-C"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That counts the carry as one where the column needs none, so the digit is one out. \\(33 × 8 = 264\\), so □ is \\(3\\) and △ is \\(4\\), and \\(3 + 4 = 7\\).",
        "misconceptionId": "G4-CARRY:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding hidden digits in a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r6-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That gives the digit of the product only and forgets to add the box.",
        "remediation": "\\(33 × 8 = 264\\), so □ is \\(3\\) and △ is \\(4\\), and \\(3 + 4 = 7\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r6-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts a carry of two where the column needs none, so the digit is two out.",
        "remediation": "\\(33 × 8 = 264\\), so □ is \\(3\\) and △ is \\(4\\), and \\(3 + 4 = 7\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r6-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the carry as one where the column needs none, so the digit is one out.",
        "remediation": "\\(33 × 8 = 264\\), so □ is \\(3\\) and △ is \\(4\\), and \\(3 + 4 = 7\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Facts and meaning",
    "question": "\\(45\\) chairs are set out in equal rows, with between \\(2\\) and \\(12\\) rows and between \\(2\\) and \\(12\\) chairs in each row. Which pair multiplies to \\(45\\)?",
    "options": [
      {
        "text": "\\(5\\) and \\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 9 = 45\\), and no other pair between \\(2\\) and \\(12\\) makes \\(45\\)."
      },
      {
        "text": "\\(6\\) and \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(10\\). That takes both numbers of the pair one step up, so the product is too big. \\(5 × 9 = 45\\), and no other pair between \\(2\\) and \\(12\\) makes \\(45\\).",
        "misconceptionId": "G4-STEPCOUNT:r7-B"
      },
      {
        "text": "\\(3\\) and \\(15\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) and \\(15\\). That makes \\(45\\) but one number is outside the range of \\(2\\) to \\(12\\). \\(5 × 9 = 45\\), and no other pair between \\(2\\) and \\(12\\) makes \\(45\\).",
        "misconceptionId": "G4-ORDER:r7-C"
      },
      {
        "text": "\\(5\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(8\\). That picks a pair one table row off, so the product is close but wrong. \\(5 × 9 = 45\\), and no other pair between \\(2\\) and \\(12\\) makes \\(45\\).",
        "misconceptionId": "G4-TABLES:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a pair of numbers that multiply to a given number.",
    "forward": "In Chapter 4 a pair like this is called a factor pair.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r7-B",
        "description": "Chose \\(6\\) and \\(10\\)",
        "rootCause": "Counting Pattern Step Misapplied — That takes both numbers of the pair one step up, so the product is too big.",
        "remediation": "\\(5 × 9 = 45\\), and no other pair between \\(2\\) and \\(12\\) makes \\(45\\)."
      },
      {
        "misconceptionId": "G4-ORDER:r7-C",
        "description": "Chose \\(3\\) and \\(15\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That makes \\(45\\) but one number is outside the range of \\(2\\) to \\(12\\).",
        "remediation": "\\(5 × 9 = 45\\), and no other pair between \\(2\\) and \\(12\\) makes \\(45\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r7-D",
        "description": "Chose \\(5\\) and \\(8\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — That picks a pair one table row off, so the product is close but wrong.",
        "remediation": "\\(5 × 9 = 45\\), and no other pair between \\(2\\) and \\(12\\) makes \\(45\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Strategies and estimating",
    "question": "Pick the quickest method for the exact product \\(59 × 7\\), and the reason why.",
    "options": [
      {
        "text": "Estimate by rounding \\(59\\) to \\(60\\), because an estimate is quick to find",
        "correct": false,
        "feedback": "Chose \"Estimate by rounding \\(59\\) to \\(60\\), because an estimate is quick to find\". That is an estimate where the exact answer is asked for. \\(60 × 7 = 420\\), and taking away one group of \\(7\\) gives \\(413\\).",
        "misconceptionId": "G4-ROUND:r8-A"
      },
      {
        "text": "Add \\(59\\) seven times, because adding is the simplest operation",
        "correct": false,
        "feedback": "Chose \"Add \\(59\\) seven times, because adding is the simplest operation\". That is a long method, not the quickest, when a round number is close by. \\(60 × 7 = 420\\), and taking away one group of \\(7\\) gives \\(413\\).",
        "misconceptionId": "G4-REPEAT:r8-B"
      },
      {
        "text": "Split into factors and multiply in easy steps, because every number breaks into small factors",
        "correct": false,
        "feedback": "Chose \"Split into factors and multiply in easy steps, because every number breaks into small factors\". That splits into factors on the claim that every number breaks into small factors, which is not so. \\(60 × 7 = 420\\), and taking away one group of \\(7\\) gives \\(413\\).",
        "misconceptionId": "G4-FACTORS:r8-C"
      },
      {
        "text": "Use the near multiple: multiply by \\(60\\) and take away one group of \\(7\\), because \\(59\\) is one less than \\(60\\)",
        "correct": true,
        "feedback": "Correct. \\(60 × 7 = 420\\), and taking away one group of \\(7\\) gives \\(413\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the quickest method for a product.",
    "forward": "In Chapter 12 choosing the method comes before every long calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r8-A",
        "description": "Chose Estimate by rounding \\(59\\) to \\(60\\), because an estimate is quick to find",
        "rootCause": "Rounding or Significant Figures Error — Because an estimate is quick to find\".",
        "remediation": "That is an estimate where the exact answer is asked for. \\(60 × 7 = 420\\), and taking away one group of \\(7\\) gives \\(413\\)."
      },
      {
        "misconceptionId": "G4-REPEAT:r8-B",
        "description": "Chose Add \\(59\\) seven times, because adding is the simplest operation",
        "rootCause": "Repeating Pattern Position Miscounted — Because adding is the simplest operation\".",
        "remediation": "That is a long method, not the quickest, when a round number is close by. \\(60 × 7 = 420\\), and taking away one group of \\(7\\) gives \\(413\\)."
      },
      {
        "misconceptionId": "G4-FACTORS:r8-C",
        "description": "Chose Split into factors and multiply in easy steps, because every number breaks into small factors",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Because every number breaks into small factors\".",
        "remediation": "That splits into factors on the claim that every number breaks into small factors, which is not so. \\(60 × 7 = 420\\), and taking away one group of \\(7\\) gives \\(413\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A classmate worked out the change for \\(9\\) pens at ₹ \\(18\\) each, paid with ₹ \\(200\\). Step 1: cost first, recorded as \\(9 × 15 = 135\\); Step 2: change next, recorded as \\(200 − 135 = 65\\); Step 3: result recorded: ₹ \\(65\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: each pen costs ₹ \\(18\\), not \\(15\\), so the cost is \\(9 × 18 = 162\\)."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". That checks only that each sum works (\\(9 × 15 = 135\\) and \\(200 − 135 = 65\\)) and not that the figures match the story. Step 1 is wrong: each pen costs ₹ \\(18\\), not \\(15\\), so the cost is \\(9 × 18 = 162\\).",
        "misconceptionId": "G4-INCOMPLETE:r9-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 correctly copies the result of Step 2; the first mistake comes earlier, in Step 1, where \\(15\\) is used instead of the price ₹ \\(18\\), so the cost is \\(9 × 18 = 162\\).",
        "misconceptionId": "G4-STEP:r9-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. That doubts a subtraction that works for the figures it was given, \\(200 − 135 = 65\\); the first mistake comes earlier, in Step 1, where \\(15\\) is used instead of the price ₹ \\(18\\), so the cost is \\(9 × 18 = 162\\).",
        "misconceptionId": "G4-STEP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked story.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r9-B",
        "description": "Chose There is no mistake",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That checks only that each sum works (\\(9 × 15 = 135\\) and \\(200 − 135 = 65\\)) and not that the figures match the story.",
        "remediation": "Step 1 is wrong: each pen costs ₹ \\(18\\), not \\(15\\), so the cost is \\(9 × 18 = 162\\)."
      },
      {
        "misconceptionId": "G4-STEP:r9-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 correctly copies the result of Step 2; the first mistake comes earlier, in Step 1, where \\(15\\) is used instead of the price ₹ \\(18\\), so the cost is \\(9 × 18 = 162\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r9-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — That doubts a subtraction that works for the figures it was given, \\(200 − 135 = 65\\); the first mistake comes earlier, in Step 1, where \\(15\\) is used instead of the price ₹ \\(18\\), so the cost is \\(9 × 18 = 162\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "The number of seats in a hall is multiplied by \\(4\\) and then \\(8\\) seats are taken away, leaving \\(92\\). How many seats were there at the start?",
    "options": [
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). That undoes the steps in story order, not reverse order. Undo in reverse: \\(92 + 8 = 100\\), then ÷ \\(4\\) gives \\(25\\).",
        "misconceptionId": "G4-INVERSE:r10-A"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). That takes away again where the step must be undone by adding. Undo in reverse: \\(92 + 8 = 100\\), then ÷ \\(4\\) gives \\(25\\).",
        "misconceptionId": "G4-STEPCOUNT:r10-B"
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). That undoes only the last step and stops. Undo in reverse: \\(92 + 8 = 100\\), then ÷ \\(4\\) gives \\(25\\).",
        "misconceptionId": "G4-INVERSE:r10-C"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. Undo in reverse: \\(92 + 8 = 100\\), then ÷ \\(4\\) gives \\(25\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a result through inverse steps.",
    "forward": "In Chapter 12 working backwards solves problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:r10-A",
        "description": "Chose \\(31\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes the steps in story order, not reverse order.",
        "remediation": "Undo in reverse: \\(92 + 8 = 100\\), then ÷ \\(4\\) gives \\(25\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r10-B",
        "description": "Chose \\(21\\)",
        "rootCause": "Counting Pattern Step Misapplied — That takes away again where the step must be undone by adding.",
        "remediation": "Undo in reverse: \\(92 + 8 = 100\\), then ÷ \\(4\\) gives \\(25\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:r10-C",
        "description": "Chose \\(100\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes only the last step and stops.",
        "remediation": "Undo in reverse: \\(92 + 8 = 100\\), then ÷ \\(4\\) gives \\(25\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Written multiplication",
    "question": "A factory packs \\(87\\) bolts in each of \\(64\\) boxes. How many bolts is that?",
    "options": [
      {
        "text": "\\(348\\)",
        "correct": false,
        "feedback": "Chose \\(348\\). That multiplies by the ones digit only. \\(87 × 4 = 348\\) and \\(87 × 60 = 5220\\); added, \\(5568\\).",
        "misconceptionId": "G4-SPLIT:r11-A"
      },
      {
        "text": "\\(5468\\)",
        "correct": false,
        "feedback": "Chose \\(5468\\). That gets the last addition of the two partial products wrong. \\(87 × 4 = 348\\) and \\(87 × 60 = 5220\\); added, \\(5568\\).",
        "misconceptionId": "G4-SPLIT:r11-B"
      },
      {
        "text": "\\(5568\\)",
        "correct": true,
        "feedback": "Correct. \\(87 × 4 = 348\\) and \\(87 × 60 = 5220\\); added, \\(5568\\)."
      },
      {
        "text": "\\(5220\\)",
        "correct": false,
        "feedback": "Chose \\(5220\\). That multiplies by the tens digit only. \\(87 × 4 = 348\\) and \\(87 × 60 = 5220\\); added, \\(5568\\).",
        "misconceptionId": "G4-INCOMPLETE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying two two-digit numbers by partial products.",
    "forward": "In Chapter 12 two-digit products appear inside longer problems.",
    "misconceptions": [
      {
        "misconceptionId": "G4-SPLIT:r11-A",
        "description": "Chose \\(348\\)",
        "rootCause": "Partial Product Missed or Misplaced — That multiplies by the ones digit only.",
        "remediation": "\\(87 × 4 = 348\\) and \\(87 × 60 = 5220\\); added, \\(5568\\)."
      },
      {
        "misconceptionId": "G4-SPLIT:r11-B",
        "description": "Chose \\(5468\\)",
        "rootCause": "Partial Product Missed or Misplaced — That gets the last addition of the two partial products wrong.",
        "remediation": "\\(87 × 4 = 348\\) and \\(87 × 60 = 5220\\); added, \\(5568\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r11-D",
        "description": "Chose \\(5220\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That multiplies by the tens digit only.",
        "remediation": "\\(87 × 4 = 348\\) and \\(87 × 60 = 5220\\); added, \\(5568\\)."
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
