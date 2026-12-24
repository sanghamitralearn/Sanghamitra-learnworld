// Addition and Subtraction — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch02-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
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
    "backward": "Counting on in fifties from a four-digit number that ends in hundreds, from earlier years.",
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
    "backward": "Rounding a four-digit number to the nearest ten by looking at the ones digit, from earlier years.",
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
    "backward": "Adding two four-digit numbers in columns with carrying up through the thousands, from earlier years.",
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
    "backward": "Joining two amounts of grain in kilograms by adding four-digit numbers, from earlier years.",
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
        "feedback": "Chose \\(9460\\). That is a slip in the main addition with \\(1000\\). \\(8471 + 999 = 8471 + 1000 − 1 = 9470\\).",
        "misconceptionId": "G4-ARITH:w5-D"
      }
    ],
    "retryHint": "Add the nearest multiple of ten or hundred, then take away the extra that you added.",
    "backward": "Adding nine hundred ninety nine by adding one thousand and taking one away, from earlier years.",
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
        "misconceptionId": "G4-ARITH:w5-D",
        "description": "Chose \\(9460\\)",
        "rootCause": "Computation Error — That is a slip in the main addition with \\(1000\\).",
        "remediation": "\\(8471 + 999 = 8471 + 1000 − 1 = 9470\\)."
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
        "feedback": "Chose \\(5377 − 398 = 4989\\). That sentence has a slip of \\(10\\) in its answer, so it is not true. The true sentence is \\(5377 − 398 = 4979\\).",
        "misconceptionId": "G4-ARITH:w6-A"
      },
      {
        "text": "\\(5377 − 398 = 4979\\)",
        "correct": true,
        "feedback": "Correct. The true sentence is \\(5377 − 398 = 4979\\)."
      },
      {
        "text": "\\(5377 − 398 = 4799\\)",
        "correct": false,
        "feedback": "Chose \\(5377 − 398 = 4799\\). That has the right digits in the wrong places. The true sentence is \\(5377 − 398 = 4979\\).",
        "misconceptionId": "G4-OTHER:w6-C"
      },
      {
        "text": "\\(5377 − 398 = 5775\\)",
        "correct": false,
        "feedback": "Chose \\(5377 − 398 = 5775\\). That uses the opposite operation to the one in the sentence. The true sentence is \\(5377 − 398 = 4979\\).",
        "misconceptionId": "G4-WRONGOP:w6-D"
      }
    ],
    "retryHint": "Work out each side of the sentence; a true sentence has the same value on both sides.",
    "backward": "Taking away a number just under a hundred by taking the hundred and giving back two, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ARITH:w6-A",
        "description": "Chose \\(5377 − 398 = 4989\\)",
        "rootCause": "Computation Error — That sentence has a slip of \\(10\\) in its answer, so it is not true.",
        "remediation": "The true sentence is \\(5377 − 398 = 4979\\)."
      },
      {
        "misconceptionId": "G4-OTHER:w6-C",
        "description": "Chose \\(5377 − 398 = 4799\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That has the right digits in the wrong places.",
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
    "backward": "Counting back in fifties from a four-digit number that crosses a thousand, from earlier years.",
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
        "feedback": "Chose \\(87\\,000\\). That is ten times too large. The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(8654\\) rounds to \\(8700\\).",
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
    "backward": "Rounding a four-digit number to the nearest hundred by looking at the tens digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w8-A",
        "description": "Chose \\(87\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large.",
        "remediation": "The digit in the tens place decides: \\(5\\) is \\(5\\) or more, so round up, and \\(8654\\) rounds to \\(8700\\)."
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
    "backward": "Subtracting a three-digit number from a number with a zero in the tens place, from earlier years.",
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
    "question": "A storeroom ends Thursday with \\(4350\\) packets of rice. Here is what happened on each day. Monday: sent out \\(412\\) packets. Tuesday: received \\(760\\) packets. Wednesday: sent out \\(358\\) packets. Thursday: sent out \\(195\\) packets. Which statement is true?",
    "options": [
      {
        "text": "The storeroom began Monday with \\(6075\\) packets.",
        "correct": false,
        "feedback": "Chose The storeroom began Monday with \\(6075\\) packets. That undoes the \\(760\\) received by adding it, but a gain is undone by taking it away. Undo each change from the end: \\(4350 + 195 + 358 − 760 + 412 = 4555\\).",
        "misconceptionId": "G4-INVERSE:d2-A"
      },
      {
        "text": "The storeroom began Monday with \\(3839\\) packets.",
        "correct": false,
        "feedback": "Chose The storeroom began Monday with \\(3839\\) packets. That undoes the \\(358\\) sent out by taking it away, but a loss is undone by adding it back. Undo each change from the end: \\(4350 + 195 + 358 − 760 + 412 = 4555\\).",
        "misconceptionId": "G4-INVERSE:d2-B"
      },
      {
        "text": "The storeroom began Monday with \\(4555\\) packets.",
        "correct": true,
        "feedback": "Correct. Undo each change from the end: \\(4350 + 195 + 358 − 760 + 412 = 4555\\)."
      },
      {
        "text": "The storeroom began Monday with \\(5315\\) packets.",
        "correct": false,
        "feedback": "Chose The storeroom began Monday with \\(5315\\) packets. That leaves out the \\(760\\) received, so only the amounts sent out are put back. Undo each change from the end: \\(4350 + 195 + 358 − 760 + 412 = 4555\\).",
        "misconceptionId": "G4-INCOMPLETE:d2-D"
      }
    ],
    "backward": "Working backwards through a list of changes to find the starting amount, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:d2-A",
        "description": "Chose The storeroom began Monday with \\(6075\\) packets.",
        "rootCause": "Inverse Operation Not Used to Check — That undoes the \\(760\\) received by adding it, but a gain is undone by taking it away.",
        "remediation": "Undo each change from the end: \\(4350 + 195 + 358 − 760 + 412 = 4555\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d2-B",
        "description": "Chose The storeroom began Monday with \\(3839\\) packets.",
        "rootCause": "Inverse Operation Not Used to Check — That undoes the \\(358\\) sent out by taking it away, but a loss is undone by adding it back.",
        "remediation": "Undo each change from the end: \\(4350 + 195 + 358 − 760 + 412 = 4555\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d2-D",
        "description": "Chose The storeroom began Monday with \\(5315\\) packets.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That leaves out the \\(760\\) received, so only the amounts sent out are put back.",
        "remediation": "Undo each change from the end: \\(4350 + 195 + 358 − 760 + 412 = 4555\\)."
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
    "backward": "Adding two four-digit numbers in columns with carrying into the thousands, from earlier years.",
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
    "question": "Two columns of a table list the first week as \\(492\\), \\(697\\), \\(127\\), \\(588\\) and the second week as \\(780\\), \\(878\\), \\(286\\), \\(203\\). Which total of all eight numbers is reasonable?",
    "options": [
      {
        "text": "\\(4051\\)",
        "correct": true,
        "feedback": "Correct. Rounding each number to the nearest hundred gives about \\(4100\\). The exact total is \\(4051\\)."
      },
      {
        "text": "\\(1904\\)",
        "correct": false,
        "feedback": "Chose \\(1904\\). That uses only some of the numbers. Rounding each number gives about \\(4100\\), and the total is \\(4051\\).",
        "misconceptionId": "G4-DOUBLE:d4-B"
      },
      {
        "text": "\\(8102\\)",
        "correct": false,
        "feedback": "Chose \\(8102\\). That is about double the total. Rounding each number gives about \\(4100\\), and the total is \\(4051\\).",
        "misconceptionId": "G4-ROUND:d4-C"
      },
      {
        "text": "\\(405\\)",
        "correct": false,
        "feedback": "Chose \\(405\\). That is far too small for the numbers added together. Rounding each number gives about \\(4100\\), and the total is \\(4051\\).",
        "misconceptionId": "G4-ROUND:d4-D"
      }
    ],
    "backward": "Rounding eight numbers to the nearest hundred before adding to judge a total, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d4-B",
        "description": "Chose \\(1904\\)",
        "rootCause": "Number Counted Twice or Left Out — That uses only some of the numbers.",
        "remediation": "Rounding each number gives about \\(4100\\), and the total is \\(4051\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d4-C",
        "description": "Chose \\(8102\\)",
        "rootCause": "Rounding or Significant Figures Error — That is about double the total.",
        "remediation": "Rounding each number gives about \\(4100\\), and the total is \\(4051\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d4-D",
        "description": "Chose \\(405\\)",
        "rootCause": "Rounding or Significant Figures Error — That is far too small for the numbers added together.",
        "remediation": "Rounding each number gives about \\(4100\\), and the total is \\(4051\\)."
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
        "feedback": "Chose \\(6509\\). That adjusts the first step by \\(10\\) or \\(100\\) instead of the real difference. \\(5418 + 299 − 198 + 999 = 6518\\).",
        "misconceptionId": "G4-NEARMULT:d5-D"
      }
    ],
    "backward": "Adding and taking away numbers just below a multiple of a hundred or a thousand, from earlier years.",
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
        "misconceptionId": "G4-NEARMULT:d5-D",
        "description": "Chose \\(6509\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts the first step by \\(10\\) or \\(100\\) instead of the real difference.",
        "remediation": "\\(5418 + 299 − 198 + 999 = 6518\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "tier": "C",
    "question": "A water tank shows \\(2900\\) litres. It is filled in \\(4\\) steps of \\(100\\) litres, and then \\(3\\) steps of \\(10\\) litres are let out. How many litres does it show now?",
    "options": [
      {
        "text": "\\(3270\\)",
        "correct": true,
        "feedback": "Correct. On: \\(4\\) steps of \\(100\\) make \\(400\\); back: \\(3\\) steps of \\(10\\) make \\(30\\). \\(2900 + 400 − 30 = 3270\\)."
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
    "backward": "Counting on in hundreds and back in tens from a number near three thousand, from earlier years.",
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
    "question": "A learner wants to find the answer by counting up from the smaller number. Which of these subtractions is the quickest to work out that way?",
    "options": [
      {
        "text": "\\(7000 − 1996\\)",
        "correct": false,
        "feedback": "Chose \\(7000 − 1996\\). The two numbers are far apart, with a gap of \\(5004\\), so counting up takes many hops. Counting up is quick only when the numbers are close, as in \\(6012 − 5988\\), where the gap is \\(24\\).",
        "misconceptionId": "G4-NUMLINE:d7-A"
      },
      {
        "text": "\\(6012 − 5988\\)",
        "correct": true,
        "feedback": "Correct. \\(5988\\) to \\(6000\\) is \\(12\\) and \\(6000\\) to \\(6012\\) is \\(12\\) more, so the gap is \\(24\\) in two short hops."
      },
      {
        "text": "\\(9205 − 3178\\)",
        "correct": false,
        "feedback": "Chose \\(9205 − 3178\\). The two numbers are far apart, with a gap of \\(6027\\), so counting up is a long way. Counting up is quick only when the numbers are close, as in \\(6012 − 5988\\), where the gap is \\(24\\).",
        "misconceptionId": "G4-COUNT:d7-C"
      },
      {
        "text": "\\(8450 − 2300\\)",
        "correct": false,
        "feedback": "Chose \\(8450 − 2300\\). This is easy by subtracting the thousands and hundreds, but the gap is \\(6150\\), so counting up is not short. Counting up is quick only when the numbers are close, as in \\(6012 − 5988\\), where the gap is \\(24\\).",
        "misconceptionId": "G4-STEPCOUNT:d7-D"
      }
    ],
    "backward": "Counting up from the smaller number to find the difference of two close four-digit numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d7-A",
        "description": "Chose \\(7000 − 1996\\)",
        "rootCause": "Number Line Reading Error — The two numbers are far apart, with a gap of \\(5004\\), so counting up takes many hops.",
        "remediation": "Counting up is quick only when the numbers are close, as in \\(6012 − 5988\\), where the gap is \\(24\\)."
      },
      {
        "misconceptionId": "G4-COUNT:d7-C",
        "description": "Chose \\(9205 − 3178\\)",
        "rootCause": "Counting Off-By-One — The two numbers are far apart, with a gap of \\(6027\\), so counting up is a long way.",
        "remediation": "Counting up is quick only when the numbers are close, as in \\(6012 − 5988\\), where the gap is \\(24\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d7-D",
        "description": "Chose \\(8450 − 2300\\)",
        "rootCause": "Counting Pattern Step Misapplied — This is easy by subtracting the thousands and hundreds, but the gap is \\(6150\\), so counting up is not short.",
        "remediation": "Counting up is quick only when the numbers are close, as in \\(6012 − 5988\\), where the gap is \\(24\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "tier": "C",
    "question": "Two classes collected money for a charity, in rupees, over five days. Class A: \\(245\\), \\(318\\), \\(126\\), \\(407\\), \\(260\\). Class B: \\(190\\), \\(275\\), \\(333\\), \\(148\\), \\(216\\). Which statement about the two totals is true?",
    "options": [
      {
        "text": "Class B collected ₹ \\(194\\) more than Class A",
        "correct": false,
        "feedback": "Chose \"Class B collected ₹ \\(194\\) more than Class A\". That has the right gap but the wrong class ahead. Class A total is \\(1356\\) and Class B total is \\(1162\\), so Class A is ahead by \\(1356 − 1162 = 194\\).",
        "misconceptionId": "G4-WRONGQ:d8-A"
      },
      {
        "text": "Class A collected ₹ \\(1356\\) more than Class B",
        "correct": false,
        "feedback": "Chose \"Class A collected ₹ \\(1356\\) more than Class B\". That gives Class A's whole total as the gap. Class A total is \\(1356\\) and Class B total is \\(1162\\), so Class A is ahead by \\(1356 − 1162 = 194\\).",
        "misconceptionId": "G4-STEPCOUNT:d8-B"
      },
      {
        "text": "Class A collected ₹ \\(194\\) more than Class B",
        "correct": true,
        "feedback": "Correct. Class A total is \\(1356\\) and Class B total is \\(1162\\), so Class A is ahead by \\(1356 − 1162 = 194\\)."
      },
      {
        "text": "Class A collected ₹ \\(214\\) more than Class B",
        "correct": false,
        "feedback": "Chose \"Class A collected ₹ \\(214\\) more than Class B\". That drops the \\(2\\) carried from the ones into the tens when adding Class B, giving \\(1142\\) instead of \\(1162\\). Class A total is \\(1356\\) and Class B total is \\(1162\\), so Class A is ahead by \\(1356 − 1162 = 194\\).",
        "misconceptionId": "G4-CARRY:d8-D"
      }
    ],
    "backward": "Adding five three-digit amounts in a column and comparing two totals by subtraction, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d8-A",
        "description": "Chose Class B collected ₹ \\(194\\) more than Class A",
        "rootCause": "Wrong Value Reported — That has the right gap but the wrong class ahead.",
        "remediation": "Class A total is \\(1356\\) and Class B total is \\(1162\\), so Class A is ahead by \\(1356 − 1162 = 194\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d8-B",
        "description": "Chose Class A collected ₹ \\(1356\\) more than Class B",
        "rootCause": "Counting Pattern Step Misapplied — That gives Class A's whole total as the gap.",
        "remediation": "Class A total is \\(1356\\) and Class B total is \\(1162\\), so Class A is ahead by \\(1356 − 1162 = 194\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d8-D",
        "description": "Chose Class A collected ₹ \\(214\\) more than Class B",
        "rootCause": "Carry Missed or Doubled When Adding — That drops the \\(2\\) carried from the ones into the tens when adding Class B, giving \\(1142\\) instead of \\(1162\\).",
        "remediation": "Class A total is \\(1356\\) and Class B total is \\(1162\\), so Class A is ahead by \\(1356 − 1162 = 194\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "C",
    "question": "A number has \\(349\\) taken away, then \\(502\\) added, then \\(188\\) taken away, then \\(99\\) added, and the result is \\(4260\\). What was the number at the start?",
    "options": [
      {
        "text": "\\(5398\\)",
        "correct": false,
        "feedback": "Chose \\(5398\\). That adds all the numbers in the sentence to \\(4260\\), but each change must be undone with its inverse. Undo each change from the end: \\(4260 − 99 = 4161\\), then \\(4161 + 188 = 4349\\), then \\(4349 − 502 = 3847\\), then \\(3847 + 349 = 4196\\).",
        "misconceptionId": "G4-INVERSE:d9-A"
      },
      {
        "text": "\\(4295\\)",
        "correct": false,
        "feedback": "Chose \\(4295\\). That skips undoing the last change, + \\(99\\), so the \\(99\\) is never taken away. Undo each change from the end: \\(4260 − 99 = 4161\\), then \\(4161 + 188 = 4349\\), then \\(4349 − 502 = 3847\\), then \\(3847 + 349 = 4196\\).",
        "misconceptionId": "G4-INVERSE:d9-B"
      },
      {
        "text": "\\(4196\\)",
        "correct": true,
        "feedback": "Correct. Undo each change from the end: \\(4260 − 99 = 4161\\), then \\(4161 + 188 = 4349\\), then \\(4349 − 502 = 3847\\), then \\(3847 + 349 = 4196\\)."
      },
      {
        "text": "\\(5200\\)",
        "correct": false,
        "feedback": "Chose \\(5200\\). That undoes + \\(502\\) by adding \\(502\\) again, but an addition is undone by taking away. Undo each change from the end: \\(4260 − 99 = 4161\\), then \\(4161 + 188 = 4349\\), then \\(4349 − 502 = 3847\\), then \\(3847 + 349 = 4196\\).",
        "misconceptionId": "G4-INVERSE:d9-D"
      }
    ],
    "backward": "Working backwards through a list of changes to find the starting number, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:d9-A",
        "description": "Chose \\(5398\\)",
        "rootCause": "Inverse Operation Not Used to Check — That adds all the numbers in the sentence to \\(4260\\), but each change must be undone with its inverse.",
        "remediation": "Undo each change from the end: \\(4260 − 99 = 4161\\), then \\(4161 + 188 = 4349\\), then \\(4349 − 502 = 3847\\), then \\(3847 + 349 = 4196\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d9-B",
        "description": "Chose \\(4295\\)",
        "rootCause": "Inverse Operation Not Used to Check — That skips undoing the last change, + \\(99\\), so the \\(99\\) is never taken away.",
        "remediation": "Undo each change from the end: \\(4260 − 99 = 4161\\), then \\(4161 + 188 = 4349\\), then \\(4349 − 502 = 3847\\), then \\(3847 + 349 = 4196\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d9-D",
        "description": "Chose \\(5200\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes + \\(502\\) by adding \\(502\\) again, but an addition is undone by taking away.",
        "remediation": "Undo each change from the end: \\(4260 − 99 = 4161\\), then \\(4161 + 188 = 4349\\), then \\(4349 − 502 = 3847\\), then \\(3847 + 349 = 4196\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "tier": "T",
    "question": "A scorer is adding \\(36\\), \\(64\\), \\(58\\), \\(71\\), \\(39\\), \\(47\\), \\(82\\) and \\(25\\) and wants a pair that makes exactly \\(100\\) to start with. Which pair should be used?",
    "options": [
      {
        "text": "\\(36 + 64\\)",
        "correct": true,
        "feedback": "Correct. \\(36 + 64 = 100\\), because the ones \\(6 + 4\\) make ten and the tens \\(3 + 6\\) plus the carried one make ten."
      },
      {
        "text": "\\(58 + 82\\)",
        "correct": false,
        "feedback": "Chose \\(58 + 82\\). The ones \\(8 + 2\\) make ten, but the tens \\(5 + 8\\) are too big, and \\(58 + 82 = 140\\). The pair that makes exactly \\(100\\) is \\(36 + 64\\).",
        "misconceptionId": "G4-PAIRS:d10-B"
      },
      {
        "text": "\\(39 + 71\\)",
        "correct": false,
        "feedback": "Chose \\(39 + 71\\). The ones \\(9 + 1\\) make ten, but the tens \\(3 + 7\\) plus the carried one are too big, and \\(39 + 71 = 110\\). The pair that makes exactly \\(100\\) is \\(36 + 64\\).",
        "misconceptionId": "G4-CARRY:d10-C"
      },
      {
        "text": "\\(39 + 64\\)",
        "correct": false,
        "feedback": "Chose \\(39 + 64\\). That is close to \\(100\\) but it does not reach it, since \\(39 + 64 = 103\\) and the ones \\(9 + 4\\) do not make ten. The pair that makes exactly \\(100\\) is \\(36 + 64\\).",
        "misconceptionId": "G4-PAIRS:d10-D"
      }
    ],
    "backward": "Pairing two numbers whose ones digits make ten and whose tens then reach a hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d10-B",
        "description": "Chose \\(58 + 82\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — The ones \\(8 + 2\\) make ten, but the tens \\(5 + 8\\) are too big, and \\(58 + 82 = 140\\).",
        "remediation": "The pair that makes exactly \\(100\\) is \\(36 + 64\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d10-C",
        "description": "Chose \\(39 + 71\\)",
        "rootCause": "Carry Missed or Doubled When Adding — The ones \\(9 + 1\\) make ten, but the tens \\(3 + 7\\) plus the carried one are too big, and \\(39 + 71 = 110\\).",
        "remediation": "The pair that makes exactly \\(100\\) is \\(36 + 64\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:d10-D",
        "description": "Chose \\(39 + 64\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That is close to \\(100\\) but it does not reach it, since \\(39 + 64 = 103\\) and the ones \\(9 + 4\\) do not make ten.",
        "remediation": "The pair that makes exactly \\(100\\) is \\(36 + 64\\)."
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
        "feedback": "Chose \\(347\\). That drops \\(10\\) in the addition, so it is \\(10\\) less than the total. \\(7 + 150 + 200 = 357\\).",
        "misconceptionId": "G4-OTHER:d11-B"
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
    "backward": "Hopping from a four-digit number to the next ten then the next thousand, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d11-A",
        "description": "Chose \\(177\\)",
        "rootCause": "Number Line Reading Error — That uses a last hop of \\(20\\), but the last hop is \\(200\\).",
        "remediation": "\\(7 + 150 + 200 = 357\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d11-B",
        "description": "Chose \\(347\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That drops \\(10\\) in the addition, so it is \\(10\\) less than the total.",
        "remediation": "\\(7 + 150 + 200 = 357\\)."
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
        "feedback": "Chose \\(4293\\). That uses the wrong number from the question in the subtraction. \\(4647 − 1611 = 3036\\).",
        "misconceptionId": "G4-OTHER:d12-A"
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
        "feedback": "Chose \\(3026\\). That is a slip in one column of the subtraction. \\(4647 − 1611 = 3036\\).",
        "misconceptionId": "G4-ARITH:d12-D"
      }
    ],
    "backward": "Finding what is left after two subtractions by using the start and the end, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d12-A",
        "description": "Chose \\(4293\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That uses the wrong number from the question in the subtraction.",
        "remediation": "\\(4647 − 1611 = 3036\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:d12-C",
        "description": "Chose \\(6258\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That adds the numbers shown instead of taking one from the other.",
        "remediation": "\\(4647 − 1611 = 3036\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d12-D",
        "description": "Chose \\(3026\\)",
        "rootCause": "Computation Error — That is a slip in one column of the subtraction.",
        "remediation": "\\(4647 − 1611 = 3036\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "tier": "T",
    "question": "Meena estimates \\(2764 + 1948\\) by rounding each number to the nearest ten. Farid rounds each number to the nearest hundred. Whose estimate is closer to the exact answer?",
    "options": [
      {
        "text": "Farid's, because rounding to the nearest hundred is the more careful rounding",
        "correct": false,
        "feedback": "Chose \"Farid's, because rounding to the nearest hundred is the more careful rounding\". Rounding to a bigger place moves each number further, so it is usually less exact. The exact answer is \\(4712\\). Meena's estimate is \\(2760 + 1950 = 4710\\), which is \\(2\\) away. Farid's is \\(2800 + 1900 = 4700\\), which is \\(12\\) away.",
        "misconceptionId": "G4-ROUND:d13-A"
      },
      {
        "text": "Meena's, because her estimate is \\(2\\) away from the exact answer and Farid's is \\(12\\) away",
        "correct": true,
        "feedback": "Correct. The exact answer is \\(4712\\). Meena's estimate is \\(2760 + 1950 = 4710\\), which is \\(2\\) away. Farid's is \\(2800 + 1900 = 4700\\), which is \\(12\\) away."
      },
      {
        "text": "Both are equally close, because each estimate is within \\(20\\) of the exact answer",
        "correct": false,
        "feedback": "Chose \"Both are equally close, because each estimate is within \\(20\\) of the exact answer\". Being within \\(20\\) does not make them equally close: \\(2\\) away is closer than \\(12\\) away. The exact answer is \\(4712\\). Meena's estimate is \\(4710\\) and Farid's is \\(4700\\).",
        "misconceptionId": "G4-ROUND:d13-C"
      },
      {
        "text": "Meena's, because her estimate of \\(4710\\) is the exact answer",
        "correct": false,
        "feedback": "Chose \"Meena's, because her estimate of \\(4710\\) is the exact answer\". An estimate is not the exact answer here: \\(2764 + 1948 = 4712\\), not \\(4710\\). Meena's estimate is \\(2\\) away and Farid's \\(4700\\) is \\(12\\) away, so Meena's is closer but not exact.",
        "misconceptionId": "G4-ROUND:d13-D"
      }
    ],
    "backward": "Comparing how far a rounded estimate stays from the exact sum when rounding to ten or to hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d13-A",
        "description": "Chose Farid's, because rounding to the nearest hundred is the more careful rounding",
        "rootCause": "Rounding or Significant Figures Error — Because rounding to the nearest hundred is the more careful rounding\".",
        "remediation": "Rounding to a bigger place moves each number further, so it is usually less exact. The exact answer is \\(4712\\). Meena's estimate is \\(2760 + 1950 = 4710\\), which is \\(2\\) away. Farid's is \\(2800 + 1900 = 4700\\), which is \\(12\\) away."
      },
      {
        "misconceptionId": "G4-ROUND:d13-C",
        "description": "Chose Both are equally close, because each estimate is within \\(20\\) of the exact answer",
        "rootCause": "Rounding or Significant Figures Error — Because each estimate is within \\(20\\) of the exact answer\".",
        "remediation": "Being within \\(20\\) does not make them equally close: \\(2\\) away is closer than \\(12\\) away. The exact answer is \\(4712\\). Meena's estimate is \\(4710\\) and Farid's is \\(4700\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d13-D",
        "description": "Chose Meena's, because her estimate of \\(4710\\) is the exact answer",
        "rootCause": "Rounding or Significant Figures Error — Because her estimate of \\(4710\\) is the exact answer\".",
        "remediation": "An estimate is not the exact answer here: \\(2764 + 1948 = 4712\\), not \\(4710\\). Meena's estimate is \\(2\\) away and Farid's \\(4700\\) is \\(12\\) away, so Meena's is closer but not exact."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "tier": "S",
    "question": "On an empty number line Kavya hops from \\(4860\\) to \\(4900\\) and then from \\(4900\\) to \\(5130\\). Which statement about the distance from \\(4860\\) to \\(5130\\) is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 150\" width=\"760\" height=\"150\" role=\"img\" aria-label=\"number line from 4760 to 5230, marks every 10, empty line: only the numbers named are shown; a hop from 4860 to 4900; a hop from 4900 to 5130\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 4760 to 5230, marks every 10, empty line: only the numbers named are shown; a hop from 4860 to 4900; a hop from 4900 to 5130</title>\n<rect width=\"760\" height=\"150\" rx=\"10\" fill=\"#effcf7\"/>\n<line x1=\"26\" y1=\"100\" x2=\"734\" y2=\"100\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<polygon points=\"20,100 30,95 30,105\" fill=\"#103a3a\"/>\n<polygon points=\"740,100 730,95 730,105\" fill=\"#103a3a\"/>\n<line class=\"tick\" data-value=\"4760\" x1=\"50.00\" y1=\"94\" x2=\"50.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4770\" x1=\"64.04\" y1=\"94\" x2=\"64.04\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4780\" x1=\"78.09\" y1=\"94\" x2=\"78.09\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4790\" x1=\"92.13\" y1=\"94\" x2=\"92.13\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4800\" x1=\"106.17\" y1=\"94\" x2=\"106.17\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4810\" x1=\"120.21\" y1=\"94\" x2=\"120.21\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4820\" x1=\"134.26\" y1=\"94\" x2=\"134.26\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4830\" x1=\"148.30\" y1=\"94\" x2=\"148.30\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4840\" x1=\"162.34\" y1=\"94\" x2=\"162.34\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4850\" x1=\"176.38\" y1=\"94\" x2=\"176.38\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4860\" x1=\"190.43\" y1=\"94\" x2=\"190.43\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4870\" x1=\"204.47\" y1=\"94\" x2=\"204.47\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4880\" x1=\"218.51\" y1=\"94\" x2=\"218.51\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4890\" x1=\"232.55\" y1=\"94\" x2=\"232.55\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4900\" x1=\"246.60\" y1=\"94\" x2=\"246.60\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4910\" x1=\"260.64\" y1=\"94\" x2=\"260.64\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4920\" x1=\"274.68\" y1=\"94\" x2=\"274.68\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4930\" x1=\"288.72\" y1=\"94\" x2=\"288.72\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4940\" x1=\"302.77\" y1=\"94\" x2=\"302.77\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4950\" x1=\"316.81\" y1=\"94\" x2=\"316.81\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4960\" x1=\"330.85\" y1=\"94\" x2=\"330.85\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4970\" x1=\"344.89\" y1=\"94\" x2=\"344.89\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4980\" x1=\"358.94\" y1=\"94\" x2=\"358.94\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"4990\" x1=\"372.98\" y1=\"94\" x2=\"372.98\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5000\" x1=\"387.02\" y1=\"94\" x2=\"387.02\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5010\" x1=\"401.06\" y1=\"94\" x2=\"401.06\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5020\" x1=\"415.11\" y1=\"94\" x2=\"415.11\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5030\" x1=\"429.15\" y1=\"94\" x2=\"429.15\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5040\" x1=\"443.19\" y1=\"94\" x2=\"443.19\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5050\" x1=\"457.23\" y1=\"94\" x2=\"457.23\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5060\" x1=\"471.28\" y1=\"94\" x2=\"471.28\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5070\" x1=\"485.32\" y1=\"94\" x2=\"485.32\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5080\" x1=\"499.36\" y1=\"94\" x2=\"499.36\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5090\" x1=\"513.40\" y1=\"94\" x2=\"513.40\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5100\" x1=\"527.45\" y1=\"94\" x2=\"527.45\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5110\" x1=\"541.49\" y1=\"94\" x2=\"541.49\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5120\" x1=\"555.53\" y1=\"94\" x2=\"555.53\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5130\" x1=\"569.57\" y1=\"94\" x2=\"569.57\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5140\" x1=\"583.62\" y1=\"94\" x2=\"583.62\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5150\" x1=\"597.66\" y1=\"94\" x2=\"597.66\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5160\" x1=\"611.70\" y1=\"94\" x2=\"611.70\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5170\" x1=\"625.74\" y1=\"94\" x2=\"625.74\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5180\" x1=\"639.79\" y1=\"94\" x2=\"639.79\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5190\" x1=\"653.83\" y1=\"94\" x2=\"653.83\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5200\" x1=\"667.87\" y1=\"94\" x2=\"667.87\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5210\" x1=\"681.91\" y1=\"94\" x2=\"681.91\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5220\" x1=\"695.96\" y1=\"94\" x2=\"695.96\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"5230\" x1=\"710.00\" y1=\"94\" x2=\"710.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"190.4\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"190.43\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">4860</text>\n<circle cx=\"246.6\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"246.60\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">4900</text>\n<circle cx=\"569.6\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"569.57\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">5130</text>\n<path class=\"hop\" d=\"M 190.43 94 Q 218.51 58.0 246.60 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"246.6,94 240.6,85 251.6,86\" fill=\"#e8501f\"/>\n<path class=\"hop\" d=\"M 246.60 94 Q 408.09 38.0 569.57 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"569.6,94 563.6,85 574.6,86\" fill=\"#e8501f\"/>\n</svg></div>",
    "options": [
      {
        "text": "It is \\(270\\), because the hops are \\(40\\) and \\(230\\)",
        "correct": true,
        "feedback": "Correct. The first hop is \\(4900 − 4860 = 40\\) and the second hop is \\(5130 − 4900 = 230\\). \\(40 + 230 = 270\\)."
      },
      {
        "text": "It is \\(40\\), because only the first hop counts",
        "correct": false,
        "feedback": "Chose It is \\(40\\), because only the first hop counts. That is the first hop only. Add the second hop as well: \\(40 + 230 = 270\\).",
        "misconceptionId": "G4-NUMLINE:d14-B"
      },
      {
        "text": "It is \\(310\\), because the second hop is measured from \\(4860\\)",
        "correct": false,
        "feedback": "Chose It is \\(310\\), because the second hop is measured from \\(4860\\). That counts the first hop twice; the second hop starts at \\(4900\\), so it is \\(5130 − 4900 = 230\\). \\(40 + 230 = 270\\).",
        "misconceptionId": "G4-NUMLINE:d14-C"
      },
      {
        "text": "It is \\(370\\), because the second hop is \\(330\\)",
        "correct": false,
        "feedback": "Chose It is \\(370\\), because the second hop is \\(330\\). That is a slip in \\(5130 − 4900\\), which is \\(230\\) and not \\(330\\). \\(40 + 230 = 270\\).",
        "misconceptionId": "G4-ARITH:d14-D"
      }
    ],
    "backward": "Reading the distance between two marks on a scaled number line, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d14-B",
        "description": "Chose It is \\(40\\), because only the first hop counts",
        "rootCause": "Number Line Reading Error — That is the first hop only.",
        "remediation": "Add the second hop as well: \\(40 + 230 = 270\\)."
      },
      {
        "misconceptionId": "G4-NUMLINE:d14-C",
        "description": "Chose It is \\(310\\), because the second hop is measured from \\(4860\\)",
        "rootCause": "Number Line Reading Error — That counts the first hop twice; the second hop starts at \\(4900\\), so it is \\(5130 − 4900 = 230\\).",
        "remediation": "\\(40 + 230 = 270\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d14-D",
        "description": "Chose It is \\(370\\), because the second hop is \\(330\\)",
        "rootCause": "Computation Error — That is a slip in \\(5130 − 4900\\), which is \\(230\\) and not \\(330\\).",
        "remediation": "\\(40 + 230 = 270\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "C",
    "question": "A factory made \\(2370\\) bolts in three shifts. The shift report says Shift \\(1\\): \\(742\\) bolts, Shift \\(2\\): \\(615\\) bolts and Shift \\(3\\): not yet counted. How many fewer bolts did Shift \\(2\\) make than Shift \\(3\\)?",
    "options": [
      {
        "text": "\\(127\\)",
        "correct": false,
        "feedback": "Chose \\(127\\). That compares the two shifts that were counted, but the question is about Shift \\(3\\). Shift \\(3\\) made \\(2370 − 742 − 615 = 1013\\). The difference is \\(1013 − 615 = 398\\).",
        "misconceptionId": "G4-COUNT:d15-A"
      },
      {
        "text": "\\(1140\\)",
        "correct": false,
        "feedback": "Chose \\(1140\\). That takes Shift \\(2\\) away from the total twice and never takes away Shift \\(1\\). Shift \\(3\\) made \\(2370 − 742 − 615 = 1013\\). The difference is \\(1013 − 615 = 398\\).",
        "misconceptionId": "G4-DOUBLE:d15-B"
      },
      {
        "text": "\\(398\\)",
        "correct": true,
        "feedback": "Correct. Shift \\(3\\) made \\(2370 − 742 − 615 = 1013\\). The difference is \\(1013 − 615 = 398\\)."
      },
      {
        "text": "\\(498\\)",
        "correct": false,
        "feedback": "Chose \\(498\\). That is \\(100\\) more than the answer, a slip when borrowing across the zero in \\(1013 − 615\\). Shift \\(3\\) made \\(2370 − 742 − 615 = 1013\\). The difference is \\(1013 − 615 = 398\\).",
        "misconceptionId": "G4-BORROW:d15-D"
      }
    ],
    "backward": "Finding a missing part by taking the known parts away from a total, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d15-A",
        "description": "Chose \\(127\\)",
        "rootCause": "Counting Off-By-One — That compares the two shifts that were counted, but the question is about Shift \\(3\\).",
        "remediation": "Shift \\(3\\) made \\(2370 − 742 − 615 = 1013\\). The difference is \\(1013 − 615 = 398\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d15-B",
        "description": "Chose \\(1140\\)",
        "rootCause": "Number Counted Twice or Left Out — That takes Shift \\(2\\) away from the total twice and never takes away Shift \\(1\\).",
        "remediation": "Shift \\(3\\) made \\(2370 − 742 − 615 = 1013\\). The difference is \\(1013 − 615 = 398\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d15-D",
        "description": "Chose \\(498\\)",
        "rootCause": "Borrowing Error in Subtraction — That is \\(100\\) more than the answer, a slip when borrowing across the zero in \\(1013 − 615\\).",
        "remediation": "Shift \\(3\\) made \\(2370 − 742 − 615 = 1013\\). The difference is \\(1013 − 615 = 398\\)."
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
        "feedback": "Chose \\(2969\\). That is a slip in one column. \\(719 + 358 + 474 + 841 + 587 = 2979\\).",
        "misconceptionId": "G4-ARITH:d16-A"
      },
      {
        "text": "\\(759\\)",
        "correct": false,
        "feedback": "Chose \\(759\\). That leaves out a carry. \\(719 + 358 + 474 + 841 + 587 = 2979\\).",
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
    "backward": "Adding five three-digit numbers by rounding up to a friendly number and adjusting, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ARITH:d16-A",
        "description": "Chose \\(2969\\)",
        "rootCause": "Computation Error — That is a slip in one column.",
        "remediation": "\\(719 + 358 + 474 + 841 + 587 = 2979\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d16-B",
        "description": "Chose \\(759\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry.",
        "remediation": "\\(719 + 358 + 474 + 841 + 587 = 2979\\)."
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
    "question": "Kavya pays with ₹ \\(600\\). A price list shows ruler (₹ \\(45\\)), compass (₹ \\(120\\)), paint set (₹ \\(195\\)), torch (₹ \\(225\\)), kit (₹ \\(360\\)). She buys the kit and one other item, and has ₹ \\(15\\) left. Which other item did she buy?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 824 92\" width=\"824\" height=\"92\" role=\"img\" aria-label=\"price list: ruler ₹ 45; compass ₹ 120; paint set ₹ 195; torch ₹ 225; kit ₹ 360; money 600\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>price list: ruler ₹ 45; compass ₹ 120; paint set ₹ 195; torch ₹ 225; kit ₹ 360; money 600</title>\n<rect width=\"824\" height=\"92\" rx=\"10\" fill=\"#effcf7\"/>\n<rect class=\"tag\" x=\"12\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"24\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"76.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">ruler</text>\n<text class=\"price\" x=\"76.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 45</text>\n<rect class=\"tag\" x=\"150\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"162\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"214.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">compass</text>\n<text class=\"price\" x=\"214.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 120</text>\n<rect class=\"tag\" x=\"288\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"300\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"352.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">paint set</text>\n<text class=\"price\" x=\"352.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 195</text>\n<rect class=\"tag\" x=\"426\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"438\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"490.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">torch</text>\n<text class=\"price\" x=\"490.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 225</text>\n<rect class=\"tag\" x=\"564\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"576\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"628.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">kit</text>\n<text class=\"price\" x=\"628.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 360</text>\n<rect class=\"purse\" x=\"706\" y=\"14\" width=\"96\" height=\"62\" rx=\"8\" fill=\"#ffe3a3\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<text x=\"754\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"#103a3a\">money</text>\n<text class=\"price\" x=\"754\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 600</text>\n</svg></div>",
    "options": [
      {
        "text": "the ruler",
        "correct": false,
        "feedback": "Chose the ruler. With the ruler, \\(360 + 45\\) = ₹ \\(405\\) is spent, which leaves ₹ \\(195\\), not ₹ \\(15\\). Spending ₹ \\(600\\) − ₹ \\(15\\) = ₹ \\(585\\) in all, and \\(585 − 360 = 225\\), which is the torch.",
        "misconceptionId": "G4-OTHER:d17-A"
      },
      {
        "text": "the torch",
        "correct": true,
        "feedback": "Correct. Spending ₹ \\(600\\) − ₹ \\(15\\) = ₹ \\(585\\) in all, and \\(585 − 360 = 225\\), which is the torch."
      },
      {
        "text": "the paint set",
        "correct": false,
        "feedback": "Chose the paint set. With the paint set, \\(360 + 195\\) = ₹ \\(555\\) is spent, which leaves ₹ \\(45\\), not ₹ \\(15\\). Spending ₹ \\(600\\) − ₹ \\(15\\) = ₹ \\(585\\) in all, and \\(585 − 360 = 225\\), which is the torch.",
        "misconceptionId": "G4-OTHER:d17-C"
      },
      {
        "text": "the compass",
        "correct": false,
        "feedback": "Chose the compass. With the compass, \\(360 + 120\\) = ₹ \\(480\\) is spent, which leaves ₹ \\(120\\), not ₹ \\(15\\). Spending ₹ \\(600\\) − ₹ \\(15\\) = ₹ \\(585\\) in all, and \\(585 − 360 = 225\\), which is the torch.",
        "misconceptionId": "G4-OTHER:d17-D"
      }
    ],
    "backward": "Working backwards from the money left to find a price paid in rupees, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d17-A",
        "description": "Chose the ruler",
        "rootCause": "Not Yet Grouped (Grade 4) — With the ruler, \\(360 + 45\\) = ₹ \\(405\\) is spent, which leaves ₹ \\(195\\), not ₹ \\(15\\).",
        "remediation": "Spending ₹ \\(600\\) − ₹ \\(15\\) = ₹ \\(585\\) in all, and \\(585 − 360 = 225\\), which is the torch."
      },
      {
        "misconceptionId": "G4-OTHER:d17-C",
        "description": "Chose the paint set",
        "rootCause": "Not Yet Grouped (Grade 4) — With the paint set, \\(360 + 195\\) = ₹ \\(555\\) is spent, which leaves ₹ \\(45\\), not ₹ \\(15\\).",
        "remediation": "Spending ₹ \\(600\\) − ₹ \\(15\\) = ₹ \\(585\\) in all, and \\(585 − 360 = 225\\), which is the torch."
      },
      {
        "misconceptionId": "G4-OTHER:d17-D",
        "description": "Chose the compass",
        "rootCause": "Not Yet Grouped (Grade 4) — With the compass, \\(360 + 120\\) = ₹ \\(480\\) is spent, which leaves ₹ \\(120\\), not ₹ \\(15\\).",
        "remediation": "Spending ₹ \\(600\\) − ₹ \\(15\\) = ₹ \\(585\\) in all, and \\(585 − 360 = 225\\), which is the torch."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "tier": "H",
    "question": "Four friends guess Meera's four-digit number. Her clues are: its thousands digit is \\(6\\); its tens digit is \\(4\\); its ones digit is \\(8\\); the number plus \\(256\\) is \\(6600\\) when rounded to the nearest hundred; the number minus \\(182\\) is \\(6170\\) when rounded to the nearest ten. Whose guess fits every clue?",
    "options": [
      {
        "text": "Arjun's guess, \\(6348\\)",
        "correct": true,
        "feedback": "Correct. Only \\(6348\\) fits every clue."
      },
      {
        "text": "Bilal's guess, \\(6448\\)",
        "correct": false,
        "feedback": "Chose Bilal's guess, \\(6448\\). It fits the digit clues, but \\(6448 + 256 = 6704\\), which rounds to \\(6700\\), not \\(6600\\). Only \\(6348\\) fits every clue.",
        "misconceptionId": "G4-CLUE:d18-B"
      },
      {
        "text": "Chitra's guess, \\(6358\\)",
        "correct": false,
        "feedback": "Chose Chitra's guess, \\(6358\\). Its tens digit is \\(5\\), not \\(4\\), and \\(6358 − 182 = 6176\\), which rounds to \\(6180\\), not \\(6170\\). Only \\(6348\\) fits every clue.",
        "misconceptionId": "G4-ROUND:d18-C"
      },
      {
        "text": "Dev's guess, \\(6349\\)",
        "correct": false,
        "feedback": "Chose Dev's guess, \\(6349\\). It fits both rounding clues, but its ones digit is \\(9\\), not \\(8\\). Only \\(6348\\) fits every clue.",
        "misconceptionId": "G4-CLUE:d18-D"
      }
    ],
    "backward": "Combining digit clues with rounding clues to test a four-digit number, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:d18-B",
        "description": "Chose Bilal's guess, \\(6448\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It fits the digit clues, but \\(6448 + 256 = 6704\\), which rounds to \\(6700\\), not \\(6600\\).",
        "remediation": "Only \\(6348\\) fits every clue."
      },
      {
        "misconceptionId": "G4-ROUND:d18-C",
        "description": "Chose Chitra's guess, \\(6358\\)",
        "rootCause": "Rounding or Significant Figures Error — Its tens digit is \\(5\\), not \\(4\\), and \\(6358 − 182 = 6176\\), which rounds to \\(6180\\), not \\(6170\\).",
        "remediation": "Only \\(6348\\) fits every clue."
      },
      {
        "misconceptionId": "G4-CLUE:d18-D",
        "description": "Chose Dev's guess, \\(6349\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It fits both rounding clues, but its ones digit is \\(9\\), not \\(8\\).",
        "remediation": "Only \\(6348\\) fits every clue."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "tier": "H",
    "question": "In the subtraction \\(8\\)?\\(65 − 34\\)?\\(8\\) = ?\\(787\\) three digits are hidden by ?. What three-digit number do the hidden digits make, reading them in the order they appear?",
    "options": [
      {
        "text": "\\(472\\)",
        "correct": false,
        "feedback": "Chose \\(472\\). That writes the hidden digits in the wrong order. They appear as \\(2\\), \\(7\\), \\(4\\), so the number is \\(274\\).",
        "misconceptionId": "G4-DIGITORDER:d19-A"
      },
      {
        "text": "\\(174\\)",
        "correct": false,
        "feedback": "Chose \\(174\\). That forgets the \\(1\\) that was borrowed in the hundreds column, so the first hidden digit is one too small. The completed subtraction is \\(8265 − 3478 = 4787\\), so the hidden digits are \\(2\\), \\(7\\), \\(4\\).",
        "misconceptionId": "G4-BORROW:d19-B"
      },
      {
        "text": "\\(275\\)",
        "correct": false,
        "feedback": "Chose \\(275\\). That forgets the \\(1\\) borrowed from the thousands, giving \\(8 − 3 = 5\\). The completed subtraction is \\(8265 − 3478 = 4787\\), so the hidden digits are \\(2\\), \\(7\\), \\(4\\).",
        "misconceptionId": "G4-BORROW:d19-C"
      },
      {
        "text": "\\(274\\)",
        "correct": true,
        "feedback": "Correct. The completed subtraction is \\(8265 − 3478 = 4787\\). The hidden digits are \\(2\\), \\(7\\), \\(4\\), so they make \\(274\\)."
      }
    ],
    "backward": "Finding hidden digits in a subtraction by working column by column, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIGITORDER:d19-A",
        "description": "Chose \\(472\\)",
        "rootCause": "Digits Arranged in the Wrong Order — That writes the hidden digits in the wrong order.",
        "remediation": "They appear as \\(2\\), \\(7\\), \\(4\\), so the number is \\(274\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d19-B",
        "description": "Chose \\(174\\)",
        "rootCause": "Borrowing Error in Subtraction — That forgets the \\(1\\) that was borrowed in the hundreds column, so the first hidden digit is one too small.",
        "remediation": "The completed subtraction is \\(8265 − 3478 = 4787\\), so the hidden digits are \\(2\\), \\(7\\), \\(4\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d19-C",
        "description": "Chose \\(275\\)",
        "rootCause": "Borrowing Error in Subtraction — That forgets the \\(1\\) borrowed from the thousands, giving \\(8 − 3 = 5\\).",
        "remediation": "The completed subtraction is \\(8265 − 3478 = 4787\\), so the hidden digits are \\(2\\), \\(7\\), \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "tier": "H",
    "question": "A club has ₹ \\(1500\\) from fees and ₹ \\(1100\\) from a donation. It wants to buy four things that cost ₹ \\(487\\), ₹ \\(612\\), ₹ \\(903\\) and ₹ \\(349\\). Round each price to the nearest hundred. Is the money enough? Which statement is correct?",
    "options": [
      {
        "text": "No, the estimate is about \\(2200\\), which is more than the donation of \\(1100\\)",
        "correct": false,
        "feedback": "Chose \"No, the estimate is about \\(2200\\), which is more than the donation of \\(1100\\)\". The estimate is worked out wrongly, by rounding every price down, and it is compared with only the donation, not all the money. Round each to the nearest hundred and add: \\(500 + 600 + 900 + 300 = 2300\\). The two sums of money total \\(1500 + 1100 = 2600\\), and \\(2300\\) is less than \\(2600\\).",
        "misconceptionId": "G4-ROUND:d20-A"
      },
      {
        "text": "No, the estimate is about \\(2300\\), which is more than \\(2600\\)",
        "correct": false,
        "feedback": "Chose \"No, the estimate is about \\(2300\\), which is more than \\(2600\\)\". The estimate is right but the comparison is the wrong way round: \\(2300\\) is less than \\(2600\\), not more. Round each to the nearest hundred and add: \\(500 + 600 + 900 + 300 = 2300\\).",
        "misconceptionId": "G4-ROUND:d20-B"
      },
      {
        "text": "No, the estimate is about \\(2300\\), which is more than the fees of \\(1500\\)",
        "correct": false,
        "feedback": "Chose \"No, the estimate is about \\(2300\\), which is more than the fees of \\(1500\\)\". That compares with only one of the two sums of money. The money is \\(1500 + 1100 = 2600\\), and round each to the nearest hundred gives \\(500 + 600 + 900 + 300 = 2300\\), which is less than \\(2600\\).",
        "misconceptionId": "G4-ROUND:d20-C"
      },
      {
        "text": "Yes, the estimate is about \\(2300\\), which is less than \\(2600\\)",
        "correct": true,
        "feedback": "Correct. Round each to the nearest hundred and add: \\(500 + 600 + 900 + 300 = 2300\\). The money is \\(1500 + 1100 = 2600\\), and \\(2300\\) is less than \\(2600\\)."
      }
    ],
    "backward": "Rounding four prices in rupees to the nearest hundred to judge if money is enough, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d20-A",
        "description": "Chose No, the estimate is about \\(2200\\), which is more than the donation of \\(1100\\)",
        "rootCause": "Rounding or Significant Figures Error — The estimate is about \\(2200\\), which is more than the donation of \\(1100\\)\".",
        "remediation": "The estimate is worked out wrongly, by rounding every price down, and it is compared with only the donation, not all the money. Round each to the nearest hundred and add: \\(500 + 600 + 900 + 300 = 2300\\). The two sums of money total \\(1500 + 1100 = 2600\\), and \\(2300\\) is less than \\(2600\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d20-B",
        "description": "Chose No, the estimate is about \\(2300\\), which is more than \\(2600\\)",
        "rootCause": "Rounding or Significant Figures Error — The estimate is about \\(2300\\), which is more than \\(2600\\)\".",
        "remediation": "The estimate is right but the comparison is the wrong way round: \\(2300\\) is less than \\(2600\\), not more. Round each to the nearest hundred and add: \\(500 + 600 + 900 + 300 = 2300\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d20-C",
        "description": "Chose No, the estimate is about \\(2300\\), which is more than the fees of \\(1500\\)",
        "rootCause": "Rounding or Significant Figures Error — The estimate is about \\(2300\\), which is more than the fees of \\(1500\\)\".",
        "remediation": "That compares with only one of the two sums of money. The money is \\(1500 + 1100 = 2600\\), and round each to the nearest hundred gives \\(500 + 600 + 900 + 300 = 2300\\), which is less than \\(2600\\)."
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
    "question": "A shopkeeper's ledger shows \\(730\\)? − \\(2\\)?\\(54\\) = ?\\(455\\). Smudges hide three digits, each shown by ?. What three-digit number do the hidden digits make, reading them in the order they appear?",
    "options": [
      {
        "text": "\\(489\\)",
        "correct": false,
        "feedback": "Chose \\(489\\). That writes the hidden digits in the wrong order. They appear as \\(9\\), \\(8\\), \\(4\\), so the number is \\(984\\).",
        "misconceptionId": "G4-DIGITORDER:r1-A"
      },
      {
        "text": "\\(184\\)",
        "correct": false,
        "feedback": "Chose \\(184\\). That finds the hidden ones digit by taking \\(5 − 4 = 1\\), but the difference is smaller than the top number, so the hidden digit is found by adding: \\(5 + 4 = 9\\). The completed subtraction is \\(7309 − 2854 = 4455\\), so the hidden digits are \\(9\\), \\(8\\), \\(4\\).",
        "misconceptionId": "G4-COMPARE:r1-B"
      },
      {
        "text": "\\(984\\)",
        "correct": true,
        "feedback": "Correct. The completed subtraction is \\(7309 − 2854 = 4455\\). The hidden digits are \\(9\\), \\(8\\), \\(4\\), so they make \\(984\\)."
      },
      {
        "text": "\\(914\\)",
        "correct": false,
        "feedback": "Chose \\(914\\). That takes the smaller digit from the larger in the hundreds column \\((4 − 3 = 1)\\) and ignores that \\(1\\) was borrowed for the tens column. The hundreds column is \\(2\\) − ? = \\(4\\) with a borrow, so \\(12 − 8 = 4\\) and the hidden digit is \\(8\\). The completed subtraction is \\(7309 − 2854 = 4455\\), so the hidden digits are \\(9\\), \\(8\\), \\(4\\).",
        "misconceptionId": "G4-BORROW:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding hidden digits in a subtraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIGITORDER:r1-A",
        "description": "Chose \\(489\\)",
        "rootCause": "Digits Arranged in the Wrong Order — That writes the hidden digits in the wrong order.",
        "remediation": "They appear as \\(9\\), \\(8\\), \\(4\\), so the number is \\(984\\)."
      },
      {
        "misconceptionId": "G4-COMPARE:r1-B",
        "description": "Chose \\(184\\)",
        "rootCause": "Values Not Actually Compared — That finds the hidden ones digit by taking \\(5 − 4 = 1\\), but the difference is smaller than the top number, so the hidden digit is found by adding: \\(5 + 4 = 9\\).",
        "remediation": "The completed subtraction is \\(7309 − 2854 = 4455\\), so the hidden digits are \\(9\\), \\(8\\), \\(4\\)."
      },
      {
        "misconceptionId": "G4-BORROW:r1-D",
        "description": "Chose \\(914\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in the hundreds column \\((4 − 3 = 1)\\) and ignores that \\(1\\) was borrowed for the tens column.",
        "remediation": "The hundreds column is \\(2\\) − ? = \\(4\\) with a borrow, so \\(12 − 8 = 4\\) and the hidden digit is \\(8\\). The completed subtraction is \\(7309 − 2854 = 4455\\), so the hidden digits are \\(9\\), \\(8\\), \\(4\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "Aarav has a ₹ \\(100\\) note and wants to spend all of it on exactly two stickers. The stickers cost ₹ \\(57\\), ₹ \\(43\\), ₹ \\(28\\), ₹ \\(62\\), ₹ \\(31\\), ₹ \\(75\\), ₹ \\(48\\) and ₹ \\(51\\). Which two stickers should he buy?",
    "options": [
      {
        "text": "the ₹ \\(57\\) sticker and the ₹ \\(43\\) sticker",
        "correct": true,
        "feedback": "Correct. The ones \\(7 + 3\\) make ten, and the tens \\(5 + 4\\) plus the carried one make ten tens, so \\(57 + 43 = 100\\)."
      },
      {
        "text": "the ₹ \\(28\\) sticker and the ₹ \\(62\\) sticker",
        "correct": false,
        "feedback": "Chose the ₹ \\(28\\) sticker and the ₹ \\(62\\) sticker. The ones \\(8 + 2\\) make ten, but the tens \\(2 + 6\\) plus the carried one reach only nine tens, so \\(28 + 62 = 90\\), which is ₹ \\(10\\) short. The pair that makes exactly \\(100\\) is \\(57 + 43\\).",
        "misconceptionId": "G4-CARRY:r2-B"
      },
      {
        "text": "the ₹ \\(31\\) sticker and the ₹ \\(75\\) sticker",
        "correct": false,
        "feedback": "Chose the ₹ \\(31\\) sticker and the ₹ \\(75\\) sticker. The tens \\(3 + 7\\) make ten tens, but that ignores the ones, and the ones \\(1 + 5\\) add six more, so \\(31 + 75 = 106\\). The pair that makes exactly \\(100\\) is \\(57 + 43\\).",
        "misconceptionId": "G4-INCOMPLETE:r2-C"
      },
      {
        "text": "the ₹ \\(48\\) sticker and the ₹ \\(51\\) sticker",
        "correct": false,
        "feedback": "Chose the ₹ \\(48\\) sticker and the ₹ \\(51\\) sticker. The tens add to nine and the ones add to nine, which looks close, but \\(48 + 51 = 99\\), which is ₹ \\(1\\) short, because the ones \\(8 + 1\\) do not make ten. The pair that makes exactly \\(100\\) is \\(57 + 43\\).",
        "misconceptionId": "G4-PAIRS:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a pair of numbers that makes exactly \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:r2-B",
        "description": "Chose the ₹ \\(28\\) sticker and the ₹ \\(62\\) sticker",
        "rootCause": "Carry Missed or Doubled When Adding — The ones \\(8 + 2\\) make ten, but the tens \\(2 + 6\\) plus the carried one reach only nine tens, so \\(28 + 62 = 90\\), which is ₹ \\(10\\) short.",
        "remediation": "The pair that makes exactly \\(100\\) is \\(57 + 43\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r2-C",
        "description": "Chose the ₹ \\(31\\) sticker and the ₹ \\(75\\) sticker",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The tens \\(3 + 7\\) make ten tens, but that ignores the ones, and the ones \\(1 + 5\\) add six more, so \\(31 + 75 = 106\\).",
        "remediation": "The pair that makes exactly \\(100\\) is \\(57 + 43\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:r2-D",
        "description": "Chose the ₹ \\(48\\) sticker and the ₹ \\(51\\) sticker",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — The tens add to nine and the ones add to nine, which looks close, but \\(48 + 51 = 99\\), which is ₹ \\(1\\) short, because the ones \\(8 + 1\\) do not make ten.",
        "remediation": "The pair that makes exactly \\(100\\) is \\(57 + 43\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Hari finds the difference between two match crowds by counting up from the smaller number. For which pair of crowds is counting up the quickest way to find the difference?",
    "options": [
      {
        "text": "\\(7991\\) and \\(8004\\)",
        "correct": true,
        "feedback": "Correct. \\(7991\\) to \\(8000\\) is \\(9\\) and \\(8000\\) to \\(8004\\) is \\(4\\) more, so the difference is \\(13\\) in two short hops."
      },
      {
        "text": "\\(5130\\) and \\(5960\\)",
        "correct": false,
        "feedback": "Chose \\(5130\\) and \\(5960\\). Both numbers start with \\(5\\) thousand, but that does not make them close: the difference is \\(830\\), which is a long way to count up. Counting up is quick only when the numbers are close, as with \\(7991\\) and \\(8004\\), where the difference is \\(13\\).",
        "misconceptionId": "G4-COUNT:r3-B"
      },
      {
        "text": "\\(4821\\) and \\(1248\\)",
        "correct": false,
        "feedback": "Chose \\(4821\\) and \\(1248\\). These two numbers use the same four digits, but the digits are in different places, so the numbers are far apart and the difference is \\(3573\\). Counting up is quick only when the numbers are close, as with \\(7991\\) and \\(8004\\), where the difference is \\(13\\).",
        "misconceptionId": "G4-COUNT:r3-C"
      },
      {
        "text": "\\(9000\\) and \\(4200\\)",
        "correct": false,
        "feedback": "Chose \\(9000\\) and \\(4200\\). \\(9000\\) is a round number, but the difference is \\(4800\\), which is far too long to count up. Counting up is quick only when the numbers are close, as with \\(7991\\) and \\(8004\\), where the difference is \\(13\\).",
        "misconceptionId": "G4-ROUND:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting which pair of four-digit numbers is close enough to count up quickly.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:r3-B",
        "description": "Chose \\(5130\\) and \\(5960\\)",
        "rootCause": "Counting Off-By-One — Both numbers start with \\(5\\) thousand, but that does not make them close: the difference is \\(830\\), which is a long way to count up.",
        "remediation": "Counting up is quick only when the numbers are close, as with \\(7991\\) and \\(8004\\), where the difference is \\(13\\)."
      },
      {
        "misconceptionId": "G4-COUNT:r3-C",
        "description": "Chose \\(4821\\) and \\(1248\\)",
        "rootCause": "Counting Off-By-One — These two numbers use the same four digits, but the digits are in different places, so the numbers are far apart and the difference is \\(3573\\).",
        "remediation": "Counting up is quick only when the numbers are close, as with \\(7991\\) and \\(8004\\), where the difference is \\(13\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r3-D",
        "description": "Chose \\(9000\\) and \\(4200\\)",
        "rootCause": "Rounding or Significant Figures Error — \\(9000\\) is a round number, but the difference is \\(4800\\), which is far too long to count up.",
        "remediation": "Counting up is quick only when the numbers are close, as with \\(7991\\) and \\(8004\\), where the difference is \\(13\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "A class has ₹ \\(1200\\) collected from parents and ₹ \\(900\\) from a school fund for a trip. The bus costs ₹ \\(462\\), lunch costs ₹ \\(538\\), entry costs ₹ \\(651\\) and a guide costs ₹ \\(487\\). Round each cost to the nearest hundred. Is the money enough? Which statement is correct?",
    "options": [
      {
        "text": "Yes, the estimate is about \\(1700\\), which is less than \\(2100\\)",
        "correct": false,
        "feedback": "Chose \"Yes, the estimate is about \\(1700\\), which is less than \\(2100\\)\". That leaves out one of the four costs, so the estimate is too small and the verdict is wrong. Round each to the nearest hundred and add all four: \\(500 + 500 + 700 + 500 = 2200\\). The money is \\(1200 + 900 = 2100\\), and \\(2200\\) is more than \\(2100\\).",
        "misconceptionId": "G4-ROUND:r4-A"
      },
      {
        "text": "Yes, the estimate is about \\(2140\\), which is close enough to \\(2100\\)",
        "correct": false,
        "feedback": "Chose \"Yes, the estimate is about \\(2140\\), which is close enough to \\(2100\\)\". That rounds each cost to the nearest ten, but the question asks for the nearest hundred, and being close to the money is not the same as being less than it. Round each to the nearest hundred and add: \\(500 + 500 + 700 + 500 = 2200\\). The money is \\(1200 + 900 = 2100\\), and \\(2200\\) is more than \\(2100\\).",
        "misconceptionId": "G4-ROUND:r4-B"
      },
      {
        "text": "No, the estimate is about \\(2200\\), which is more than \\(2100\\)",
        "correct": true,
        "feedback": "Correct. Round each to the nearest hundred and add: \\(500 + 500 + 700 + 500 = 2200\\). The money is \\(1200 + 900 = 2100\\), and \\(2200\\) is more than \\(2100\\)."
      },
      {
        "text": "Yes, because the parents' ₹ \\(1200\\) alone is enough for all four costs",
        "correct": false,
        "feedback": "Chose \"Yes, because the parents' ₹ \\(1200\\) alone is enough for all four costs\". That ignores the school fund and the size of the bill. The four costs come to about \\(2200\\), far more than \\(1200\\). Round each to the nearest hundred and add: \\(500 + 500 + 700 + 500 = 2200\\). The money is \\(1200 + 900 = 2100\\), and \\(2200\\) is more than \\(2100\\).",
        "misconceptionId": "G4-ROUND:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding four prices to the nearest hundred to judge whether money is enough.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r4-A",
        "description": "Chose Yes, the estimate is about \\(1700\\), which is less than \\(2100\\)",
        "rootCause": "Rounding or Significant Figures Error — The estimate is about \\(1700\\), which is less than \\(2100\\)\".",
        "remediation": "That leaves out one of the four costs, so the estimate is too small and the verdict is wrong. Round each to the nearest hundred and add all four: \\(500 + 500 + 700 + 500 = 2200\\). The money is \\(1200 + 900 = 2100\\), and \\(2200\\) is more than \\(2100\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r4-B",
        "description": "Chose Yes, the estimate is about \\(2140\\), which is close enough to \\(2100\\)",
        "rootCause": "Rounding or Significant Figures Error — The estimate is about \\(2140\\), which is close enough to \\(2100\\)\".",
        "remediation": "That rounds each cost to the nearest ten, but the question asks for the nearest hundred, and being close to the money is not the same as being less than it. Round each to the nearest hundred and add: \\(500 + 500 + 700 + 500 = 2200\\). The money is \\(1200 + 900 = 2100\\), and \\(2200\\) is more than \\(2100\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r4-D",
        "description": "Chose Yes, because the parents' ₹ \\(1200\\) alone is enough for all four costs",
        "rootCause": "Rounding or Significant Figures Error — Because the parents' ₹ \\(1200\\) alone is enough for all four costs\".",
        "remediation": "That ignores the school fund and the size of the bill. The four costs come to about \\(2200\\), far more than \\(1200\\). Round each to the nearest hundred and add: \\(500 + 500 + 700 + 500 = 2200\\). The money is \\(1200 + 900 = 2100\\), and \\(2200\\) is more than \\(2100\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Aman's bicycle lock has a four-digit code. Its thousands digit is \\(5\\); its hundreds digit is \\(6\\); its ones digit is \\(7\\); the code plus \\(238\\) is \\(5900\\) when rounded to the nearest hundred; the code minus \\(44\\) is \\(5650\\) when rounded to the nearest ten. Which code opens the lock?",
    "options": [
      {
        "text": "\\(5687\\)",
        "correct": false,
        "feedback": "Chose \\(5687\\). It fits the digit clues, but \\(5687 − 44 = 5643\\), which rounds down to \\(5640\\), not \\(5650\\). Rounding up the \\(3\\) in the ones place is a mistake. Only \\(5697\\) fits every clue.",
        "misconceptionId": "G4-CLUE:r5-A"
      },
      {
        "text": "\\(5697\\)",
        "correct": true,
        "feedback": "Correct. Only \\(5697\\) fits every clue: \\(5697 + 238 = 5935\\), which rounds to \\(5900\\), and \\(5697 − 44 = 5653\\), which rounds to \\(5650\\)."
      },
      {
        "text": "\\(5607\\)",
        "correct": false,
        "feedback": "Chose \\(5607\\). That adds \\(44\\) instead of taking it away: \\(5607 + 44 = 5651\\) would round to \\(5650\\). But the clue says minus, and \\(5607 − 44 = 5563\\), which rounds to \\(5560\\), not \\(5650\\). Only \\(5697\\) fits every clue.",
        "misconceptionId": "G4-OPSWAP:r5-C"
      },
      {
        "text": "\\(5695\\)",
        "correct": false,
        "feedback": "Chose \\(5695\\). It fits both rounding clues, but its ones digit is \\(5\\), not \\(7\\). Only \\(5697\\) fits every clue.",
        "misconceptionId": "G4-CLUE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for combining digit clues with rounding clues to find a four-digit number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:r5-A",
        "description": "Chose \\(5687\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It fits the digit clues, but \\(5687 − 44 = 5643\\), which rounds down to \\(5640\\), not \\(5650\\).",
        "remediation": "Rounding up the \\(3\\) in the ones place is a mistake. Only \\(5697\\) fits every clue."
      },
      {
        "misconceptionId": "G4-OPSWAP:r5-C",
        "description": "Chose \\(5607\\)",
        "rootCause": "Wrong Operation Substituted — That adds \\(44\\) instead of taking it away: \\(5607 + 44 = 5651\\) would round to \\(5650\\).",
        "remediation": "But the clue says minus, and \\(5607 − 44 = 5563\\), which rounds to \\(5560\\), not \\(5650\\). Only \\(5697\\) fits every clue."
      },
      {
        "misconceptionId": "G4-CLUE:r5-D",
        "description": "Chose \\(5695\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It fits both rounding clues, but its ones digit is \\(5\\), not \\(7\\).",
        "remediation": "Only \\(5697\\) fits every clue."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "A shopkeeper had \\(6385\\) notebooks and sold \\(2748\\). To estimate how many are left, which rounding gives the closer estimate, and why: to the nearest ten or to the nearest hundred?",
    "options": [
      {
        "text": "Nearest ten, because its estimate of \\(3640\\) is \\(3\\) away from the exact answer and the other estimate is \\(63\\) away",
        "correct": true,
        "feedback": "Correct. The exact answer is \\(3637\\). Nearest ten gives \\(6390 − 2750 = 3640\\), which is \\(3\\) away. Nearest hundred gives \\(6400 − 2700 = 3700\\), which is \\(63\\) away."
      },
      {
        "text": "Nearest hundred, because its estimate of \\(3700\\) is a round number that is easier to use",
        "correct": false,
        "feedback": "Chose \"Nearest hundred, because its estimate of \\(3700\\) is a round number that is easier to use\". An easier number does not make the estimate closer; closeness to the exact answer is what counts. The exact answer is \\(3637\\). Nearest ten gives \\(3640\\), which is \\(3\\) away, and nearest hundred gives \\(3700\\), which is \\(63\\) away.",
        "misconceptionId": "G4-ROUND:r6-B"
      },
      {
        "text": "Nearest ten, because its estimate of \\(3630\\) is \\(7\\) away from the exact answer",
        "correct": false,
        "feedback": "Chose \"Nearest ten, because its estimate of \\(3630\\) is \\(7\\) away from the exact answer\". That rounds \\(6385\\) down to \\(6380\\), but \\(6385\\) rounds up to \\(6390\\) because the ones digit is \\(5\\). The exact answer is \\(3637\\). Nearest ten gives \\(6390 − 2750 = 3640\\), which is \\(3\\) away.",
        "misconceptionId": "G4-ROUND:r6-C"
      },
      {
        "text": "Neither is closer, because both estimates are bigger than the exact answer",
        "correct": false,
        "feedback": "Chose \"Neither is closer, because both estimates are bigger than the exact answer\". Being on the same side of the exact answer does not make estimates equally close. The exact answer is \\(3637\\). Nearest ten gives \\(3640\\), which is \\(3\\) away, and nearest hundred gives \\(3700\\), which is \\(63\\) away, so the nearest ten is closer.",
        "misconceptionId": "G4-ROUND:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing rounding to the nearest ten with rounding to the nearest hundred to see which estimate is closer to the exact answer.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r6-B",
        "description": "Chose Nearest hundred, because its estimate of \\(3700\\) is a round number that is easier to use",
        "rootCause": "Rounding or Significant Figures Error — Because its estimate of \\(3700\\) is a round number that is easier to use\".",
        "remediation": "An easier number does not make the estimate closer; closeness to the exact answer is what counts. The exact answer is \\(3637\\). Nearest ten gives \\(3640\\), which is \\(3\\) away, and nearest hundred gives \\(3700\\), which is \\(63\\) away."
      },
      {
        "misconceptionId": "G4-ROUND:r6-C",
        "description": "Chose Nearest ten, because its estimate of \\(3630\\) is \\(7\\) away from the exact answer",
        "rootCause": "Rounding or Significant Figures Error — Because its estimate of \\(3630\\) is \\(7\\) away from the exact answer\".",
        "remediation": "That rounds \\(6385\\) down to \\(6380\\), but \\(6385\\) rounds up to \\(6390\\) because the ones digit is \\(5\\). The exact answer is \\(3637\\). Nearest ten gives \\(6390 − 2750 = 3640\\), which is \\(3\\) away."
      },
      {
        "misconceptionId": "G4-ROUND:r6-D",
        "description": "Chose Neither is closer, because both estimates are bigger than the exact answer",
        "rootCause": "Rounding or Significant Figures Error — Because both estimates are bigger than the exact answer\".",
        "remediation": "Being on the same side of the exact answer does not make estimates equally close. The exact answer is \\(3637\\). Nearest ten gives \\(3640\\), which is \\(3\\) away, and nearest hundred gives \\(3700\\), which is \\(63\\) away, so the nearest ten is closer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "A temple trust receives donations of ₹ \\(636\\), ₹ \\(248\\), ₹ \\(785\\), ₹ \\(519\\) and ₹ \\(462\\) on five days. How many rupees is that in all?",
    "options": [
      {
        "text": "\\(3435\\)",
        "correct": false,
        "feedback": "Chose \\(3435\\). That counts one donation twice. \\(636 + 248 + 785 + 519 + 462 = 2650\\).",
        "misconceptionId": "G4-DOUBLE:r7-A"
      },
      {
        "text": "\\(1726\\)",
        "correct": false,
        "feedback": "Chose \\(1726\\). That takes the last donation away instead of adding it. \\(636 + 248 + 785 + 519 + 462 = 2650\\).",
        "misconceptionId": "G4-OPSWAP:r7-B"
      },
      {
        "text": "\\(2188\\)",
        "correct": false,
        "feedback": "Chose \\(2188\\). That leaves out one of the numbers. \\(636 + 248 + 785 + 519 + 462 = 2650\\).",
        "misconceptionId": "G4-DOUBLE:r7-C"
      },
      {
        "text": "\\(2650\\)",
        "correct": true,
        "feedback": "Correct. \\(636 + 248 + 785 + 519 + 462 = 2650\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding five numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:r7-A",
        "description": "Chose \\(3435\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts one donation twice.",
        "remediation": "\\(636 + 248 + 785 + 519 + 462 = 2650\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r7-B",
        "description": "Chose \\(1726\\)",
        "rootCause": "Wrong Operation Substituted — That takes the last donation away instead of adding it.",
        "remediation": "\\(636 + 248 + 785 + 519 + 462 = 2650\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:r7-C",
        "description": "Chose \\(2188\\)",
        "rootCause": "Number Counted Twice or Left Out — That leaves out one of the numbers.",
        "remediation": "\\(636 + 248 + 785 + 519 + 462 = 2650\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "Zoya pays with a ₹ \\(500\\) note and gets ₹ \\(35\\) change. A price list at a craft stall shows cup (₹ \\(35\\)), bowl (₹ \\(185\\)), tray (₹ \\(220\\)), lamp (₹ \\(280\\)), jug (₹ \\(465\\)). She buys the lamp and one other item. Which other item did she buy?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 824 92\" width=\"824\" height=\"92\" role=\"img\" aria-label=\"price list: cup ₹ 35; bowl ₹ 185; tray ₹ 220; lamp ₹ 280; jug ₹ 465; money 500\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>price list: cup ₹ 35; bowl ₹ 185; tray ₹ 220; lamp ₹ 280; jug ₹ 465; money 500</title>\n<rect width=\"824\" height=\"92\" rx=\"10\" fill=\"#fff4d6\"/>\n<rect class=\"tag\" x=\"12\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"24\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"76.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">cup</text>\n<text class=\"price\" x=\"76.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 35</text>\n<rect class=\"tag\" x=\"150\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"162\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"214.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">bowl</text>\n<text class=\"price\" x=\"214.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 185</text>\n<rect class=\"tag\" x=\"288\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"300\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"352.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">tray</text>\n<text class=\"price\" x=\"352.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 220</text>\n<rect class=\"tag\" x=\"426\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"438\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"490.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">lamp</text>\n<text class=\"price\" x=\"490.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 280</text>\n<rect class=\"tag\" x=\"564\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"576\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"628.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">jug</text>\n<text class=\"price\" x=\"628.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 465</text>\n<rect class=\"purse\" x=\"706\" y=\"14\" width=\"96\" height=\"62\" rx=\"8\" fill=\"#8fe0c4\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text x=\"754\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1d2a3a\">money</text>\n<text class=\"price\" x=\"754\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 500</text>\n</svg></div>",
    "options": [
      {
        "text": "the bowl",
        "correct": true,
        "feedback": "Correct. Change of ₹ \\(35\\) means she spent \\(500 − 35\\) = ₹ \\(465\\) in all, and \\(465 − 280 = 185\\), which is the bowl."
      },
      {
        "text": "the cup",
        "correct": false,
        "feedback": "Chose the cup. Its price of ₹ \\(35\\) is the change, not the cost of the other item. She spent \\(500 − 35\\) = ₹ \\(465\\) in all, and \\(465 − 280 = 185\\), which is the bowl.",
        "misconceptionId": "G4-WRONGQ:r8-B"
      },
      {
        "text": "the jug",
        "correct": false,
        "feedback": "Chose the jug. Its price of ₹ \\(465\\) is the whole amount she spent on both items, so it cannot be the second item. She spent \\(500 − 35\\) = ₹ \\(465\\) in all, and \\(465 − 280 = 185\\), which is the bowl.",
        "misconceptionId": "G4-OTHER:r8-C"
      },
      {
        "text": "the tray",
        "correct": false,
        "feedback": "Chose the tray. That finds what is left after the lamp, \\(500 − 280\\) = ₹ \\(220\\), and forgets that ₹ \\(35\\) must still be left as change. She spent \\(500 − 35\\) = ₹ \\(465\\) in all, and \\(465 − 280 = 185\\), which is the bowl.",
        "misconceptionId": "G4-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working backwards from the money left to find the price of the second item.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r8-B",
        "description": "Chose the cup",
        "rootCause": "Wrong Value Reported — Its price of ₹ \\(35\\) is the change, not the cost of the other item.",
        "remediation": "She spent \\(500 − 35\\) = ₹ \\(465\\) in all, and \\(465 − 280 = 185\\), which is the bowl."
      },
      {
        "misconceptionId": "G4-OTHER:r8-C",
        "description": "Chose the jug",
        "rootCause": "Not Yet Grouped (Grade 4) — Its price of ₹ \\(465\\) is the whole amount she spent on both items, so it cannot be the second item.",
        "remediation": "She spent \\(500 − 35\\) = ₹ \\(465\\) in all, and \\(465 − 280 = 185\\), which is the bowl."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r8-D",
        "description": "Chose the tray",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That finds what is left after the lamp, \\(500 − 280\\) = ₹ \\(220\\), and forgets that ₹ \\(35\\) must still be left as change.",
        "remediation": "She spent \\(500 − 35\\) = ₹ \\(465\\) in all, and \\(465 − 280 = 185\\), which is the bowl."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "A water tank has \\(3260\\) litres. First \\(398\\) litres are pumped in, then \\(196\\) litres are drawn out, then \\(999\\) litres are pumped in. How many litres are in the tank now?",
    "options": [
      {
        "text": "\\(4453\\)",
        "correct": false,
        "feedback": "Chose \\(4453\\). That adjusts the taking away the wrong way: \\(196\\) is \\(4\\) less than \\(200\\), so after taking away \\(200\\), \\(4\\) is put back, not taken away. \\(3260 + 398 − 196 + 999 = 4461\\).",
        "misconceptionId": "G4-NEARMULT:r9-A"
      },
      {
        "text": "\\(4460\\)",
        "correct": false,
        "feedback": "Chose \\(4460\\). That forgets the adjustments. \\(3260 + 398 − 196 + 999 = 4461\\).",
        "misconceptionId": "G4-NEARMULT:r9-B"
      },
      {
        "text": "\\(4853\\)",
        "correct": false,
        "feedback": "Chose \\(4853\\). That adds the \\(196\\), but it is drawn out, so it is taken away. \\(3260 + 398 − 196 + 999 = 4461\\).",
        "misconceptionId": "G4-WRONGOP:r9-C"
      },
      {
        "text": "\\(4461\\)",
        "correct": true,
        "feedback": "Correct. Work through each step with its near multiple and adjust: \\(3260 + 398 − 196 + 999 = 4461\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding and subtracting numbers just under a multiple of ten.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEARMULT:r9-A",
        "description": "Chose \\(4453\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts the taking away the wrong way: \\(196\\) is \\(4\\) less than \\(200\\), so after taking away \\(200\\), \\(4\\) is put back, not taken away.",
        "remediation": "\\(3260 + 398 − 196 + 999 = 4461\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:r9-B",
        "description": "Chose \\(4460\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That forgets the adjustments.",
        "remediation": "\\(3260 + 398 − 196 + 999 = 4461\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r9-C",
        "description": "Chose \\(4853\\)",
        "rootCause": "Wrong Operation Substituted — That adds the \\(196\\), but it is drawn out, so it is taken away.",
        "remediation": "\\(3260 + 398 − 196 + 999 = 4461\\)."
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
