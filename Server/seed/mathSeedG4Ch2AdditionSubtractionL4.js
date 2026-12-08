// Addition and Subtraction — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-addition-subtraction-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch2AdditionSubtractionL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-2-addition-subtraction";
const CHAPTER_NAME = "Addition and Subtraction";
const LEVEL = 4;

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
    "tier": "S",
    "question": "A stadium turnstile counter shows \\(8800\\), \\(8850\\), \\(8900\\), always going up by the same amount between readings. What will it show next?",
    "options": [
      {
        "text": "\\(8850\\)",
        "correct": false,
        "feedback": "Chose \\(8850\\). That goes the wrong way: the numbers are going up, so the next number is \\(8900 + 50 = 8950\\).",
        "misconceptionId": "G4-STEPCOUNT:w1-A"
      },
      {
        "text": "\\(8901\\)",
        "correct": false,
        "feedback": "Chose \\(8901\\). That adds \\(1\\), but the count goes up by \\(50\\) each time: \\(8900 + 50 = 8950\\).",
        "misconceptionId": "G4-STEPCOUNT:w1-B"
      },
      {
        "text": "\\(8950\\)",
        "correct": true,
        "feedback": "Correct. The numbers go up by \\(50\\) each time. \\(8900 + 50 = 8950\\)."
      },
      {
        "text": "\\(9000\\)",
        "correct": false,
        "feedback": "Chose \\(9000\\). That goes on two steps from \\(8900\\), but only one step is needed: \\(8900 + 50 = 8950\\).",
        "misconceptionId": "G4-STEPCOUNT:w1-D"
      }
    ],
    "retryHint": "Add one step to the start; check which place the step belongs to.",
    "backward": "Counting on and back in tens and hundreds, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:w1-A",
        "description": "Chose \\(8850\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes the wrong way: the numbers are going up, so the next number is \\(8900 + 50 = 8950\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w1-B",
        "description": "Chose \\(8901\\)",
        "rootCause": "Counting Pattern Step Misapplied — That adds \\(1\\), but the count goes up by \\(50\\) each time: \\(8900 + 50 = 8950\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w1-D",
        "description": "Chose \\(9000\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes on two steps from \\(8900\\), but only one step is needed: \\(8900 + 50 = 8950\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "tier": "S",
    "question": "The post office rounds a count of \\(3575\\) letters to the nearest ten for its records. What number goes in the records?",
    "options": [
      {
        "text": "\\(3500\\)",
        "correct": false,
        "feedback": "Chose \\(3500\\). That drops the last digits and always goes down. The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(3575\\) rounds to \\(3580\\).",
        "misconceptionId": "G4-ROUND:w2-A"
      },
      {
        "text": "\\(3580\\)",
        "correct": true,
        "feedback": "Correct. The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(3575\\) rounds to \\(3580\\)."
      },
      {
        "text": "\\(3575\\)",
        "correct": false,
        "feedback": "Chose \\(3575\\). That is the number itself; the question asks for it rounded. The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(3575\\) rounds to \\(3580\\).",
        "misconceptionId": "G4-WRONGQ:w2-C"
      },
      {
        "text": "\\(3570\\)",
        "correct": false,
        "feedback": "Chose \\(3570\\). That rounds a \\(5\\) down, but a \\(5\\) rounds up. The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(3575\\) rounds to \\(3580\\).",
        "misconceptionId": "G4-ROUND:w2-D"
      }
    ],
    "retryHint": "Look at the ones digit: \\(5\\) or more rounds up, less than \\(5\\) rounds down.",
    "backward": "Rounding to the nearest ten and hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w2-A",
        "description": "Chose \\(3500\\)",
        "rootCause": "Rounding or Significant Figures Error — That drops the last digits and always goes down.",
        "remediation": "The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(3575\\) rounds to \\(3580\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:w2-C",
        "description": "Chose \\(3575\\)",
        "rootCause": "Wrong Value Reported — That is the number itself; the question asks for it rounded.",
        "remediation": "The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(3575\\) rounds to \\(3580\\)."
      },
      {
        "misconceptionId": "G4-ROUND:w2-D",
        "description": "Chose \\(3570\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds a \\(5\\) down, but a \\(5\\) rounds up.",
        "remediation": "The digit in the ones place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(3575\\) rounds to \\(3580\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "tier": "S",
    "question": "A cinema hall sold \\(8481\\) tickets in one month and \\(5096\\) in the next. How many tickets were sold in the two months?",
    "options": [
      {
        "text": "\\(13\\,577\\)",
        "correct": true,
        "feedback": "Correct. \\(8481 + 5096 = 13\\,577\\)."
      },
      {
        "text": "\\(13\\,477\\)",
        "correct": false,
        "feedback": "Chose \\(13\\,477\\). That leaves out a carry from one column to the next. \\(8481 + 5096 = 13\\,577\\).",
        "misconceptionId": "G4-CARRY:w3-B"
      },
      {
        "text": "\\(3385\\)",
        "correct": false,
        "feedback": "Chose \\(3385\\). That works out the difference of the two numbers. Here they are added. \\(8481 + 5096 = 13\\,577\\).",
        "misconceptionId": "G4-ARITH:w3-C"
      },
      {
        "text": "\\(14\\,477\\)",
        "correct": false,
        "feedback": "Chose \\(14\\,477\\). That puts a carry in the wrong column, two places up instead of the next place. \\(8481 + 5096 = 13\\,577\\).",
        "misconceptionId": "G4-CARRY:w3-D"
      }
    ],
    "retryHint": "Add the ones first; if the total is \\(10\\) or more, write the ones and carry one ten.",
    "backward": "Adding and subtracting three-digit numbers with carrying and borrowing, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:w3-B",
        "description": "Chose \\(13\\,477\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry from one column to the next.",
        "remediation": "\\(8481 + 5096 = 13\\,577\\)."
      },
      {
        "misconceptionId": "G4-ARITH:w3-C",
        "description": "Chose \\(3385\\)",
        "rootCause": "Computation Error — That works out the difference of the two numbers.",
        "remediation": "Here they are added. \\(8481 + 5096 = 13\\,577\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w3-D",
        "description": "Chose \\(14\\,477\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That puts a carry in the wrong column, two places up instead of the next place.",
        "remediation": "\\(8481 + 5096 = 13\\,577\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "tier": "S",
    "question": "On a farm the harvest was \\(2428\\) kg of rice and \\(1692\\) kg of millet. How many kg is that in all?",
    "options": [
      {
        "text": "\\(4110\\)",
        "correct": false,
        "feedback": "Chose \\(4110\\). That misses a regroup in the sum. The story combines the amounts: \\(2428 + 1692 = 4120\\).",
        "misconceptionId": "G4-CARRY:w4-A"
      },
      {
        "text": "\\(736\\)",
        "correct": false,
        "feedback": "Chose \\(736\\). That subtracts. The story puts the amounts together, so they are added. The story combines the amounts: \\(2428 + 1692 = 4120\\).",
        "misconceptionId": "G4-WRONGOP:w4-B"
      },
      {
        "text": "\\(2428\\)",
        "correct": false,
        "feedback": "Chose \\(2428\\). That is only one of the amounts; both are needed. The story combines the amounts: \\(2428 + 1692 = 4120\\).",
        "misconceptionId": "G4-DOUBLE:w4-C"
      },
      {
        "text": "\\(4120\\)",
        "correct": true,
        "feedback": "Correct. The story puts the amounts together: \\(2428 + 1692 = 4120\\)."
      }
    ],
    "retryHint": "Combining groups means adding: line up the places and carry.",
    "backward": "Solving addition and subtraction story problems, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:w4-A",
        "description": "Chose \\(4110\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That misses a regroup in the sum.",
        "remediation": "The story combines the amounts: \\(2428 + 1692 = 4120\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w4-B",
        "description": "Chose \\(736\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts.",
        "remediation": "The story puts the amounts together, so they are added. The story combines the amounts: \\(2428 + 1692 = 4120\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:w4-C",
        "description": "Chose \\(2428\\)",
        "rootCause": "Number Counted Twice or Left Out — That is only one of the amounts; both are needed.",
        "remediation": "The story combines the amounts: \\(2428 + 1692 = 4120\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "tier": "S",
    "question": "A library holds \\(8471\\) books and receives \\(999\\) more in a donation. How many books does it hold now?",
    "options": [
      {
        "text": "\\(9370\\)",
        "correct": false,
        "feedback": "Chose \\(9370\\). That uses \\(900\\), the wrong near multiple. \\(999\\) is just under \\(1000\\). \\(8471 + 999 = 8471 + 1000 − 1 = 9470\\).",
        "misconceptionId": "G4-NEARMULT:w5-A"
      },
      {
        "text": "\\(9470\\)",
        "correct": true,
        "feedback": "Correct. \\(999\\) is \\(1\\) less than \\(1000\\). \\(8471 + 1000 = 9471\\), then take away \\(1\\): \\(9470\\)."
      },
      {
        "text": "\\(9471\\)",
        "correct": false,
        "feedback": "Chose \\(9471\\). That uses \\(1000\\) and forgets to adjust for the \\(1\\). \\(8471 + 999 = 8471 + 1000 − 1 = 9470\\).",
        "misconceptionId": "G4-NEARMULT:w5-C"
      },
      {
        "text": "\\(9460\\)",
        "correct": false,
        "feedback": "Chose \\(9460\\). Left out the carry from the ones in the tens column: \\(7 + 9 = 16\\) instead of \\(7 + 9 + 1 = 17\\), giving \\(9460\\). With the carry, \\(8471 + 999 = 9470\\).",
        "misconceptionId": "G4-CARRY:w5-D"
      }
    ],
    "retryHint": "Add the nearest multiple of ten or hundred, then take away the extra that you added.",
    "backward": "Adding and taking away tens and hundreds, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEARMULT:w5-A",
        "description": "Chose \\(9370\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That uses \\(900\\), the wrong near multiple.",
        "remediation": "\\(999\\) is just under \\(1000\\). \\(8471 + 999 = 8471 + 1000 − 1 = 9470\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:w5-C",
        "description": "Chose \\(9471\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That uses \\(1000\\) and forgets to adjust for the \\(1\\).",
        "remediation": "\\(8471 + 999 = 8471 + 1000 − 1 = 9470\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w5-D",
        "description": "Chose \\(9460\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Left out the carry from the ones in the tens column: \\(7 + 9 = 16\\) instead of \\(7 + 9 + 1 = 17\\), giving \\(9460\\).",
        "remediation": "With the carry, \\(8471 + 999 = 9470\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "S",
    "question": "A learner checks four sentences about subtracting a number just under a multiple of ten or a hundred. Which sentence is true?",
    "options": [
      {
        "text": "\\(5377 − 398 = 4989\\)",
        "correct": false,
        "feedback": "Chose \\(5377 − 398 = 4989\\). Borrowed for the ones but did not reduce the tens: \\(17 − 9 = 8\\) in the tens instead of \\(16 − 9 = 7\\), giving \\(4989\\). The true sentence is \\(5377 − 398 = 4979\\).",
        "misconceptionId": "G4-BORROW:w6-A"
      },
      {
        "text": "\\(5377 − 398 = 4979\\)",
        "correct": true,
        "feedback": "Correct. The true sentence is \\(5377 − 398 = 4979\\)."
      },
      {
        "text": "\\(5377 − 398 = 4799\\)",
        "correct": false,
        "feedback": "Chose \\(5377 − 398 = 4799\\). Swapped the hundreds and tens digits when writing the answer down, so \\(4979\\) was set down as \\(4799\\). The true sentence is \\(5377 − 398 = 4979\\).",
        "misconceptionId": "G4-DIGITORDER:w6-C"
      },
      {
        "text": "\\(5377 − 398 = 5775\\)",
        "correct": false,
        "feedback": "Chose \\(5377 − 398 = 5775\\). That uses the opposite operation to the one in the sentence. The true sentence is \\(5377 − 398 = 4979\\).",
        "misconceptionId": "G4-WRONGOP:w6-D"
      }
    ],
    "retryHint": "Work out each side of the sentence; a true sentence has the same value on both sides.",
    "backward": "Adding and subtracting in more than one step, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:w6-A",
        "description": "Chose \\(5377 − 398 = 4989\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed for the ones but did not reduce the tens: \\(17 − 9 = 8\\) in the tens instead of \\(16 − 9 = 7\\), giving \\(4989\\).",
        "remediation": "The true sentence is \\(5377 − 398 = 4979\\)."
      },
      {
        "misconceptionId": "G4-DIGITORDER:w6-C",
        "description": "Chose \\(5377 − 398 = 4799\\)",
        "rootCause": "Digits Arranged in the Wrong Order — Swapped the hundreds and tens digits when writing the answer down, so \\(4979\\) was set down as \\(4799\\).",
        "remediation": "The true sentence is \\(5377 − 398 = 4979\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w6-D",
        "description": "Chose \\(5377 − 398 = 5775\\)",
        "rootCause": "Wrong Operation Substituted — That uses the opposite operation to the one in the sentence.",
        "remediation": "The true sentence is \\(5377 − 398 = 4979\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "tier": "S",
    "question": "A countdown clock at a quiz competition shows \\(5100\\), \\(5050\\), \\(5000\\), falling by the same amount each time. What will it show next?",
    "options": [
      {
        "text": "\\(5000\\)",
        "correct": false,
        "feedback": "Chose \\(5000\\). That is the last number shown. The next number is one step on: \\(5000 − 50 = 4950\\).",
        "misconceptionId": "G4-STEPCOUNT:w7-A"
      },
      {
        "text": "\\(5050\\)",
        "correct": false,
        "feedback": "Chose \\(5050\\). That changes one digit and does not carry across the hundred or thousand. \\(5000 − 50 = 4950\\), so the digit to its left changes too.",
        "misconceptionId": "G4-CARRY:w7-B"
      },
      {
        "text": "\\(4999\\)",
        "correct": false,
        "feedback": "Chose \\(4999\\). That takes away \\(1\\), but the count goes down by \\(50\\) each time: \\(5000 − 50 = 4950\\).",
        "misconceptionId": "G4-STEPCOUNT:w7-C"
      },
      {
        "text": "\\(4950\\)",
        "correct": true,
        "feedback": "Correct. The numbers go down by \\(50\\) each time. \\(5000 − 50 = 4950\\)."
      }
    ],
    "retryHint": "Take one step off the start; if you cross a hundred or a thousand, the digit to the left changes.",
    "backward": "Counting on and back in tens and hundreds, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:w7-A",
        "description": "Chose \\(5000\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is the last number shown.",
        "remediation": "The next number is one step on: \\(5000 − 50 = 4950\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w7-B",
        "description": "Chose \\(5050\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That changes one digit and does not carry across the hundred or thousand.",
        "remediation": "\\(5000 − 50 = 4950\\), so the digit to its left changes too."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w7-C",
        "description": "Chose \\(4999\\)",
        "rootCause": "Counting Pattern Step Misapplied — That takes away \\(1\\), but the count goes down by \\(50\\) each time: \\(5000 − 50 = 4950\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "tier": "S",
    "question": "A farm harvest of \\(8654\\) kg is written in the report to the nearest hundred. What number is written?",
    "options": [
      {
        "text": "\\(87\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(87\\,000\\). Wrote \\(87\\) hundreds as \\(87\\) followed by three noughts, giving \\(87\\,000\\) instead of \\(8700\\). The tens digit decides, and \\(5\\) is \\(5\\) or more, so \\(8654\\) rounds to \\(8700\\).",
        "misconceptionId": "G4-PLACEVALUE:w8-A"
      },
      {
        "text": "\\(8650\\)",
        "correct": false,
        "feedback": "Chose \\(8650\\). That rounds to the nearest ten, not the nearest hundred. The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(8654\\) rounds to \\(8700\\).",
        "misconceptionId": "G4-ROUND:w8-B"
      },
      {
        "text": "\\(8600\\)",
        "correct": false,
        "feedback": "Chose \\(8600\\). That rounds a \\(5\\) down, but a \\(5\\) rounds up. The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(8654\\) rounds to \\(8700\\).",
        "misconceptionId": "G4-ROUND:w8-C"
      },
      {
        "text": "\\(8700\\)",
        "correct": true,
        "feedback": "Correct. The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(8654\\) rounds to \\(8700\\)."
      }
    ],
    "retryHint": "Look at the tens digit: \\(5\\) or more rounds up to the next hundred, less than \\(5\\) stays on the hundred below.",
    "backward": "Rounding to the nearest ten and hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w8-A",
        "description": "Chose \\(87\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — Wrote \\(87\\) hundreds as \\(87\\) followed by three noughts, giving \\(87\\,000\\) instead of \\(8700\\).",
        "remediation": "The tens digit decides, and \\(5\\) is \\(5\\) or more, so \\(8654\\) rounds to \\(8700\\)."
      },
      {
        "misconceptionId": "G4-ROUND:w8-B",
        "description": "Chose \\(8650\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds to the nearest ten, not the nearest hundred.",
        "remediation": "The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(8654\\) rounds to \\(8700\\)."
      },
      {
        "misconceptionId": "G4-ROUND:w8-C",
        "description": "Chose \\(8600\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds a \\(5\\) down, but a \\(5\\) rounds up.",
        "remediation": "The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(8654\\) rounds to \\(8700\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "tier": "S",
    "question": "The road to the next town is \\(6004\\) metres long and Meera has walked \\(127\\) metres. How many metres are left to walk?",
    "options": [
      {
        "text": "\\(5887\\)",
        "correct": false,
        "feedback": "Chose \\(5887\\). That borrows but does not reduce the digit next to it. \\(6004 − 127 = 5877\\).",
        "misconceptionId": "G4-BORROW:d1-A"
      },
      {
        "text": "\\(6123\\)",
        "correct": false,
        "feedback": "Chose \\(6123\\). That takes the smaller digit from the larger in each column, so no borrowing is done. \\(6004 − 127 = 5877\\).",
        "misconceptionId": "G4-BORROW:d1-B"
      },
      {
        "text": "\\(5877\\)",
        "correct": true,
        "feedback": "Correct. \\(6004 − 127 = 5877\\)."
      },
      {
        "text": "\\(6131\\)",
        "correct": false,
        "feedback": "Chose \\(6131\\). That adds the two numbers. Here one is taken away from the other. \\(6004 − 127 = 5877\\).",
        "misconceptionId": "G4-WRONGOP:d1-D"
      }
    ],
    "backward": "Adding and subtracting three-digit numbers with carrying and borrowing, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:d1-A",
        "description": "Chose \\(5887\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the digit next to it.",
        "remediation": "\\(6004 − 127 = 5877\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d1-B",
        "description": "Chose \\(6123\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in each column, so no borrowing is done.",
        "remediation": "\\(6004 − 127 = 5877\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d1-D",
        "description": "Chose \\(6131\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "Here one is taken away from the other. \\(6004 − 127 = 5877\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "tier": "C",
    "question": "A water tank holds \\(2142\\) litres at the end of the day. During the day it used \\(269\\) litres, used \\(287\\) litres, used \\(169\\) litres and received \\(865\\) litres. How many litres were in the tank at the start of the day?",
    "options": [
      {
        "text": "\\(3732\\)",
        "correct": false,
        "feedback": "Chose \\(3732\\). That treats a gain as a loss when undoing it. Undo each change from the end: \\(2142 + 269 + 287 + 169 − 865 = 2002\\).",
        "misconceptionId": "G4-INVERSE:d2-A"
      },
      {
        "text": "\\(2282\\)",
        "correct": false,
        "feedback": "Chose \\(2282\\). That applies the changes forward from the end, but the start is found by undoing them. Undo each change from the end: \\(2142 + 269 + 287 + 169 − 865 = 2002\\).",
        "misconceptionId": "G4-INVERSE:d2-B"
      },
      {
        "text": "\\(2002\\)",
        "correct": true,
        "feedback": "Correct. Undo each change from the end: \\(2142 + 269 + 287 + 169 − 865 = 2002\\)."
      },
      {
        "text": "\\(1464\\)",
        "correct": false,
        "feedback": "Chose \\(1464\\). That undoes the first change with the same operation instead of the inverse. Undo each change from the end: \\(2142 + 269 + 287 + 169 − 865 = 2002\\).",
        "misconceptionId": "G4-INVERSE:d2-D"
      }
    ],
    "backward": "Solving addition and subtraction story problems, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:d2-A",
        "description": "Chose \\(3732\\)",
        "rootCause": "Inverse Operation Not Used to Check — That treats a gain as a loss when undoing it.",
        "remediation": "Undo each change from the end: \\(2142 + 269 + 287 + 169 − 865 = 2002\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d2-B",
        "description": "Chose \\(2282\\)",
        "rootCause": "Inverse Operation Not Used to Check — That applies the changes forward from the end, but the start is found by undoing them.",
        "remediation": "Undo each change from the end: \\(2142 + 269 + 287 + 169 − 865 = 2002\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d2-D",
        "description": "Chose \\(1464\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes the first change with the same operation instead of the inverse.",
        "remediation": "Undo each change from the end: \\(2142 + 269 + 287 + 169 − 865 = 2002\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "tier": "S",
    "question": "The two shifts of a factory made \\(2697\\) and \\(8639\\) bolts. How many bolts did the factory make?",
    "options": [
      {
        "text": "\\(11\\,426\\)",
        "correct": false,
        "feedback": "Chose \\(11\\,426\\). That puts a carry in the wrong column, two places up instead of the next place. \\(2697 + 8639 = 11\\,336\\).",
        "misconceptionId": "G4-CARRY:d3-A"
      },
      {
        "text": "\\(11\\,336\\)",
        "correct": true,
        "feedback": "Correct. \\(2697 + 8639 = 11\\,336\\)."
      },
      {
        "text": "\\(89\\,087\\)",
        "correct": false,
        "feedback": "Chose \\(89\\,087\\). That does not line up the places: the ones of the smaller number must sit under the ones of the larger. \\(2697 + 8639 = 11\\,336\\).",
        "misconceptionId": "G4-PLACEVALUE:d3-C"
      },
      {
        "text": "\\(11\\,346\\)",
        "correct": false,
        "feedback": "Chose \\(11\\,346\\). That counts the same carry two times. \\(2697 + 8639 = 11\\,336\\).",
        "misconceptionId": "G4-CARRY:d3-D"
      }
    ],
    "backward": "Adding and subtracting three-digit numbers with carrying and borrowing, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d3-A",
        "description": "Chose \\(11\\,426\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That puts a carry in the wrong column, two places up instead of the next place.",
        "remediation": "\\(2697 + 8639 = 11\\,336\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d3-C",
        "description": "Chose \\(89\\,087\\)",
        "rootCause": "Place Value Confused (Digit Value) — That does not line up the places: the ones of the smaller number must sit under the ones of the larger.",
        "remediation": "\\(2697 + 8639 = 11\\,336\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d3-D",
        "description": "Chose \\(11\\,346\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the same carry two times.",
        "remediation": "\\(2697 + 8639 = 11\\,336\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "tier": "C",
    "question": "Two columns of a table list the first week as \\(492\\), \\(697\\), \\(127\\), \\(588\\) and the second week as \\(780\\), \\(878\\), \\(286\\), \\(203\\). Which total of all eight rows is reasonable?",
    "options": [
      {
        "text": "\\(4051\\)",
        "correct": true,
        "feedback": "Correct. Rounding each row to the nearest hundred gives about \\(4100\\). The exact total is \\(4051\\)."
      },
      {
        "text": "\\(1904\\)",
        "correct": false,
        "feedback": "Chose \\(1904\\). That uses only some of the rows. Rounding each row gives about \\(4100\\), and the total is \\(4051\\).",
        "misconceptionId": "G4-DOUBLE:d4-B"
      },
      {
        "text": "\\(8102\\)",
        "correct": false,
        "feedback": "Chose \\(8102\\). Added every row a second time: \\(4051 + 4051 = 8102\\). Each row is counted once, so the total is \\(4051\\).",
        "misconceptionId": "G4-DOUBLE:d4-C"
      },
      {
        "text": "\\(405\\)",
        "correct": false,
        "feedback": "Chose \\(405\\). Wrote the total one place too small, leaving the ones digit off, so \\(4051\\) was set down as \\(405\\).",
        "misconceptionId": "G4-PLACEVALUE:d4-D"
      }
    ],
    "backward": "Rounding to the nearest ten and hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d4-B",
        "description": "Chose \\(1904\\)",
        "rootCause": "Number Counted Twice or Left Out — That uses only some of the rows.",
        "remediation": "Rounding each row gives about \\(4100\\), and the total is \\(4051\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d4-C",
        "description": "Chose \\(8102\\)",
        "rootCause": "Number Counted Twice or Left Out — Added every row a second time: \\(4051 + 4051 = 8102\\).",
        "remediation": "Each row is counted once, so the total is \\(4051\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d4-D",
        "description": "Chose \\(405\\)",
        "rootCause": "Place Value Confused (Digit Value) — Wrote the total one place too small, leaving the ones digit off, so \\(4051\\) was set down as \\(405\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "tier": "H",
    "question": "Starting from \\(5418\\), add \\(299\\), take away \\(198\\) and then add \\(999\\). Which number is the result? Adjust near multiples to work it out quickly.",
    "options": [
      {
        "text": "\\(6517\\)",
        "correct": false,
        "feedback": "Chose \\(6517\\). That applies the first adjustment twice. \\(5418 + 299 − 198 + 999 = 6518\\).",
        "misconceptionId": "G4-NEARMULT:d5-A"
      },
      {
        "text": "\\(6518\\)",
        "correct": true,
        "feedback": "Correct. Work through each step with its near multiple and adjust: \\(5418 + 299 − 198 + 999 = 6518\\)."
      },
      {
        "text": "\\(6418\\)",
        "correct": false,
        "feedback": "Chose \\(6418\\). That uses the wrong near multiple in the first step. \\(5418 + 299 − 198 + 999 = 6518\\).",
        "misconceptionId": "G4-NEARMULT:d5-C"
      },
      {
        "text": "\\(6509\\)",
        "correct": false,
        "feedback": "Chose \\(6509\\). Took away \\(10\\) instead of \\(1\\) after rounding \\(299\\) to \\(300\\): \\(5418 + 300 − 10 = 5708\\), then \\(5708 − 198 + 999 = 6509\\). The true total is \\(6518\\).",
        "misconceptionId": "G4-ROUND:d5-D"
      }
    ],
    "backward": "Adding and taking away tens and hundreds, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEARMULT:d5-A",
        "description": "Chose \\(6517\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That applies the first adjustment twice.",
        "remediation": "\\(5418 + 299 − 198 + 999 = 6518\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d5-C",
        "description": "Chose \\(6418\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That uses the wrong near multiple in the first step.",
        "remediation": "\\(5418 + 299 − 198 + 999 = 6518\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d5-D",
        "description": "Chose \\(6509\\)",
        "rootCause": "Rounding or Significant Figures Error — Took away \\(10\\) instead of \\(1\\) after rounding \\(299\\) to \\(300\\): \\(5418 + 300 − 10 = 5708\\), then \\(5708 − 198 + 999 = 6509\\).",
        "remediation": "The true total is \\(6518\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "tier": "C",
    "question": "A water tank shows \\(2900\\) litres. It is filled \\(4\\) times, \\(100\\) litres each time, and then \\(3\\) times \\(10\\) litres is let out. How many litres does it show now?",
    "options": [
      {
        "text": "\\(3270\\)",
        "correct": true,
        "feedback": "Correct. On: \\(4 × 100 = 400\\); back: \\(3 × 10 = 30\\). \\(2900 + 400 − 30 = 3270\\)."
      },
      {
        "text": "\\(2270\\)",
        "correct": false,
        "feedback": "Chose \\(2270\\). That does not carry when the count goes across the thousand. \\(2900 + 400 = 3300\\), then − \\(30 = 3270\\).",
        "misconceptionId": "G4-CARRY:d6-B"
      },
      {
        "text": "\\(3370\\)",
        "correct": false,
        "feedback": "Chose \\(3370\\). That counts on one step too many. It is \\(4\\) steps on: \\(2900 + 400 − 30 = 3270\\).",
        "misconceptionId": "G4-STEPCOUNT:d6-C"
      },
      {
        "text": "\\(2530\\)",
        "correct": false,
        "feedback": "Chose \\(2530\\). That swaps the directions: it counts back where the count goes on, and on where the count goes back. On goes up and back goes down: \\(2900 + 400 − 30 = 3270\\).",
        "misconceptionId": "G4-STEPCOUNT:d6-D"
      }
    ],
    "backward": "Counting on and back in tens and hundreds, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d6-B",
        "description": "Chose \\(2270\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That does not carry when the count goes across the thousand.",
        "remediation": "\\(2900 + 400 = 3300\\), then − \\(30 = 3270\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d6-C",
        "description": "Chose \\(3370\\)",
        "rootCause": "Counting Pattern Step Misapplied — That counts on one step too many.",
        "remediation": "It is \\(4\\) steps on: \\(2900 + 400 − 30 = 3270\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d6-D",
        "description": "Chose \\(2530\\)",
        "rootCause": "Counting Pattern Step Misapplied — That swaps the directions: it counts back where the count goes on, and on where the count goes back.",
        "remediation": "On goes up and back goes down: \\(2900 + 400 − 30 = 3270\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "T",
    "question": "A learner must work out \\(8001 − 2998\\), where both numbers are near multiples. Which method is best, and why?",
    "options": [
      {
        "text": "Round both numbers to near multiples and adjust, because it is the first method that was taught",
        "correct": false,
        "feedback": "Chose \"Round both numbers to near multiples and adjust, because it is the first method that was taught\". That picks the right method but gives a reason that does not fit these numbers. The quickest method here is: Round both numbers to near multiples and adjust, because both are close to a thousand.",
        "misconceptionId": "G4-PAIRS:d7-A"
      },
      {
        "text": "Round both numbers to near multiples and adjust, because both are close to a thousand",
        "correct": true,
        "feedback": "Correct. The quickest method here is: Round both numbers to near multiples and adjust, because both are close to a thousand."
      },
      {
        "text": "Count up from the smaller number, because counting up only needs addition",
        "correct": false,
        "feedback": "Chose \"Count up from the smaller number, because counting up only needs addition\". Counting up is quick only when the numbers are close together. The quickest method here is: Round both numbers to near multiples and adjust, because both are close to a thousand.",
        "misconceptionId": "G4-COUNT:d7-C"
      },
      {
        "text": "Subtract a near multiple and adjust, because it is always the shortest way",
        "correct": false,
        "feedback": "Chose \"Subtract a near multiple and adjust, because it is always the shortest way\". Claims a rule that is not always true: a near multiple does help here, but it is the word always that is wrong. The quickest way here is to round both numbers to near multiples and adjust, because both are close to a thousand.",
        "misconceptionId": "G4-NEARMULT:d7-D"
      }
    ],
    "backward": "Adding and subtracting in more than one step, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d7-A",
        "description": "Chose Round both numbers to near multiples and adjust, because it is the first method that was taught",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Because it is the first method that was taught\".",
        "remediation": "That picks the right method but gives a reason that does not fit these numbers. The quickest method here is: Round both numbers to near multiples and adjust, because both are close to a thousand."
      },
      {
        "misconceptionId": "G4-COUNT:d7-C",
        "description": "Chose Count up from the smaller number, because counting up only needs addition",
        "rootCause": "Counting Off-By-One — Because counting up only needs addition\".",
        "remediation": "Counting up is quick only when the numbers are close together. The quickest method here is: Round both numbers to near multiples and adjust, because both are close to a thousand."
      },
      {
        "misconceptionId": "G4-NEARMULT:d7-D",
        "description": "Chose Subtract a near multiple and adjust, because it is always the shortest way",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — Because it is always the shortest way\".",
        "remediation": "Claims a rule that is not always true: a near multiple does help here, but it is the word always that is wrong. The quickest way here is to round both numbers to near multiples and adjust, because both are close to a thousand."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "tier": "C",
    "question": "A five-row table shows fees collected, in rupees. First week: \\(351\\), \\(237\\), \\(323\\), \\(402\\), \\(505\\). Second week: \\(335\\), \\(138\\), \\(341\\), \\(651\\), \\(121\\). By how much do the two column totals differ?",
    "options": [
      {
        "text": "\\(583\\)",
        "correct": false,
        "feedback": "Chose \\(583\\). That counts a row twice in one column. The two weekly totals are \\(1818\\) and \\(1586\\). \\(1818 − 1586 = 232\\).",
        "misconceptionId": "G4-DOUBLE:d8-A"
      },
      {
        "text": "\\(1818\\)",
        "correct": false,
        "feedback": "Chose \\(1818\\). That is the bigger column total, not how many more. The two weekly totals are \\(1818\\) and \\(1586\\). \\(1818 − 1586 = 232\\).",
        "misconceptionId": "G4-COMPARE:d8-B"
      },
      {
        "text": "\\(232\\)",
        "correct": true,
        "feedback": "Correct. The two weekly totals are \\(1818\\) and \\(1586\\). \\(1818 − 1586 = 232\\)."
      },
      {
        "text": "\\(1586\\)",
        "correct": false,
        "feedback": "Chose \\(1586\\). That is the total of one column only. The two weekly totals are \\(1818\\) and \\(1586\\). \\(1818 − 1586 = 232\\).",
        "misconceptionId": "G4-DOUBLE:d8-D"
      }
    ],
    "backward": "Solving addition and subtraction story problems, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d8-A",
        "description": "Chose \\(583\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts a row twice in one column.",
        "remediation": "The two weekly totals are \\(1818\\) and \\(1586\\). \\(1818 − 1586 = 232\\)."
      },
      {
        "misconceptionId": "G4-COMPARE:d8-B",
        "description": "Chose \\(1818\\)",
        "rootCause": "Values Not Actually Compared — That is the bigger column total, not how many more.",
        "remediation": "The two weekly totals are \\(1818\\) and \\(1586\\). \\(1818 − 1586 = 232\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d8-D",
        "description": "Chose \\(1586\\)",
        "rootCause": "Number Counted Twice or Left Out — That is the total of one column only.",
        "remediation": "The two weekly totals are \\(1818\\) and \\(1586\\). \\(1818 − 1586 = 232\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "C",
    "question": "A number goes through these changes: add \\(99\\), take away \\(297\\), take away \\(398\\) and add \\(198\\). The result is \\(1886\\). What was the number at the start?",
    "options": [
      {
        "text": "\\(2878\\)",
        "correct": false,
        "feedback": "Chose \\(2878\\). That treats a gain as a loss when undoing it. Undo each change from the end: \\(1886 − 99 + 297 + 398 − 198 = 2284\\).",
        "misconceptionId": "G4-INVERSE:d9-A"
      },
      {
        "text": "\\(1488\\)",
        "correct": false,
        "feedback": "Chose \\(1488\\). That applies the changes forward from the end, but the start is found by undoing them. Undo each change from the end: \\(1886 − 99 + 297 + 398 − 198 = 2284\\).",
        "misconceptionId": "G4-INVERSE:d9-B"
      },
      {
        "text": "\\(2284\\)",
        "correct": true,
        "feedback": "Correct. Undo each change from the end: \\(1886 − 99 + 297 + 398 − 198 = 2284\\)."
      },
      {
        "text": "\\(2482\\)",
        "correct": false,
        "feedback": "Chose \\(2482\\). That undoes the first change with the same operation instead of the inverse. Undo each change from the end: \\(1886 − 99 + 297 + 398 − 198 = 2284\\).",
        "misconceptionId": "G4-INVERSE:d9-D"
      }
    ],
    "backward": "Finding a missing number in a sentence, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:d9-A",
        "description": "Chose \\(2878\\)",
        "rootCause": "Inverse Operation Not Used to Check — That treats a gain as a loss when undoing it.",
        "remediation": "Undo each change from the end: \\(1886 − 99 + 297 + 398 − 198 = 2284\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d9-B",
        "description": "Chose \\(1488\\)",
        "rootCause": "Inverse Operation Not Used to Check — That applies the changes forward from the end, but the start is found by undoing them.",
        "remediation": "Undo each change from the end: \\(1886 − 99 + 297 + 398 − 198 = 2284\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d9-D",
        "description": "Chose \\(2482\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes the first change with the same operation instead of the inverse.",
        "remediation": "Undo each change from the end: \\(1886 − 99 + 297 + 398 − 198 = 2284\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "tier": "T",
    "question": "A scorer wants to add these scores in pairs: \\(29\\), \\(47\\), \\(71\\), \\(53\\), \\(64\\), \\(36\\), \\(52\\), \\(48\\). Which pairing makes the total easiest?",
    "options": [
      {
        "text": "\\(29 + 71\\), \\(52 + 48\\), \\(53 + 47\\), \\(64 + 36\\)",
        "correct": true,
        "feedback": "Correct. Every pair makes \\(100\\): \\(29 + 71\\), \\(52 + 48\\), \\(53 + 47\\), \\(64 + 36\\). The total is \\(400\\)."
      },
      {
        "text": "\\(29 + 64\\), \\(36 + 53\\), \\(47 + 52\\), \\(48 + 71\\)",
        "correct": false,
        "feedback": "Chose \\(29 + 64\\), \\(36 + 53\\), \\(47 + 52\\), \\(48 + 71\\). That pairs the numbers so that no pair makes \\(100\\), so none of the pairs is easy to add. The easiest pairs are the ones that make \\(100\\): \\(29 + 71\\), \\(52 + 48\\), \\(53 + 47\\), \\(64 + 36\\).",
        "misconceptionId": "G4-PAIRS:d10-B"
      },
      {
        "text": "\\(29 + 48\\), \\(52 + 71\\), \\(53 + 47\\), \\(64 + 36\\)",
        "correct": false,
        "feedback": "Chose \\(29 + 48\\), \\(52 + 71\\), \\(53 + 47\\), \\(64 + 36\\). That has some pairs that do not make \\(100\\), so not every pair is easy to add. The easiest pairs are the ones that make \\(100\\): \\(29 + 71\\), \\(52 + 48\\), \\(53 + 47\\), \\(64 + 36\\).",
        "misconceptionId": "G4-PAIRS:d10-C"
      },
      {
        "text": "\\(71 + 64\\), \\(53 + 52\\), \\(48 + 47\\), \\(36 + 29\\)",
        "correct": false,
        "feedback": "Chose \\(71 + 64\\), \\(53 + 52\\), \\(48 + 47\\), \\(36 + 29\\). That pairs the biggest numbers together, so the pairs do not make \\(100\\). The easiest pairs are the ones that make \\(100\\): \\(29 + 71\\), \\(52 + 48\\), \\(53 + 47\\), \\(64 + 36\\).",
        "misconceptionId": "G4-PAIRS:d10-D"
      }
    ],
    "backward": "Adding numbers in a good order, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d10-B",
        "description": "Chose \\(29 + 64\\), \\(36 + 53\\), \\(47 + 52\\), \\(48 + 71\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That pairs the numbers so that no pair makes \\(100\\), so none of the pairs is easy to add.",
        "remediation": "The easiest pairs are the ones that make \\(100\\): \\(29 + 71\\), \\(52 + 48\\), \\(53 + 47\\), \\(64 + 36\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:d10-C",
        "description": "Chose \\(29 + 48\\), \\(52 + 71\\), \\(53 + 47\\), \\(64 + 36\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That has some pairs that do not make \\(100\\), so not every pair is easy to add.",
        "remediation": "The easiest pairs are the ones that make \\(100\\): \\(29 + 71\\), \\(52 + 48\\), \\(53 + 47\\), \\(64 + 36\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:d10-D",
        "description": "Chose \\(71 + 64\\), \\(53 + 52\\), \\(48 + 47\\), \\(36 + 29\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That pairs the biggest numbers together, so the pairs do not make \\(100\\).",
        "remediation": "The easiest pairs are the ones that make \\(100\\): \\(29 + 71\\), \\(52 + 48\\), \\(53 + 47\\), \\(64 + 36\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "tier": "H",
    "question": "Hopping up from \\(5843\\) to \\(6200\\), a learner pauses at the next ten and again at the next thousand. What is the total length of the hops?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 150\" width=\"760\" height=\"150\" role=\"img\" aria-label=\"number line from 5833 to 6210, marks every 10, only the two end numbers are written on the line; a hop from 5843 to 5850; a hop from 5850 to 6000; a hop from 6000 to 6200\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 5833 to 6210, marks every 10, only the two end numbers are written on the line; a hop from 5843 to 5850; a hop from 5850 to 6000; a hop from 6000 to 6200</title>\n<rect width=\"760\" height=\"150\" rx=\"10\" fill=\"#effcf7\"/>\n<line x1=\"26\" y1=\"100\" x2=\"734\" y2=\"100\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<polygon points=\"20,100 30,95 30,105\" fill=\"#103a3a\"/>\n<polygon points=\"740,100 730,95 730,105\" fill=\"#103a3a\"/>\n<line class=\"tick\" data-value=\"5840\" x1=\"62.25\" y1=\"94\" x2=\"62.25\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5850\" x1=\"79.76\" y1=\"94\" x2=\"79.76\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5860\" x1=\"97.27\" y1=\"94\" x2=\"97.27\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5870\" x1=\"114.77\" y1=\"94\" x2=\"114.77\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5880\" x1=\"132.28\" y1=\"94\" x2=\"132.28\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5890\" x1=\"149.79\" y1=\"94\" x2=\"149.79\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5900\" x1=\"167.29\" y1=\"94\" x2=\"167.29\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5910\" x1=\"184.80\" y1=\"94\" x2=\"184.80\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5920\" x1=\"202.31\" y1=\"94\" x2=\"202.31\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5930\" x1=\"219.81\" y1=\"94\" x2=\"219.81\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5940\" x1=\"237.32\" y1=\"94\" x2=\"237.32\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5950\" x1=\"254.83\" y1=\"94\" x2=\"254.83\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5960\" x1=\"272.33\" y1=\"94\" x2=\"272.33\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5970\" x1=\"289.84\" y1=\"94\" x2=\"289.84\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5980\" x1=\"307.35\" y1=\"94\" x2=\"307.35\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5990\" x1=\"324.85\" y1=\"94\" x2=\"324.85\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6000\" x1=\"342.36\" y1=\"94\" x2=\"342.36\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6010\" x1=\"359.87\" y1=\"94\" x2=\"359.87\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6020\" x1=\"377.37\" y1=\"94\" x2=\"377.37\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6030\" x1=\"394.88\" y1=\"94\" x2=\"394.88\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6040\" x1=\"412.39\" y1=\"94\" x2=\"412.39\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6050\" x1=\"429.89\" y1=\"94\" x2=\"429.89\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6060\" x1=\"447.40\" y1=\"94\" x2=\"447.40\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6070\" x1=\"464.91\" y1=\"94\" x2=\"464.91\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6080\" x1=\"482.41\" y1=\"94\" x2=\"482.41\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6090\" x1=\"499.92\" y1=\"94\" x2=\"499.92\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6100\" x1=\"517.43\" y1=\"94\" x2=\"517.43\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6110\" x1=\"534.93\" y1=\"94\" x2=\"534.93\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6120\" x1=\"552.44\" y1=\"94\" x2=\"552.44\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6130\" x1=\"569.95\" y1=\"94\" x2=\"569.95\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6140\" x1=\"587.45\" y1=\"94\" x2=\"587.45\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6150\" x1=\"604.96\" y1=\"94\" x2=\"604.96\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6160\" x1=\"622.47\" y1=\"94\" x2=\"622.47\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6170\" x1=\"639.97\" y1=\"94\" x2=\"639.97\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6180\" x1=\"657.48\" y1=\"94\" x2=\"657.48\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6190\" x1=\"674.99\" y1=\"94\" x2=\"674.99\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6200\" x1=\"692.49\" y1=\"94\" x2=\"692.49\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6210\" x1=\"710.00\" y1=\"94\" x2=\"710.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"67.5\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"67.51\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">5843</text>\n<circle cx=\"692.5\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"692.49\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">6200</text>\n<path class=\"hop\" d=\"M 67.51 94 Q 73.63 58.0 79.76 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"79.8,94 73.8,85 84.8,86\" fill=\"#e8501f\"/>\n<circle cx=\"79.8\" cy=\"100\" r=\"3.5\" fill=\"#e8501f\"/>\n<path class=\"hop\" d=\"M 79.76 94 Q 211.06 38.0 342.36 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"342.4,94 336.4,85 347.4,86\" fill=\"#e8501f\"/>\n<circle cx=\"342.4\" cy=\"100\" r=\"3.5\" fill=\"#e8501f\"/>\n<path class=\"hop\" d=\"M 342.36 94 Q 517.43 38.0 692.49 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"692.5,94 686.5,85 697.5,86\" fill=\"#e8501f\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(177\\)",
        "correct": false,
        "feedback": "Chose \\(177\\). That uses a last hop of \\(20\\), but the last hop is \\(200\\). \\(7 + 150 + 200 = 357\\).",
        "misconceptionId": "G4-NUMLINE:d11-A"
      },
      {
        "text": "\\(347\\)",
        "correct": false,
        "feedback": "Chose \\(347\\). Counted the borrow twice in the tens when taking \\(6200 − 5843\\): \\(9 − 4 − 1 = 4\\), giving \\(347\\). The hops are \\(7\\), \\(150\\) and \\(200\\), so \\(7 + 150 + 200 = 357\\).",
        "misconceptionId": "G4-BORROW:d11-B"
      },
      {
        "text": "\\(350\\)",
        "correct": false,
        "feedback": "Chose \\(350\\). That leaves out the first hop, \\(7\\). All three hops count: \\(7 + 150 + 200 = 357\\).",
        "misconceptionId": "G4-NUMLINE:d11-C"
      },
      {
        "text": "\\(357\\)",
        "correct": true,
        "feedback": "Correct. The hops are \\(7\\), \\(150\\) and \\(200\\). \\(7 + 150 + 200 = 357\\)."
      }
    ],
    "backward": "Reading marks on a number line, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d11-A",
        "description": "Chose \\(177\\)",
        "rootCause": "Number Line Reading Error — That uses a last hop of \\(20\\), but the last hop is \\(200\\).",
        "remediation": "\\(7 + 150 + 200 = 357\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d11-B",
        "description": "Chose \\(347\\)",
        "rootCause": "Borrowing Error in Subtraction — Counted the borrow twice in the tens when taking \\(6200 − 5843\\): \\(9 − 4 − 1 = 4\\), giving \\(347\\).",
        "remediation": "The hops are \\(7\\), \\(150\\) and \\(200\\), so \\(7 + 150 + 200 = 357\\)."
      },
      {
        "misconceptionId": "G4-NUMLINE:d11-C",
        "description": "Chose \\(350\\)",
        "rootCause": "Number Line Reading Error — That leaves out the first hop, \\(7\\).",
        "remediation": "All three hops count: \\(7 + 150 + 200 = 357\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "tier": "C",
    "question": "\\(4647\\) − ___ = \\(3390\\) and then \\(3390\\) − ___ = \\(1611\\). How much is taken away in all?",
    "options": [
      {
        "text": "\\(4293\\)",
        "correct": false,
        "feedback": "Chose \\(4293\\). Counted the first amount twice: the two amounts taken away are \\(1257\\) and \\(1779\\), and \\(1257 + 1779 + 1257 = 4293\\). Taken once, \\(4647 − 1611 = 3036\\).",
        "misconceptionId": "G4-DOUBLE:d12-A"
      },
      {
        "text": "\\(3036\\)",
        "correct": true,
        "feedback": "Correct. Everything taken away is the start take away what is left at the end: \\(4647 − 1611 = 3036\\)."
      },
      {
        "text": "\\(6258\\)",
        "correct": false,
        "feedback": "Chose \\(6258\\). That adds the numbers shown instead of taking one from the other. \\(4647 − 1611 = 3036\\).",
        "misconceptionId": "G4-MISSINGPART:d12-C"
      },
      {
        "text": "\\(3026\\)",
        "correct": false,
        "feedback": "Chose \\(3026\\). Borrowed in the tens where no borrow is needed: \\(4 − 1 − 1 = 2\\) instead of \\(4 − 1 = 3\\), giving \\(3026\\). Without the borrow, \\(4647 − 1611 = 3036\\).",
        "misconceptionId": "G4-BORROW:d12-D"
      }
    ],
    "backward": "Adding and subtracting three-digit numbers with carrying and borrowing, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d12-A",
        "description": "Chose \\(4293\\)",
        "rootCause": "Number Counted Twice or Left Out — Counted the first amount twice: the two amounts taken away are \\(1257\\) and \\(1779\\), and \\(1257 + 1779 + 1257 = 4293\\).",
        "remediation": "Taken once, \\(4647 − 1611 = 3036\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:d12-C",
        "description": "Chose \\(6258\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That adds the numbers shown instead of taking one from the other.",
        "remediation": "\\(4647 − 1611 = 3036\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d12-D",
        "description": "Chose \\(3026\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed in the tens where no borrow is needed: \\(4 − 1 − 1 = 2\\) instead of \\(4 − 1 = 3\\), giving \\(3026\\).",
        "remediation": "Without the borrow, \\(4647 − 1611 = 3036\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "tier": "T",
    "question": "Before working out \\(1651 + 1289\\) exactly, a learner will round both numbers. Which place, the nearest ten or the nearest hundred, gives the estimate nearer the exact answer?",
    "options": [
      {
        "text": "Nearest hundred, because it gives the bigger estimate",
        "correct": false,
        "feedback": "Chose \"Nearest hundred, because it gives the bigger estimate\". The bigger estimate is not always the closer one. The exact answer is \\(2940\\). Nearest ten gives \\(2940\\) and nearest hundred gives \\(3000\\), so the nearest ten is closer.",
        "misconceptionId": "G4-ROUND:d13-A"
      },
      {
        "text": "Nearest ten, because its estimate is closer to the exact answer",
        "correct": true,
        "feedback": "Correct. The exact answer is \\(2940\\). Nearest ten gives \\(2940\\) and nearest hundred gives \\(3000\\), so the nearest ten is closer."
      },
      {
        "text": "It cannot be told without the exact answer",
        "correct": false,
        "feedback": "Chose \"It cannot be told without the exact answer\". The exact answer can be worked out, so the two estimates can be compared with it. The exact answer is \\(2940\\). Nearest ten gives \\(2940\\) and nearest hundred gives \\(3000\\), so the nearest ten is closer.",
        "misconceptionId": "G4-ROUND:d13-C"
      },
      {
        "text": "Neither: both roundings give the same estimate",
        "correct": false,
        "feedback": "Chose \"Neither: both roundings give the same estimate\". The two roundings give different estimates. The exact answer is \\(2940\\). Nearest ten gives \\(2940\\) and nearest hundred gives \\(3000\\), so the nearest ten is closer.",
        "misconceptionId": "G4-ROUND:d13-D"
      }
    ],
    "backward": "Rounding to the nearest ten and hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d13-A",
        "description": "Chose Nearest hundred, because it gives the bigger estimate",
        "rootCause": "Rounding or Significant Figures Error — Because it gives the bigger estimate\".",
        "remediation": "The bigger estimate is not always the closer one. The exact answer is \\(2940\\). Nearest ten gives \\(2940\\) and nearest hundred gives \\(3000\\), so the nearest ten is closer."
      },
      {
        "misconceptionId": "G4-ROUND:d13-C",
        "description": "Chose It cannot be told without the exact answer",
        "rootCause": "Rounding or Significant Figures Error — The exact answer can be worked out, so the two estimates can be compared with it.",
        "remediation": "The exact answer is \\(2940\\). Nearest ten gives \\(2940\\) and nearest hundred gives \\(3000\\), so the nearest ten is closer."
      },
      {
        "misconceptionId": "G4-ROUND:d13-D",
        "description": "Chose Neither: both roundings give the same estimate",
        "rootCause": "Rounding or Significant Figures Error — The two roundings give different estimates.",
        "remediation": "The exact answer is \\(2940\\). Nearest ten gives \\(2940\\) and nearest hundred gives \\(3000\\), so the nearest ten is closer."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "tier": "S",
    "question": "Dev stops at \\(6930\\), then at \\(7000\\), then at \\(7150\\) along a number line. What is the distance from \\(6930\\) to \\(7150\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 150\" width=\"760\" height=\"150\" role=\"img\" aria-label=\"number line from 6830 to 7250, marks every 10, empty line: only the numbers named are shown; a hop from 6930 to 7000; a hop from 7000 to 7150\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 6830 to 7250, marks every 10, empty line: only the numbers named are shown; a hop from 6930 to 7000; a hop from 7000 to 7150</title>\n<rect width=\"760\" height=\"150\" rx=\"10\" fill=\"#effcf7\"/>\n<line x1=\"26\" y1=\"100\" x2=\"734\" y2=\"100\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<polygon points=\"20,100 30,95 30,105\" fill=\"#103a3a\"/>\n<polygon points=\"740,100 730,95 730,105\" fill=\"#103a3a\"/>\n<line class=\"tick\" data-value=\"6830\" x1=\"50.00\" y1=\"94\" x2=\"50.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6840\" x1=\"65.71\" y1=\"94\" x2=\"65.71\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6850\" x1=\"81.43\" y1=\"94\" x2=\"81.43\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6860\" x1=\"97.14\" y1=\"94\" x2=\"97.14\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6870\" x1=\"112.86\" y1=\"94\" x2=\"112.86\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6880\" x1=\"128.57\" y1=\"94\" x2=\"128.57\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6890\" x1=\"144.29\" y1=\"94\" x2=\"144.29\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6900\" x1=\"160.00\" y1=\"94\" x2=\"160.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6910\" x1=\"175.71\" y1=\"94\" x2=\"175.71\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6920\" x1=\"191.43\" y1=\"94\" x2=\"191.43\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6930\" x1=\"207.14\" y1=\"94\" x2=\"207.14\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6940\" x1=\"222.86\" y1=\"94\" x2=\"222.86\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6950\" x1=\"238.57\" y1=\"94\" x2=\"238.57\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6960\" x1=\"254.29\" y1=\"94\" x2=\"254.29\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6970\" x1=\"270.00\" y1=\"94\" x2=\"270.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6980\" x1=\"285.71\" y1=\"94\" x2=\"285.71\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"6990\" x1=\"301.43\" y1=\"94\" x2=\"301.43\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7000\" x1=\"317.14\" y1=\"94\" x2=\"317.14\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7010\" x1=\"332.86\" y1=\"94\" x2=\"332.86\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7020\" x1=\"348.57\" y1=\"94\" x2=\"348.57\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7030\" x1=\"364.29\" y1=\"94\" x2=\"364.29\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7040\" x1=\"380.00\" y1=\"94\" x2=\"380.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7050\" x1=\"395.71\" y1=\"94\" x2=\"395.71\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7060\" x1=\"411.43\" y1=\"94\" x2=\"411.43\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7070\" x1=\"427.14\" y1=\"94\" x2=\"427.14\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7080\" x1=\"442.86\" y1=\"94\" x2=\"442.86\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7090\" x1=\"458.57\" y1=\"94\" x2=\"458.57\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7100\" x1=\"474.29\" y1=\"94\" x2=\"474.29\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7110\" x1=\"490.00\" y1=\"94\" x2=\"490.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7120\" x1=\"505.71\" y1=\"94\" x2=\"505.71\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7130\" x1=\"521.43\" y1=\"94\" x2=\"521.43\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7140\" x1=\"537.14\" y1=\"94\" x2=\"537.14\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7150\" x1=\"552.86\" y1=\"94\" x2=\"552.86\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7160\" x1=\"568.57\" y1=\"94\" x2=\"568.57\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7170\" x1=\"584.29\" y1=\"94\" x2=\"584.29\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7180\" x1=\"600.00\" y1=\"94\" x2=\"600.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7190\" x1=\"615.71\" y1=\"94\" x2=\"615.71\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7200\" x1=\"631.43\" y1=\"94\" x2=\"631.43\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7210\" x1=\"647.14\" y1=\"94\" x2=\"647.14\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7220\" x1=\"662.86\" y1=\"94\" x2=\"662.86\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7230\" x1=\"678.57\" y1=\"94\" x2=\"678.57\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7240\" x1=\"694.29\" y1=\"94\" x2=\"694.29\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"7250\" x1=\"710.00\" y1=\"94\" x2=\"710.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"207.1\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"207.14\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">6930</text>\n<circle cx=\"317.1\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"317.14\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">7000</text>\n<circle cx=\"552.9\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"552.86\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">7150</text>\n<path class=\"hop\" d=\"M 207.14 94 Q 262.14 44.5 317.14 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"317.1,94 311.1,85 322.1,86\" fill=\"#e8501f\"/>\n<path class=\"hop\" d=\"M 317.14 94 Q 435.00 38.0 552.86 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"552.9,94 546.9,85 557.9,86\" fill=\"#e8501f\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(220\\)",
        "correct": true,
        "feedback": "Correct. The first hop is \\(7000 − 6930 = 70\\) and the second hop is \\(7150 − 7000 = 150\\). \\(70 + 150 = 220\\)."
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). That takes one hop from the other, but both hops go on, so they are added: \\(70 + 150 = 220\\).",
        "misconceptionId": "G4-NUMLINE:d14-B"
      },
      {
        "text": "\\(85\\)",
        "correct": false,
        "feedback": "Chose \\(85\\). That uses a second hop of \\(15\\); the second hop is \\(7150 − 7000 = 150\\). \\(70 + 150 = 220\\).",
        "misconceptionId": "G4-NUMLINE:d14-C"
      },
      {
        "text": "\\(150\\)",
        "correct": false,
        "feedback": "Chose \\(150\\). That is the second hop only. Add the first hop as well: \\(70 + 150 = 220\\).",
        "misconceptionId": "G4-NUMLINE:d14-D"
      }
    ],
    "backward": "Reading marks on a number line, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d14-B",
        "description": "Chose \\(80\\)",
        "rootCause": "Number Line Reading Error — That takes one hop from the other, but both hops go on, so they are added: \\(70 + 150 = 220\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:d14-C",
        "description": "Chose \\(85\\)",
        "rootCause": "Number Line Reading Error — That uses a second hop of \\(15\\); the second hop is \\(7150 − 7000 = 150\\).",
        "remediation": "\\(70 + 150 = 220\\)."
      },
      {
        "misconceptionId": "G4-NUMLINE:d14-D",
        "description": "Chose \\(150\\)",
        "rootCause": "Number Line Reading Error — That is the second hop only.",
        "remediation": "Add the first hop as well: \\(70 + 150 = 220\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "C",
    "question": "A total of \\(1593\\) visitors came in three days. \\(551\\) came on the first day and \\(298\\) on the second. How many more came on the third day than on the first?",
    "options": [
      {
        "text": "\\(744\\)",
        "correct": false,
        "feedback": "Chose \\(744\\). That is the number on one of the days only, not how many more. The third day had \\(1593 − 551 − 298 = 744\\). The difference is \\(744 − 551 = 193\\).",
        "misconceptionId": "G4-INCOMPLETE:d15-A"
      },
      {
        "text": "\\(2144\\)",
        "correct": false,
        "feedback": "Chose \\(2144\\). That adds the numbers, but the question asks for how many more. The third day had \\(1593 − 551 − 298 = 744\\). The difference is \\(744 − 551 = 193\\).",
        "misconceptionId": "G4-WRONGQ:d15-B"
      },
      {
        "text": "\\(193\\)",
        "correct": true,
        "feedback": "Correct. The third day had \\(1593 − 551 − 298 = 744\\). The difference is \\(744 − 551 = 193\\)."
      },
      {
        "text": "\\(183\\)",
        "correct": false,
        "feedback": "Chose \\(183\\). Counted up from \\(551\\) to \\(744\\) but made the step up to \\(600\\) only \\(39\\), when \\(600 − 551 = 49\\): \\(39 + 144 = 183\\). Counting up with \\(49\\), the difference is \\(49 + 144 = 193\\).",
        "misconceptionId": "G4-STEPCOUNT:d15-D"
      }
    ],
    "backward": "Adding and subtracting in more than one step, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d15-A",
        "description": "Chose \\(744\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the number on one of the days only, not how many more.",
        "remediation": "The third day had \\(1593 − 551 − 298 = 744\\). The difference is \\(744 − 551 = 193\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d15-B",
        "description": "Chose \\(2144\\)",
        "rootCause": "Wrong Value Reported — That adds the numbers, but the question asks for how many more.",
        "remediation": "The third day had \\(1593 − 551 − 298 = 744\\). The difference is \\(744 − 551 = 193\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d15-D",
        "description": "Chose \\(183\\)",
        "rootCause": "Counting Pattern Step Misapplied — Counted up from \\(551\\) to \\(744\\) but made the step up to \\(600\\) only \\(39\\), when \\(600 − 551 = 49\\): \\(39 + 144 = 183\\).",
        "remediation": "Counting up with \\(49\\), the difference is \\(49 + 144 = 193\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "tier": "C",
    "question": "The five numbers \\(719\\), \\(358\\), \\(474\\), \\(841\\), \\(587\\) are added together. What do they make?",
    "options": [
      {
        "text": "\\(2969\\)",
        "correct": false,
        "feedback": "Chose \\(2969\\). Carried only \\(1\\) out of the ones column instead of \\(2\\): the ones make \\(29\\), so \\(9\\) is written and \\(2\\) carried, and a carry of \\(1\\) leaves the tens at \\(26\\) and the total \\(2969\\).",
        "misconceptionId": "G4-CARRY:d16-A"
      },
      {
        "text": "\\(759\\)",
        "correct": false,
        "feedback": "Chose \\(759\\). Wrote only the last digit of each column total and carried nothing: the ones \\(29\\) gave \\(9\\), the tens \\(25\\) gave \\(5\\) and the hundreds \\(27\\) gave \\(7\\), making \\(759\\). With the carries, the total is \\(2979\\).",
        "misconceptionId": "G4-CARRY:d16-B"
      },
      {
        "text": "\\(2147\\)",
        "correct": false,
        "feedback": "Chose \\(2147\\). That leaves out two of the numbers. \\(719 + 358 + 474 + 841 + 587 = 2979\\).",
        "misconceptionId": "G4-DOUBLE:d16-C"
      },
      {
        "text": "\\(2979\\)",
        "correct": true,
        "feedback": "Correct. \\(719 + 358 + 474 + 841 + 587 = 2979\\)."
      }
    ],
    "backward": "Adding and taking away tens and hundreds, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d16-A",
        "description": "Chose \\(2969\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried only \\(1\\) out of the ones column instead of \\(2\\): the ones make \\(29\\), so \\(9\\) is written and \\(2\\) carried, and a carry of \\(1\\) leaves the tens at \\(26\\) and the total \\(2969\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-CARRY:d16-B",
        "description": "Chose \\(759\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Wrote only the last digit of each column total and carried nothing: the ones \\(29\\) gave \\(9\\), the tens \\(25\\) gave \\(5\\) and the hundreds \\(27\\) gave \\(7\\), making \\(759\\).",
        "remediation": "With the carries, the total is \\(2979\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d16-C",
        "description": "Chose \\(2147\\)",
        "rootCause": "Number Counted Twice or Left Out — That leaves out two of the numbers.",
        "remediation": "\\(719 + 358 + 474 + 841 + 587 = 2979\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "tier": "H",
    "question": "Gita has ₹ \\(340\\). A price list shows cap (₹ \\(160\\)), clock (₹ \\(210\\)), bag (₹ \\(120\\)), kite (₹ \\(290\\)), torch (₹ \\(400\\)). Which two items can be bought together, leaving the least change, and how much change is left?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 824 92\" width=\"824\" height=\"92\" role=\"img\" aria-label=\"price list: cap ₹ 160; clock ₹ 210; bag ₹ 120; kite ₹ 290; torch ₹ 400; money 340\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>price list: cap ₹ 160; clock ₹ 210; bag ₹ 120; kite ₹ 290; torch ₹ 400; money 340</title>\n<rect width=\"824\" height=\"92\" rx=\"10\" fill=\"#effcf7\"/>\n<rect class=\"tag\" x=\"12\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"24\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"76.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">cap</text>\n<text class=\"price\" x=\"76.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 160</text>\n<rect class=\"tag\" x=\"150\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"162\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"214.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">clock</text>\n<text class=\"price\" x=\"214.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 210</text>\n<rect class=\"tag\" x=\"288\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"300\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"352.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">bag</text>\n<text class=\"price\" x=\"352.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 120</text>\n<rect class=\"tag\" x=\"426\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"438\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"490.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">kite</text>\n<text class=\"price\" x=\"490.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 290</text>\n<rect class=\"tag\" x=\"564\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"576\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"628.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">torch</text>\n<text class=\"price\" x=\"628.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 400</text>\n<rect class=\"purse\" x=\"706\" y=\"14\" width=\"96\" height=\"62\" rx=\"8\" fill=\"#ffe3a3\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<text x=\"754\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"#103a3a\">money</text>\n<text class=\"price\" x=\"754\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 340</text>\n</svg></div>",
    "options": [
      {
        "text": "the cap and the clock, which cost ₹ \\(30\\) more than the money",
        "correct": false,
        "feedback": "Chose the cap and the clock, which cost ₹ \\(30\\) more than the money. That pair costs more than the money given. Of the pairs that cost no more than ₹ \\(340\\), the greatest total is ₹ \\(330\\), which leaves ₹ \\(10\\) change.",
        "misconceptionId": "G4-MONEY:d17-A"
      },
      {
        "text": "the clock and the bag, with ₹ \\(10\\) change",
        "correct": true,
        "feedback": "Correct. Of the pairs that cost no more than ₹ \\(340\\), the greatest total is ₹ \\(330\\), which leaves ₹ \\(10\\) change."
      },
      {
        "text": "Only the bag, with ₹ \\(220\\) change",
        "correct": false,
        "feedback": "Chose \"Only the bag, with ₹ \\(220\\) change\". That is one item only; two items are asked for. Of the pairs that cost no more than ₹ \\(340\\), the greatest total is ₹ \\(330\\), which leaves ₹ \\(10\\) change.",
        "misconceptionId": "G4-PAIRS:d17-C"
      },
      {
        "text": "the kite and the torch, which cost ₹ \\(350\\) more than the money",
        "correct": false,
        "feedback": "Chose the kite and the torch, which cost ₹ \\(350\\) more than the money. That pair costs ₹ \\(290\\) + ₹ \\(400\\) = ₹ \\(690\\), well past the money given. Of the pairs that cost no more than ₹ \\(340\\), the greatest total is ₹ \\(330\\), which leaves ₹ \\(10\\) change.",
        "misconceptionId": "G4-MONEY:d17-D"
      }
    ],
    "backward": "Working with money in rupees, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MONEY:d17-A",
        "description": "Chose the cap and the clock, which cost ₹ \\(30\\) more than the money",
        "rootCause": "Money Value Miscounted (Notes and Coins) — That pair costs more than the money given.",
        "remediation": "Of the pairs that cost no more than ₹ \\(340\\), the greatest total is ₹ \\(330\\), which leaves ₹ \\(10\\) change."
      },
      {
        "misconceptionId": "G4-PAIRS:d17-C",
        "description": "Chose Only the bag, with ₹ \\(220\\) change",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — With ₹ \\(220\\) change\".",
        "remediation": "That is one item only; two items are asked for. Of the pairs that cost no more than ₹ \\(340\\), the greatest total is ₹ \\(330\\), which leaves ₹ \\(10\\) change."
      },
      {
        "misconceptionId": "G4-MONEY:d17-D",
        "description": "Chose the kite and the torch, which cost ₹ \\(350\\) more than the money",
        "rootCause": "Money Value Miscounted (Notes and Coins) — That pair costs ₹ \\(290\\) + ₹ \\(400\\) = ₹ \\(690\\), well past the money given.",
        "remediation": "Of the pairs that cost no more than ₹ \\(340\\), the greatest total is ₹ \\(330\\), which leaves ₹ \\(10\\) change."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "H",
    "question": "A four-digit number fits all these clues: my number is even; its tens digit is \\(2\\); my number minus \\(492\\) is \\(6640\\) when rounded to the nearest ten; my number plus \\(812\\) is \\(7900\\) when rounded to the nearest hundred. What is the number?",
    "options": [
      {
        "text": "\\(7128\\)",
        "correct": true,
        "feedback": "Correct. Only \\(7128\\) fits every clue."
      },
      {
        "text": "\\(7138\\)",
        "correct": false,
        "feedback": "Chose \\(7138\\). Changed the tens digit from \\(2\\) to \\(3\\), giving \\(7128 + 10 = 7138\\), so the clue about a tens digit of \\(2\\) fails and \\(7138 − 492 = 6646\\) rounds to \\(6650\\), not \\(6640\\).",
        "misconceptionId": "G4-CLUE:d18-B"
      },
      {
        "text": "\\(7228\\)",
        "correct": false,
        "feedback": "Chose \\(7228\\). Changed the hundreds digit, giving \\(7128 + 100 = 7228\\), and \\(7228 + 812 = 8040\\) rounds to \\(8000\\), not \\(7900\\).",
        "misconceptionId": "G4-ROUND:d18-C"
      },
      {
        "text": "\\(8128\\)",
        "correct": false,
        "feedback": "Chose \\(8128\\). Changed the thousands digit, giving \\(7128 + 1000 = 8128\\), and \\(8128 + 812 = 8940\\) rounds to \\(8900\\), not \\(7900\\).",
        "misconceptionId": "G4-ROUND:d18-D"
      }
    ],
    "backward": "Finding a missing number in a sentence, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:d18-B",
        "description": "Chose \\(7138\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — Changed the tens digit from \\(2\\) to \\(3\\), giving \\(7128 + 10 = 7138\\), so the clue about a tens digit of \\(2\\) fails and \\(7138 − 492 = 6646\\) rounds to \\(6650\\), not \\(6640\\).",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-ROUND:d18-C",
        "description": "Chose \\(7228\\)",
        "rootCause": "Rounding or Significant Figures Error — Changed the hundreds digit, giving \\(7128 + 100 = 7228\\), and \\(7228 + 812 = 8040\\) rounds to \\(8000\\), not \\(7900\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d18-D",
        "description": "Chose \\(8128\\)",
        "rootCause": "Rounding or Significant Figures Error — Changed the thousands digit, giving \\(7128 + 1000 = 8128\\), and \\(8128 + 812 = 8940\\) rounds to \\(8900\\), not \\(7900\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "tier": "H",
    "question": "The sum \\(2\\)?\\(32\\) + ?\\(662 = 829\\)? has three hidden digits shown as ?, and the total is an even number. Add the three hidden digits.",
    "options": [
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). That writes the digits of the answer the wrong way round. The hidden digits are \\(6\\), \\(5\\), \\(4\\), so they add up to \\(15\\).",
        "misconceptionId": "G4-ROUND:d19-A"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). That takes the first digit that fits one column without checking the other columns. The hidden digits are \\(6\\), \\(5\\), \\(4\\), so they add up to \\(15\\).",
        "misconceptionId": "G4-INCOMPLETE:d19-B"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Counted the carry out of the hundreds twice in the thousands column: \\(2 + 4 + 2 = 8\\) made the hidden thousands digit \\(4\\) instead of \\(5\\), so \\(6 + 4 + 4 = 14\\). Counted once, the hidden digits are \\(6\\), \\(5\\), \\(4\\) and they add up to \\(15\\).",
        "misconceptionId": "G4-CARRY:d19-C"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. The completed sum is \\(2632 + 5662 = 8294\\). The hidden digits are \\(6\\), \\(5\\), \\(4\\) and they add up to \\(15\\)."
      }
    ],
    "backward": "Adding and subtracting three-digit numbers with carrying and borrowing, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d19-A",
        "description": "Chose \\(51\\)",
        "rootCause": "Rounding or Significant Figures Error — That writes the digits of the answer the wrong way round.",
        "remediation": "The hidden digits are \\(6\\), \\(5\\), \\(4\\), so they add up to \\(15\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d19-B",
        "description": "Chose \\(20\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That takes the first digit that fits one column without checking the other columns.",
        "remediation": "The hidden digits are \\(6\\), \\(5\\), \\(4\\), so they add up to \\(15\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d19-C",
        "description": "Chose \\(14\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Counted the carry out of the hundreds twice in the thousands column: \\(2 + 4 + 2 = 8\\) made the hidden thousands digit \\(4\\) instead of \\(5\\), so \\(6 + 4 + 4 = 14\\).",
        "remediation": "Counted once, the hidden digits are \\(6\\), \\(5\\), \\(4\\) and they add up to \\(15\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "tier": "H",
    "question": "Two budgets of ₹ \\(1000\\) and ₹ \\(1200\\) together pay for four items that cost ₹ \\(888\\), ₹ \\(482\\), ₹ \\(797\\) and ₹ \\(410\\). Round each price to the nearest hundred: is the money enough?",
    "options": [
      {
        "text": "It cannot be told without the exact prices",
        "correct": false,
        "feedback": "Chose \"It cannot be told without the exact prices\". An estimate is enough to decide here, because it is far from the money available. Round each to the nearest hundred and add: \\(900 + 500 + 800 + 400 = 2600\\). \\(2600\\) is more than \\(2200\\).",
        "misconceptionId": "G4-ROUND:d20-A"
      },
      {
        "text": "No, because two of the items together are about \\(1700\\)",
        "correct": false,
        "feedback": "Chose \"No, because two of the items together are about \\(1700\\)\". That decides from two of the items only; every item must be counted. Round each to the nearest hundred and add: \\(900 + 500 + 800 + 400 = 2600\\). \\(2600\\) is more than \\(2200\\).",
        "misconceptionId": "G4-DOUBLE:d20-B"
      },
      {
        "text": "No, the estimate is about \\(2500\\), which is more than \\(2200\\)",
        "correct": false,
        "feedback": "Chose \"No, the estimate is about \\(2500\\), which is more than \\(2200\\)\". Rounded \\(888\\) down to \\(800\\) instead of up to \\(900\\): \\(800 + 500 + 800 + 400 = 2500\\). Rounded to the nearest hundred each, \\(900 + 500 + 800 + 400 = 2600\\).",
        "misconceptionId": "G4-ROUND:d20-C"
      },
      {
        "text": "No, the estimate is about \\(2600\\), which is more than \\(2200\\)",
        "correct": true,
        "feedback": "Correct. Round each to the nearest hundred and add: \\(900 + 500 + 800 + 400 = 2600\\). \\(2600\\) is more than \\(2200\\)."
      }
    ],
    "backward": "Rounding to the nearest ten and hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d20-A",
        "description": "Chose It cannot be told without the exact prices",
        "rootCause": "Rounding or Significant Figures Error — An estimate is enough to decide here, because it is far from the money available.",
        "remediation": "Round each to the nearest hundred and add: \\(900 + 500 + 800 + 400 = 2600\\). \\(2600\\) is more than \\(2200\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d20-B",
        "description": "Chose No, because two of the items together are about \\(1700\\)",
        "rootCause": "Number Counted Twice or Left Out — Because two of the items together are about \\(1700\\)\".",
        "remediation": "That decides from two of the items only; every item must be counted. Round each to the nearest hundred and add: \\(900 + 500 + 800 + 400 = 2600\\). \\(2600\\) is more than \\(2200\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d20-C",
        "description": "Chose No, the estimate is about \\(2500\\), which is more than \\(2200\\)",
        "rootCause": "Rounding or Significant Figures Error — The estimate is about \\(2500\\), which is more than \\(2200\\)\".",
        "remediation": "Rounded \\(888\\) down to \\(800\\) instead of up to \\(900\\): \\(800 + 500 + 800 + 400 = 2500\\). Rounded to the nearest hundred each, \\(900 + 500 + 800 + 400 = 2600\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "In the sum ?\\(934 + 23\\)?\\(5 = 5\\)?\\(49\\) three digits are hidden by question marks and the total is odd. What is the sum of the three hidden digits?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Counted the carry into the thousands twice: \\(5 − 2 − 2 = 1\\) made the hidden digit \\(1\\) instead of \\(2\\), so \\(1 + 1 + 2 = 4\\).",
        "misconceptionId": "G4-CARRY:r1-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Added the carry instead of taking it away when finding the hidden thousands digit: \\(5 − 2 + 1 = 4\\) instead of \\(5 − 2 − 1 = 2\\), so \\(4 + 1 + 2 = 7\\).",
        "misconceptionId": "G4-OPSWAP:r1-B"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. The completed sum is \\(2934 + 2315 = 5249\\). The hidden digits are \\(2\\), \\(1\\), \\(2\\) and they add up to \\(5\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). That takes the first digit that fits one column without checking the other columns. The hidden digits are \\(2\\), \\(1\\), \\(2\\), so they add up to \\(5\\).",
        "misconceptionId": "G4-INCOMPLETE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding hidden digits in a sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:r1-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Counted the carry into the thousands twice: \\(5 − 2 − 2 = 1\\) made the hidden digit \\(1\\) instead of \\(2\\), so \\(1 + 1 + 2 = 4\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-OPSWAP:r1-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Operation Substituted — Added the carry instead of taking it away when finding the hidden thousands digit: \\(5 − 2 + 1 = 4\\) instead of \\(5 − 2 − 1 = 2\\), so \\(4 + 1 + 2 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r1-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That takes the first digit that fits one column without checking the other columns.",
        "remediation": "The hidden digits are \\(2\\), \\(1\\), \\(2\\), so they add up to \\(5\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "The cricket scores \\(29\\), \\(41\\), \\(75\\), \\(59\\), \\(71\\), \\(58\\), \\(25\\), \\(42\\) are put in pairs to be added. Which pairing is easiest?",
    "options": [
      {
        "text": "\\(42 + 58\\), \\(25 + 75\\), \\(29 + 71\\), \\(41 + 59\\)",
        "correct": true,
        "feedback": "Correct. Every pair makes \\(100\\): \\(42 + 58\\), \\(25 + 75\\), \\(29 + 71\\), \\(41 + 59\\). The total is \\(400\\)."
      },
      {
        "text": "\\(29 + 41\\), \\(75 + 59\\), \\(71 + 58\\), \\(25 + 42\\)",
        "correct": false,
        "feedback": "Chose \\(29 + 41\\), \\(75 + 59\\), \\(71 + 58\\), \\(25 + 42\\). That pairs numbers that stand next to each other in the list, so the pairs do not make \\(100\\). The easiest pairs are the ones that make \\(100\\): \\(42 + 58\\), \\(25 + 75\\), \\(29 + 71\\), \\(41 + 59\\).",
        "misconceptionId": "G4-PAIRS:r2-B"
      },
      {
        "text": "\\(25 + 58\\), \\(29 + 59\\), \\(41 + 71\\), \\(42 + 75\\)",
        "correct": false,
        "feedback": "Chose \\(25 + 58\\), \\(29 + 59\\), \\(41 + 71\\), \\(42 + 75\\). That has pairs that do not make a multiple of ten. The easiest pairs are the ones that make \\(100\\): \\(42 + 58\\), \\(25 + 75\\), \\(29 + 71\\), \\(41 + 59\\).",
        "misconceptionId": "G4-PAIRS:r2-C"
      },
      {
        "text": "\\(75 + 71\\), \\(59 + 58\\), \\(42 + 41\\), \\(29 + 25\\)",
        "correct": false,
        "feedback": "Chose \\(75 + 71\\), \\(59 + 58\\), \\(42 + 41\\), \\(29 + 25\\). That pairs the biggest numbers together, so the pairs do not make \\(100\\). The easiest pairs are the ones that make \\(100\\): \\(42 + 58\\), \\(25 + 75\\), \\(29 + 71\\), \\(41 + 59\\).",
        "misconceptionId": "G4-PAIRS:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the easiest pairing to add several numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:r2-B",
        "description": "Chose \\(29 + 41\\), \\(75 + 59\\), \\(71 + 58\\), \\(25 + 42\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That pairs numbers that stand next to each other in the list, so the pairs do not make \\(100\\).",
        "remediation": "The easiest pairs are the ones that make \\(100\\): \\(42 + 58\\), \\(25 + 75\\), \\(29 + 71\\), \\(41 + 59\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:r2-C",
        "description": "Chose \\(25 + 58\\), \\(29 + 59\\), \\(41 + 71\\), \\(42 + 75\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That has pairs that do not make a multiple of ten.",
        "remediation": "The easiest pairs are the ones that make \\(100\\): \\(42 + 58\\), \\(25 + 75\\), \\(29 + 71\\), \\(41 + 59\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:r2-D",
        "description": "Chose \\(75 + 71\\), \\(59 + 58\\), \\(42 + 41\\), \\(29 + 25\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That pairs the biggest numbers together, so the pairs do not make \\(100\\).",
        "remediation": "The easiest pairs are the ones that make \\(100\\): \\(42 + 58\\), \\(25 + 75\\), \\(29 + 71\\), \\(41 + 59\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "At a uniform shop a learner finds the difference between ₹ \\(7219\\) and ₹ \\(2190\\). Which method is best, and why?",
    "options": [
      {
        "text": "Use the column method, because the numbers are not close and not near multiples",
        "correct": true,
        "feedback": "Correct. The quickest method here is: Use the column method, because the numbers are not close and not near multiples."
      },
      {
        "text": "Use the column method, because it is the first method that was taught",
        "correct": false,
        "feedback": "Chose \"Use the column method, because it is the first method that was taught\". That picks the right method but gives a reason that does not fit these numbers. The quickest method here is: Use the column method, because the numbers are not close and not near multiples.",
        "misconceptionId": "G4-PAIRS:r3-B"
      },
      {
        "text": "Estimate by rounding both numbers, because an estimate is quick to find",
        "correct": false,
        "feedback": "Chose \"Estimate by rounding both numbers, because an estimate is quick to find\". An estimate does not give the exact difference that is asked for. The quickest method here is: Use the column method, because the numbers are not close and not near multiples.",
        "misconceptionId": "G4-ROUND:r3-C"
      },
      {
        "text": "Use the column method on every column in full, because it is the only method that gives an exact answer",
        "correct": false,
        "feedback": "Chose \"Use the column method on every column in full, because it is the only method that gives an exact answer\". Claims too much for one method: counting up and adjusting also give exact answers. The reason for choosing columns here is that the numbers are neither close together nor near a multiple.",
        "misconceptionId": "G4-PAIRS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing a method.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:r3-B",
        "description": "Chose Use the column method, because it is the first method that was taught",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Because it is the first method that was taught\".",
        "remediation": "That picks the right method but gives a reason that does not fit these numbers. The quickest method here is: Use the column method, because the numbers are not close and not near multiples."
      },
      {
        "misconceptionId": "G4-ROUND:r3-C",
        "description": "Chose Estimate by rounding both numbers, because an estimate is quick to find",
        "rootCause": "Rounding or Significant Figures Error — Because an estimate is quick to find\".",
        "remediation": "An estimate does not give the exact difference that is asked for. The quickest method here is: Use the column method, because the numbers are not close and not near multiples."
      },
      {
        "misconceptionId": "G4-PAIRS:r3-D",
        "description": "Chose Use the column method on every column in full, because it is the only method that gives an exact answer",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Because it is the only method that gives an exact answer\".",
        "remediation": "Claims too much for one method: counting up and adjusting also give exact answers. The reason for choosing columns here is that the numbers are neither close together nor near a multiple."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "A village mela collects ₹ \\(1400\\) in week one and ₹ \\(1000\\) in week two. Is that enough for items costing ₹ \\(278\\), ₹ \\(391\\), ₹ \\(450\\) and ₹ \\(775\\)? Estimate by rounding to the nearest hundred.",
    "options": [
      {
        "text": "Yes, the estimate is about \\(2100\\), which is less than \\(2400\\)",
        "correct": false,
        "feedback": "Chose \"Yes, the estimate is about \\(2100\\), which is less than \\(2400\\)\". Rounded \\(775\\) up twice over, to \\(900\\) instead of \\(800\\): \\(300 + 400 + 500 + 900 = 2100\\). Rounded to the nearest hundred each, the estimate is \\(2000\\).",
        "misconceptionId": "G4-ROUND:r4-A"
      },
      {
        "text": "Yes, because the dearest item alone is about \\(800\\)",
        "correct": false,
        "feedback": "Chose \"Yes, because the dearest item alone is about \\(800\\)\". That decides from one item only; every item must be counted. Round each to the nearest hundred and add: \\(300 + 400 + 500 + 800 = 2000\\). \\(2000\\) is less than \\(2400\\).",
        "misconceptionId": "G4-ROUND:r4-B"
      },
      {
        "text": "Yes, the estimate is about \\(2000\\), which is less than \\(2400\\)",
        "correct": true,
        "feedback": "Correct. Round each to the nearest hundred and add: \\(300 + 400 + 500 + 800 = 2000\\). \\(2000\\) is less than \\(2400\\)."
      },
      {
        "text": "No, the estimate is about \\(2000\\), which is less than \\(2400\\)",
        "correct": false,
        "feedback": "Chose \"No, the estimate is about \\(2000\\), which is less than \\(2400\\)\". That has the opposite verdict to what the estimate shows. Round each to the nearest hundred and add: \\(300 + 400 + 500 + 800 = 2000\\). \\(2000\\) is less than \\(2400\\).",
        "misconceptionId": "G4-ROUND:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating whether an amount is enough.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r4-A",
        "description": "Chose Yes, the estimate is about \\(2100\\), which is less than \\(2400\\)",
        "rootCause": "Rounding or Significant Figures Error — The estimate is about \\(2100\\), which is less than \\(2400\\)\".",
        "remediation": "Rounded \\(775\\) up twice over, to \\(900\\) instead of \\(800\\): \\(300 + 400 + 500 + 900 = 2100\\). Rounded to the nearest hundred each, the estimate is \\(2000\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r4-B",
        "description": "Chose Yes, because the dearest item alone is about \\(800\\)",
        "rootCause": "Rounding or Significant Figures Error — Because the dearest item alone is about \\(800\\)\".",
        "remediation": "That decides from one item only; every item must be counted. Round each to the nearest hundred and add: \\(300 + 400 + 500 + 800 = 2000\\). \\(2000\\) is less than \\(2400\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r4-D",
        "description": "Chose No, the estimate is about \\(2000\\), which is less than \\(2400\\)",
        "rootCause": "Rounding or Significant Figures Error — The estimate is about \\(2000\\), which is less than \\(2400\\)\".",
        "remediation": "That has the opposite verdict to what the estimate shows. Round each to the nearest hundred and add: \\(300 + 400 + 500 + 800 = 2000\\). \\(2000\\) is less than \\(2400\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A four-digit number fits all these clues: my number plus \\(496\\) is \\(4000\\) when rounded to the nearest hundred; my number is odd; my number minus \\(488\\) is \\(3070\\) when rounded to the nearest ten. What is the number?",
    "options": [
      {
        "text": "\\(3455\\)",
        "correct": false,
        "feedback": "Chose \\(3455\\). Stopped after two clues: \\(3455\\) is odd and \\(3455 + 496 = 3951\\) rounds to \\(4000\\), but \\(3455 − 488 = 2967\\) rounds to \\(2970\\), not \\(3070\\).",
        "misconceptionId": "G4-CLUE:r5-A"
      },
      {
        "text": "\\(3553\\)",
        "correct": true,
        "feedback": "Correct. Only \\(3553\\) fits every clue."
      },
      {
        "text": "\\(3535\\)",
        "correct": false,
        "feedback": "Chose \\(3535\\). That swaps the tens and ones digits, so one clue fails. Only \\(3553\\) fits every clue.",
        "misconceptionId": "G4-CLUE:r5-C"
      },
      {
        "text": "\\(3563\\)",
        "correct": false,
        "feedback": "Chose \\(3563\\). Changed the tens digit, giving \\(3553 + 10 = 3563\\), and \\(3563 − 488 = 3075\\) rounds to \\(3080\\), not \\(3070\\).",
        "misconceptionId": "G4-ROUND:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number from several clues.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:r5-A",
        "description": "Chose \\(3455\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — Stopped after two clues: \\(3455\\) is odd and \\(3455 + 496 = 3951\\) rounds to \\(4000\\), but \\(3455 − 488 = 2967\\) rounds to \\(2970\\), not \\(3070\\).",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-CLUE:r5-C",
        "description": "Chose \\(3535\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — That swaps the tens and ones digits, so one clue fails.",
        "remediation": "Only \\(3553\\) fits every clue."
      },
      {
        "misconceptionId": "G4-ROUND:r5-D",
        "description": "Chose \\(3563\\)",
        "rootCause": "Rounding or Significant Figures Error — Changed the tens digit, giving \\(3553 + 10 = 3563\\), and \\(3563 − 488 = 3075\\) rounds to \\(3080\\), not \\(3070\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "A uniform shop takes ₹ \\(2545\\) and then another ₹ \\(4655\\). To estimate the total in rupees, which rounding is closer: to the nearest ten or to the nearest hundred? The numbers are \\(2545\\) and \\(4655\\).",
    "options": [
      {
        "text": "Nearest hundred, because its estimate is closer to the exact answer",
        "correct": true,
        "feedback": "Correct. The exact answer is \\(7200\\). Nearest ten gives \\(7210\\) and nearest hundred gives \\(7200\\), so the nearest hundred is closer."
      },
      {
        "text": "Nearest ten, because it gives the bigger estimate",
        "correct": false,
        "feedback": "Chose \"Nearest ten, because it gives the bigger estimate\". The bigger estimate is not always the closer one. The exact answer is \\(7200\\). Nearest ten gives \\(7210\\) and nearest hundred gives \\(7200\\), so the nearest hundred is closer.",
        "misconceptionId": "G4-ROUND:r6-B"
      },
      {
        "text": "Nearest ten, because its estimate is closer to the exact answer",
        "correct": false,
        "feedback": "Chose \"Nearest ten, because its estimate is closer to the exact answer\". That picks the other place; its estimate is further from the exact answer. The exact answer is \\(7200\\). Nearest ten gives \\(7210\\) and nearest hundred gives \\(7200\\), so the nearest hundred is closer.",
        "misconceptionId": "G4-ROUND:r6-C"
      },
      {
        "text": "Nearest hundred, because it rounds more of the digits",
        "correct": false,
        "feedback": "Chose \"Nearest hundred, because it rounds more of the digits\". That picks the right place but gives a wrong reason: closeness to the exact answer is what counts. The exact answer is \\(7200\\). Nearest ten gives \\(7210\\) and nearest hundred gives \\(7200\\), so the nearest hundred is closer.",
        "misconceptionId": "G4-ROUND:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the rounding that gives the closer estimate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r6-B",
        "description": "Chose Nearest ten, because it gives the bigger estimate",
        "rootCause": "Rounding or Significant Figures Error — Because it gives the bigger estimate\".",
        "remediation": "The bigger estimate is not always the closer one. The exact answer is \\(7200\\). Nearest ten gives \\(7210\\) and nearest hundred gives \\(7200\\), so the nearest hundred is closer."
      },
      {
        "misconceptionId": "G4-ROUND:r6-C",
        "description": "Chose Nearest ten, because its estimate is closer to the exact answer",
        "rootCause": "Rounding or Significant Figures Error — Because its estimate is closer to the exact answer\".",
        "remediation": "That picks the other place; its estimate is further from the exact answer. The exact answer is \\(7200\\). Nearest ten gives \\(7210\\) and nearest hundred gives \\(7200\\), so the nearest hundred is closer."
      },
      {
        "misconceptionId": "G4-ROUND:r6-D",
        "description": "Chose Nearest hundred, because it rounds more of the digits",
        "rootCause": "Rounding or Significant Figures Error — Because it rounds more of the digits\".",
        "remediation": "That picks the right place but gives a wrong reason: closeness to the exact answer is what counts. The exact answer is \\(7200\\). Nearest ten gives \\(7210\\) and nearest hundred gives \\(7200\\), so the nearest hundred is closer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "A village fund collects ₹ \\(282\\), ₹ \\(289\\), ₹ \\(884\\), ₹ \\(522\\) and ₹ \\(375\\) from five wards. How many rupees is that in all?",
    "options": [
      {
        "text": "\\(3236\\)",
        "correct": false,
        "feedback": "Chose \\(3236\\). That counts one number twice. \\(282 + 289 + 884 + 522 + 375 = 2352\\).",
        "misconceptionId": "G4-DOUBLE:r7-A"
      },
      {
        "text": "\\(1781\\)",
        "correct": false,
        "feedback": "Chose \\(1781\\). That leaves out two of the numbers. \\(282 + 289 + 884 + 522 + 375 = 2352\\).",
        "misconceptionId": "G4-DOUBLE:r7-B"
      },
      {
        "text": "\\(2342\\)",
        "correct": false,
        "feedback": "Chose \\(2342\\). Carried only \\(1\\) out of the ones column instead of \\(2\\): the ones make \\(22\\), so \\(2\\) is written and \\(2\\) carried, and a carry of \\(1\\) leaves the tens at \\(34\\) and the total \\(2342\\).",
        "misconceptionId": "G4-CARRY:r7-C"
      },
      {
        "text": "\\(2352\\)",
        "correct": true,
        "feedback": "Correct. \\(282 + 289 + 884 + 522 + 375 = 2352\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding five numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:r7-A",
        "description": "Chose \\(3236\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts one number twice.",
        "remediation": "\\(282 + 289 + 884 + 522 + 375 = 2352\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:r7-B",
        "description": "Chose \\(1781\\)",
        "rootCause": "Number Counted Twice or Left Out — That leaves out two of the numbers.",
        "remediation": "\\(282 + 289 + 884 + 522 + 375 = 2352\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r7-C",
        "description": "Chose \\(2342\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried only \\(1\\) out of the ones column instead of \\(2\\): the ones make \\(22\\), so \\(2\\) is written and \\(2\\) carried, and a carry of \\(1\\) leaves the tens at \\(34\\) and the total \\(2342\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "At a uniform shop Sana has ₹ \\(580\\). A price list shows shirt (₹ \\(400\\)), belt (₹ \\(430\\)), socks (₹ \\(270\\)), cap (₹ \\(420\\)), shoes (₹ \\(170\\)). Which two items can be bought together, leaving the least change, and how much change is left?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 824 92\" width=\"824\" height=\"92\" role=\"img\" aria-label=\"price list: shirt ₹ 400; belt ₹ 430; socks ₹ 270; cap ₹ 420; shoes ₹ 170; money 580\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>price list: shirt ₹ 400; belt ₹ 430; socks ₹ 270; cap ₹ 420; shoes ₹ 170; money 580</title>\n<rect width=\"824\" height=\"92\" rx=\"10\" fill=\"#effcf7\"/>\n<rect class=\"tag\" x=\"12\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"24\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"76.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">shirt</text>\n<text class=\"price\" x=\"76.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 400</text>\n<rect class=\"tag\" x=\"150\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"162\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"214.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">belt</text>\n<text class=\"price\" x=\"214.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 430</text>\n<rect class=\"tag\" x=\"288\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"300\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"352.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">socks</text>\n<text class=\"price\" x=\"352.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 270</text>\n<rect class=\"tag\" x=\"426\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"438\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"490.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">cap</text>\n<text class=\"price\" x=\"490.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 420</text>\n<rect class=\"tag\" x=\"564\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"576\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"628.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">shoes</text>\n<text class=\"price\" x=\"628.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 170</text>\n<rect class=\"purse\" x=\"706\" y=\"14\" width=\"96\" height=\"62\" rx=\"8\" fill=\"#ffe3a3\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<text x=\"754\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"#103a3a\">money</text>\n<text class=\"price\" x=\"754\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 580</text>\n</svg></div>",
    "options": [
      {
        "text": "the shirt and the shoes, with ₹ \\(10\\) change",
        "correct": true,
        "feedback": "Correct. Of the pairs that cost no more than ₹ \\(580\\), the greatest total is ₹ \\(570\\), which leaves ₹ \\(10\\) change."
      },
      {
        "text": "It cannot be told without the exact prices",
        "correct": false,
        "feedback": "Chose \"It cannot be told without the exact prices\". The prices are given, so it can be worked out. Of the pairs that cost no more than ₹ \\(580\\), the greatest total is ₹ \\(570\\), which leaves ₹ \\(10\\) change.",
        "misconceptionId": "G4-PAIRS:r8-B"
      },
      {
        "text": "the socks and the shoes, with ₹ \\(140\\) change",
        "correct": false,
        "feedback": "Chose the socks and the shoes, with ₹ \\(140\\) change. That pair can be bought, but it does not use the money best: another pair leaves less change. Of the pairs that cost no more than ₹ \\(580\\), the greatest total is ₹ \\(570\\), which leaves ₹ \\(10\\) change.",
        "misconceptionId": "G4-PAIRS:r8-C"
      },
      {
        "text": "Only the shoes, with ₹ \\(410\\) change",
        "correct": false,
        "feedback": "Chose \"Only the shoes, with ₹ \\(410\\) change\". That is one item only; two items are asked for. Of the pairs that cost no more than ₹ \\(580\\), the greatest total is ₹ \\(570\\), which leaves ₹ \\(10\\) change.",
        "misconceptionId": "G4-PAIRS:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing items that fit a budget.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:r8-B",
        "description": "Chose It cannot be told without the exact prices",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — The prices are given, so it can be worked out.",
        "remediation": "Of the pairs that cost no more than ₹ \\(580\\), the greatest total is ₹ \\(570\\), which leaves ₹ \\(10\\) change."
      },
      {
        "misconceptionId": "G4-PAIRS:r8-C",
        "description": "Chose the socks and the shoes, with ₹ \\(140\\) change",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That pair can be bought, but it does not use the money best: another pair leaves less change.",
        "remediation": "Of the pairs that cost no more than ₹ \\(580\\), the greatest total is ₹ \\(570\\), which leaves ₹ \\(10\\) change."
      },
      {
        "misconceptionId": "G4-PAIRS:r8-D",
        "description": "Chose Only the shoes, with ₹ \\(410\\) change",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — With ₹ \\(410\\) change\".",
        "remediation": "That is one item only; two items are asked for. Of the pairs that cost no more than ₹ \\(580\\), the greatest total is ₹ \\(570\\), which leaves ₹ \\(10\\) change."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "There is ₹ \\(1240\\) in a savings jar. First ₹ \\(299\\) goes in, then ₹ \\(198\\) comes out, then ₹ \\(999\\) goes in. How many rupees are in the jar now?",
    "options": [
      {
        "text": "\\(2350\\)",
        "correct": false,
        "feedback": "Chose \\(2350\\). Counted a carry into the tens that is not there when adding \\(1240 + 299\\): \\(4 + 9 + 1 = 14\\) instead of \\(4 + 9 = 13\\), giving \\(1549\\), then \\(1549 − 198 + 999 = 2350\\).",
        "misconceptionId": "G4-CARRY:r9-A"
      },
      {
        "text": "\\(2341\\)",
        "correct": false,
        "feedback": "Chose \\(2341\\). That forgets the last adjustment. \\(1240 + 299 − 198 + 999 = 2340\\).",
        "misconceptionId": "G4-NEARMULT:r9-B"
      },
      {
        "text": "\\(2342\\)",
        "correct": false,
        "feedback": "Chose \\(2342\\). That adjusts the first step the wrong way. \\(1240 + 299 − 198 + 999 = 2340\\).",
        "misconceptionId": "G4-NEARMULT:r9-C"
      },
      {
        "text": "\\(2340\\)",
        "correct": true,
        "feedback": "Correct. Work through each step with its near multiple and adjust: \\(1240 + 299 − 198 + 999 = 2340\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding and subtracting numbers just under a multiple of ten.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:r9-A",
        "description": "Chose \\(2350\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Counted a carry into the tens that is not there when adding \\(1240 + 299\\): \\(4 + 9 + 1 = 14\\) instead of \\(4 + 9 = 13\\), giving \\(1549\\), then \\(1549 − 198 + 999 = 2350\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-NEARMULT:r9-B",
        "description": "Chose \\(2341\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That forgets the last adjustment.",
        "remediation": "\\(1240 + 299 − 198 + 999 = 2340\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:r9-C",
        "description": "Chose \\(2342\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts the first step the wrong way.",
        "remediation": "\\(1240 + 299 − 198 + 999 = 2340\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "How long is the journey from \\(1649\\) to \\(2200\\) if it is made in hops that stop first at the next ten, then at the next thousand, and then at \\(2200\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 150\" width=\"760\" height=\"150\" role=\"img\" aria-label=\"number line from 1639 to 2210, marks every 100, empty line: only the start and the target are labelled; a hop from 1649 to 1650; a hop from 1650 to 2000; a hop from 2000 to 2200\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 1639 to 2210, marks every 100, empty line: only the start and the target are labelled; a hop from 1649 to 1650; a hop from 1650 to 2000; a hop from 2000 to 2200</title>\n<rect width=\"760\" height=\"150\" rx=\"10\" fill=\"#effcf7\"/>\n<line x1=\"26\" y1=\"100\" x2=\"734\" y2=\"100\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<polygon points=\"20,100 30,95 30,105\" fill=\"#103a3a\"/>\n<polygon points=\"740,100 730,95 730,105\" fill=\"#103a3a\"/>\n<line class=\"tick\" data-value=\"1700\" x1=\"120.51\" y1=\"94\" x2=\"120.51\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"1800\" x1=\"236.09\" y1=\"94\" x2=\"236.09\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"1900\" x1=\"351.68\" y1=\"94\" x2=\"351.68\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"2000\" x1=\"467.27\" y1=\"94\" x2=\"467.27\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"2100\" x1=\"582.85\" y1=\"94\" x2=\"582.85\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"2200\" x1=\"698.44\" y1=\"94\" x2=\"698.44\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"61.6\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"61.56\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">1649</text>\n<circle cx=\"698.4\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"698.44\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">2200</text>\n<path class=\"hop\" d=\"M 61.56 94 Q 62.14 58.0 62.71 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"62.7,94 56.7,85 67.7,86\" fill=\"#e8501f\"/>\n<circle cx=\"62.7\" cy=\"100\" r=\"3.5\" fill=\"#e8501f\"/>\n<path class=\"hop\" d=\"M 62.71 94 Q 264.99 38.0 467.27 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"467.3,94 461.3,85 472.3,86\" fill=\"#e8501f\"/>\n<circle cx=\"467.3\" cy=\"100\" r=\"3.5\" fill=\"#e8501f\"/>\n<path class=\"hop\" d=\"M 467.27 94 Q 582.85 38.0 698.44 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"698.4,94 692.4,85 703.4,86\" fill=\"#e8501f\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(552\\)",
        "correct": false,
        "feedback": "Chose \\(552\\). That counts the first hop twice. The hops are \\(1\\), \\(350\\) and \\(200\\): \\(1 + 350 + 200 = 551\\).",
        "misconceptionId": "G4-NUMLINE:r10-A"
      },
      {
        "text": "\\(549\\)",
        "correct": false,
        "feedback": "Chose \\(549\\). That takes the first hop away, but every hop goes on. \\(1 + 350 + 200 = 551\\).",
        "misconceptionId": "G4-NUMLINE:r10-B"
      },
      {
        "text": "\\(551\\)",
        "correct": true,
        "feedback": "Correct. The hops are \\(1\\), \\(350\\) and \\(200\\). \\(1 + 350 + 200 = 551\\)."
      },
      {
        "text": "\\(200\\)",
        "correct": false,
        "feedback": "Chose \\(200\\). That is the last hop only. Add all three hops: \\(1 + 350 + 200 = 551\\).",
        "misconceptionId": "G4-NUMLINE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a difference with three hops through tens and hundreds.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:r10-A",
        "description": "Chose \\(552\\)",
        "rootCause": "Number Line Reading Error — That counts the first hop twice.",
        "remediation": "The hops are \\(1\\), \\(350\\) and \\(200\\): \\(1 + 350 + 200 = 551\\)."
      },
      {
        "misconceptionId": "G4-NUMLINE:r10-B",
        "description": "Chose \\(549\\)",
        "rootCause": "Number Line Reading Error — That takes the first hop away, but every hop goes on.",
        "remediation": "\\(1 + 350 + 200 = 551\\)."
      },
      {
        "misconceptionId": "G4-NUMLINE:r10-D",
        "description": "Chose \\(200\\)",
        "rootCause": "Number Line Reading Error — That is the last hop only.",
        "remediation": "Add all three hops: \\(1 + 350 + 200 = 551\\)."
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
  title: "Addition and Subtraction — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 35-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every addition and subtraction cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 35 minutes for them. Some are quick one-step questions that should take well under a minute; others are longer problems that can take two or three minutes, so plan your time. Some of the timed questions are traps: they look routine but hide a common pitfall. Read each one carefully before you answer. The last four diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
