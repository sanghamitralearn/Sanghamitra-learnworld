// Addition and Subtraction — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch02-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch2AdditionSubtractionL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-2-addition-subtraction";
const CHAPTER_NAME = "Addition and Subtraction";
const LEVEL = 3;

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
    "question": "An auto stand gives out tokens in tens going up: \\(408\\), \\(418\\), \\(428\\). Which token comes next?",
    "options": [
      {
        "text": "\\(418\\)",
        "correct": false,
        "feedback": "Chose \\(418\\). That goes the wrong way: the numbers are going up, so the next number is \\(428 + 10 = 438\\).",
        "misconceptionId": "G4-STEPCOUNT:w1-A"
      },
      {
        "text": "\\(448\\)",
        "correct": false,
        "feedback": "Chose \\(448\\). That goes on two steps from \\(428\\), but only one step is needed: \\(428 + 10 = 438\\).",
        "misconceptionId": "G4-STEPCOUNT:w1-B"
      },
      {
        "text": "\\(429\\)",
        "correct": false,
        "feedback": "Chose \\(429\\). That adds \\(1\\), but the count goes up by \\(10\\) each time: \\(428 + 10 = 438\\).",
        "misconceptionId": "G4-STEPCOUNT:w1-C"
      },
      {
        "text": "\\(438\\)",
        "correct": true,
        "feedback": "Correct. The numbers go up by \\(10\\) each time. \\(428 + 10 = 438\\)."
      }
    ],
    "retryHint": "Add one step to the start; check which place the step belongs to.",
    "backward": "Counting on in tens from a three-digit number when the tens digit changes each time, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:w1-A",
        "description": "Chose \\(418\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes the wrong way: the numbers are going up, so the next number is \\(428 + 10 = 438\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w1-B",
        "description": "Chose \\(448\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes on two steps from \\(428\\), but only one step is needed: \\(428 + 10 = 438\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w1-C",
        "description": "Chose \\(429\\)",
        "rootCause": "Counting Pattern Step Misapplied — That adds \\(1\\), but the count goes up by \\(10\\) each time: \\(428 + 10 = 438\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "Gopal works out \\(2571 − 1112 = 1459\\). Which calculation checks the answer?",
    "options": [
      {
        "text": "\\(1459 − 1112\\)",
        "correct": false,
        "feedback": "Chose \\(1459 − 1112\\). That does not use the inverse of the calculation. To check a difference, add the answer to the number taken away: \\(1459 + 1112 = 2571\\).",
        "misconceptionId": "G4-INVERSE:w2-A"
      },
      {
        "text": "\\(1459 + 1112\\)",
        "correct": true,
        "feedback": "Correct. To check a difference, add the answer to the number taken away: \\(1459 + 1112 = 2571\\)."
      },
      {
        "text": "\\(2571 + 1112\\)",
        "correct": false,
        "feedback": "Chose \\(2571 + 1112\\). That uses only part of the numbers and does not use the answer given. To check a difference, add the answer to the number taken away: \\(1459 + 1112 = 2571\\).",
        "misconceptionId": "G4-INCOMPLETE:w2-C"
      },
      {
        "text": "\\(2571 + 1459\\)",
        "correct": false,
        "feedback": "Chose \\(2571 + 1459\\). That uses the answer given in place of a number from the question, with the wrong operation. To check a difference, add the answer to the number taken away: \\(1459 + 1112 = 2571\\).",
        "misconceptionId": "G4-OTHER:w2-D"
      }
    ],
    "retryHint": "Use the inverse: a sum is checked by subtracting a part from the total; a difference is checked by adding.",
    "backward": "Using addition as the inverse of subtraction to check a three-digit difference, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:w2-A",
        "description": "Chose \\(1459 − 1112\\)",
        "rootCause": "Inverse Operation Not Used to Check — That does not use the inverse of the calculation.",
        "remediation": "To check a difference, add the answer to the number taken away: \\(1459 + 1112 = 2571\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w2-C",
        "description": "Chose \\(2571 + 1112\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That uses only part of the numbers and does not use the answer given.",
        "remediation": "To check a difference, add the answer to the number taken away: \\(1459 + 1112 = 2571\\)."
      },
      {
        "misconceptionId": "G4-OTHER:w2-D",
        "description": "Chose \\(2571 + 1459\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That uses the answer given in place of a number from the question, with the wrong operation.",
        "remediation": "To check a difference, add the answer to the number taken away: \\(1459 + 1112 = 2571\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "A kabaddi scoreboard shows \\(416\\) points for the home side and \\(575\\) for the visitors over a season. How many points in all?",
    "options": [
      {
        "text": "\\(981\\)",
        "correct": false,
        "feedback": "Chose \\(981\\). That leaves out a carry from one column to the next. \\(416 + 575 = 991\\).",
        "misconceptionId": "G4-CARRY:w3-A"
      },
      {
        "text": "\\(991\\)",
        "correct": true,
        "feedback": "Correct. \\(416 + 575 = 991\\)."
      },
      {
        "text": "\\(1001\\)",
        "correct": false,
        "feedback": "Chose \\(1001\\). That is a slip in one column of the working. \\(416 + 575 = 991\\).",
        "misconceptionId": "G4-ARITH:w3-C"
      },
      {
        "text": "\\(159\\)",
        "correct": false,
        "feedback": "Chose \\(159\\). That works out the difference of the two numbers. Here they are added. \\(416 + 575 = 991\\).",
        "misconceptionId": "G4-ARITH:w3-D"
      }
    ],
    "retryHint": "Add the ones first; if the total is \\(10\\) or more, write the ones and carry one ten.",
    "backward": "Adding two three-digit numbers with a carry from the ones column into the tens, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:w3-A",
        "description": "Chose \\(981\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry from one column to the next.",
        "remediation": "\\(416 + 575 = 991\\)."
      },
      {
        "misconceptionId": "G4-ARITH:w3-C",
        "description": "Chose \\(1001\\)",
        "rootCause": "Computation Error — That is a slip in one column of the working.",
        "remediation": "\\(416 + 575 = 991\\)."
      },
      {
        "misconceptionId": "G4-ARITH:w3-D",
        "description": "Chose \\(159\\)",
        "rootCause": "Computation Error — That works out the difference of the two numbers.",
        "remediation": "Here they are added. \\(416 + 575 = 991\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A school fete had \\(166\\) children in the morning and \\(659\\) in the afternoon. What is the total number of children?",
    "options": [
      {
        "text": "\\(825\\)",
        "correct": true,
        "feedback": "Correct. The story puts the amounts together: \\(166 + 659 = 825\\)."
      },
      {
        "text": "\\(166\\)",
        "correct": false,
        "feedback": "Chose \\(166\\). That is only one of the amounts; both are needed. The story combines the amounts: \\(166 + 659 = 825\\).",
        "misconceptionId": "G4-DOUBLE:w4-B"
      },
      {
        "text": "\\(493\\)",
        "correct": false,
        "feedback": "Chose \\(493\\). That subtracts. The story puts the amounts together, so they are added. The story combines the amounts: \\(166 + 659 = 825\\).",
        "misconceptionId": "G4-WRONGOP:w4-C"
      },
      {
        "text": "\\(815\\)",
        "correct": false,
        "feedback": "Chose \\(815\\). That is a slip in one place of the sum. The story combines the amounts: \\(166 + 659 = 825\\).",
        "misconceptionId": "G4-ARITH:w4-D"
      }
    ],
    "retryHint": "Combining groups means adding: line up the places and carry.",
    "backward": "Choosing to add when two groups of children are joined into one total, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:w4-B",
        "description": "Chose \\(166\\)",
        "rootCause": "Number Counted Twice or Left Out — That is only one of the amounts; both are needed.",
        "remediation": "The story combines the amounts: \\(166 + 659 = 825\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w4-C",
        "description": "Chose \\(493\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts.",
        "remediation": "The story puts the amounts together, so they are added. The story combines the amounts: \\(166 + 659 = 825\\)."
      },
      {
        "misconceptionId": "G4-ARITH:w4-D",
        "description": "Chose \\(815\\)",
        "rootCause": "Computation Error — That is a slip in one place of the sum.",
        "remediation": "The story combines the amounts: \\(166 + 659 = 825\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "The kabaddi league table shows \\(172\\) points for a team this season. Then \\(39\\) more points are added. What is the new season total?",
    "options": [
      {
        "text": "\\(221\\)",
        "correct": false,
        "feedback": "Chose \\(221\\). That is a slip in the main addition with \\(40\\). \\(172 + 39 = 172 + 40 − 1 = 211\\).",
        "misconceptionId": "G4-ARITH:w5-A"
      },
      {
        "text": "\\(212\\)",
        "correct": false,
        "feedback": "Chose \\(212\\). That uses \\(40\\) and forgets to adjust for the \\(1\\). \\(172 + 39 = 172 + 40 − 1 = 211\\).",
        "misconceptionId": "G4-NEARMULT:w5-B"
      },
      {
        "text": "\\(211\\)",
        "correct": true,
        "feedback": "Correct. \\(39\\) is \\(1\\) less than \\(40\\). \\(172 + 40 = 212\\), then take away \\(1\\): \\(211\\)."
      },
      {
        "text": "\\(213\\)",
        "correct": false,
        "feedback": "Chose \\(213\\). That adjusts the wrong way: \\(39\\) is \\(1\\) less than \\(40\\), so the adjustment goes the other way. \\(172 + 39 = 172 + 40 − 1 = 211\\).",
        "misconceptionId": "G4-NEARMULT:w5-D"
      }
    ],
    "retryHint": "Add the nearest multiple of ten or hundred, then take away the extra that you added.",
    "backward": "Adding a number just below a multiple of ten by adding the ten and adjusting by one, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ARITH:w5-A",
        "description": "Chose \\(221\\)",
        "rootCause": "Computation Error — That is a slip in the main addition with \\(40\\).",
        "remediation": "\\(172 + 39 = 172 + 40 − 1 = 211\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:w5-B",
        "description": "Chose \\(212\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That uses \\(40\\) and forgets to adjust for the \\(1\\).",
        "remediation": "\\(172 + 39 = 172 + 40 − 1 = 211\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:w5-D",
        "description": "Chose \\(213\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts the wrong way: \\(39\\) is \\(1\\) less than \\(40\\), so the adjustment goes the other way.",
        "remediation": "\\(172 + 39 = 172 + 40 − 1 = 211\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Which of these sentences shows the correct sum of two four-digit numbers?",
    "options": [
      {
        "text": "\\(2927 + 1429 = 4366\\)",
        "correct": false,
        "feedback": "Chose \\(2927 + 1429 = 4366\\). That sentence has a slip of \\(10\\) in its answer, so it is not true. The true sentence is \\(2927 + 1429 = 4356\\).",
        "misconceptionId": "G4-ARITH:w6-A"
      },
      {
        "text": "\\(2927 + 1429 = 4356\\)",
        "correct": true,
        "feedback": "Correct. The true sentence is \\(2927 + 1429 = 4356\\)."
      },
      {
        "text": "\\(2927 + 1429 = 43\\,560\\)",
        "correct": false,
        "feedback": "Chose \\(2927 + 1429 = 43\\,560\\). That is ten times too large. The true sentence is \\(2927 + 1429 = 4356\\).",
        "misconceptionId": "G4-PLACEVALUE:w6-C"
      },
      {
        "text": "\\(2927 + 1429 = 2927\\)",
        "correct": false,
        "feedback": "Chose \\(2927 + 1429 = 2927\\). That gives the first number as the answer and ignores the second. The true sentence is \\(2927 + 1429 = 4356\\).",
        "misconceptionId": "G4-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Work out each side of the sentence; a true sentence has the same value on both sides.",
    "backward": "Adding two four-digit numbers column by column and carrying when a column reaches ten, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ARITH:w6-A",
        "description": "Chose \\(2927 + 1429 = 4366\\)",
        "rootCause": "Computation Error — That sentence has a slip of \\(10\\) in its answer, so it is not true.",
        "remediation": "The true sentence is \\(2927 + 1429 = 4356\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w6-C",
        "description": "Chose \\(2927 + 1429 = 43\\,560\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large.",
        "remediation": "The true sentence is \\(2927 + 1429 = 4356\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w6-D",
        "description": "Chose \\(2927 + 1429 = 2927\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That gives the first number as the answer and ignores the second.",
        "remediation": "The true sentence is \\(2927 + 1429 = 4356\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "The count goes \\(3220\\), \\(3120\\), \\(3020\\), in hundreds. What is the next number?",
    "options": [
      {
        "text": "\\(3020\\)",
        "correct": false,
        "feedback": "Chose \\(3020\\). That is the last number shown. The next number is one step on: \\(3020 − 100 = 2920\\).",
        "misconceptionId": "G4-STEPCOUNT:w7-A"
      },
      {
        "text": "\\(3019\\)",
        "correct": false,
        "feedback": "Chose \\(3019\\). That takes away \\(1\\), but the count goes down by \\(100\\) each time: \\(3020 − 100 = 2920\\).",
        "misconceptionId": "G4-STEPCOUNT:w7-B"
      },
      {
        "text": "\\(2920\\)",
        "correct": true,
        "feedback": "Correct. The numbers go down by \\(100\\) each time. \\(3020 − 100 = 2920\\)."
      },
      {
        "text": "\\(2820\\)",
        "correct": false,
        "feedback": "Chose \\(2820\\). That goes on two steps from \\(3020\\), but only one step is needed: \\(3020 − 100 = 2920\\).",
        "misconceptionId": "G4-STEPCOUNT:w7-D"
      }
    ],
    "retryHint": "Take one step off the start; if you cross a hundred or a thousand, the digit to the left changes.",
    "backward": "Counting back in hundreds from a four-digit number while the other digits stay the same, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:w7-A",
        "description": "Chose \\(3020\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is the last number shown.",
        "remediation": "The next number is one step on: \\(3020 − 100 = 2920\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w7-B",
        "description": "Chose \\(3019\\)",
        "rootCause": "Counting Pattern Step Misapplied — That takes away \\(1\\), but the count goes down by \\(100\\) each time: \\(3020 − 100 = 2920\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w7-D",
        "description": "Chose \\(2820\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes on two steps from \\(3020\\), but only one step is needed: \\(3020 − 100 = 2920\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "The total of \\(82 + 42 + 90 + 41\\) is to be found. Which way of adding gives the same total?",
    "options": [
      {
        "text": "Add \\(90\\) and \\(41\\), add \\(42\\) and \\(82\\), then add the two answers",
        "correct": true,
        "feedback": "Correct. Adding in a different order or grouping gives the same total, \\(255\\), because every number is still added once."
      },
      {
        "text": "\\(14 + 90 + 42 + 82\\)",
        "correct": false,
        "feedback": "Chose \\(14 + 90 + 42 + 82\\). That swaps the digits of one number. Adding in a different order or grouping keeps all of the numbers: \\(82 + 42 + 90 + 41 = 255\\).",
        "misconceptionId": "G4-DIGITORDER:w8-B"
      },
      {
        "text": "\\(41 + 90 + 42 + 82 + 41\\)",
        "correct": false,
        "feedback": "Chose \\(41 + 90 + 42 + 82 + 41\\). That counts one number twice. Adding in a different order or grouping keeps all of the numbers: \\(82 + 42 + 90 + 41 = 255\\).",
        "misconceptionId": "G4-DOUBLE:w8-C"
      },
      {
        "text": "\\(41 + 90 + 42\\)",
        "correct": false,
        "feedback": "Chose \\(41 + 90 + 42\\). That leaves out one of the numbers. Adding in a different order or grouping keeps all of the numbers: \\(82 + 42 + 90 + 41 = 255\\).",
        "misconceptionId": "G4-DOUBLE:w8-D"
      }
    ],
    "retryHint": "The total stays the same in any order if every number is used exactly once.",
    "backward": "Knowing that numbers can be added in any order and grouped in any way, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIGITORDER:w8-B",
        "description": "Chose \\(14 + 90 + 42 + 82\\)",
        "rootCause": "Digits Arranged in the Wrong Order — That swaps the digits of one number.",
        "remediation": "Adding in a different order or grouping keeps all of the numbers: \\(82 + 42 + 90 + 41 = 255\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:w8-C",
        "description": "Chose \\(41 + 90 + 42 + 82 + 41\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts one number twice.",
        "remediation": "Adding in a different order or grouping keeps all of the numbers: \\(82 + 42 + 90 + 41 = 255\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:w8-D",
        "description": "Chose \\(41 + 90 + 42\\)",
        "rootCause": "Number Counted Twice or Left Out — That leaves out one of the numbers.",
        "remediation": "Adding in a different order or grouping keeps all of the numbers: \\(82 + 42 + 90 + 41 = 255\\)."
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
    "question": "The village population is \\(5289\\) in one part and \\(6636\\) in another. How many people live in the village in all?",
    "options": [
      {
        "text": "\\(12\\,015\\)",
        "correct": false,
        "feedback": "Chose \\(12\\,015\\). That puts a carry in the wrong column, two places up instead of the next place. \\(5289 + 6636 = 11\\,925\\).",
        "misconceptionId": "G4-CARRY:d1-A"
      },
      {
        "text": "\\(71\\,649\\)",
        "correct": false,
        "feedback": "Chose \\(71\\,649\\). That does not line up the places: the ones of the smaller number must sit under the ones of the larger. \\(5289 + 6636 = 11\\,925\\).",
        "misconceptionId": "G4-PLACEVALUE:d1-B"
      },
      {
        "text": "\\(11\\,925\\)",
        "correct": true,
        "feedback": "Correct. \\(5289 + 6636 = 11\\,925\\)."
      },
      {
        "text": "\\(11\\,935\\)",
        "correct": false,
        "feedback": "Chose \\(11\\,935\\). That counts the same carry two times. \\(5289 + 6636 = 11\\,925\\).",
        "misconceptionId": "G4-CARRY:d1-D"
      }
    ],
    "backward": "Adding two four-digit numbers in columns with carrying in the ones and tens, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d1-A",
        "description": "Chose \\(12\\,015\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That puts a carry in the wrong column, two places up instead of the next place.",
        "remediation": "\\(5289 + 6636 = 11\\,925\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d1-B",
        "description": "Chose \\(71\\,649\\)",
        "rootCause": "Place Value Confused (Digit Value) — That does not line up the places: the ones of the smaller number must sit under the ones of the larger.",
        "remediation": "\\(5289 + 6636 = 11\\,925\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d1-D",
        "description": "Chose \\(11\\,935\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the same carry two times.",
        "remediation": "\\(5289 + 6636 = 11\\,925\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "To add \\(26\\), \\(72\\), \\(54\\), \\(70\\), \\(30\\), \\(74\\), \\(46\\), \\(28\\), the numbers are put in pairs first. Which pairing is easiest to add?",
    "options": [
      {
        "text": "\\(26 + 74\\), \\(72 + 28\\), \\(70 + 30\\), \\(54 + 46\\)",
        "correct": true,
        "feedback": "Correct. Every pair makes \\(100\\): \\(26 + 74\\), \\(72 + 28\\), \\(70 + 30\\), \\(54 + 46\\). The total is \\(400\\)."
      },
      {
        "text": "\\(26 + 72\\), \\(28 + 70\\), \\(30 + 54\\), \\(46 + 74\\)",
        "correct": false,
        "feedback": "Chose \\(26 + 72\\), \\(28 + 70\\), \\(30 + 54\\), \\(46 + 74\\). That pairs the numbers so that no pair makes \\(100\\), so none of the pairs is easy to add. The easiest pairs are the ones that make \\(100\\): \\(26 + 74\\), \\(72 + 28\\), \\(70 + 30\\), \\(54 + 46\\).",
        "misconceptionId": "G4-PAIRS:d2-B"
      },
      {
        "text": "\\(26 + 28\\), \\(72 + 74\\), \\(70 + 30\\), \\(54 + 46\\)",
        "correct": false,
        "feedback": "Chose \\(26 + 28\\), \\(72 + 74\\), \\(70 + 30\\), \\(54 + 46\\). That has some pairs that do not make \\(100\\), so not every pair is easy to add. The easiest pairs are the ones that make \\(100\\): \\(26 + 74\\), \\(72 + 28\\), \\(70 + 30\\), \\(54 + 46\\).",
        "misconceptionId": "G4-PAIRS:d2-C"
      },
      {
        "text": "\\(26 + 72\\), \\(54 + 70\\), \\(30 + 74\\), \\(46 + 28\\)",
        "correct": false,
        "feedback": "Chose \\(26 + 72\\), \\(54 + 70\\), \\(30 + 74\\), \\(46 + 28\\). That pairs numbers that stand next to each other in the list, so the pairs do not make \\(100\\). The easiest pairs are the ones that make \\(100\\): \\(26 + 74\\), \\(72 + 28\\), \\(70 + 30\\), \\(54 + 46\\).",
        "misconceptionId": "G4-PAIRS:d2-D"
      }
    ],
    "backward": "Spotting number pairs that make one hundred by looking at the ones digits, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d2-B",
        "description": "Chose \\(26 + 72\\), \\(28 + 70\\), \\(30 + 54\\), \\(46 + 74\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That pairs the numbers so that no pair makes \\(100\\), so none of the pairs is easy to add.",
        "remediation": "The easiest pairs are the ones that make \\(100\\): \\(26 + 74\\), \\(72 + 28\\), \\(70 + 30\\), \\(54 + 46\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:d2-C",
        "description": "Chose \\(26 + 28\\), \\(72 + 74\\), \\(70 + 30\\), \\(54 + 46\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That has some pairs that do not make \\(100\\), so not every pair is easy to add.",
        "remediation": "The easiest pairs are the ones that make \\(100\\): \\(26 + 74\\), \\(72 + 28\\), \\(70 + 30\\), \\(54 + 46\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:d2-D",
        "description": "Chose \\(26 + 72\\), \\(54 + 70\\), \\(30 + 74\\), \\(46 + 28\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That pairs numbers that stand next to each other in the list, so the pairs do not make \\(100\\).",
        "remediation": "The easiest pairs are the ones that make \\(100\\): \\(26 + 74\\), \\(72 + 28\\), \\(70 + 30\\), \\(54 + 46\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "Hema works out the change from \\(500\\) rupees for two items that cost \\(219\\) and \\(164\\). Step 1: \\(219 + 164 = 383\\); Step 2: \\(500 − 383 = 127\\); Step 3: so the change is \\(127\\). Which step contains the first error?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 2, where \\(500 − 383 = 117\\).",
        "misconceptionId": "G4-STEP:d3-A"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: \\(500 − 383 = 117\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 2, where \\(500 − 383 = 117\\).",
        "misconceptionId": "G4-STEP:d3-C"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: \\(500 − 383 = 117\\).",
        "misconceptionId": "G4-STEP:d3-D"
      }
    ],
    "backward": "Checking each line of a money change story by redoing the subtraction from five hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d3-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 2, where \\(500 − 383 = 117\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d3-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 2, where \\(500 − 383 = 117\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d3-D",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: \\(500 − 383 = 117\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "To estimate \\(2258 + 1878\\), should each number be rounded to the nearest ten or the nearest hundred to be closer to the exact total?",
    "options": [
      {
        "text": "It cannot be told without the exact answer",
        "correct": false,
        "feedback": "Chose \"It cannot be told without the exact answer\". The exact answer can be worked out, so the two estimates can be compared with it. The exact answer is \\(4136\\). Nearest ten gives \\(4140\\) and nearest hundred gives \\(4200\\), so the nearest ten is closer.",
        "misconceptionId": "G4-ROUND:d4-A"
      },
      {
        "text": "Neither: both roundings give the same estimate",
        "correct": false,
        "feedback": "Chose \"Neither: both roundings give the same estimate\". The two roundings give different estimates. The exact answer is \\(4136\\). Nearest ten gives \\(4140\\) and nearest hundred gives \\(4200\\), so the nearest ten is closer.",
        "misconceptionId": "G4-ROUND:d4-B"
      },
      {
        "text": "Nearest ten, because its estimate is closer to the exact answer",
        "correct": true,
        "feedback": "Correct. The exact answer is \\(4136\\). Nearest ten gives \\(4140\\) and nearest hundred gives \\(4200\\), so the nearest ten is closer."
      },
      {
        "text": "Nearest hundred, because it gives the bigger estimate",
        "correct": false,
        "feedback": "Chose \"Nearest hundred, because it gives the bigger estimate\". The bigger estimate is not always the closer one. The exact answer is \\(4136\\). Nearest ten gives \\(4140\\) and nearest hundred gives \\(4200\\), so the nearest ten is closer.",
        "misconceptionId": "G4-ROUND:d4-D"
      }
    ],
    "backward": "Rounding four-digit numbers to the nearest ten or hundred by looking at the digit to the right, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d4-A",
        "description": "Chose It cannot be told without the exact answer",
        "rootCause": "Rounding or Significant Figures Error — The exact answer can be worked out, so the two estimates can be compared with it.",
        "remediation": "The exact answer is \\(4136\\). Nearest ten gives \\(4140\\) and nearest hundred gives \\(4200\\), so the nearest ten is closer."
      },
      {
        "misconceptionId": "G4-ROUND:d4-B",
        "description": "Chose Neither: both roundings give the same estimate",
        "rootCause": "Rounding or Significant Figures Error — The two roundings give different estimates.",
        "remediation": "The exact answer is \\(4136\\). Nearest ten gives \\(4140\\) and nearest hundred gives \\(4200\\), so the nearest ten is closer."
      },
      {
        "misconceptionId": "G4-ROUND:d4-D",
        "description": "Chose Nearest hundred, because it gives the bigger estimate",
        "rootCause": "Rounding or Significant Figures Error — Because it gives the bigger estimate\".",
        "remediation": "The bigger estimate is not always the closer one. The exact answer is \\(4136\\). Nearest ten gives \\(4140\\) and nearest hundred gives \\(4200\\), so the nearest ten is closer."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "On an empty number line, hop from \\(265\\) up to the next hundred, \\(300\\), and then on to \\(540\\). How far is it from \\(265\\) to \\(540\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 150\" width=\"760\" height=\"150\" role=\"img\" aria-label=\"number line from 165 to 640, marks every 10, empty line: only the numbers named are shown; a hop from 265 to 300; a hop from 300 to 540\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 165 to 640, marks every 10, empty line: only the numbers named are shown; a hop from 265 to 300; a hop from 300 to 540</title>\n<rect width=\"760\" height=\"150\" rx=\"10\" fill=\"#effcf7\"/>\n<line x1=\"26\" y1=\"100\" x2=\"734\" y2=\"100\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<polygon points=\"20,100 30,95 30,105\" fill=\"#103a3a\"/>\n<polygon points=\"740,100 730,95 730,105\" fill=\"#103a3a\"/>\n<line class=\"tick\" data-value=\"170\" x1=\"56.95\" y1=\"94\" x2=\"56.95\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"180\" x1=\"70.84\" y1=\"94\" x2=\"70.84\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"190\" x1=\"84.74\" y1=\"94\" x2=\"84.74\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"200\" x1=\"98.63\" y1=\"94\" x2=\"98.63\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"210\" x1=\"112.53\" y1=\"94\" x2=\"112.53\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"220\" x1=\"126.42\" y1=\"94\" x2=\"126.42\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"230\" x1=\"140.32\" y1=\"94\" x2=\"140.32\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"240\" x1=\"154.21\" y1=\"94\" x2=\"154.21\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"250\" x1=\"168.11\" y1=\"94\" x2=\"168.11\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"260\" x1=\"182.00\" y1=\"94\" x2=\"182.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"270\" x1=\"195.89\" y1=\"94\" x2=\"195.89\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"280\" x1=\"209.79\" y1=\"94\" x2=\"209.79\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"290\" x1=\"223.68\" y1=\"94\" x2=\"223.68\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"300\" x1=\"237.58\" y1=\"94\" x2=\"237.58\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"310\" x1=\"251.47\" y1=\"94\" x2=\"251.47\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"320\" x1=\"265.37\" y1=\"94\" x2=\"265.37\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"330\" x1=\"279.26\" y1=\"94\" x2=\"279.26\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"340\" x1=\"293.16\" y1=\"94\" x2=\"293.16\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"350\" x1=\"307.05\" y1=\"94\" x2=\"307.05\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"360\" x1=\"320.95\" y1=\"94\" x2=\"320.95\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"370\" x1=\"334.84\" y1=\"94\" x2=\"334.84\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"380\" x1=\"348.74\" y1=\"94\" x2=\"348.74\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"390\" x1=\"362.63\" y1=\"94\" x2=\"362.63\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"376.53\" y1=\"94\" x2=\"376.53\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"410\" x1=\"390.42\" y1=\"94\" x2=\"390.42\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"420\" x1=\"404.32\" y1=\"94\" x2=\"404.32\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"430\" x1=\"418.21\" y1=\"94\" x2=\"418.21\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"440\" x1=\"432.11\" y1=\"94\" x2=\"432.11\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"450\" x1=\"446.00\" y1=\"94\" x2=\"446.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"460\" x1=\"459.89\" y1=\"94\" x2=\"459.89\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"470\" x1=\"473.79\" y1=\"94\" x2=\"473.79\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"480\" x1=\"487.68\" y1=\"94\" x2=\"487.68\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"490\" x1=\"501.58\" y1=\"94\" x2=\"501.58\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"500\" x1=\"515.47\" y1=\"94\" x2=\"515.47\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"510\" x1=\"529.37\" y1=\"94\" x2=\"529.37\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"520\" x1=\"543.26\" y1=\"94\" x2=\"543.26\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"530\" x1=\"557.16\" y1=\"94\" x2=\"557.16\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"540\" x1=\"571.05\" y1=\"94\" x2=\"571.05\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"550\" x1=\"584.95\" y1=\"94\" x2=\"584.95\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"560\" x1=\"598.84\" y1=\"94\" x2=\"598.84\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"570\" x1=\"612.74\" y1=\"94\" x2=\"612.74\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"580\" x1=\"626.63\" y1=\"94\" x2=\"626.63\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"590\" x1=\"640.53\" y1=\"94\" x2=\"640.53\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"600\" x1=\"654.42\" y1=\"94\" x2=\"654.42\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"610\" x1=\"668.32\" y1=\"94\" x2=\"668.32\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"620\" x1=\"682.21\" y1=\"94\" x2=\"682.21\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"630\" x1=\"696.11\" y1=\"94\" x2=\"696.11\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"640\" x1=\"710.00\" y1=\"94\" x2=\"710.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"188.9\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"188.95\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">265</text>\n<circle cx=\"237.6\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"237.58\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">300</text>\n<circle cx=\"571.1\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"571.05\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">540</text>\n<path class=\"hop\" d=\"M 188.95 94 Q 213.26 58.0 237.58 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"237.6,94 231.6,85 242.6,86\" fill=\"#e8501f\"/>\n<path class=\"hop\" d=\"M 237.58 94 Q 404.32 38.0 571.05 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"571.1,94 565.1,85 576.1,86\" fill=\"#e8501f\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(285\\)",
        "correct": false,
        "feedback": "Chose \\(285\\). That is \\(10\\) away from the answer, a slip in adding the hops. \\(35 + 240 = 275\\).",
        "misconceptionId": "G4-NUMLINE:d5-A"
      },
      {
        "text": "\\(275\\)",
        "correct": true,
        "feedback": "Correct. The first hop is \\(300 − 265 = 35\\) and the second hop is \\(540 − 300 = 240\\). \\(35 + 240 = 275\\)."
      },
      {
        "text": "\\(205\\)",
        "correct": false,
        "feedback": "Chose \\(205\\). That takes one hop from the other, but both hops go on, so they are added: \\(35 + 240 = 275\\).",
        "misconceptionId": "G4-NUMLINE:d5-C"
      },
      {
        "text": "\\(240\\)",
        "correct": false,
        "feedback": "Chose \\(240\\). That is the second hop only. Add the first hop as well: \\(35 + 240 = 275\\).",
        "misconceptionId": "G4-NUMLINE:d5-D"
      }
    ],
    "backward": "Finding the gap between two numbers by hopping to the next hundred first, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d5-A",
        "description": "Chose \\(285\\)",
        "rootCause": "Number Line Reading Error — That is \\(10\\) away from the answer, a slip in adding the hops.",
        "remediation": "\\(35 + 240 = 275\\)."
      },
      {
        "misconceptionId": "G4-NUMLINE:d5-C",
        "description": "Chose \\(205\\)",
        "rootCause": "Number Line Reading Error — That takes one hop from the other, but both hops go on, so they are added: \\(35 + 240 = 275\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:d5-D",
        "description": "Chose \\(240\\)",
        "rootCause": "Number Line Reading Error — That is the second hop only.",
        "remediation": "Add the first hop as well: \\(35 + 240 = 275\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A learner must work out \\(8462 − 3157\\). Which method gives the answer the quickest, and why?",
    "options": [
      {
        "text": "Count up from the smaller number, because counting up only needs addition",
        "correct": false,
        "feedback": "Chose \"Count up from the smaller number, because counting up only needs addition\". Counting up is quick only when the numbers are close together. The quickest method here is: Use the column method, because the numbers are not close and not near multiples.",
        "misconceptionId": "G4-COUNT:d6-A"
      },
      {
        "text": "Subtract a near multiple and adjust, because it works on any subtraction",
        "correct": false,
        "feedback": "Chose \"Subtract a near multiple and adjust, because it works on any subtraction\". A near multiple only helps when a number is just below or above a multiple. The quickest method here is: Use the column method, because the numbers are not close and not near multiples.",
        "misconceptionId": "G4-NEARMULT:d6-B"
      },
      {
        "text": "Use the column method, because the numbers are not close and not near multiples",
        "correct": true,
        "feedback": "Correct. The quickest method here is: Use the column method, because the numbers are not close and not near multiples."
      },
      {
        "text": "Estimate by rounding both numbers, because an estimate is quick to find",
        "correct": false,
        "feedback": "Chose \"Estimate by rounding both numbers, because an estimate is quick to find\". An estimate does not give the exact difference that is asked for. The quickest method here is: Use the column method, because the numbers are not close and not near multiples.",
        "misconceptionId": "G4-ROUND:d6-D"
      }
    ],
    "backward": "Subtracting two four-digit numbers in columns with borrowing from the tens, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d6-A",
        "description": "Chose Count up from the smaller number, because counting up only needs addition",
        "rootCause": "Counting Off-By-One — Because counting up only needs addition\".",
        "remediation": "Counting up is quick only when the numbers are close together. The quickest method here is: Use the column method, because the numbers are not close and not near multiples."
      },
      {
        "misconceptionId": "G4-NEARMULT:d6-B",
        "description": "Chose Subtract a near multiple and adjust, because it works on any subtraction",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — Because it works on any subtraction\".",
        "remediation": "A near multiple only helps when a number is just below or above a multiple. The quickest method here is: Use the column method, because the numbers are not close and not near multiples."
      },
      {
        "misconceptionId": "G4-ROUND:d6-D",
        "description": "Chose Estimate by rounding both numbers, because an estimate is quick to find",
        "rootCause": "Rounding or Significant Figures Error — Because an estimate is quick to find\".",
        "remediation": "An estimate does not give the exact difference that is asked for. The quickest method here is: Use the column method, because the numbers are not close and not near multiples."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "A learner estimates \\(3335 + 3273\\) to the nearest hundred. Step 1: \\(3335\\) rounds to \\(3300\\); Step 2: \\(3273\\) rounds to \\(3200\\); Step 3: \\(3300 + 3200 = 6500\\). Which step contains the first error?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 2, where \\(3273\\) rounds to \\(3300\\) when rounded to the nearest hundred, not \\(3200\\).",
        "misconceptionId": "G4-STEP:d7-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: \\(3273\\) rounds to \\(3300\\) when rounded to the nearest hundred, not \\(3200\\).",
        "misconceptionId": "G4-STEP:d7-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 2, where \\(3273\\) rounds to \\(3300\\) when rounded to the nearest hundred, not \\(3200\\).",
        "misconceptionId": "G4-STEP:d7-C"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: \\(3273\\) rounds to \\(3300\\) when rounded to the nearest hundred, not \\(3200\\)."
      }
    ],
    "backward": "Rounding a four-digit number to the nearest hundred by looking at the tens digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d7-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 2, where \\(3273\\) rounds to \\(3300\\) when rounded to the nearest hundred, not \\(3200\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d7-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: \\(3273\\) rounds to \\(3300\\) when rounded to the nearest hundred, not \\(3200\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d7-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 2, where \\(3273\\) rounds to \\(3300\\) when rounded to the nearest hundred, not \\(3200\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A four-digit number fits all these clues: its tens digit is \\(2\\); its hundreds digit is \\(3\\); my number plus \\(556\\) is \\(7900\\) when rounded to the nearest hundred; my number minus \\(384\\) is \\(6950\\) when rounded to the nearest ten. What is the number?",
    "options": [
      {
        "text": "\\(7329\\)",
        "correct": true,
        "feedback": "Correct. Only \\(7329\\) fits every clue."
      },
      {
        "text": "\\(7324\\)",
        "correct": false,
        "feedback": "Chose \\(7324\\). It fits the digit clues and the first rounding clue, but \\(7324 − 384 = 6940\\), which does not round to \\(6950\\). Only \\(7329\\) fits every clue.",
        "misconceptionId": "G4-CLUE:d8-B"
      },
      {
        "text": "\\(7335\\)",
        "correct": false,
        "feedback": "Chose \\(7335\\). It fits both rounding clues, but its tens digit is \\(3\\), not \\(2\\). Only \\(7329\\) fits every clue.",
        "misconceptionId": "G4-CLUE:d8-C"
      },
      {
        "text": "\\(7239\\)",
        "correct": false,
        "feedback": "Chose \\(7239\\). Its hundreds digit is \\(2\\), not \\(3\\), and \\(7239 + 556 = 7795\\) rounds to \\(7800\\), not \\(7900\\). Only \\(7329\\) fits every clue.",
        "misconceptionId": "G4-ROUND:d8-D"
      }
    ],
    "backward": "Using place value clues and rounding to build a four-digit number digit by digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:d8-B",
        "description": "Chose \\(7324\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It fits the digit clues and the first rounding clue, but \\(7324 − 384 = 6940\\), which does not round to \\(6950\\).",
        "remediation": "Only \\(7329\\) fits every clue."
      },
      {
        "misconceptionId": "G4-CLUE:d8-C",
        "description": "Chose \\(7335\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It fits both rounding clues, but its tens digit is \\(3\\), not \\(2\\).",
        "remediation": "Only \\(7329\\) fits every clue."
      },
      {
        "misconceptionId": "G4-ROUND:d8-D",
        "description": "Chose \\(7239\\)",
        "rootCause": "Rounding or Significant Figures Error — Its hundreds digit is \\(2\\), not \\(3\\), and \\(7239 + 556 = 7795\\) rounds to \\(7800\\), not \\(7900\\).",
        "remediation": "Only \\(7329\\) fits every clue."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "A learner starts at \\(395\\) on an empty number line and hops on \\(50\\), then \\(100\\), then \\(10\\). Step 1: \\(395 + 50 = 545\\); Step 2: \\(545 + 100 = 645\\); Step 3: \\(645 + 10 = 655\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: \\(395 + 50 = 445\\), not \\(545\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 1, where \\(395 + 50 = 445\\), not \\(545\\).",
        "misconceptionId": "G4-STEP:d9-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: \\(395 + 50 = 445\\), not \\(545\\).",
        "misconceptionId": "G4-STEP:d9-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is not the first wrong step: the first mistake is already in Step 1, where \\(395 + 50 = 445\\), not \\(545\\).",
        "misconceptionId": "G4-STEP:d9-D"
      }
    ],
    "backward": "Adding fifty to a three-digit number by counting on five tens and watching the hundreds digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d9-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 1, where \\(395 + 50 = 445\\), not \\(545\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d9-C",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: \\(395 + 50 = 445\\), not \\(545\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d9-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is not the first wrong step: the first mistake is already in Step 1, where \\(395 + 50 = 445\\), not \\(545\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A tea stall lists its takings in rupees. First week: \\(418\\), \\(267\\), \\(394\\), \\(418\\). Second week: \\(253\\), \\(395\\), \\(477\\), \\(164\\). How many more rupees did the first week take than the second?",
    "options": [
      {
        "text": "\\(218\\)",
        "correct": false,
        "feedback": "Chose \\(218\\). That is a slip in one place. The two weekly totals are \\(1497\\) and \\(1289\\). \\(1497 − 1289 = 208\\).",
        "misconceptionId": "G4-ARITH:d10-A"
      },
      {
        "text": "\\(626\\)",
        "correct": false,
        "feedback": "Chose \\(626\\). That counts a row twice in one column. The two weekly totals are \\(1497\\) and \\(1289\\). \\(1497 − 1289 = 208\\).",
        "misconceptionId": "G4-DOUBLE:d10-B"
      },
      {
        "text": "\\(1497\\)",
        "correct": false,
        "feedback": "Chose \\(1497\\). That is the bigger column total, not how many more. The two weekly totals are \\(1497\\) and \\(1289\\). \\(1497 − 1289 = 208\\).",
        "misconceptionId": "G4-COMPARE:d10-C"
      },
      {
        "text": "\\(208\\)",
        "correct": true,
        "feedback": "Correct. The two weekly totals are \\(1497\\) and \\(1289\\). \\(1497 − 1289 = 208\\)."
      }
    ],
    "backward": "Adding a list of three-digit amounts of money then finding the difference between two totals, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ARITH:d10-A",
        "description": "Chose \\(218\\)",
        "rootCause": "Computation Error — That is a slip in one place.",
        "remediation": "The two weekly totals are \\(1497\\) and \\(1289\\). \\(1497 − 1289 = 208\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d10-B",
        "description": "Chose \\(626\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts a row twice in one column.",
        "remediation": "The two weekly totals are \\(1497\\) and \\(1289\\). \\(1497 − 1289 = 208\\)."
      },
      {
        "misconceptionId": "G4-COMPARE:d10-C",
        "description": "Chose \\(1497\\)",
        "rootCause": "Values Not Actually Compared — That is the bigger column total, not how many more.",
        "remediation": "The two weekly totals are \\(1497\\) and \\(1289\\). \\(1497 − 1289 = 208\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "A shopkeeper works out \\(372 − 154\\) in columns, one place at a time, starting from the ones. Step 1: Ones: \\(12 − 4 = 8\\), write \\(8\\) and borrow \\(1\\) from the tens; Step 2: Tens: \\(7 − 1 − 5 = 1\\), write \\(1\\); Step 3: Hundreds: \\(3 − 1 = 2\\), write \\(2\\); the answer is \\(218\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G4-STEP:d11-A"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is right: each line follows from the one before, so there is no mistake."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G4-STEP:d11-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G4-STEP:d11-D"
      }
    ],
    "backward": "Subtracting three-digit numbers in columns by borrowing one ten and regrouping the ones, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d11-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: every step follows from the one before, so there is no mistake.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d11-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: every step follows from the one before, so there is no mistake.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d11-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: every step follows from the one before, so there is no mistake.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "Here is how Rohit adds \\(299\\) to \\(2803\\) and then takes away \\(198\\). Step 1: \\(2803 + 299 = 3102\\); Step 2: \\(3102 − 200 = 2802\\); Step 3: \\(2802 + 2 = 2804\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 2, where \\(3102 − 200 = 2902\\).",
        "misconceptionId": "G4-STEP:d12-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: \\(3102 − 200 = 2902\\).",
        "misconceptionId": "G4-STEP:d12-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 2, where \\(3102 − 200 = 2902\\).",
        "misconceptionId": "G4-STEP:d12-C"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: \\(3102 − 200 = 2902\\)."
      }
    ],
    "backward": "Taking away two hundred from a four-digit number and watching the hundreds digit change, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d12-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 2, where \\(3102 − 200 = 2902\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d12-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: \\(3102 − 200 = 2902\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d12-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 2, where \\(3102 − 200 = 2902\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "On an empty number line, Anita jumps from \\(175\\) to \\(400\\) in three hops: to the next ten, then to the next hundred, then on to \\(400\\). How far is it from \\(175\\) to \\(400\\) in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 150\" width=\"760\" height=\"150\" role=\"img\" aria-label=\"number line from 165 to 410, marks every 10, empty line: only the start and the target are labelled; a hop from 175 to 180; a hop from 180 to 200; a hop from 200 to 400\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 165 to 410, marks every 10, empty line: only the start and the target are labelled; a hop from 175 to 180; a hop from 180 to 200; a hop from 200 to 400</title>\n<rect width=\"760\" height=\"150\" rx=\"10\" fill=\"#effcf7\"/>\n<line x1=\"26\" y1=\"100\" x2=\"734\" y2=\"100\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<polygon points=\"20,100 30,95 30,105\" fill=\"#103a3a\"/>\n<polygon points=\"740,100 730,95 730,105\" fill=\"#103a3a\"/>\n<line class=\"tick\" data-value=\"170\" x1=\"63.47\" y1=\"94\" x2=\"63.47\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"180\" x1=\"90.41\" y1=\"94\" x2=\"90.41\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"190\" x1=\"117.35\" y1=\"94\" x2=\"117.35\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"200\" x1=\"144.29\" y1=\"94\" x2=\"144.29\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"210\" x1=\"171.22\" y1=\"94\" x2=\"171.22\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"220\" x1=\"198.16\" y1=\"94\" x2=\"198.16\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"230\" x1=\"225.10\" y1=\"94\" x2=\"225.10\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"240\" x1=\"252.04\" y1=\"94\" x2=\"252.04\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"250\" x1=\"278.98\" y1=\"94\" x2=\"278.98\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"260\" x1=\"305.92\" y1=\"94\" x2=\"305.92\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"270\" x1=\"332.86\" y1=\"94\" x2=\"332.86\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"280\" x1=\"359.80\" y1=\"94\" x2=\"359.80\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"290\" x1=\"386.73\" y1=\"94\" x2=\"386.73\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"300\" x1=\"413.67\" y1=\"94\" x2=\"413.67\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"310\" x1=\"440.61\" y1=\"94\" x2=\"440.61\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"320\" x1=\"467.55\" y1=\"94\" x2=\"467.55\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"330\" x1=\"494.49\" y1=\"94\" x2=\"494.49\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"340\" x1=\"521.43\" y1=\"94\" x2=\"521.43\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"350\" x1=\"548.37\" y1=\"94\" x2=\"548.37\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"360\" x1=\"575.31\" y1=\"94\" x2=\"575.31\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"370\" x1=\"602.24\" y1=\"94\" x2=\"602.24\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"380\" x1=\"629.18\" y1=\"94\" x2=\"629.18\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"390\" x1=\"656.12\" y1=\"94\" x2=\"656.12\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"683.06\" y1=\"94\" x2=\"683.06\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"410\" x1=\"710.00\" y1=\"94\" x2=\"710.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"76.9\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"76.94\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">175</text>\n<circle cx=\"683.1\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"683.06\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">400</text>\n<path class=\"hop\" d=\"M 76.94 94 Q 83.67 58.0 90.41 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"90.4,94 84.4,85 95.4,86\" fill=\"#e8501f\"/>\n<circle cx=\"90.4\" cy=\"100\" r=\"3.5\" fill=\"#e8501f\"/>\n<path class=\"hop\" d=\"M 90.41 94 Q 117.35 58.0 144.29 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"144.3,94 138.3,85 149.3,86\" fill=\"#e8501f\"/>\n<circle cx=\"144.3\" cy=\"100\" r=\"3.5\" fill=\"#e8501f\"/>\n<path class=\"hop\" d=\"M 144.29 94 Q 413.67 38.0 683.06 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"683.1,94 677.1,85 688.1,86\" fill=\"#e8501f\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(225\\)",
        "correct": true,
        "feedback": "Correct. The hops are \\(5\\), \\(20\\) and \\(200\\). \\(5 + 20 + 200 = 225\\)."
      },
      {
        "text": "\\(230\\)",
        "correct": false,
        "feedback": "Chose \\(230\\). That counts the first hop twice. The hops are \\(5\\), \\(20\\) and \\(200\\): \\(5 + 20 + 200 = 225\\).",
        "misconceptionId": "G4-NUMLINE:d13-B"
      },
      {
        "text": "\\(215\\)",
        "correct": false,
        "feedback": "Chose \\(215\\). That takes the first hop away, but every hop goes on. \\(5 + 20 + 200 = 225\\).",
        "misconceptionId": "G4-NUMLINE:d13-C"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). That uses a last hop of \\(20\\), but the last hop is \\(200\\). \\(5 + 20 + 200 = 225\\).",
        "misconceptionId": "G4-NUMLINE:d13-D"
      }
    ],
    "backward": "Splitting a gap into hops to the next ten then to the next hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d13-B",
        "description": "Chose \\(230\\)",
        "rootCause": "Number Line Reading Error — That counts the first hop twice.",
        "remediation": "The hops are \\(5\\), \\(20\\) and \\(200\\): \\(5 + 20 + 200 = 225\\)."
      },
      {
        "misconceptionId": "G4-NUMLINE:d13-C",
        "description": "Chose \\(215\\)",
        "rootCause": "Number Line Reading Error — That takes the first hop away, but every hop goes on.",
        "remediation": "\\(5 + 20 + 200 = 225\\)."
      },
      {
        "misconceptionId": "G4-NUMLINE:d13-D",
        "description": "Chose \\(45\\)",
        "rootCause": "Number Line Reading Error — That uses a last hop of \\(20\\), but the last hop is \\(200\\).",
        "remediation": "\\(5 + 20 + 200 = 225\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Starting from a secret number, a game changes it as follows: it adds \\(999\\), takes away \\(398\\) and adds \\(297\\). The result is \\(3882\\). What was the secret number?",
    "options": [
      {
        "text": "\\(4982\\)",
        "correct": false,
        "feedback": "Chose \\(4982\\). That undoes the first change with the same operation instead of the inverse. Undo each change from the end: \\(3882 − 999 + 398 − 297 = 2984\\).",
        "misconceptionId": "G4-INVERSE:d14-A"
      },
      {
        "text": "\\(4780\\)",
        "correct": false,
        "feedback": "Chose \\(4780\\). That applies the changes forward from the end, but the start is found by undoing them. Undo each change from the end: \\(3882 − 999 + 398 − 297 = 2984\\).",
        "misconceptionId": "G4-INVERSE:d14-B"
      },
      {
        "text": "\\(2984\\)",
        "correct": true,
        "feedback": "Correct. Undo each change from the end: \\(3882 − 999 + 398 − 297 = 2984\\)."
      },
      {
        "text": "\\(2282\\)",
        "correct": false,
        "feedback": "Chose \\(2282\\). That uses the wrong amount for one change. Undo each change from the end: \\(3882 − 999 + 398 − 297 = 2984\\).",
        "misconceptionId": "G4-INVERSE:d14-D"
      }
    ],
    "backward": "Undoing a chain of add and take away steps by working backwards with inverse operations, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:d14-A",
        "description": "Chose \\(4982\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes the first change with the same operation instead of the inverse.",
        "remediation": "Undo each change from the end: \\(3882 − 999 + 398 − 297 = 2984\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d14-B",
        "description": "Chose \\(4780\\)",
        "rootCause": "Inverse Operation Not Used to Check — That applies the changes forward from the end, but the start is found by undoing them.",
        "remediation": "Undo each change from the end: \\(3882 − 999 + 398 − 297 = 2984\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d14-D",
        "description": "Chose \\(2282\\)",
        "rootCause": "Inverse Operation Not Used to Check — That uses the wrong amount for one change.",
        "remediation": "Undo each change from the end: \\(3882 − 999 + 398 − 297 = 2984\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "Deepa has ₹ \\(410\\). A price list shows clock (₹ \\(120\\)), torch (₹ \\(220\\)), lamp (₹ \\(280\\)). Which two items can be bought together, leaving the least change?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 548 92\" width=\"548\" height=\"92\" role=\"img\" aria-label=\"price list: clock ₹ 120; torch ₹ 220; lamp ₹ 280; money 410\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>price list: clock ₹ 120; torch ₹ 220; lamp ₹ 280; money 410</title>\n<rect width=\"548\" height=\"92\" rx=\"10\" fill=\"#fff4d6\"/>\n<rect class=\"tag\" x=\"12\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"24\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"76.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">clock</text>\n<text class=\"price\" x=\"76.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 120</text>\n<rect class=\"tag\" x=\"150\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"162\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"214.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">torch</text>\n<text class=\"price\" x=\"214.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 220</text>\n<rect class=\"tag\" x=\"288\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"300\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"352.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">lamp</text>\n<text class=\"price\" x=\"352.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 280</text>\n<rect class=\"purse\" x=\"430\" y=\"14\" width=\"96\" height=\"62\" rx=\"8\" fill=\"#8fe0c4\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text x=\"478\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1d2a3a\">money</text>\n<text class=\"price\" x=\"478\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 410</text>\n</svg></div>",
    "options": [
      {
        "text": "the clock and the torch, with ₹ \\(70\\) change",
        "correct": false,
        "feedback": "Chose the clock and the torch, with ₹ \\(70\\) change. That pair can be bought, but it does not use the money best: another pair leaves less change. Of the pairs that cost no more than ₹ \\(410\\), the greatest total is ₹ \\(400\\), which leaves ₹ \\(10\\) change.",
        "misconceptionId": "G4-PAIRS:d15-A"
      },
      {
        "text": "the torch and the lamp, which cost ₹ \\(90\\) more than the money",
        "correct": false,
        "feedback": "Chose the torch and the lamp, which cost ₹ \\(90\\) more than the money. That pair costs more than the money given. Of the pairs that cost no more than ₹ \\(410\\), the greatest total is ₹ \\(400\\), which leaves ₹ \\(10\\) change.",
        "misconceptionId": "G4-MONEY:d15-B"
      },
      {
        "text": "the clock and the lamp, with ₹ \\(10\\) change",
        "correct": true,
        "feedback": "Correct. Of the pairs that cost no more than ₹ \\(410\\), the greatest total is ₹ \\(400\\), which leaves ₹ \\(10\\) change."
      },
      {
        "text": "It cannot be told without the exact prices",
        "correct": false,
        "feedback": "Chose \"It cannot be told without the exact prices\". The prices are given, so it can be worked out. Of the pairs that cost no more than ₹ \\(410\\), the greatest total is ₹ \\(400\\), which leaves ₹ \\(10\\) change.",
        "misconceptionId": "G4-PAIRS:d15-D"
      }
    ],
    "backward": "Adding two prices in rupees and subtracting the total from the money held, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d15-A",
        "description": "Chose the clock and the torch, with ₹ \\(70\\) change",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That pair can be bought, but it does not use the money best: another pair leaves less change.",
        "remediation": "Of the pairs that cost no more than ₹ \\(410\\), the greatest total is ₹ \\(400\\), which leaves ₹ \\(10\\) change."
      },
      {
        "misconceptionId": "G4-MONEY:d15-B",
        "description": "Chose the torch and the lamp, which cost ₹ \\(90\\) more than the money",
        "rootCause": "Money Value Miscounted (Notes and Coins) — That pair costs more than the money given.",
        "remediation": "Of the pairs that cost no more than ₹ \\(410\\), the greatest total is ₹ \\(400\\), which leaves ₹ \\(10\\) change."
      },
      {
        "misconceptionId": "G4-PAIRS:d15-D",
        "description": "Chose It cannot be told without the exact prices",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — The prices are given, so it can be worked out.",
        "remediation": "Of the pairs that cost no more than ₹ \\(410\\), the greatest total is ₹ \\(400\\), which leaves ₹ \\(10\\) change."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "A store has \\(7187\\) items in stock. After some are sold, \\(1693\\) are left. How many were sold?",
    "options": [
      {
        "text": "\\(5494\\)",
        "correct": true,
        "feedback": "Correct. The missing number is \\(7187 − 1693 = 5494\\)."
      },
      {
        "text": "\\(54\\,940\\)",
        "correct": false,
        "feedback": "Chose \\(54\\,940\\). That is ten times too large. \\(7187 − 1693 = 5494\\).",
        "misconceptionId": "G4-PLACEVALUE:d16-B"
      },
      {
        "text": "\\(8880\\)",
        "correct": false,
        "feedback": "Chose \\(8880\\). That adds the numbers shown instead of taking one from the other. \\(7187 − 1693 = 5494\\).",
        "misconceptionId": "G4-MISSINGPART:d16-C"
      },
      {
        "text": "\\(6514\\)",
        "correct": false,
        "feedback": "Chose \\(6514\\). That takes the smaller digit from the larger in each column. \\(7187 − 1693 = 5494\\).",
        "misconceptionId": "G4-BORROW:d16-D"
      }
    ],
    "backward": "Finding a missing part by subtracting a four-digit number with borrowing across places, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d16-B",
        "description": "Chose \\(54\\,940\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large.",
        "remediation": "\\(7187 − 1693 = 5494\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:d16-C",
        "description": "Chose \\(8880\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That adds the numbers shown instead of taking one from the other.",
        "remediation": "\\(7187 − 1693 = 5494\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d16-D",
        "description": "Chose \\(6514\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in each column.",
        "remediation": "\\(7187 − 1693 = 5494\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "Is ₹ \\(2100\\) enough for three things that cost ₹ \\(241\\), ₹ \\(345\\) and ₹ \\(527\\), and why? Estimate by rounding each price to the nearest hundred.",
    "options": [
      {
        "text": "No, because the three prices add up to more than ₹ \\(2100\\)",
        "correct": false,
        "feedback": "Chose \"No, because the three prices add up to more than ₹ \\(2100\\)\". That decides without the estimate, and it is wrong: the exact prices come to \\(241 + 345 + 527 = 1113\\), far below \\(2100\\). Round each to the nearest hundred and add: \\(200 + 300 + 500 = 1000\\). \\(1000\\) is less than \\(2100\\).",
        "misconceptionId": "G4-CONSTRAINT:d17-A"
      },
      {
        "text": "Yes, the estimate is about \\(1000\\), which is less than \\(2100\\)",
        "correct": true,
        "feedback": "Correct. Round each to the nearest hundred and add: \\(200 + 300 + 500 = 1000\\). \\(1000\\) is less than \\(2100\\)."
      },
      {
        "text": "It cannot be told without the exact prices",
        "correct": false,
        "feedback": "Chose \"It cannot be told without the exact prices\". An estimate is enough to decide here, because it is far from the money available. Round each to the nearest hundred and add: \\(200 + 300 + 500 = 1000\\). \\(1000\\) is less than \\(2100\\).",
        "misconceptionId": "G4-ROUND:d17-C"
      },
      {
        "text": "Yes, because two of the items together are about \\(400\\)",
        "correct": false,
        "feedback": "Chose \"Yes, because two of the items together are about \\(400\\)\". That decides from two of the items only, and no two of them come to \\(400\\): they come to about \\(600\\), \\(800\\) and \\(900\\). Round each to the nearest hundred and add: \\(200 + 300 + 500 = 1000\\). \\(1000\\) is less than \\(2100\\).",
        "misconceptionId": "G4-DOUBLE:d17-D"
      }
    ],
    "backward": "Rounding three prices in rupees to the nearest hundred to estimate a total, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CONSTRAINT:d17-A",
        "description": "Chose No, because the three prices add up to more than ₹ \\(2100\\)",
        "rootCause": "Constraint Not Checked (Optimisation) — Because the three prices add up to more than ₹ \\(2100\\)\".",
        "remediation": "That decides without the estimate, and it is wrong: the exact prices come to \\(241 + 345 + 527 = 1113\\), far below \\(2100\\). Round each to the nearest hundred and add: \\(200 + 300 + 500 = 1000\\). \\(1000\\) is less than \\(2100\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d17-C",
        "description": "Chose It cannot be told without the exact prices",
        "rootCause": "Rounding or Significant Figures Error — An estimate is enough to decide here, because it is far from the money available.",
        "remediation": "Round each to the nearest hundred and add: \\(200 + 300 + 500 = 1000\\). \\(1000\\) is less than \\(2100\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d17-D",
        "description": "Chose Yes, because two of the items together are about \\(400\\)",
        "rootCause": "Number Counted Twice or Left Out — Because two of the items together are about \\(400\\)\".",
        "remediation": "That decides from two of the items only, and no two of them come to \\(400\\): they come to about \\(600\\), \\(800\\) and \\(900\\). Round each to the nearest hundred and add: \\(200 + 300 + 500 = 1000\\). \\(1000\\) is less than \\(2100\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "What is \\(746 + 393 + 434 + 833 + 527\\)?",
    "options": [
      {
        "text": "\\(3766\\)",
        "correct": false,
        "feedback": "Chose \\(3766\\). That counts one number twice. \\(746 + 393 + 434 + 833 + 527 = 2933\\).",
        "misconceptionId": "G4-DOUBLE:d18-A"
      },
      {
        "text": "\\(6470\\)",
        "correct": false,
        "feedback": "Chose \\(6470\\). That lines a number up under the wrong place. \\(746 + 393 + 434 + 833 + 527 = 2933\\).",
        "misconceptionId": "G4-PLACEVALUE:d18-B"
      },
      {
        "text": "\\(2933\\)",
        "correct": true,
        "feedback": "Correct. \\(746 + 393 + 434 + 833 + 527 = 2933\\)."
      },
      {
        "text": "\\(2106\\)",
        "correct": false,
        "feedback": "Chose \\(2106\\). That leaves out two of the numbers. \\(746 + 393 + 434 + 833 + 527 = 2933\\).",
        "misconceptionId": "G4-DOUBLE:d18-D"
      }
    ],
    "backward": "Adding five three-digit numbers by combining hundreds then tens then ones, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d18-A",
        "description": "Chose \\(3766\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts one number twice.",
        "remediation": "\\(746 + 393 + 434 + 833 + 527 = 2933\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d18-B",
        "description": "Chose \\(6470\\)",
        "rootCause": "Place Value Confused (Digit Value) — That lines a number up under the wrong place.",
        "remediation": "\\(746 + 393 + 434 + 833 + 527 = 2933\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d18-D",
        "description": "Chose \\(2106\\)",
        "rootCause": "Number Counted Twice or Left Out — That leaves out two of the numbers.",
        "remediation": "\\(746 + 393 + 434 + 833 + 527 = 2933\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "The vegetable market table shows Monday \\(763\\), Tuesday \\(390\\), Wednesday \\(760\\), Thursday \\(676\\) in rupees. Which total is reasonable?",
    "options": [
      {
        "text": "\\(259\\)",
        "correct": false,
        "feedback": "Chose \\(259\\). That is far too small for the rows added together. Rounding each row gives about \\(2700\\), and the total is \\(2589\\).",
        "misconceptionId": "G4-ROUND:d19-A"
      },
      {
        "text": "\\(373\\)",
        "correct": false,
        "feedback": "Chose \\(373\\). That is the difference of two rows, not the total of all of them. Rounding each row gives about \\(2700\\), and the total is \\(2589\\).",
        "misconceptionId": "G4-WRONGQ:d19-B"
      },
      {
        "text": "\\(1153\\)",
        "correct": false,
        "feedback": "Chose \\(1153\\). That uses only some of the rows. Rounding each row gives about \\(2700\\), and the total is \\(2589\\).",
        "misconceptionId": "G4-DOUBLE:d19-C"
      },
      {
        "text": "\\(2589\\)",
        "correct": true,
        "feedback": "Correct. Rounding each row to the nearest hundred gives about \\(2700\\). The exact total is \\(2589\\)."
      }
    ],
    "backward": "Rounding four numbers to the nearest hundred to estimate a total of takings, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d19-A",
        "description": "Chose \\(259\\)",
        "rootCause": "Rounding or Significant Figures Error — That is far too small for the rows added together.",
        "remediation": "Rounding each row gives about \\(2700\\), and the total is \\(2589\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d19-B",
        "description": "Chose \\(373\\)",
        "rootCause": "Wrong Value Reported — That is the difference of two rows, not the total of all of them.",
        "remediation": "Rounding each row gives about \\(2700\\), and the total is \\(2589\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d19-C",
        "description": "Chose \\(1153\\)",
        "rootCause": "Number Counted Twice or Left Out — That uses only some of the rows.",
        "remediation": "Rounding each row gives about \\(2700\\), and the total is \\(2589\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "Start with \\(2471\\), add \\(999\\) and then take away \\(98\\). What number do you reach?",
    "options": [
      {
        "text": "\\(3370\\)",
        "correct": false,
        "feedback": "Chose \\(3370\\). That forgets the last adjustment. \\(2471 + 999 − 98 = 3372\\).",
        "misconceptionId": "G4-NEARMULT:d20-A"
      },
      {
        "text": "\\(3374\\)",
        "correct": false,
        "feedback": "Chose \\(3374\\). That adjusts the first step the wrong way. \\(2471 + 999 − 98 = 3372\\).",
        "misconceptionId": "G4-NEARMULT:d20-B"
      },
      {
        "text": "\\(3272\\)",
        "correct": false,
        "feedback": "Chose \\(3272\\). That uses the wrong near multiple in the first step. \\(2471 + 999 − 98 = 3372\\).",
        "misconceptionId": "G4-NEARMULT:d20-C"
      },
      {
        "text": "\\(3372\\)",
        "correct": true,
        "feedback": "Correct. Work through each step with its near multiple and adjust: \\(2471 + 999 − 98 = 3372\\)."
      }
    ],
    "backward": "Adding a number just below a thousand by adding the thousand then taking away one, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEARMULT:d20-A",
        "description": "Chose \\(3370\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That forgets the last adjustment.",
        "remediation": "\\(2471 + 999 − 98 = 3372\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d20-B",
        "description": "Chose \\(3374\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts the first step the wrong way.",
        "remediation": "\\(2471 + 999 − 98 = 3372\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d20-C",
        "description": "Chose \\(3272\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That uses the wrong near multiple in the first step.",
        "remediation": "\\(2471 + 999 − 98 = 3372\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "At the end of the day a vegetable market stall has \\(2267\\) kg of rice. During the day it sold \\(391\\) kg, sold \\(386\\) kg and received \\(678\\) kg. How many kg were there at the start of the day?",
    "options": [
      {
        "text": "\\(2366\\)",
        "correct": true,
        "feedback": "Correct. Undo each change from the end: \\(2267 + 391 + 386 − 678 = 2366\\)."
      },
      {
        "text": "\\(1584\\)",
        "correct": false,
        "feedback": "Chose \\(1584\\). That undoes the first change with the same operation instead of the inverse. Undo each change from the end: \\(2267 + 391 + 386 − 678 = 2366\\).",
        "misconceptionId": "G4-INVERSE:d21-B"
      },
      {
        "text": "\\(2267\\)",
        "correct": false,
        "feedback": "Chose \\(2267\\). That is the number at the end, not the start. Undo each change from the end: \\(2267 + 391 + 386 − 678 = 2366\\).",
        "misconceptionId": "G4-INVERSE:d21-C"
      },
      {
        "text": "\\(2168\\)",
        "correct": false,
        "feedback": "Chose \\(2168\\). That applies the changes forward from the end, but the start is found by undoing them. Undo each change from the end: \\(2267 + 391 + 386 − 678 = 2366\\).",
        "misconceptionId": "G4-INVERSE:d21-D"
      }
    ],
    "backward": "Reversing a story with several changes to find the starting amount of rice, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:d21-B",
        "description": "Chose \\(1584\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes the first change with the same operation instead of the inverse.",
        "remediation": "Undo each change from the end: \\(2267 + 391 + 386 − 678 = 2366\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d21-C",
        "description": "Chose \\(2267\\)",
        "rootCause": "Inverse Operation Not Used to Check — That is the number at the end, not the start.",
        "remediation": "Undo each change from the end: \\(2267 + 391 + 386 − 678 = 2366\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d21-D",
        "description": "Chose \\(2168\\)",
        "rootCause": "Inverse Operation Not Used to Check — That applies the changes forward from the end, but the start is found by undoing them.",
        "remediation": "Undo each change from the end: \\(2267 + 391 + 386 − 678 = 2366\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Two days had \\(1274\\) visitors in all. The first day had \\(551\\). How many more came on the second day than the first?",
    "options": [
      {
        "text": "\\(1825\\)",
        "correct": false,
        "feedback": "Chose \\(1825\\). That adds the numbers, but the question asks for how many more. The second day had \\(1274 − 551 = 723\\). The difference is \\(723 − 551 = 172\\).",
        "misconceptionId": "G4-WRONGQ:d22-A"
      },
      {
        "text": "\\(723\\)",
        "correct": false,
        "feedback": "Chose \\(723\\). That is the number on one of the days only, not how many more. The second day had \\(1274 − 551 = 723\\). The difference is \\(723 − 551 = 172\\).",
        "misconceptionId": "G4-INCOMPLETE:d22-B"
      },
      {
        "text": "\\(172\\)",
        "correct": true,
        "feedback": "Correct. The second day had \\(1274 − 551 = 723\\). The difference is \\(723 − 551 = 172\\)."
      },
      {
        "text": "\\(162\\)",
        "correct": false,
        "feedback": "Chose \\(162\\). That is a slip in one place. The second day had \\(1274 − 551 = 723\\). The difference is \\(723 − 551 = 172\\).",
        "misconceptionId": "G4-ARITH:d22-D"
      }
    ],
    "backward": "Finding a second part by subtracting the first from the total then comparing the two parts, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d22-A",
        "description": "Chose \\(1825\\)",
        "rootCause": "Wrong Value Reported — That adds the numbers, but the question asks for how many more.",
        "remediation": "The second day had \\(1274 − 551 = 723\\). The difference is \\(723 − 551 = 172\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d22-B",
        "description": "Chose \\(723\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the number on one of the days only, not how many more.",
        "remediation": "The second day had \\(1274 − 551 = 723\\). The difference is \\(723 − 551 = 172\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d22-D",
        "description": "Chose \\(162\\)",
        "rootCause": "Computation Error — That is a slip in one place.",
        "remediation": "The second day had \\(1274 − 551 = 723\\). The difference is \\(723 − 551 = 172\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "The sum \\(41\\)?\\(8 + 3\\)?\\(36 = 7964\\) has two hidden digits shown as ?. Add the two hidden digits.",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). That takes the first digit that fits one column without checking the other columns. The hidden digits are \\(2\\), \\(8\\), so they add up to \\(10\\).",
        "misconceptionId": "G4-INCOMPLETE:d23-A"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. The completed sum is \\(4128 + 3836 = 7964\\). The hidden digits are \\(2\\), \\(8\\) and they add up to \\(10\\)."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). That adds one extra when the hidden digits are totalled, so it is one more than the correct total. The hidden digits are \\(2\\), \\(8\\), so they add up to \\(10\\).",
        "misconceptionId": "G4-WRONGOP:d23-C"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). That is a slip in the working of one column. The hidden digits are \\(2\\), \\(8\\), so they add up to \\(10\\).",
        "misconceptionId": "G4-ARITH:d23-D"
      }
    ],
    "backward": "Finding a hidden digit by checking each column of a four-digit addition with carrying, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d23-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That takes the first digit that fits one column without checking the other columns.",
        "remediation": "The hidden digits are \\(2\\), \\(8\\), so they add up to \\(10\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d23-C",
        "description": "Chose \\(11\\)",
        "rootCause": "Wrong Operation Substituted — That adds one extra when the hidden digits are totalled, so it is one more than the correct total.",
        "remediation": "The hidden digits are \\(2\\), \\(8\\), so they add up to \\(10\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d23-D",
        "description": "Chose \\(12\\)",
        "rootCause": "Computation Error — That is a slip in the working of one column.",
        "remediation": "The hidden digits are \\(2\\), \\(8\\), so they add up to \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "Start at \\(8850\\). Count on \\(3\\) steps of \\(100\\), then count back \\(2\\) steps of \\(10\\). What number do you reach?",
    "options": [
      {
        "text": "\\(9148\\)",
        "correct": false,
        "feedback": "Chose \\(9148\\). That counts back in ones. The back count is \\(2\\) steps of \\(10\\): \\(8850 + 300 − 20 = 9130\\).",
        "misconceptionId": "G4-STEPCOUNT:d24-A"
      },
      {
        "text": "\\(8680\\)",
        "correct": false,
        "feedback": "Chose \\(8680\\). That swaps the two step sizes. Counting on is \\(3\\) steps of \\(100\\), which is \\(300\\), and counting back is \\(2\\) steps of \\(10\\), which is \\(20\\), so \\(8850 + 300 − 20 = 9130\\).",
        "misconceptionId": "G4-STEPCOUNT:d24-B"
      },
      {
        "text": "\\(9130\\)",
        "correct": true,
        "feedback": "Correct. On: \\(3\\) steps of \\(100\\) make \\(300\\); back: \\(2\\) steps of \\(10\\) make \\(20\\). \\(8850 + 300 − 20 = 9130\\)."
      },
      {
        "text": "\\(8130\\)",
        "correct": false,
        "feedback": "Chose \\(8130\\). That does not carry when the count goes across the thousand. \\(8850 + 300 = 9150\\), then − \\(20 = 9130\\).",
        "misconceptionId": "G4-CARRY:d24-D"
      }
    ],
    "backward": "Counting on in hundreds and back in tens from a four-digit number ending in fifty, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d24-A",
        "description": "Chose \\(9148\\)",
        "rootCause": "Counting Pattern Step Misapplied — That counts back in ones.",
        "remediation": "The back count is \\(2\\) steps of \\(10\\): \\(8850 + 300 − 20 = 9130\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d24-B",
        "description": "Chose \\(8680\\)",
        "rootCause": "Counting Pattern Step Misapplied — That swaps the two step sizes.",
        "remediation": "Counting on is \\(3\\) steps of \\(100\\), which is \\(300\\), and counting back is \\(2\\) steps of \\(10\\), which is \\(20\\), so \\(8850 + 300 − 20 = 9130\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d24-D",
        "description": "Chose \\(8130\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That does not carry when the count goes across the thousand.",
        "remediation": "\\(8850 + 300 = 9150\\), then − \\(20 = 9130\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "Isha finds how far it is from \\(363\\) to \\(520\\) by hopping to \\(400\\) and then to \\(520\\). Step 1: \\(400 − 363 = 37\\); Step 2: \\(520 − 400 = 120\\); Step 3: \\(37 + 120 = 167\\). Which step contains the first error?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: \\(37 + 120 = 157\\), not \\(167\\).",
        "misconceptionId": "G4-STEP:r1-A"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 3, where \\(37 + 120 = 157\\), not \\(167\\).",
        "misconceptionId": "G4-STEP:r1-B"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct; the first mistake comes later, in Step 3, where \\(37 + 120 = 157\\), not \\(167\\).",
        "misconceptionId": "G4-STEP:r1-C"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: \\(37 + 120 = 157\\), not \\(167\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked set of hops.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r1-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: \\(37 + 120 = 157\\), not \\(167\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r1-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 3, where \\(37 + 120 = 157\\), not \\(167\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r1-C",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct; the first mistake comes later, in Step 3, where \\(37 + 120 = 157\\), not \\(167\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "In the sum \\(522\\)? + \\(1788\\) = ?\\(014\\) two digits are hidden by question marks. The check ?\\(014 − 1788 = 522\\)? agrees with it. What is the sum of the two hidden digits?",
    "options": [
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). That writes the digits of the answer the wrong way round. The hidden digits are \\(7\\), \\(6\\), so they add up to \\(13\\).",
        "misconceptionId": "G4-ROUND:r2-A"
      },
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. The completed sum is \\(5226 + 1788 = 7014\\). The hidden digits are \\(7\\), \\(6\\) and they add up to \\(13\\)."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). That takes the first digit that fits one column without checking the other columns. The hidden digits are \\(7\\), \\(6\\), so they add up to \\(13\\).",
        "misconceptionId": "G4-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). That counts the carry into the column of a hidden digit wrongly (left out or counted twice). The hidden digits are \\(7\\), \\(6\\), so they add up to \\(13\\).",
        "misconceptionId": "G4-CARRY:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding hidden digits in a sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r2-A",
        "description": "Chose \\(31\\)",
        "rootCause": "Rounding or Significant Figures Error — That writes the digits of the answer the wrong way round.",
        "remediation": "The hidden digits are \\(7\\), \\(6\\), so they add up to \\(13\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r2-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That takes the first digit that fits one column without checking the other columns.",
        "remediation": "The hidden digits are \\(7\\), \\(6\\), so they add up to \\(13\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r2-D",
        "description": "Chose \\(14\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the carry into the column of a hidden digit wrongly (left out or counted twice).",
        "remediation": "The hidden digits are \\(7\\), \\(6\\), so they add up to \\(13\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "To estimate how many more kg of rice a shop sold in May (\\(6472\\) kg) than in June (\\(2318\\) kg), Meena rounds both numbers to the nearest hundred. Step 1: \\(6472\\) rounds to \\(6500\\); Step 2: \\(2318\\) rounds to \\(2300\\); Step 3: \\(6500 + 2300 = 8800\\). Which step is the first one that is wrong, and why?",
    "options": [
      {
        "text": "Step 1, because \\(6472\\) should round down to \\(6400\\)",
        "correct": false,
        "feedback": "Chose \"Step 1, because \\(6472\\) should round down to \\(6400\\)\". Step 1 is correct: the tens digit \\(7\\) is \\(5\\) or more, so \\(6472\\) rounds up to \\(6500\\). The first mistake comes later, in Step 3: how many more needs \\(6500 − 2300 = 4200\\).",
        "misconceptionId": "G4-ROUND:r3-A"
      },
      {
        "text": "Step 3, because \"how many more\" means the rounded numbers should be subtracted, not added",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: how many more needs a difference, so \\(6500 − 2300 = 4200\\), not \\(6500 + 2300\\)."
      },
      {
        "text": "Step 3, because \\(6500 + 2300\\) is \\(9000\\), not \\(8800\\)",
        "correct": false,
        "feedback": "Chose \"Step 3, because \\(6500 + 2300\\) is \\(9000\\), not \\(8800\\)\". Step 3 is the wrong step, but not for that reason: \\(6500 + 2300 = 8800\\) is right. The mistake is that the numbers are added when how many more needs \\(6500 − 2300 = 4200\\).",
        "misconceptionId": "G4-STEP:r3-C"
      },
      {
        "text": "There is no mistake, because an estimate does not have to be close to the exact answer",
        "correct": false,
        "feedback": "Chose \"There is no mistake, because an estimate does not have to be close to the exact answer\". An estimate should still be close to the exact answer, and \\(8800\\) is far from it. Step 3 is wrong: how many more needs \\(6500 − 2300 = 4200\\).",
        "misconceptionId": "G4-ROUND:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in an estimate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r3-A",
        "description": "Chose Step 1, because \\(6472\\) should round down to \\(6400\\)",
        "rootCause": "Rounding or Significant Figures Error — Because \\(6472\\) should round down to \\(6400\\)\".",
        "remediation": "Step 1 is correct: the tens digit \\(7\\) is \\(5\\) or more, so \\(6472\\) rounds up to \\(6500\\). The first mistake comes later, in Step 3: how many more needs \\(6500 − 2300 = 4200\\)."
      },
      {
        "misconceptionId": "G4-STEP:r3-C",
        "description": "Chose Step 3, because \\(6500 + 2300\\) is \\(9000\\), not \\(8800\\)",
        "rootCause": "Error Location Misidentified — Because \\(6500 + 2300\\) is \\(9000\\), not \\(8800\\)\".",
        "remediation": "Step 3 is the wrong step, but not for that reason: \\(6500 + 2300 = 8800\\) is right. The mistake is that the numbers are added when how many more needs \\(6500 − 2300 = 4200\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r3-D",
        "description": "Chose There is no mistake, because an estimate does not have to be close to the exact answer",
        "rootCause": "Rounding or Significant Figures Error — Because an estimate does not have to be close to the exact answer\".",
        "remediation": "An estimate should still be close to the exact answer, and \\(8800\\) is far from it. Step 3 is wrong: how many more needs \\(6500 − 2300 = 4200\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "Anil pays for two notebooks that cost ₹ \\(275\\) and ₹ \\(148\\) with a ₹ \\(500\\) note. Here is how he works out the change. Step 1: \\(275 + 148 = 413\\); Step 2: \\(500 − 413 = 87\\); Step 3: so the change is ₹ \\(87\\). Which step contains the first error, and why?",
    "options": [
      {
        "text": "Step 2, because \\(500 − 413\\) is not \\(87\\)",
        "correct": false,
        "feedback": "Chose \"Step 2, because \\(500 − 413\\) is not \\(87\\)\". Step 2 is correct: \\(500 − 413 = 87\\). The first mistake comes earlier, in Step 1, where \\(275 + 148 = 423\\), not \\(413\\).",
        "misconceptionId": "G4-STEP:r4-A"
      },
      {
        "text": "Step 3, because the change should be the total cost, ₹ \\(413\\)",
        "correct": false,
        "feedback": "Chose \"Step 3, because the change should be the total cost, ₹ \\(413\\)\". The change is what is left from the ₹ \\(500\\), not the cost. The first mistake is in Step 1, where \\(275 + 148 = 423\\), not \\(413\\).",
        "misconceptionId": "G4-STEP:r4-B"
      },
      {
        "text": "There is no mistake, because \\(87\\) is a sensible amount of change",
        "correct": false,
        "feedback": "Chose \"There is no mistake, because \\(87\\) is a sensible amount of change\". An answer that looks sensible can still be wrong. Step 1 is wrong: \\(275 + 148 = 423\\), not \\(413\\), so the change is \\(500 − 423 = 77\\).",
        "misconceptionId": "G4-STEP:r4-C"
      },
      {
        "text": "Step 1, because \\(275 + 148 = 423\\), not \\(413\\)",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: \\(275 + 148 = 423\\), not \\(413\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked story.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r4-A",
        "description": "Chose Step 2, because \\(500 − 413\\) is not \\(87\\)",
        "rootCause": "Error Location Misidentified — Because \\(500 − 413\\) is not \\(87\\)\".",
        "remediation": "Step 2 is correct: \\(500 − 413 = 87\\). The first mistake comes earlier, in Step 1, where \\(275 + 148 = 423\\), not \\(413\\)."
      },
      {
        "misconceptionId": "G4-STEP:r4-B",
        "description": "Chose Step 3, because the change should be the total cost, ₹ \\(413\\)",
        "rootCause": "Error Location Misidentified — Because the change should be the total cost, ₹ \\(413\\)\".",
        "remediation": "The change is what is left from the ₹ \\(500\\), not the cost. The first mistake is in Step 1, where \\(275 + 148 = 423\\), not \\(413\\)."
      },
      {
        "misconceptionId": "G4-STEP:r4-C",
        "description": "Chose There is no mistake, because \\(87\\) is a sensible amount of change",
        "rootCause": "Error Location Misidentified — Because \\(87\\) is a sensible amount of change\".",
        "remediation": "An answer that looks sensible can still be wrong. Step 1 is wrong: \\(275 + 148 = 423\\), not \\(413\\), so the change is \\(500 − 423 = 77\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "A table has four rows: Monday \\(122\\), Tuesday \\(725\\), Wednesday \\(780\\), Thursday \\(456\\). Which number is a reasonable total of the four rows?",
    "options": [
      {
        "text": "\\(2083\\)",
        "correct": true,
        "feedback": "Correct. Rounding each row to the nearest hundred gives about \\(2100\\). The exact total is \\(2083\\)."
      },
      {
        "text": "\\(208\\)",
        "correct": false,
        "feedback": "Chose \\(208\\). That is far too small for the rows added together. Rounding each row gives about \\(2100\\), and the total is \\(2083\\).",
        "misconceptionId": "G4-ROUND:r5-B"
      },
      {
        "text": "\\(20\\,830\\)",
        "correct": false,
        "feedback": "Chose \\(20\\,830\\). That is ten times too large; the rows are all a few hundreds. Rounding each row gives about \\(2100\\), and the total is \\(2083\\).",
        "misconceptionId": "G4-PLACEVALUE:r5-C"
      },
      {
        "text": "\\(4166\\)",
        "correct": false,
        "feedback": "Chose \\(4166\\). That is about double the total. Rounding each row gives about \\(2100\\), and the total is \\(2083\\).",
        "misconceptionId": "G4-ROUND:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing a reasonable total for a table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r5-B",
        "description": "Chose \\(208\\)",
        "rootCause": "Rounding or Significant Figures Error — That is far too small for the rows added together.",
        "remediation": "Rounding each row gives about \\(2100\\), and the total is \\(2083\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r5-C",
        "description": "Chose \\(20\\,830\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large; the rows are all a few hundreds.",
        "remediation": "Rounding each row gives about \\(2100\\), and the total is \\(2083\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r5-D",
        "description": "Chose \\(4166\\)",
        "rootCause": "Rounding or Significant Figures Error — That is about double the total.",
        "remediation": "Rounding each row gives about \\(2100\\), and the total is \\(2083\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "A fruit seller has stock worth ₹ \\(4085\\), buys another box for ₹ \\(299\\) and gives back a box worth ₹ \\(98\\). What is her stock worth now, in rupees?",
    "options": [
      {
        "text": "\\(4277\\)",
        "correct": false,
        "feedback": "Chose \\(4277\\). That adjusts the first step by \\(10\\) or \\(100\\) instead of the real difference. \\(4085 + 299 − 98 = 4286\\).",
        "misconceptionId": "G4-NEARMULT:r6-A"
      },
      {
        "text": "\\(4276\\)",
        "correct": false,
        "feedback": "Chose \\(4276\\). That is a slip in one of the main additions. \\(4085 + 299 − 98 = 4286\\).",
        "misconceptionId": "G4-ARITH:r6-B"
      },
      {
        "text": "\\(4285\\)",
        "correct": false,
        "feedback": "Chose \\(4285\\). That applies the first adjustment twice. \\(4085 + 299 − 98 = 4286\\).",
        "misconceptionId": "G4-NEARMULT:r6-C"
      },
      {
        "text": "\\(4286\\)",
        "correct": true,
        "feedback": "Correct. Work through each step with its near multiple and adjust: \\(4085 + 299 − 98 = 4286\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding and subtracting numbers just under a multiple of a hundred.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEARMULT:r6-A",
        "description": "Chose \\(4277\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts the first step by \\(10\\) or \\(100\\) instead of the real difference.",
        "remediation": "\\(4085 + 299 − 98 = 4286\\)."
      },
      {
        "misconceptionId": "G4-ARITH:r6-B",
        "description": "Chose \\(4276\\)",
        "rootCause": "Computation Error — That is a slip in one of the main additions.",
        "remediation": "\\(4085 + 299 − 98 = 4286\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:r6-C",
        "description": "Chose \\(4285\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That applies the first adjustment twice.",
        "remediation": "\\(4085 + 299 − 98 = 4286\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A temple festival drew \\(1195\\) people over two days, with \\(374\\) on the first day. How many more came on the second day than the first?",
    "options": [
      {
        "text": "\\(73\\)",
        "correct": false,
        "feedback": "Chose \\(73\\). That takes the first day away three times. The second day had \\(1195 − 374 = 821\\). The difference is \\(821 − 374 = 447\\).",
        "misconceptionId": "G4-WRONGOP:r7-A"
      },
      {
        "text": "\\(1195\\)",
        "correct": false,
        "feedback": "Chose \\(1195\\). That is the total, not how many more. The second day had \\(1195 − 374 = 821\\). The difference is \\(821 − 374 = 447\\).",
        "misconceptionId": "G4-WRONGQ:r7-B"
      },
      {
        "text": "\\(821\\)",
        "correct": false,
        "feedback": "Chose \\(821\\). That is the number on one of the days only, not how many more. The second day had \\(1195 − 374 = 821\\). The difference is \\(821 − 374 = 447\\).",
        "misconceptionId": "G4-INCOMPLETE:r7-C"
      },
      {
        "text": "\\(447\\)",
        "correct": true,
        "feedback": "Correct. The second day had \\(1195 − 374 = 821\\). The difference is \\(821 − 374 = 447\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number from a total and a part.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r7-A",
        "description": "Chose \\(73\\)",
        "rootCause": "Wrong Operation Substituted — That takes the first day away three times.",
        "remediation": "The second day had \\(1195 − 374 = 821\\). The difference is \\(821 − 374 = 447\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:r7-B",
        "description": "Chose \\(1195\\)",
        "rootCause": "Wrong Value Reported — That is the total, not how many more.",
        "remediation": "The second day had \\(1195 − 374 = 821\\). The difference is \\(821 − 374 = 447\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r7-C",
        "description": "Chose \\(821\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the number on one of the days only, not how many more.",
        "remediation": "The second day had \\(1195 − 374 = 821\\). The difference is \\(821 − 374 = 447\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "To add two bills, a shop assistant works out \\(569 + 404\\) in columns, writing down every step as she goes. Step 1: Ones: \\(9 + 4 = 14\\), write \\(4\\) and carry \\(1\\); Step 2: Tens: \\(6 + 0 + 1 = 7\\), write \\(7\\); Step 3: Hundreds: \\(5 + 4 = 9\\), write \\(9\\); the answer is \\(974\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: \\(9 + 4 = 13\\), not \\(14\\)."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: \\(9 + 4 = 13\\), not \\(14\\).",
        "misconceptionId": "G4-STEP:r8-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 1, where \\(9 + 4 = 13\\), not \\(14\\).",
        "misconceptionId": "G4-STEP:r8-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is not the first wrong step: the first mistake is already in Step 1, where \\(9 + 4 = 13\\), not \\(14\\).",
        "misconceptionId": "G4-STEP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a written sum or difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r8-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: \\(9 + 4 = 13\\), not \\(14\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r8-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 1, where \\(9 + 4 = 13\\), not \\(14\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r8-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is not the first wrong step: the first mistake is already in Step 1, where \\(9 + 4 = 13\\), not \\(14\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A money box holds some rupees. A child puts in \\(999\\), takes out \\(398\\) and puts in \\(198\\) rupees. The result is \\(3207\\) rupees. How many rupees did the box hold at the start?",
    "options": [
      {
        "text": "\\(2408\\)",
        "correct": true,
        "feedback": "Correct. Undo each change from the end: \\(3207 − 999 + 398 − 198 = 2408\\)."
      },
      {
        "text": "\\(3207\\)",
        "correct": false,
        "feedback": "Chose \\(3207\\). That is the number at the end, not the start. Undo each change from the end: \\(3207 − 999 + 398 − 198 = 2408\\).",
        "misconceptionId": "G4-INVERSE:r9-B"
      },
      {
        "text": "\\(4802\\)",
        "correct": false,
        "feedback": "Chose \\(4802\\). That treats a gain as a loss when undoing it. Undo each change from the end: \\(3207 − 999 + 398 − 198 = 2408\\).",
        "misconceptionId": "G4-INVERSE:r9-C"
      },
      {
        "text": "\\(2606\\)",
        "correct": false,
        "feedback": "Chose \\(2606\\). That leaves one change not undone. Undo each change from the end: \\(3207 − 999 + 398 − 198 = 2408\\).",
        "misconceptionId": "G4-INVERSE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back through near-multiple operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:r9-B",
        "description": "Chose \\(3207\\)",
        "rootCause": "Inverse Operation Not Used to Check — That is the number at the end, not the start.",
        "remediation": "Undo each change from the end: \\(3207 − 999 + 398 − 198 = 2408\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:r9-C",
        "description": "Chose \\(4802\\)",
        "rootCause": "Inverse Operation Not Used to Check — That treats a gain as a loss when undoing it.",
        "remediation": "Undo each change from the end: \\(3207 − 999 + 398 − 198 = 2408\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:r9-D",
        "description": "Chose \\(2606\\)",
        "rootCause": "Inverse Operation Not Used to Check — That leaves one change not undone.",
        "remediation": "Undo each change from the end: \\(3207 − 999 + 398 − 198 = 2408\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "Here is how Asha adds \\(399\\) to \\(4506\\) and then takes away \\(297\\). Step 1: \\(4506 + 400 − 1 = 4905\\); Step 2: \\(4905 − 300 = 4605\\); Step 3: \\(4605 − 3 = 4602\\). Which step is the first one that is wrong, and why?",
    "options": [
      {
        "text": "Step 1, because \\(399\\) is \\(1\\) less than \\(400\\), so \\(1\\) should be added",
        "correct": false,
        "feedback": "Chose \"Step 1, because \\(399\\) is \\(1\\) less than \\(400\\), so \\(1\\) should be added\". Step 1 is correct: \\(399\\) is less than \\(400\\), so \\(1\\) is taken away. The first mistake comes later, in Step 3, where \\(3\\) is added back, not taken away: \\(4605 + 3 = 4608\\).",
        "misconceptionId": "G4-STEP:r10-A"
      },
      {
        "text": "Step 2, because \\(4905 − 300\\) is \\(4505\\), not \\(4605\\)",
        "correct": false,
        "feedback": "Chose \"Step 2, because \\(4905 − 300\\) is \\(4505\\), not \\(4605\\)\". Step 2 is correct: \\(4905 − 300 = 4605\\). The first mistake comes later, in Step 3, where \\(3\\) is added back, not taken away: \\(4605 + 3 = 4608\\).",
        "misconceptionId": "G4-STEP:r10-B"
      },
      {
        "text": "Step 3, because \\(297\\) is \\(3\\) less than \\(300\\), so \\(3\\) is added back, not taken away",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: \\(297\\) is \\(3\\) less than \\(300\\), so \\(3\\) is added back, not taken away: \\(4605 + 3 = 4608\\)."
      },
      {
        "text": "There is no mistake, because each step uses a near multiple",
        "correct": false,
        "feedback": "Chose \"There is no mistake, because each step uses a near multiple\". Using a near multiple is not enough; each adjustment must go the right way. Step 3 is wrong: \\(4605 + 3 = 4608\\).",
        "misconceptionId": "G4-NEARMULT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a near-multiple calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r10-A",
        "description": "Chose Step 1, because \\(399\\) is \\(1\\) less than \\(400\\), so \\(1\\) should be added",
        "rootCause": "Error Location Misidentified — Because \\(399\\) is \\(1\\) less than \\(400\\), so \\(1\\) should be added\".",
        "remediation": "Step 1 is correct: \\(399\\) is less than \\(400\\), so \\(1\\) is taken away. The first mistake comes later, in Step 3, where \\(3\\) is added back, not taken away: \\(4605 + 3 = 4608\\)."
      },
      {
        "misconceptionId": "G4-STEP:r10-B",
        "description": "Chose Step 2, because \\(4905 − 300\\) is \\(4505\\), not \\(4605\\)",
        "rootCause": "Error Location Misidentified — Because \\(4905 − 300\\) is \\(4505\\), not \\(4605\\)\".",
        "remediation": "Step 2 is correct: \\(4905 − 300 = 4605\\). The first mistake comes later, in Step 3, where \\(3\\) is added back, not taken away: \\(4605 + 3 = 4608\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:r10-D",
        "description": "Chose There is no mistake, because each step uses a near multiple",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — Because each step uses a near multiple\".",
        "remediation": "Using a near multiple is not enough; each adjustment must go the right way. Step 3 is wrong: \\(4605 + 3 = 4608\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "At the end of the week a godown has \\(3512\\) packets of rice. During the week it received \\(428\\) packets, received \\(315\\) packets and sent out \\(556\\) packets. How many packets were there at the start of the week?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 124\" width=\"760\" height=\"124\" role=\"img\" aria-label=\"bar model: a bar for the start with the changes marked in turn and the end of 3512; the start is marked with a question mark\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>bar model: a bar for the start with the changes marked in turn and the end of 3512; the start is marked with a question mark</title>\n<rect width=\"760\" height=\"124\" rx=\"10\" fill=\"#effcf7\"/>\n<rect class=\"bar\" data-value=\"\" x=\"130\" y=\"18\" width=\"448.00\" height=\"34\" rx=\"3\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"40.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#103a3a\">start</text>\n<text class=\"val\" x=\"354.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#effcf7\" style=\"stroke:none\">?</text>\n<rect class=\"bar\" data-value=\"3512\" x=\"130\" y=\"70\" width=\"347.20\" height=\"34\" rx=\"3\" fill=\"#f0642f\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"92.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#103a3a\">end</text>\n<text class=\"val\" x=\"303.6\" y=\"92.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#effcf7\" style=\"stroke:none\">3512</text>\n<text x=\"130\" y=\"120\" font-size=\"13\" fill=\"#5f8585\">lengths are not to scale: the changes in the question lead from the start to the end</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(3640\\)",
        "correct": false,
        "feedback": "Chose \\(3640\\). That leaves one change not undone: the \\(315\\) received is missing. Undo each change from the end: \\(3512 − 428 − 315 + 556 = 3325\\).",
        "misconceptionId": "G4-INVERSE:r11-A"
      },
      {
        "text": "\\(3325\\)",
        "correct": true,
        "feedback": "Correct. Undo each change from the end: \\(3512 − 428 − 315 + 556 = 3325\\)."
      },
      {
        "text": "\\(187\\)",
        "correct": false,
        "feedback": "Chose \\(187\\). That is the net change over the week \\((428 + 315 − 556)\\), not the number at the start. Undo each change from the end: \\(3512 − 428 − 315 + 556 = 3325\\).",
        "misconceptionId": "G4-WRONGQ:r11-C"
      },
      {
        "text": "\\(3699\\)",
        "correct": false,
        "feedback": "Chose \\(3699\\). That applies the changes forward from the end, but the start is found by undoing them. Undo each change from the end: \\(3512 − 428 − 315 + 556 = 3325\\).",
        "misconceptionId": "G4-INVERSE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from the end of a story to the start.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:r11-A",
        "description": "Chose \\(3640\\)",
        "rootCause": "Inverse Operation Not Used to Check — That leaves one change not undone: the \\(315\\) received is missing.",
        "remediation": "Undo each change from the end: \\(3512 − 428 − 315 + 556 = 3325\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:r11-C",
        "description": "Chose \\(187\\)",
        "rootCause": "Wrong Value Reported — That is the net change over the week \\((428 + 315 − 556)\\), not the number at the start.",
        "remediation": "Undo each change from the end: \\(3512 − 428 − 315 + 556 = 3325\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:r11-D",
        "description": "Chose \\(3699\\)",
        "rootCause": "Inverse Operation Not Used to Check — That applies the changes forward from the end, but the start is found by undoing them.",
        "remediation": "Undo each change from the end: \\(3512 − 428 − 315 + 556 = 3325\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "Begin at \\(850\\). Count on \\(4\\) steps of \\(50\\), then back \\(2\\) steps of \\(10\\). Which number do you reach?",
    "options": [
      {
        "text": "\\(790\\)",
        "correct": false,
        "feedback": "Chose \\(790\\). That swaps the two step sizes. Counting on is \\(4\\) steps of \\(50\\), which is \\(200\\), and counting back is \\(2\\) steps of \\(10\\), which is \\(20\\), so \\(850 + 200 − 20 = 1030\\).",
        "misconceptionId": "G4-STEPCOUNT:r12-A"
      },
      {
        "text": "\\(670\\)",
        "correct": false,
        "feedback": "Chose \\(670\\). That swaps the directions: it counts back where the count goes on, and on where the count goes back. On goes up and back goes down: \\(850 + 200 − 20 = 1030\\).",
        "misconceptionId": "G4-STEPCOUNT:r12-B"
      },
      {
        "text": "\\(850\\)",
        "correct": false,
        "feedback": "Chose \\(850\\). That is where the count starts. The counts change it: \\(850 + 200 − 20 = 1030\\).",
        "misconceptionId": "G4-STEPCOUNT:r12-C"
      },
      {
        "text": "\\(1030\\)",
        "correct": true,
        "feedback": "Correct. On: \\(4\\) steps of \\(50\\) make \\(200\\); back: \\(2\\) steps of \\(10\\) make \\(20\\). \\(850 + 200 − 20 = 1030\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting on in one step size and back in another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r12-A",
        "description": "Chose \\(790\\)",
        "rootCause": "Counting Pattern Step Misapplied — That swaps the two step sizes.",
        "remediation": "Counting on is \\(4\\) steps of \\(50\\), which is \\(200\\), and counting back is \\(2\\) steps of \\(10\\), which is \\(20\\), so \\(850 + 200 − 20 = 1030\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r12-B",
        "description": "Chose \\(670\\)",
        "rootCause": "Counting Pattern Step Misapplied — That swaps the directions: it counts back where the count goes on, and on where the count goes back.",
        "remediation": "On goes up and back goes down: \\(850 + 200 − 20 = 1030\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r12-C",
        "description": "Chose \\(850\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is where the count starts.",
        "remediation": "The counts change it: \\(850 + 200 − 20 = 1030\\)."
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
  title: "Addition and Subtraction — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "Counting on and back on the number line, written and mental methods, near multiples and adding several numbers, estimating and checking, and problems in context — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> In this diagnostic most questions join two or three ideas: you estimate and then check, work back through a story, or choose a method before you calculate. Before you start, decide what the question is really asking, then plan the order of your steps. There is no time limit: the thinking is the point.</p><p>A few questions show a learner's working: find the first step that is wrong. A wrong step may use the wrong method even when its arithmetic is right. You will meet all six topics, mixed together.</p>",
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
