// Addition and Subtraction — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch02-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch2AdditionSubtractionL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-2-addition-subtraction";
const CHAPTER_NAME = "Addition and Subtraction";
const LEVEL = 2;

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
    "question": "The count goes \\(5770\\), \\(5870\\), \\(5970\\), in hundreds. What is the next number?",
    "options": [
      {
        "text": "\\(6070\\)",
        "correct": true,
        "feedback": "Correct. The numbers go up by \\(100\\) each time. \\(5970 + 100 = 6070\\)."
      },
      {
        "text": "\\(5980\\)",
        "correct": false,
        "feedback": "Chose \\(5980\\). That uses a step of \\(10\\), but the numbers shown go up by \\(100\\) each time. \\(5970 + 100 = 6070\\).",
        "misconceptionId": "G4-STEPCOUNT:w1-B"
      },
      {
        "text": "\\(5070\\)",
        "correct": false,
        "feedback": "Chose \\(5070\\). That changes one digit and does not carry across the hundred or thousand. \\(5970 + 100 = 6070\\), so the digit to its left changes too.",
        "misconceptionId": "G4-CARRY:w1-C"
      },
      {
        "text": "\\(6170\\)",
        "correct": false,
        "feedback": "Chose \\(6170\\). That goes on two steps from \\(5970\\), but only one step is needed: \\(5970 + 100 = 6070\\).",
        "misconceptionId": "G4-STEPCOUNT:w1-D"
      }
    ],
    "retryHint": "Add one step to the start; check which place the step belongs to.",
    "backward": "Counting on in hundreds from a four-digit number as the hundreds digit goes up by one, from earlier years.",
    "forward": "In a later chapter counting in equal steps leads to multiplication tables.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:w1-B",
        "description": "Chose \\(5980\\)",
        "rootCause": "Counting Pattern Step Misapplied — That uses a step of \\(10\\), but the numbers shown go up by \\(100\\) each time.",
        "remediation": "\\(5970 + 100 = 6070\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w1-C",
        "description": "Chose \\(5070\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That changes one digit and does not carry across the hundred or thousand.",
        "remediation": "\\(5970 + 100 = 6070\\), so the digit to its left changes too."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w1-D",
        "description": "Chose \\(6170\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes on two steps from \\(5970\\), but only one step is needed: \\(5970 + 100 = 6070\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "Which calculation checks that \\(5323 − 398 = 4925\\)?",
    "options": [
      {
        "text": "\\(4925 − 398\\)",
        "correct": false,
        "feedback": "Chose \\(4925 − 398\\). That does not use the inverse of the calculation. To check a difference, add the answer to the number taken away: \\(4925 + 398 = 5323\\).",
        "misconceptionId": "G4-INVERSE:w2-A"
      },
      {
        "text": "\\(4925 + 398\\)",
        "correct": true,
        "feedback": "Correct. To check a difference, add the answer to the number taken away: \\(4925 + 398 = 5323\\)."
      },
      {
        "text": "\\(4925 − 5323\\)",
        "correct": false,
        "feedback": "Chose \\(4925 − 5323\\). That takes the total from a part instead of a part from the total. To check a difference, add the answer to the number taken away: \\(4925 + 398 = 5323\\).",
        "misconceptionId": "G4-MISSINGPART:w2-C"
      },
      {
        "text": "\\(398 − 5323\\)",
        "correct": false,
        "feedback": "Chose \\(398 − 5323\\). That only changes the order, and a smaller number minus a larger one does not check the answer. To check a difference, add the answer to the number taken away: \\(4925 + 398 = 5323\\).",
        "misconceptionId": "G4-SIGN:w2-D"
      }
    ],
    "retryHint": "Use the inverse: a sum is checked by subtracting a part from the total; a difference is checked by adding.",
    "backward": "Checking a subtraction by adding the answer back to the number that was taken away, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:w2-A",
        "description": "Chose \\(4925 − 398\\)",
        "rootCause": "Inverse Operation Not Used to Check — That does not use the inverse of the calculation.",
        "remediation": "To check a difference, add the answer to the number taken away: \\(4925 + 398 = 5323\\)."
      },
      {
        "misconceptionId": "G4-MISSINGPART:w2-C",
        "description": "Chose \\(4925 − 5323\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That takes the total from a part instead of a part from the total.",
        "remediation": "To check a difference, add the answer to the number taken away: \\(4925 + 398 = 5323\\)."
      },
      {
        "misconceptionId": "G4-SIGN:w2-D",
        "description": "Chose \\(398 − 5323\\)",
        "rootCause": "Sign Error (Negative Numbers) — That only changes the order, and a smaller number minus a larger one does not check the answer.",
        "remediation": "To check a difference, add the answer to the number taken away: \\(4925 + 398 = 5323\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "Add \\(422\\) and \\(868\\).",
    "options": [
      {
        "text": "\\(1280\\)",
        "correct": false,
        "feedback": "Chose \\(1280\\). That leaves out a carry from one column to the next. \\(422 + 868 = 1290\\).",
        "misconceptionId": "G4-CARRY:w3-A"
      },
      {
        "text": "\\(1380\\)",
        "correct": false,
        "feedback": "Chose \\(1380\\). That puts a carry in the wrong column, two places up instead of the next place. \\(422 + 868 = 1290\\).",
        "misconceptionId": "G4-CARRY:w3-B"
      },
      {
        "text": "\\(1290\\)",
        "correct": true,
        "feedback": "Correct. \\(422 + 868 = 1290\\)."
      },
      {
        "text": "\\(1300\\)",
        "correct": false,
        "feedback": "Chose \\(1300\\). That counts the same carry two times. \\(422 + 868 = 1290\\).",
        "misconceptionId": "G4-CARRY:w3-D"
      }
    ],
    "retryHint": "Add the ones first; if the total is \\(10\\) or more, write the ones and carry one ten.",
    "backward": "Adding two three-digit numbers with carrying when the total passes one thousand, from earlier years.",
    "forward": "In a later chapter the same column methods are used in longer problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:w3-A",
        "description": "Chose \\(1280\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry from one column to the next.",
        "remediation": "\\(422 + 868 = 1290\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w3-B",
        "description": "Chose \\(1380\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That puts a carry in the wrong column, two places up instead of the next place.",
        "remediation": "\\(422 + 868 = 1290\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w3-D",
        "description": "Chose \\(1300\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the same carry two times.",
        "remediation": "\\(422 + 868 = 1290\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A book fair had \\(144\\) visitors on Saturday and \\(346\\) on Sunday. How many visitors came on the two days?",
    "options": [
      {
        "text": "\\(490\\)",
        "correct": true,
        "feedback": "Correct. The story puts the amounts together: \\(144 + 346 = 490\\)."
      },
      {
        "text": "\\(202\\)",
        "correct": false,
        "feedback": "Chose \\(202\\). That subtracts. The story puts the amounts together, so they are added. The story combines the amounts: \\(144 + 346 = 490\\).",
        "misconceptionId": "G4-WRONGOP:w4-B"
      },
      {
        "text": "\\(480\\)",
        "correct": false,
        "feedback": "Chose \\(480\\). That misses a regroup in the sum. The story combines the amounts: \\(144 + 346 = 490\\).",
        "misconceptionId": "G4-CARRY:w4-C"
      },
      {
        "text": "\\(144\\)",
        "correct": false,
        "feedback": "Chose \\(144\\). That is only one of the amounts; both are needed. The story combines the amounts: \\(144 + 346 = 490\\).",
        "misconceptionId": "G4-DOUBLE:w4-D"
      }
    ],
    "retryHint": "Combining groups means adding: line up the places and carry.",
    "backward": "Adding two three-digit visitor counts from two days in a story with carrying, from earlier years.",
    "forward": "In a later chapter the same column methods are used in longer problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w4-B",
        "description": "Chose \\(202\\)",
        "rootCause": "Wrong Operation Substituted — That subtracts.",
        "remediation": "The story puts the amounts together, so they are added. The story combines the amounts: \\(144 + 346 = 490\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w4-C",
        "description": "Chose \\(480\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That misses a regroup in the sum.",
        "remediation": "The story combines the amounts: \\(144 + 346 = 490\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:w4-D",
        "description": "Chose \\(144\\)",
        "rootCause": "Number Counted Twice or Left Out — That is only one of the amounts; both are needed.",
        "remediation": "The story combines the amounts: \\(144 + 346 = 490\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "In a cinema hall \\(701\\) seats are sold and then \\(49\\) more. How many seats are sold in all?",
    "options": [
      {
        "text": "\\(749\\)",
        "correct": false,
        "feedback": "Chose \\(749\\). That adjusts twice. The \\(1\\) is put right once. \\(701 + 49 = 701 + 50 − 1 = 750\\).",
        "misconceptionId": "G4-NEARMULT:w5-A"
      },
      {
        "text": "\\(750\\)",
        "correct": true,
        "feedback": "Correct. \\(49\\) is \\(1\\) less than \\(50\\). \\(701 + 50 = 751\\), then take away \\(1\\): \\(750\\)."
      },
      {
        "text": "\\(740\\)",
        "correct": false,
        "feedback": "Chose \\(740\\). That does not take away the near multiple \\(50\\) first, so it only puts back the \\(1\\). \\(49\\) is just under \\(50\\). \\(701 + 49 = 701 + 50 − 1 = 750\\).",
        "misconceptionId": "G4-NEARMULT:w5-C"
      },
      {
        "text": "\\(741\\)",
        "correct": false,
        "feedback": "Chose \\(741\\). That adjusts by \\(10\\), but \\(49\\) is only \\(1\\) less than \\(50\\). \\(701 + 49 = 701 + 50 − 1 = 750\\).",
        "misconceptionId": "G4-NEARMULT:w5-D"
      }
    ],
    "retryHint": "Add the nearest multiple of ten or hundred, then take away the extra that you added.",
    "backward": "Adding a number just below fifty by adding fifty and then taking one back, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEARMULT:w5-A",
        "description": "Chose \\(749\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts twice.",
        "remediation": "The \\(1\\) is put right once. \\(701 + 49 = 701 + 50 − 1 = 750\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:w5-C",
        "description": "Chose \\(740\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That does not take away the near multiple \\(50\\) first, so it only puts back the \\(1\\).",
        "remediation": "\\(49\\) is just under \\(50\\). \\(701 + 49 = 701 + 50 − 1 = 750\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:w5-D",
        "description": "Chose \\(741\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts by \\(10\\), but \\(49\\) is only \\(1\\) less than \\(50\\).",
        "remediation": "\\(701 + 49 = 701 + 50 − 1 = 750\\)."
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
        "text": "\\(3125 + 1706 = 4831\\)",
        "correct": true,
        "feedback": "Correct. The true sentence is \\(3125 + 1706 = 4831\\)."
      },
      {
        "text": "\\(3125 + 1706 = 4841\\)",
        "correct": false,
        "feedback": "Chose \\(3125 + 1706 = 4841\\). That sentence has a slip of \\(10\\) in its answer, so it is not true. The true sentence is \\(3125 + 1706 = 4831\\).",
        "misconceptionId": "G4-ARITH:w6-B"
      },
      {
        "text": "\\(3125 + 1706 = 3125\\)",
        "correct": false,
        "feedback": "Chose \\(3125 + 1706 = 3125\\). That gives the first number as the answer and ignores the second. The true sentence is \\(3125 + 1706 = 4831\\).",
        "misconceptionId": "G4-INCOMPLETE:w6-C"
      },
      {
        "text": "\\(3125 + 1706 = 48\\,310\\)",
        "correct": false,
        "feedback": "Chose \\(3125 + 1706 = 48\\,310\\). That is ten times too large. The true sentence is \\(3125 + 1706 = 4831\\).",
        "misconceptionId": "G4-PLACEVALUE:w6-D"
      }
    ],
    "retryHint": "Work out each side of the sentence; a true sentence has the same value on both sides.",
    "backward": "Adding four-digit numbers column by column from the ones with carrying to test a given sentence, from earlier years.",
    "forward": "In a later chapter these methods are used in problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ARITH:w6-B",
        "description": "Chose \\(3125 + 1706 = 4841\\)",
        "rootCause": "Computation Error — That sentence has a slip of \\(10\\) in its answer, so it is not true.",
        "remediation": "The true sentence is \\(3125 + 1706 = 4831\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w6-C",
        "description": "Chose \\(3125 + 1706 = 3125\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That gives the first number as the answer and ignores the second.",
        "remediation": "The true sentence is \\(3125 + 1706 = 4831\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w6-D",
        "description": "Chose \\(3125 + 1706 = 48\\,310\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large.",
        "remediation": "The true sentence is \\(3125 + 1706 = 4831\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "A stadium crowd fills \\(332\\), \\(442\\), \\(412\\) and \\(253\\) seats in four blocks. Which regrouping gives the same total?",
    "options": [
      {
        "text": "\\(253 + 412 + 442\\)",
        "correct": false,
        "feedback": "Chose \\(253 + 412 + 442\\). That leaves out one of the numbers. Adding in a different order or grouping keeps all of the numbers: \\(332 + 442 + 412 + 253 = 1439\\).",
        "misconceptionId": "G4-DOUBLE:w7-A"
      },
      {
        "text": "Add \\(253\\) and \\(332\\), add \\(412\\) and \\(442\\), then add the two answers",
        "correct": true,
        "feedback": "Correct. Adding in a different order or grouping gives the same total, \\(1439\\), because every number is still added once."
      },
      {
        "text": "\\(253 + 412 + 442 + 332 + 253\\)",
        "correct": false,
        "feedback": "Chose \\(253 + 412 + 442 + 332 + 253\\). That counts one number twice. Adding in a different order or grouping keeps all of the numbers: \\(332 + 442 + 412 + 253 = 1439\\).",
        "misconceptionId": "G4-DOUBLE:w7-C"
      },
      {
        "text": "\\(352 + 412 + 442 + 332\\)",
        "correct": false,
        "feedback": "Chose \\(352 + 412 + 442 + 332\\). That swaps the digits of one number. Adding in a different order or grouping keeps all of the numbers: \\(332 + 442 + 412 + 253 = 1439\\).",
        "misconceptionId": "G4-DIGITORDER:w7-D"
      }
    ],
    "retryHint": "The total stays the same in any order if every number is used exactly once.",
    "backward": "Regrouping numbers into pairs that are easy to add while the total stays the same, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:w7-A",
        "description": "Chose \\(253 + 412 + 442\\)",
        "rootCause": "Number Counted Twice or Left Out — That leaves out one of the numbers.",
        "remediation": "Adding in a different order or grouping keeps all of the numbers: \\(332 + 442 + 412 + 253 = 1439\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:w7-C",
        "description": "Chose \\(253 + 412 + 442 + 332 + 253\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts one number twice.",
        "remediation": "Adding in a different order or grouping keeps all of the numbers: \\(332 + 442 + 412 + 253 = 1439\\)."
      },
      {
        "misconceptionId": "G4-DIGITORDER:w7-D",
        "description": "Chose \\(352 + 412 + 442 + 332\\)",
        "rootCause": "Digits Arranged in the Wrong Order — That swaps the digits of one number.",
        "remediation": "Adding in a different order or grouping keeps all of the numbers: \\(332 + 442 + 412 + 253 = 1439\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A price list shows a clock for ₹ \\(283\\) and a torch for ₹ \\(325\\). What is the total cost of both in rupees?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 92\" width=\"300\" height=\"92\" role=\"img\" aria-label=\"price list: clock ₹ 283; torch ₹ 325\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>price list: clock ₹ 283; torch ₹ 325</title>\n<rect width=\"300\" height=\"92\" rx=\"10\" fill=\"#effcf7\"/>\n<rect class=\"tag\" x=\"12\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"24\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"76.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">clock</text>\n<text class=\"price\" x=\"76.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 283</text>\n<rect class=\"tag\" x=\"150\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"162\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"214.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">torch</text>\n<text class=\"price\" x=\"214.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 325</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6080\\)",
        "correct": false,
        "feedback": "Chose \\(6080\\). That is ten times too large. The bill is both prices added: \\(283 + 325 = 608\\).",
        "misconceptionId": "G4-PLACEVALUE:w8-A"
      },
      {
        "text": "\\(508\\)",
        "correct": false,
        "feedback": "Chose \\(508\\). That misses a regroup in the sum. The bill is both prices added: \\(283 + 325 = 608\\).",
        "misconceptionId": "G4-CARRY:w8-B"
      },
      {
        "text": "\\(598\\)",
        "correct": false,
        "feedback": "Chose \\(598\\). That is a slip in one place of the sum. The bill is both prices added: \\(283 + 325 = 608\\).",
        "misconceptionId": "G4-ARITH:w8-C"
      },
      {
        "text": "\\(608\\)",
        "correct": true,
        "feedback": "Correct. The total cost is both prices added: \\(283 + 325 = 608\\)."
      }
    ],
    "retryHint": "Add the two prices; carry from the ones to the tens when the ones reach \\(10\\).",
    "backward": "Adding two three-digit prices from a price list in rupees with carrying, from earlier years.",
    "forward": "In a later chapter the same column methods are used in longer problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w8-A",
        "description": "Chose \\(6080\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large.",
        "remediation": "The bill is both prices added: \\(283 + 325 = 608\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w8-B",
        "description": "Chose \\(508\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That misses a regroup in the sum.",
        "remediation": "The bill is both prices added: \\(283 + 325 = 608\\)."
      },
      {
        "misconceptionId": "G4-ARITH:w8-C",
        "description": "Chose \\(598\\)",
        "rootCause": "Computation Error — That is a slip in one place of the sum.",
        "remediation": "The bill is both prices added: \\(283 + 325 = 608\\)."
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
    "question": "A learner estimates \\(2340 + 3180\\) by using \\(2300 + 3200 = 5500\\). Is the estimate over or under the exact total, and by how much?",
    "options": [
      {
        "text": "Under, by \\(20\\)",
        "correct": true,
        "feedback": "Correct. The exact answer is \\(5520\\) and the estimate is \\(5500\\), so the estimate is under by \\(20\\)."
      },
      {
        "text": "It cannot be told without the exact answer",
        "correct": false,
        "feedback": "Chose \"It cannot be told without the exact answer\". The exact answer can be worked out from the numbers given, so it can be told. The exact answer is \\(5520\\) and the estimate is \\(5500\\), so the estimate is under by \\(20\\).",
        "misconceptionId": "G4-ROUND:d1-B"
      },
      {
        "text": "Under, by \\(60\\)",
        "correct": false,
        "feedback": "Chose \"Under, by \\(60\\)\". That has the right direction but the wrong size: the changes partly cancel. The exact answer is \\(5520\\) and the estimate is \\(5500\\), so the estimate is under by \\(20\\).",
        "misconceptionId": "G4-WRONGQ:d1-C"
      },
      {
        "text": "Over, by \\(20\\)",
        "correct": false,
        "feedback": "Chose \"Over, by \\(20\\)\". That says the wrong direction. The exact answer is \\(5520\\) and the estimate is \\(5500\\), so the estimate is under by \\(20\\).",
        "misconceptionId": "G4-ROUND:d1-D"
      }
    ],
    "backward": "Rounding to the nearest hundred and seeing whether the rounded numbers are smaller or larger than the exact ones, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d1-B",
        "description": "Chose It cannot be told without the exact answer",
        "rootCause": "Rounding or Significant Figures Error — The exact answer can be worked out from the numbers given, so it can be told.",
        "remediation": "The exact answer is \\(5520\\) and the estimate is \\(5500\\), so the estimate is under by \\(20\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d1-C",
        "description": "Chose Under, by \\(60\\)",
        "rootCause": "Wrong Value Reported — \\(60\\)\".",
        "remediation": "That has the right direction but the wrong size: the changes partly cancel. The exact answer is \\(5520\\) and the estimate is \\(5500\\), so the estimate is under by \\(20\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d1-D",
        "description": "Chose Over, by \\(20\\)",
        "rootCause": "Rounding or Significant Figures Error — \\(20\\)\".",
        "remediation": "That says the wrong direction. The exact answer is \\(5520\\) and the estimate is \\(5500\\), so the estimate is under by \\(20\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "The numbers \\(2800\\), \\(2900\\), ___, \\(3100\\) are in a count. Which number is missing?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 150\" width=\"760\" height=\"150\" role=\"img\" aria-label=\"number line from 2700 to 3200, marks every 100, the gap at 3000 is marked with a box; a hop from 2800 to 2900\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 2700 to 3200, marks every 100, the gap at 3000 is marked with a box; a hop from 2800 to 2900</title>\n<rect width=\"760\" height=\"150\" rx=\"10\" fill=\"#fff4d6\"/>\n<line x1=\"26\" y1=\"100\" x2=\"734\" y2=\"100\" stroke=\"#1d2a3a\" stroke-width=\"2\"/>\n<polygon points=\"20,100 30,95 30,105\" fill=\"#1d2a3a\"/>\n<polygon points=\"740,100 730,95 730,105\" fill=\"#1d2a3a\"/>\n<line class=\"tick\" data-value=\"2700\" x1=\"50.00\" y1=\"94\" x2=\"50.00\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"2800\" x1=\"182.00\" y1=\"94\" x2=\"182.00\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"2900\" x1=\"314.00\" y1=\"94\" x2=\"314.00\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"3000\" x1=\"446.00\" y1=\"94\" x2=\"446.00\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"3100\" x1=\"578.00\" y1=\"94\" x2=\"578.00\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"3200\" x1=\"710.00\" y1=\"94\" x2=\"710.00\" y2=\"106\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"182.0\" cy=\"100\" r=\"4.5\" fill=\"#1d2a3a\"/>\n<text class=\"lab\" x=\"182.00\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1d2a3a\">2800</text>\n<circle cx=\"314.0\" cy=\"100\" r=\"4.5\" fill=\"#1d2a3a\"/>\n<text class=\"lab\" x=\"314.00\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1d2a3a\">2900</text>\n<path class=\"hop\" d=\"M 182.00 94 Q 248.00 39.0 314.00 94\" fill=\"none\" stroke=\"#0b7a9e\" stroke-width=\"2.2\"/>\n<polygon points=\"314.0,94 308.0,85 319.0,86\" fill=\"#0b7a9e\"/>\n<rect x=\"429.0\" y=\"112\" width=\"34\" height=\"24\" rx=\"3\" fill=\"#fff4d6\" stroke=\"#e03a24\" stroke-width=\"2\"/>\n<text class=\"unknown\" x=\"446.0\" y=\"130\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#e03a24\">?</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(2800\\)",
        "correct": false,
        "feedback": "Chose \\(2800\\). That is the first number shown. The gap is two steps from it: \\(2800 + 200 = 3000\\).",
        "misconceptionId": "G4-STEPCOUNT:d2-A"
      },
      {
        "text": "\\(2600\\)",
        "correct": false,
        "feedback": "Chose \\(2600\\). That goes the wrong way from \\(2800\\). The count goes up by \\(100\\), so the gap is \\(3000\\).",
        "misconceptionId": "G4-STEPCOUNT:d2-B"
      },
      {
        "text": "\\(3000\\)",
        "correct": true,
        "feedback": "Correct. The numbers go up by \\(100\\), so the gap is \\(2800 + 200 = 3000\\)."
      },
      {
        "text": "\\(2000\\)",
        "correct": false,
        "feedback": "Chose \\(2000\\). That changes one digit and does not carry across the thousand. The gap is \\(2800 + 200 = 3000\\).",
        "misconceptionId": "G4-CARRY:d2-D"
      }
    ],
    "backward": "Finding a missing number in a count of hundreds by reading equal steps on a number line, from earlier years.",
    "forward": "In a later chapter counting in equal steps leads to multiplication tables.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d2-A",
        "description": "Chose \\(2800\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is the first number shown.",
        "remediation": "The gap is two steps from it: \\(2800 + 200 = 3000\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d2-B",
        "description": "Chose \\(2600\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes the wrong way from \\(2800\\).",
        "remediation": "The count goes up by \\(100\\), so the gap is \\(3000\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d2-D",
        "description": "Chose \\(2000\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That changes one digit and does not carry across the thousand.",
        "remediation": "The gap is \\(2800 + 200 = 3000\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A number has \\(320\\) added to it to give \\(809\\). Its tens digit is \\(8\\). What is the number?",
    "options": [
      {
        "text": "\\(589\\)",
        "correct": false,
        "feedback": "Chose \\(589\\). That is \\(100\\) away from the number the clues give. Undo the addition: \\(809 − 320 = 489\\), and its tens digit is \\(8\\).",
        "misconceptionId": "G4-CLUE:d3-A"
      },
      {
        "text": "\\(489\\)",
        "correct": true,
        "feedback": "Correct. Undo the addition: \\(809 − 320 = 489\\), and its tens digit is \\(8\\)."
      },
      {
        "text": "\\(389\\)",
        "correct": false,
        "feedback": "Chose \\(389\\). That fits the tens digit clue but not the first clue. Undo the addition: \\(809 − 320 = 489\\), and its tens digit is \\(8\\).",
        "misconceptionId": "G4-CLUE:d3-C"
      },
      {
        "text": "\\(499\\)",
        "correct": false,
        "feedback": "Chose \\(499\\). That is \\(10\\) away from the number the clues give. Undo the addition: \\(809 − 320 = 489\\), and its tens digit is \\(8\\).",
        "misconceptionId": "G4-CLUE:d3-D"
      }
    ],
    "backward": "Undoing an addition by subtracting to find the starting three-digit number, from earlier years.",
    "forward": "In a later chapter these methods are used in problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:d3-A",
        "description": "Chose \\(589\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — That is \\(100\\) away from the number the clues give.",
        "remediation": "Undo the addition: \\(809 − 320 = 489\\), and its tens digit is \\(8\\)."
      },
      {
        "misconceptionId": "G4-CLUE:d3-C",
        "description": "Chose \\(389\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — That fits the tens digit clue but not the first clue.",
        "remediation": "Undo the addition: \\(809 − 320 = 489\\), and its tens digit is \\(8\\)."
      },
      {
        "misconceptionId": "G4-CLUE:d3-D",
        "description": "Chose \\(499\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — That is \\(10\\) away from the number the clues give.",
        "remediation": "Undo the addition: \\(809 − 320 = 489\\), and its tens digit is \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A bus route company has sold \\(3789\\) tickets. \\(362\\) more tickets are sold and \\(722\\) are returned. How many tickets are sold now?",
    "options": [
      {
        "text": "\\(3429\\)",
        "correct": true,
        "feedback": "Correct. Stage 1: \\(3789 + 362 = 4151\\). Stage 2: \\(4151 − 722 = 3429\\)."
      },
      {
        "text": "\\(3791\\)",
        "correct": false,
        "feedback": "Chose \\(3791\\). That does one stage twice. Stage 1: \\(3789 + 362 = 4151\\). Stage 2: \\(4151 − 722 = 3429\\).",
        "misconceptionId": "G4-DOUBLE:d4-B"
      },
      {
        "text": "\\(4149\\)",
        "correct": false,
        "feedback": "Chose \\(4149\\). That takes away what was added and adds what was taken away. Stage 1: \\(3789 + 362 = 4151\\). Stage 2: \\(4151 − 722 = 3429\\).",
        "misconceptionId": "G4-WRONGOP:d4-C"
      },
      {
        "text": "\\(4151\\)",
        "correct": false,
        "feedback": "Chose \\(4151\\). That does the first stage only; the second stage is still to do. Stage 1: \\(3789 + 362 = 4151\\). Stage 2: \\(4151 − 722 = 3429\\).",
        "misconceptionId": "G4-INCOMPLETE:d4-D"
      }
    ],
    "backward": "Solving a two-stage ticket story by adding one amount and then subtracting another in order, from earlier years.",
    "forward": "In a later chapter the same column methods are used in longer problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d4-B",
        "description": "Chose \\(3791\\)",
        "rootCause": "Number Counted Twice or Left Out — That does one stage twice.",
        "remediation": "Stage 1: \\(3789 + 362 = 4151\\). Stage 2: \\(4151 − 722 = 3429\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d4-C",
        "description": "Chose \\(4149\\)",
        "rootCause": "Wrong Operation Substituted — That takes away what was added and adds what was taken away.",
        "remediation": "Stage 1: \\(3789 + 362 = 4151\\). Stage 2: \\(4151 − 722 = 3429\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d4-D",
        "description": "Chose \\(4151\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That does the first stage only; the second stage is still to do.",
        "remediation": "Stage 1: \\(3789 + 362 = 4151\\). Stage 2: \\(4151 − 722 = 3429\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "What is \\(6995 + 1844\\)?",
    "options": [
      {
        "text": "\\(8839\\)",
        "correct": true,
        "feedback": "Correct. \\(6995 + 1844 = 8839\\)."
      },
      {
        "text": "\\(8739\\)",
        "correct": false,
        "feedback": "Chose \\(8739\\). That leaves out a carry from one column to the next. \\(6995 + 1844 = 8839\\).",
        "misconceptionId": "G4-CARRY:d5-B"
      },
      {
        "text": "\\(8849\\)",
        "correct": false,
        "feedback": "Chose \\(8849\\). That is a slip in one column of the working. \\(6995 + 1844 = 8839\\).",
        "misconceptionId": "G4-ARITH:d5-C"
      },
      {
        "text": "\\(8939\\)",
        "correct": false,
        "feedback": "Chose \\(8939\\). That counts the same carry two times. \\(6995 + 1844 = 8839\\).",
        "misconceptionId": "G4-CARRY:d5-D"
      }
    ],
    "backward": "Adding two four-digit numbers with a carry from the tens and from the hundreds column, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d5-B",
        "description": "Chose \\(8739\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry from one column to the next.",
        "remediation": "\\(6995 + 1844 = 8839\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d5-C",
        "description": "Chose \\(8849\\)",
        "rootCause": "Computation Error — That is a slip in one column of the working.",
        "remediation": "\\(6995 + 1844 = 8839\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d5-D",
        "description": "Chose \\(8939\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That counts the same carry two times.",
        "remediation": "\\(6995 + 1844 = 8839\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "What is \\(6975 − 199\\)?",
    "options": [
      {
        "text": "\\(6774\\)",
        "correct": false,
        "feedback": "Chose \\(6774\\). That adjusts the wrong way: \\(199\\) is \\(1\\) less than \\(200\\), so the adjustment goes the other way. \\(6975 − 199 = 6975 − 200 + 1 = 6776\\).",
        "misconceptionId": "G4-NEARMULT:d6-A"
      },
      {
        "text": "\\(6775\\)",
        "correct": false,
        "feedback": "Chose \\(6775\\). That uses \\(200\\) and forgets to adjust for the \\(1\\). \\(6975 − 199 = 6975 − 200 + 1 = 6776\\).",
        "misconceptionId": "G4-NEARMULT:d6-B"
      },
      {
        "text": "\\(6776\\)",
        "correct": true,
        "feedback": "Correct. \\(199\\) is \\(1\\) less than \\(200\\). \\(6975 − 200 = 6775\\), then put back \\(1\\): \\(6776\\)."
      },
      {
        "text": "\\(6766\\)",
        "correct": false,
        "feedback": "Chose \\(6766\\). That is a slip in the main subtraction with \\(200\\). \\(6975 − 199 = 6975 − 200 + 1 = 6776\\).",
        "misconceptionId": "G4-ARITH:d6-D"
      }
    ],
    "backward": "Subtracting a number just below two hundred by taking away two hundred and putting one back, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEARMULT:d6-A",
        "description": "Chose \\(6774\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts the wrong way: \\(199\\) is \\(1\\) less than \\(200\\), so the adjustment goes the other way.",
        "remediation": "\\(6975 − 199 = 6975 − 200 + 1 = 6776\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d6-B",
        "description": "Chose \\(6775\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That uses \\(200\\) and forgets to adjust for the \\(1\\).",
        "remediation": "\\(6975 − 199 = 6975 − 200 + 1 = 6776\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d6-D",
        "description": "Chose \\(6766\\)",
        "rootCause": "Computation Error — That is a slip in the main subtraction with \\(200\\).",
        "remediation": "\\(6975 − 199 = 6975 − 200 + 1 = 6776\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "What is \\(4735 − 975\\)?",
    "options": [
      {
        "text": "\\(4240\\)",
        "correct": false,
        "feedback": "Chose \\(4240\\). That takes the smaller digit from the larger in each column, so no borrowing is done. \\(4735 − 975 = 3760\\).",
        "misconceptionId": "G4-BORROW:d7-A"
      },
      {
        "text": "\\(3770\\)",
        "correct": false,
        "feedback": "Chose \\(3770\\). That is a slip in one column of the working. \\(4735 − 975 = 3760\\).",
        "misconceptionId": "G4-ARITH:d7-B"
      },
      {
        "text": "\\(3860\\)",
        "correct": false,
        "feedback": "Chose \\(3860\\). That borrows but does not reduce the next place by one, so that digit stays too large. \\(4735 − 975 = 3760\\).",
        "misconceptionId": "G4-BORROW:d7-C"
      },
      {
        "text": "\\(3760\\)",
        "correct": true,
        "feedback": "Correct. \\(4735 − 975 = 3760\\)."
      }
    ],
    "backward": "Subtracting a three-digit number from a four-digit number with borrowing across columns, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:d7-A",
        "description": "Chose \\(4240\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in each column, so no borrowing is done.",
        "remediation": "\\(4735 − 975 = 3760\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d7-B",
        "description": "Chose \\(3770\\)",
        "rootCause": "Computation Error — That is a slip in one column of the working.",
        "remediation": "\\(4735 − 975 = 3760\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d7-C",
        "description": "Chose \\(3860\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the next place by one, so that digit stays too large.",
        "remediation": "\\(4735 − 975 = 3760\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "For \\(4149 + 3444\\), the answer \\(7693\\) is not right. Which check shows that it is wrong?",
    "options": [
      {
        "text": "The ones digits agree, so the answer is right",
        "correct": false,
        "feedback": "Chose \"The ones digits agree, so the answer is right\". Matching ones digits is not enough to show an answer is right. The check is \\(7693 − 3444 = 4249\\), which is not \\(4149\\), so the answer is wrong.",
        "misconceptionId": "G4-INVERSE:d8-A"
      },
      {
        "text": "\\(7693 − 4149 = 3444\\), so the answer is right",
        "correct": false,
        "feedback": "Chose \\(7693 − 4149 = 3444\\), so the answer is right. That uses the right check but gets a wrong value in it, so it does not show the answer is right. The check is \\(7693 − 3444 = 4249\\), which is not \\(4149\\), so the answer is wrong.",
        "misconceptionId": "G4-INVERSE:d8-B"
      },
      {
        "text": "\\(7693 − 3444 = 4149\\), so the answer is right",
        "correct": false,
        "feedback": "Chose \\(7693 − 3444 = 4149\\), so the answer is right. That claims a result that is not true; the check does not give this number. The check is \\(7693 − 3444 = 4249\\), which is not \\(4149\\), so the answer is wrong.",
        "misconceptionId": "G4-INVERSE:d8-C"
      },
      {
        "text": "\\(7693 − 3444 = 4249\\), which is not \\(4149\\)",
        "correct": true,
        "feedback": "Correct. The check is \\(7693 − 3444 = 4249\\), which is not \\(4149\\), so the answer is wrong."
      }
    ],
    "backward": "Checking an addition by subtracting one addend from the total and comparing with the other addend, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:d8-A",
        "description": "Chose The ones digits agree, so the answer is right",
        "rootCause": "Inverse Operation Not Used to Check — The answer is right\".",
        "remediation": "Matching ones digits is not enough to show an answer is right. The check is \\(7693 − 3444 = 4249\\), which is not \\(4149\\), so the answer is wrong."
      },
      {
        "misconceptionId": "G4-INVERSE:d8-B",
        "description": "Chose \\(7693 − 4149 = 3444\\), so the answer is right",
        "rootCause": "Inverse Operation Not Used to Check — That uses the right check but gets a wrong value in it, so it does not show the answer is right.",
        "remediation": "The check is \\(7693 − 3444 = 4249\\), which is not \\(4149\\), so the answer is wrong."
      },
      {
        "misconceptionId": "G4-INVERSE:d8-C",
        "description": "Chose \\(7693 − 3444 = 4149\\), so the answer is right",
        "rootCause": "Inverse Operation Not Used to Check — That claims a result that is not true; the check does not give this number.",
        "remediation": "The check is \\(7693 − 3444 = 4249\\), which is not \\(4149\\), so the answer is wrong."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "Two digits in \\(2\\)?\\(2 + 27\\)? = \\(501\\) are hidden by ?. What two-digit number do the hidden digits make, first digit first?",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). That ignores the regroup from the column to the right. Work the ones column first, then the tens: the hidden digits are \\(2\\) and \\(9\\), so the number is \\(29\\).",
        "misconceptionId": "G4-BORROW:d9-A"
      },
      {
        "text": "\\(92\\)",
        "correct": false,
        "feedback": "Chose \\(92\\). That has the two hidden digits the wrong way round. Work the ones column first, then the tens: the hidden digits are \\(2\\) and \\(9\\), so the number is \\(29\\).",
        "misconceptionId": "G4-ROUND:d9-B"
      },
      {
        "text": "\\(29\\)",
        "correct": true,
        "feedback": "Correct. Work the ones column first, then the tens: the hidden digits are \\(2\\) and \\(9\\), so the number is \\(29\\)."
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). That is one away in the ones digit. Work the ones column first, then the tens: the hidden digits are \\(2\\) and \\(9\\), so the number is \\(29\\).",
        "misconceptionId": "G4-OTHER:d9-D"
      }
    ],
    "backward": "Finding hidden digits in an addition by working from the ones column and using carrying, from earlier years.",
    "forward": "In a later chapter these methods are used in problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:d9-A",
        "description": "Chose \\(19\\)",
        "rootCause": "Borrowing Error in Subtraction — That ignores the regroup from the column to the right.",
        "remediation": "Work the ones column first, then the tens: the hidden digits are \\(2\\) and \\(9\\), so the number is \\(29\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d9-B",
        "description": "Chose \\(92\\)",
        "rootCause": "Rounding or Significant Figures Error — That has the two hidden digits the wrong way round.",
        "remediation": "Work the ones column first, then the tens: the hidden digits are \\(2\\) and \\(9\\), so the number is \\(29\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d9-D",
        "description": "Chose \\(28\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That is one away in the ones digit.",
        "remediation": "Work the ones column first, then the tens: the hidden digits are \\(2\\) and \\(9\\), so the number is \\(29\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "What is \\(5235 + 299\\)?",
    "options": [
      {
        "text": "\\(5544\\)",
        "correct": false,
        "feedback": "Chose \\(5544\\). That is a slip in the main addition with \\(300\\). \\(5235 + 299 = 5235 + 300 − 1 = 5534\\).",
        "misconceptionId": "G4-ARITH:d10-A"
      },
      {
        "text": "\\(5534\\)",
        "correct": true,
        "feedback": "Correct. \\(299\\) is \\(1\\) less than \\(300\\). \\(5235 + 300 = 5535\\), then take away \\(1\\): \\(5534\\)."
      },
      {
        "text": "\\(5525\\)",
        "correct": false,
        "feedback": "Chose \\(5525\\). That adjusts by \\(10\\), but \\(299\\) is only \\(1\\) less than \\(300\\). \\(5235 + 299 = 5235 + 300 − 1 = 5534\\).",
        "misconceptionId": "G4-NEARMULT:d10-C"
      },
      {
        "text": "\\(5533\\)",
        "correct": false,
        "feedback": "Chose \\(5533\\). That adjusts twice. The \\(1\\) is put right once. \\(5235 + 299 = 5235 + 300 − 1 = 5534\\).",
        "misconceptionId": "G4-NEARMULT:d10-D"
      }
    ],
    "backward": "Adding a number just below three hundred by adding three hundred and taking one back, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ARITH:d10-A",
        "description": "Chose \\(5544\\)",
        "rootCause": "Computation Error — That is a slip in the main addition with \\(300\\).",
        "remediation": "\\(5235 + 299 = 5235 + 300 − 1 = 5534\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d10-C",
        "description": "Chose \\(5525\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts by \\(10\\), but \\(299\\) is only \\(1\\) less than \\(300\\).",
        "remediation": "\\(5235 + 299 = 5235 + 300 − 1 = 5534\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d10-D",
        "description": "Chose \\(5533\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts twice.",
        "remediation": "The \\(1\\) is put right once. \\(5235 + 299 = 5235 + 300 − 1 = 5534\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "A price list shows a rice bag for ₹ \\(434\\), a lamp for ₹ \\(467\\) and a kettle for ₹ \\(161\\). What is the total cost of the three in rupees?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 438 92\" width=\"438\" height=\"92\" role=\"img\" aria-label=\"price list: rice bag ₹ 434; lamp ₹ 467; kettle ₹ 161\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>price list: rice bag ₹ 434; lamp ₹ 467; kettle ₹ 161</title>\n<rect width=\"438\" height=\"92\" rx=\"10\" fill=\"#fff4d6\"/>\n<rect class=\"tag\" x=\"12\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"24\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"76.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">rice bag</text>\n<text class=\"price\" x=\"76.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 434</text>\n<rect class=\"tag\" x=\"150\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"162\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"214.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">lamp</text>\n<text class=\"price\" x=\"214.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 467</text>\n<rect class=\"tag\" x=\"288\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"300\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"352.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">kettle</text>\n<text class=\"price\" x=\"352.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 161</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(901\\)",
        "correct": false,
        "feedback": "Chose \\(901\\). That is the total of two of the items; all three are needed. The bill is all three prices added: \\(434 + 467 + 161 = 1062\\).",
        "misconceptionId": "G4-DOUBLE:d11-A"
      },
      {
        "text": "\\(1052\\)",
        "correct": false,
        "feedback": "Chose \\(1052\\). That is a slip in one place of the sum. The bill is all three prices added: \\(434 + 467 + 161 = 1062\\).",
        "misconceptionId": "G4-ARITH:d11-B"
      },
      {
        "text": "\\(1062\\)",
        "correct": true,
        "feedback": "Correct. All three prices are added: \\(434 + 467 + 161 = 1062\\)."
      },
      {
        "text": "\\(740\\)",
        "correct": false,
        "feedback": "Chose \\(740\\). That takes one price away. The bill is all three prices added: \\(434 + 467 + 161 = 1062\\).",
        "misconceptionId": "G4-WRONGOP:d11-D"
      }
    ],
    "backward": "Adding three three-digit prices in rupees with carrying to find a total, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d11-A",
        "description": "Chose \\(901\\)",
        "rootCause": "Number Counted Twice or Left Out — That is the total of two of the items; all three are needed.",
        "remediation": "The bill is all three prices added: \\(434 + 467 + 161 = 1062\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d11-B",
        "description": "Chose \\(1052\\)",
        "rootCause": "Computation Error — That is a slip in one place of the sum.",
        "remediation": "The bill is all three prices added: \\(434 + 467 + 161 = 1062\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d11-D",
        "description": "Chose \\(740\\)",
        "rootCause": "Wrong Operation Substituted — That takes one price away.",
        "remediation": "The bill is all three prices added: \\(434 + 467 + 161 = 1062\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "The first two numbers of a count are \\(310\\) and \\(460\\). The count keeps the same step. What is the next number?",
    "options": [
      {
        "text": "\\(620\\)",
        "correct": false,
        "feedback": "Chose \\(620\\). That takes the step as \\(160\\), a slip in the subtraction. \\(460 − 310 = 150\\), so the next number is \\(610\\).",
        "misconceptionId": "G4-STEPCOUNT:d12-A"
      },
      {
        "text": "\\(460\\)",
        "correct": false,
        "feedback": "Chose \\(460\\). That is the last number given. The next number is one step on: \\(460 + 150 = 610\\).",
        "misconceptionId": "G4-STEPCOUNT:d12-B"
      },
      {
        "text": "\\(610\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(460 − 310 = 150\\), so the next number is \\(460 + 150 = 610\\)."
      },
      {
        "text": "\\(310\\)",
        "correct": false,
        "feedback": "Chose \\(310\\). That is the first number of the count. The next number comes after \\(460\\): \\(460 + 150 = 610\\).",
        "misconceptionId": "G4-STEPCOUNT:d12-D"
      }
    ],
    "backward": "Finding the equal step between two numbers by subtracting and then continuing the count, from earlier years.",
    "forward": "In a later chapter counting in equal steps leads to multiplication tables.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d12-A",
        "description": "Chose \\(620\\)",
        "rootCause": "Counting Pattern Step Misapplied — That takes the step as \\(160\\), a slip in the subtraction.",
        "remediation": "\\(460 − 310 = 150\\), so the next number is \\(610\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d12-B",
        "description": "Chose \\(460\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is the last number given.",
        "remediation": "The next number is one step on: \\(460 + 150 = 610\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d12-D",
        "description": "Chose \\(310\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is the first number of the count.",
        "remediation": "The next number comes after \\(460\\): \\(460 + 150 = 610\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "How much bigger is the larger of \\(2006\\) and \\(1995\\) than the smaller one?",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(2006\\) is \\(6\\) above \\(2000\\) and \\(1995\\) is \\(5\\) below it. \\(6 + 5 = 11\\)."
      },
      {
        "text": "\\(111\\)",
        "correct": false,
        "feedback": "Chose \\(111\\). That is a slip in the borrowing across the zeros: both numbers are close to \\(2000\\), so the difference is small. \\(2006 − 2000 = 6\\) and \\(2000 − 1995 = 5\\), so \\(6 + 5 = 11\\).",
        "misconceptionId": "G4-BORROW:d13-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). That counts the distance \\(5\\) twice. \\(2006 − 2000 = 6\\) and \\(2000 − 1995 = 5\\), so \\(6 + 5 = 11\\).",
        "misconceptionId": "G4-DOUBLE:d13-C"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). That adjusts by \\(10\\) instead of by the two distances: the two distances from \\(2000\\) are \\(6\\) and \\(5\\). \\(2006 − 2000 = 6\\) and \\(2000 − 1995 = 5\\), so \\(6 + 5 = 11\\).",
        "misconceptionId": "G4-NEARMULT:d13-D"
      }
    ],
    "backward": "Finding a difference across a round thousand by measuring each number's distance from two thousand, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:d13-B",
        "description": "Chose \\(111\\)",
        "rootCause": "Borrowing Error in Subtraction — That is a slip in the borrowing across the zeros: both numbers are close to \\(2000\\), so the difference is small.",
        "remediation": "\\(2006 − 2000 = 6\\) and \\(2000 − 1995 = 5\\), so \\(6 + 5 = 11\\)."
      },
      {
        "misconceptionId": "G4-DOUBLE:d13-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts the distance \\(5\\) twice.",
        "remediation": "\\(2006 − 2000 = 6\\) and \\(2000 − 1995 = 5\\), so \\(6 + 5 = 11\\)."
      },
      {
        "misconceptionId": "G4-NEARMULT:d13-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts by \\(10\\) instead of by the two distances: the two distances from \\(2000\\) are \\(6\\) and \\(5\\).",
        "remediation": "\\(2006 − 2000 = 6\\) and \\(2000 − 1995 = 5\\), so \\(6 + 5 = 11\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "Estimate \\(4686 + 2614\\) by rounding each number to the nearest hundred.",
    "options": [
      {
        "text": "\\(7400\\)",
        "correct": false,
        "feedback": "Chose \\(7400\\). That always rounds up. Round each number to the nearest hundred: \\(4700 + 2600 = 7300\\).",
        "misconceptionId": "G4-ROUND:d14-A"
      },
      {
        "text": "\\(7300\\)",
        "correct": true,
        "feedback": "Correct. Round each number to the nearest hundred: \\(4700 + 2600 = 7300\\)."
      },
      {
        "text": "\\(7200\\)",
        "correct": false,
        "feedback": "Chose \\(7200\\). That rounds the first number the wrong way. Round each number to the nearest hundred: \\(4700 + 2600 = 7300\\).",
        "misconceptionId": "G4-ROUND:d14-C"
      },
      {
        "text": "\\(7314\\)",
        "correct": false,
        "feedback": "Chose \\(7314\\). That rounds only one of the numbers. Round each number to the nearest hundred: \\(4700 + 2600 = 7300\\).",
        "misconceptionId": "G4-ROUND:d14-D"
      }
    ],
    "backward": "Estimating a sum by rounding each four-digit number to the nearest hundred before adding, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d14-A",
        "description": "Chose \\(7400\\)",
        "rootCause": "Rounding or Significant Figures Error — That always rounds up.",
        "remediation": "Round each number to the nearest hundred: \\(4700 + 2600 = 7300\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d14-C",
        "description": "Chose \\(7200\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds the first number the wrong way.",
        "remediation": "Round each number to the nearest hundred: \\(4700 + 2600 = 7300\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d14-D",
        "description": "Chose \\(7314\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds only one of the numbers.",
        "remediation": "Round each number to the nearest hundred: \\(4700 + 2600 = 7300\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "I think of a number. I add \\(792\\) and then take away \\(577\\). The result is \\(4638\\). What was my number?",
    "options": [
      {
        "text": "\\(4638\\)",
        "correct": false,
        "feedback": "Chose \\(4638\\). That is the number at the end, not the start. Undo each change from the end: \\(4638 − 792 + 577 = 4423\\).",
        "misconceptionId": "G4-INVERSE:d15-A"
      },
      {
        "text": "\\(4853\\)",
        "correct": false,
        "feedback": "Chose \\(4853\\). That applies the changes forward from the end, but the start is found by undoing them. Undo each change from the end: \\(4638 − 792 + 577 = 4423\\).",
        "misconceptionId": "G4-INVERSE:d15-B"
      },
      {
        "text": "\\(6007\\)",
        "correct": false,
        "feedback": "Chose \\(6007\\). That undoes the first change with the same operation instead of the inverse. Undo each change from the end: \\(4638 − 792 + 577 = 4423\\).",
        "misconceptionId": "G4-INVERSE:d15-C"
      },
      {
        "text": "\\(4423\\)",
        "correct": true,
        "feedback": "Correct. Undo each change from the end: \\(4638 − 792 + 577 = 4423\\)."
      }
    ],
    "backward": "Working backwards through two changes by reversing each add and take away in turn, from earlier years.",
    "forward": "In a later chapter these methods are used in problems with several steps.",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:d15-A",
        "description": "Chose \\(4638\\)",
        "rootCause": "Inverse Operation Not Used to Check — That is the number at the end, not the start.",
        "remediation": "Undo each change from the end: \\(4638 − 792 + 577 = 4423\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d15-B",
        "description": "Chose \\(4853\\)",
        "rootCause": "Inverse Operation Not Used to Check — That applies the changes forward from the end, but the start is found by undoing them.",
        "remediation": "Undo each change from the end: \\(4638 − 792 + 577 = 4423\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:d15-C",
        "description": "Chose \\(6007\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes the first change with the same operation instead of the inverse.",
        "remediation": "Undo each change from the end: \\(4638 − 792 + 577 = 4423\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "Find the difference between \\(9604\\) and \\(719\\).",
    "options": [
      {
        "text": "\\(8885\\)",
        "correct": true,
        "feedback": "Correct. \\(9604 − 719 = 8885\\)."
      },
      {
        "text": "\\(10\\,323\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,323\\). That adds the two numbers. Here one is taken away from the other. \\(9604 − 719 = 8885\\).",
        "misconceptionId": "G4-WRONGOP:d16-B"
      },
      {
        "text": "\\(2414\\)",
        "correct": false,
        "feedback": "Chose \\(2414\\). That does not line up the places: the ones of the smaller number must sit under the ones of the larger. \\(9604 − 719 = 8885\\).",
        "misconceptionId": "G4-PLACEVALUE:d16-C"
      },
      {
        "text": "\\(8815\\)",
        "correct": false,
        "feedback": "Chose \\(8815\\). That leaves the zero as it is when borrowing across it. A borrow across a zero makes it \\(9\\). \\(9604 − 719 = 8885\\).",
        "misconceptionId": "G4-BORROW:d16-D"
      }
    ],
    "backward": "Subtracting a three-digit number from a four-digit number with a zero in the tens place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d16-B",
        "description": "Chose \\(10\\,323\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers.",
        "remediation": "Here one is taken away from the other. \\(9604 − 719 = 8885\\)."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d16-C",
        "description": "Chose \\(2414\\)",
        "rootCause": "Place Value Confused (Digit Value) — That does not line up the places: the ones of the smaller number must sit under the ones of the larger.",
        "remediation": "\\(9604 − 719 = 8885\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d16-D",
        "description": "Chose \\(8815\\)",
        "rootCause": "Borrowing Error in Subtraction — That leaves the zero as it is when borrowing across it.",
        "remediation": "A borrow across a zero makes it \\(9\\). \\(9604 − 719 = 8885\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "At a cycle shop Ravi pays with four ₹ \\(100\\) notes for two items that cost ₹ \\(122\\) and ₹ \\(230\\). How many rupees change should come back?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 92\" width=\"410\" height=\"92\" role=\"img\" aria-label=\"price list: first item ₹ 122; second item ₹ 230; paid with 400\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>price list: first item ₹ 122; second item ₹ 230; paid with 400</title>\n<rect width=\"410\" height=\"92\" rx=\"10\" fill=\"#fff4d6\"/>\n<rect class=\"tag\" x=\"12\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"24\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"76.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">first item</text>\n<text class=\"price\" x=\"76.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 122</text>\n<rect class=\"tag\" x=\"150\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#fbd27a\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"162\" cy=\"26\" r=\"3.5\" fill=\"#fff4d6\" stroke=\"#1d2a3a\"/>\n<text x=\"214.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1d2a3a\">second item</text>\n<text class=\"price\" x=\"214.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 230</text>\n<rect class=\"purse\" x=\"292\" y=\"14\" width=\"96\" height=\"62\" rx=\"8\" fill=\"#8fe0c4\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text x=\"340\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1d2a3a\">money</text>\n<text class=\"price\" x=\"340\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1d2a3a\">₹ 400</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(148\\)",
        "correct": false,
        "feedback": "Chose \\(148\\). That takes the cost from the wrong amount, one note too few or too many. First add the two costs: \\(122 + 230 = 352\\). Then \\(400 − 352 = 48\\).",
        "misconceptionId": "G4-OTHER:d17-A"
      },
      {
        "text": "\\(152\\)",
        "correct": false,
        "feedback": "Chose \\(152\\). That takes the smaller digit from the larger in each column. First add the two costs: \\(122 + 230 = 352\\). Then \\(400 − 352 = 48\\).",
        "misconceptionId": "G4-BORROW:d17-B"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. The two items cost \\(122 + 230 = 352\\). The change is \\(400 − 352 = 48\\)."
      },
      {
        "text": "\\(58\\)",
        "correct": false,
        "feedback": "Chose \\(58\\). That borrows but does not reduce the next column. First add the two costs: \\(122 + 230 = 352\\). Then \\(400 − 352 = 48\\).",
        "misconceptionId": "G4-BORROW:d17-D"
      }
    ],
    "backward": "Working out change from four hundred rupees after adding two prices, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d17-A",
        "description": "Chose \\(148\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That takes the cost from the wrong amount, one note too few or too many.",
        "remediation": "First add the two costs: \\(122 + 230 = 352\\). Then \\(400 − 352 = 48\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d17-B",
        "description": "Chose \\(152\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in each column.",
        "remediation": "First add the two costs: \\(122 + 230 = 352\\). Then \\(400 − 352 = 48\\)."
      },
      {
        "misconceptionId": "G4-BORROW:d17-D",
        "description": "Chose \\(58\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the next column.",
        "remediation": "First add the two costs: \\(122 + 230 = 352\\). Then \\(400 − 352 = 48\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "Starting at \\(405\\) on an empty number line, there is a hop of \\(300\\) on and then a hop of \\(60\\) on. Where does the second hop end?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 150\" width=\"760\" height=\"150\" role=\"img\" aria-label=\"number line from 355 to 815, marks every 10, empty line: only the start is labelled; a hop from 405 to 705; a hop from 705 to 765\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 355 to 815, marks every 10, empty line: only the start is labelled; a hop from 405 to 705; a hop from 705 to 765</title>\n<rect width=\"760\" height=\"150\" rx=\"10\" fill=\"#effcf7\"/>\n<line x1=\"26\" y1=\"100\" x2=\"734\" y2=\"100\" stroke=\"#103a3a\" stroke-width=\"2\"/>\n<polygon points=\"20,100 30,95 30,105\" fill=\"#103a3a\"/>\n<polygon points=\"740,100 730,95 730,105\" fill=\"#103a3a\"/>\n<line class=\"tick\" data-value=\"360\" x1=\"57.17\" y1=\"94\" x2=\"57.17\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"370\" x1=\"71.52\" y1=\"94\" x2=\"71.52\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"380\" x1=\"85.87\" y1=\"94\" x2=\"85.87\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"390\" x1=\"100.22\" y1=\"94\" x2=\"100.22\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"114.57\" y1=\"94\" x2=\"114.57\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"410\" x1=\"128.91\" y1=\"94\" x2=\"128.91\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"420\" x1=\"143.26\" y1=\"94\" x2=\"143.26\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"430\" x1=\"157.61\" y1=\"94\" x2=\"157.61\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"440\" x1=\"171.96\" y1=\"94\" x2=\"171.96\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"450\" x1=\"186.30\" y1=\"94\" x2=\"186.30\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"460\" x1=\"200.65\" y1=\"94\" x2=\"200.65\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"470\" x1=\"215.00\" y1=\"94\" x2=\"215.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"480\" x1=\"229.35\" y1=\"94\" x2=\"229.35\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"490\" x1=\"243.70\" y1=\"94\" x2=\"243.70\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"500\" x1=\"258.04\" y1=\"94\" x2=\"258.04\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"510\" x1=\"272.39\" y1=\"94\" x2=\"272.39\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"520\" x1=\"286.74\" y1=\"94\" x2=\"286.74\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"530\" x1=\"301.09\" y1=\"94\" x2=\"301.09\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"540\" x1=\"315.43\" y1=\"94\" x2=\"315.43\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"550\" x1=\"329.78\" y1=\"94\" x2=\"329.78\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"560\" x1=\"344.13\" y1=\"94\" x2=\"344.13\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"570\" x1=\"358.48\" y1=\"94\" x2=\"358.48\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"580\" x1=\"372.83\" y1=\"94\" x2=\"372.83\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"590\" x1=\"387.17\" y1=\"94\" x2=\"387.17\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"600\" x1=\"401.52\" y1=\"94\" x2=\"401.52\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"610\" x1=\"415.87\" y1=\"94\" x2=\"415.87\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"620\" x1=\"430.22\" y1=\"94\" x2=\"430.22\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"630\" x1=\"444.57\" y1=\"94\" x2=\"444.57\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"640\" x1=\"458.91\" y1=\"94\" x2=\"458.91\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"650\" x1=\"473.26\" y1=\"94\" x2=\"473.26\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"660\" x1=\"487.61\" y1=\"94\" x2=\"487.61\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"670\" x1=\"501.96\" y1=\"94\" x2=\"501.96\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"680\" x1=\"516.30\" y1=\"94\" x2=\"516.30\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"690\" x1=\"530.65\" y1=\"94\" x2=\"530.65\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"700\" x1=\"545.00\" y1=\"94\" x2=\"545.00\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"710\" x1=\"559.35\" y1=\"94\" x2=\"559.35\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"720\" x1=\"573.70\" y1=\"94\" x2=\"573.70\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"730\" x1=\"588.04\" y1=\"94\" x2=\"588.04\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"740\" x1=\"602.39\" y1=\"94\" x2=\"602.39\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"750\" x1=\"616.74\" y1=\"94\" x2=\"616.74\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"760\" x1=\"631.09\" y1=\"94\" x2=\"631.09\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"770\" x1=\"645.43\" y1=\"94\" x2=\"645.43\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"780\" x1=\"659.78\" y1=\"94\" x2=\"659.78\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"790\" x1=\"674.13\" y1=\"94\" x2=\"674.13\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"800\" x1=\"688.48\" y1=\"94\" x2=\"688.48\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<line class=\"tick\" data-value=\"810\" x1=\"702.83\" y1=\"94\" x2=\"702.83\" y2=\"106\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"121.7\" cy=\"100\" r=\"4.5\" fill=\"#103a3a\"/>\n<text class=\"lab\" x=\"121.74\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#103a3a\">405</text>\n<path class=\"hop\" d=\"M 121.74 94 Q 336.96 38.0 552.17 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"552.2,94 546.2,85 557.2,86\" fill=\"#e8501f\"/>\n<circle cx=\"552.2\" cy=\"100\" r=\"3.5\" fill=\"#e8501f\"/>\n<path class=\"hop\" d=\"M 552.17 94 Q 595.22 50.5 638.26 94\" fill=\"none\" stroke=\"#e8501f\" stroke-width=\"2.2\"/>\n<polygon points=\"638.3,94 632.3,85 643.3,86\" fill=\"#e8501f\"/>\n<circle cx=\"638.3\" cy=\"100\" r=\"3.5\" fill=\"#e8501f\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(1305\\)",
        "correct": false,
        "feedback": "Chose \\(1305\\). That uses a second hop of \\(600\\), but it is \\(60\\). \\(705 + 60 = 765\\).",
        "misconceptionId": "G4-NUMLINE:d18-A"
      },
      {
        "text": "\\(765\\)",
        "correct": true,
        "feedback": "Correct. After the first hop the number is \\(405 + 300 = 705\\), and after the second hop it is \\(705 + 60 = 765\\)."
      },
      {
        "text": "\\(705\\)",
        "correct": false,
        "feedback": "Chose \\(705\\). That makes the first hop only. The second hop of \\(60\\) is still to add: \\(705 + 60 = 765\\).",
        "misconceptionId": "G4-NUMLINE:d18-C"
      },
      {
        "text": "\\(775\\)",
        "correct": false,
        "feedback": "Chose \\(775\\). That makes a slip in the addition across a hundred. \\(405 + 300 + 60 = 765\\).",
        "misconceptionId": "G4-ARITH:d18-D"
      }
    ],
    "backward": "Reading jumps of hundreds and tens on an empty number line and adding them to the start, from earlier years.",
    "forward": "In a later chapter counting in equal steps leads to multiplication tables.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d18-A",
        "description": "Chose \\(1305\\)",
        "rootCause": "Number Line Reading Error — That uses a second hop of \\(600\\), but it is \\(60\\).",
        "remediation": "\\(705 + 60 = 765\\)."
      },
      {
        "misconceptionId": "G4-NUMLINE:d18-C",
        "description": "Chose \\(705\\)",
        "rootCause": "Number Line Reading Error — That makes the first hop only.",
        "remediation": "The second hop of \\(60\\) is still to add: \\(705 + 60 = 765\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d18-D",
        "description": "Chose \\(775\\)",
        "rootCause": "Computation Error — That makes a slip in the addition across a hundred.",
        "remediation": "\\(405 + 300 + 60 = 765\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "Work out \\(36 + 50 + 64 + 183\\).",
    "options": [
      {
        "text": "\\(247\\)",
        "correct": false,
        "feedback": "Chose \\(247\\). That leaves out two of the numbers. \\(36 + 50 + 64 + 183 = 333\\).",
        "misconceptionId": "G4-DOUBLE:d19-A"
      },
      {
        "text": "\\(123\\)",
        "correct": false,
        "feedback": "Chose \\(123\\). That leaves out a carry. \\(36 + 50 + 64 + 183 = 333\\).",
        "misconceptionId": "G4-CARRY:d19-B"
      },
      {
        "text": "\\(323\\)",
        "correct": false,
        "feedback": "Chose \\(323\\). That slips by \\(10\\) in a pair: a pair was taken to make \\(90\\) where it makes \\(100\\). \\(36 + 50 + 64 + 183 = 333\\).",
        "misconceptionId": "G4-PAIRS:d19-C"
      },
      {
        "text": "\\(333\\)",
        "correct": true,
        "feedback": "Correct. \\(36 + 50 + 64 + 183 = 333\\)."
      }
    ],
    "backward": "Adding numbers that make a round total first so four numbers can be added in a good order, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d19-A",
        "description": "Chose \\(247\\)",
        "rootCause": "Number Counted Twice or Left Out — That leaves out two of the numbers.",
        "remediation": "\\(36 + 50 + 64 + 183 = 333\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d19-B",
        "description": "Chose \\(123\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out a carry.",
        "remediation": "\\(36 + 50 + 64 + 183 = 333\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:d19-C",
        "description": "Chose \\(323\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That slips by \\(10\\) in a pair: a pair was taken to make \\(90\\) where it makes \\(100\\).",
        "remediation": "\\(36 + 50 + 64 + 183 = 333\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "Count on in hundreds from \\(4870\\). What is the second number after \\(4870\\)?",
    "options": [
      {
        "text": "\\(5070\\)",
        "correct": true,
        "feedback": "Correct. Two steps of \\(100\\) on from \\(4870\\): \\(4870 + 200 = 5070\\)."
      },
      {
        "text": "\\(4670\\)",
        "correct": false,
        "feedback": "Chose \\(4670\\). That goes the wrong way: the count goes on. \\(4870 + 200 = 5070\\).",
        "misconceptionId": "G4-STEPCOUNT:d20-B"
      },
      {
        "text": "\\(4872\\)",
        "correct": false,
        "feedback": "Chose \\(4872\\). That counts in ones. The count is in hundreds: \\(4870 + 200 = 5070\\).",
        "misconceptionId": "G4-STEPCOUNT:d20-C"
      },
      {
        "text": "\\(5170\\)",
        "correct": false,
        "feedback": "Chose \\(5170\\). That goes three steps. The second number is two steps from \\(4870\\): \\(4870 + 200 = 5070\\).",
        "misconceptionId": "G4-STEPCOUNT:d20-D"
      }
    ],
    "backward": "Counting on two steps of one hundred from a four-digit number, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d20-B",
        "description": "Chose \\(4670\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes the wrong way: the count goes on.",
        "remediation": "\\(4870 + 200 = 5070\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d20-C",
        "description": "Chose \\(4872\\)",
        "rootCause": "Counting Pattern Step Misapplied — That counts in ones.",
        "remediation": "The count is in hundreds: \\(4870 + 200 = 5070\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d20-D",
        "description": "Chose \\(5170\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes three steps.",
        "remediation": "The second number is two steps from \\(4870\\): \\(4870 + 200 = 5070\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A total of \\(2482\\) is compared with the sum of \\(373\\) and \\(854\\). How much greater is \\(2482\\)?",
    "options": [
      {
        "text": "\\(1265\\)",
        "correct": false,
        "feedback": "Chose \\(1265\\). That borrows but does not reduce the next column. The other total is \\(373 + 854 = 1227\\). The difference is \\(2482 − 1227 = 1255\\).",
        "misconceptionId": "G4-BORROW:d21-A"
      },
      {
        "text": "\\(3709\\)",
        "correct": false,
        "feedback": "Chose \\(3709\\). That adds all three numbers, but the question asks for the difference. The other total is \\(373 + 854 = 1227\\). The difference is \\(2482 − 1227 = 1255\\).",
        "misconceptionId": "G4-WRONGQ:d21-B"
      },
      {
        "text": "\\(1255\\)",
        "correct": true,
        "feedback": "Correct. The other total is \\(373 + 854 = 1227\\). The difference is \\(2482 − 1227 = 1255\\)."
      },
      {
        "text": "\\(2482\\)",
        "correct": false,
        "feedback": "Chose \\(2482\\). That is the bigger total, not how many more. The other total is \\(373 + 854 = 1227\\). The difference is \\(2482 − 1227 = 1255\\).",
        "misconceptionId": "G4-COMPARE:d21-D"
      }
    ],
    "backward": "Finding a total of two numbers first and then comparing it with a larger number by subtracting, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:d21-A",
        "description": "Chose \\(1265\\)",
        "rootCause": "Borrowing Error in Subtraction — That borrows but does not reduce the next column.",
        "remediation": "The other total is \\(373 + 854 = 1227\\). The difference is \\(2482 − 1227 = 1255\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d21-B",
        "description": "Chose \\(3709\\)",
        "rootCause": "Wrong Value Reported — That adds all three numbers, but the question asks for the difference.",
        "remediation": "The other total is \\(373 + 854 = 1227\\). The difference is \\(2482 − 1227 = 1255\\)."
      },
      {
        "misconceptionId": "G4-COMPARE:d21-D",
        "description": "Chose \\(2482\\)",
        "rootCause": "Values Not Actually Compared — That is the bigger total, not how many more.",
        "remediation": "The other total is \\(373 + 854 = 1227\\). The difference is \\(2482 − 1227 = 1255\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "Two villages bring \\(4621\\) and \\(1255\\) people to a village mela. The smaller group is joined by \\(689\\) more. How many more people does the bigger group have now?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 124\" width=\"760\" height=\"124\" role=\"img\" aria-label=\"bar model: bar A of 4621; bar B of 1255 with a further piece of 689 added; the gap between the ends is marked with a question mark\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>bar model: bar A of 4621; bar B of 1255 with a further piece of 689 added; the gap between the ends is marked with a question mark</title>\n<rect width=\"760\" height=\"124\" rx=\"10\" fill=\"#effcf7\"/>\n<rect class=\"bar\" data-value=\"4621\" x=\"130\" y=\"18\" width=\"560.00\" height=\"34\" rx=\"3\" fill=\"#0e9f8e\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"40.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#103a3a\">bar A</text>\n<text class=\"val\" x=\"410.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#effcf7\" style=\"stroke:none\">4621</text>\n<rect class=\"bar\" data-value=\"1255\" x=\"130\" y=\"70\" width=\"152.09\" height=\"34\" rx=\"3\" fill=\"#f0642f\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"92.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#103a3a\">B</text>\n<text class=\"val\" x=\"206.0\" y=\"92.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#effcf7\" style=\"stroke:none\">1255</text>\n<rect class=\"bar\" data-value=\"689\" x=\"282.09\" y=\"70\" width=\"83.50\" height=\"34\" rx=\"3\" fill=\"#ffc533\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<text class=\"val\" x=\"323.8\" y=\"92\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#effcf7\" style=\"stroke:none\">689</text>\n<line x1=\"365.6\" y1=\"52\" x2=\"365.6\" y2=\"70\" stroke=\"#e8501f\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><line x1=\"690.0\" y1=\"52\" x2=\"690.0\" y2=\"70\" stroke=\"#e8501f\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/>\n<line x1=\"365.6\" y1=\"61\" x2=\"690.0\" y2=\"61\" stroke=\"#e8501f\" stroke-width=\"2.5\"/>\n<rect x=\"513.8\" y=\"48\" width=\"28\" height=\"26\" rx=\"4\" fill=\"#effcf7\" stroke=\"#e8501f\" stroke-width=\"2\"/>\n<text x=\"527.8\" y=\"67\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#e8501f\">?</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(2677\\)",
        "correct": true,
        "feedback": "Correct. The smaller group is now \\(1255 + 689 = 1944\\). The difference is \\(4621 − 1944 = 2677\\)."
      },
      {
        "text": "\\(2667\\)",
        "correct": false,
        "feedback": "Chose \\(2667\\). That is a slip in one place. The smaller group is now \\(1255 + 689 = 1944\\). The difference is \\(4621 − 1944 = 2677\\).",
        "misconceptionId": "G4-ARITH:d22-B"
      },
      {
        "text": "\\(3366\\)",
        "correct": false,
        "feedback": "Chose \\(3366\\). That ignores the new members. The smaller group is now \\(1255 + 689 = 1944\\). The difference is \\(4621 − 1944 = 2677\\).",
        "misconceptionId": "G4-INCOMPLETE:d22-C"
      },
      {
        "text": "\\(4055\\)",
        "correct": false,
        "feedback": "Chose \\(4055\\). That takes the new members away instead of adding them to the smaller group. The smaller group is now \\(1255 + 689 = 1944\\). The difference is \\(4621 − 1944 = 2677\\).",
        "misconceptionId": "G4-OPSWAP:d22-D"
      }
    ],
    "backward": "Adding to the smaller amount in a bar model before finding the difference with the larger amount, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ARITH:d22-B",
        "description": "Chose \\(2667\\)",
        "rootCause": "Computation Error — That is a slip in one place.",
        "remediation": "The smaller group is now \\(1255 + 689 = 1944\\). The difference is \\(4621 − 1944 = 2677\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d22-C",
        "description": "Chose \\(3366\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That ignores the new members.",
        "remediation": "The smaller group is now \\(1255 + 689 = 1944\\). The difference is \\(4621 − 1944 = 2677\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d22-D",
        "description": "Chose \\(4055\\)",
        "rootCause": "Wrong Operation Substituted — That takes the new members away instead of adding them to the smaller group.",
        "remediation": "The smaller group is now \\(1255 + 689 = 1944\\). The difference is \\(4621 − 1944 = 2677\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "One digit of the difference \\(98\\)?\\(1 − 5956 = 3875\\) is shown as ?. What digit goes in its place?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That is the digit of the answer in that column, not the digit that makes the whole sum true. The missing digit is \\(3\\), because \\(9831 − 5956 = 3875\\).",
        "misconceptionId": "G4-WRONGQ:d23-A"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That is the digit from the neighbouring column of the other number. The missing digit is \\(3\\), because \\(9831 − 5956 = 3875\\).",
        "misconceptionId": "G4-OTHER:d23-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That slips by one when the column is worked out, so the digit is one away from the right one. The missing digit is \\(3\\), because \\(9831 − 5956 = 3875\\).",
        "misconceptionId": "G4-ARITH:d23-C"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. The missing digit is \\(3\\), because \\(9831 − 5956 = 3875\\)."
      }
    ],
    "backward": "Finding a missing digit in a subtraction by checking with column subtraction and borrowing, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d23-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Value Reported — That is the digit of the answer in that column, not the digit that makes the whole sum true.",
        "remediation": "The missing digit is \\(3\\), because \\(9831 − 5956 = 3875\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d23-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That is the digit from the neighbouring column of the other number.",
        "remediation": "The missing digit is \\(3\\), because \\(9831 − 5956 = 3875\\)."
      },
      {
        "misconceptionId": "G4-ARITH:d23-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Computation Error — That slips by one when the column is worked out, so the digit is one away from the right one.",
        "remediation": "The missing digit is \\(3\\), because \\(9831 − 5956 = 3875\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "Round each number to the nearest hundred to estimate \\(6780 − 6273\\).",
    "options": [
      {
        "text": "\\(510\\)",
        "correct": false,
        "feedback": "Chose \\(510\\). That rounds to the nearest ten, not the nearest hundred. Round each number to the nearest hundred: \\(6800 − 6300 = 500\\).",
        "misconceptionId": "G4-ROUND:d24-A"
      },
      {
        "text": "\\(507\\)",
        "correct": false,
        "feedback": "Chose \\(507\\). That is the exact answer, but the question asks for an estimate. Round each number to the nearest hundred: \\(6800 − 6300 = 500\\).",
        "misconceptionId": "G4-WRONGQ:d24-B"
      },
      {
        "text": "\\(500\\)",
        "correct": true,
        "feedback": "Correct. Round each number to the nearest hundred: \\(6800 − 6300 = 500\\)."
      },
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). That rounds the first number the wrong way. Round each number to the nearest hundred: \\(6800 − 6300 = 500\\).",
        "misconceptionId": "G4-ROUND:d24-D"
      }
    ],
    "backward": "Estimating a difference by rounding each four-digit number to the nearest hundred before subtracting, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d24-A",
        "description": "Chose \\(510\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds to the nearest ten, not the nearest hundred.",
        "remediation": "Round each number to the nearest hundred: \\(6800 − 6300 = 500\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d24-B",
        "description": "Chose \\(507\\)",
        "rootCause": "Wrong Value Reported — That is the exact answer, but the question asks for an estimate.",
        "remediation": "Round each number to the nearest hundred: \\(6800 − 6300 = 500\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d24-D",
        "description": "Chose \\(400\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds the first number the wrong way.",
        "remediation": "Round each number to the nearest hundred: \\(6800 − 6300 = 500\\)."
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
    "question": "A stock book shows \\(5111 − 1\\)?\\(46 = 3865\\), but one digit of the number being taken away is smudged and shown as ?. What digit is hidden?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That takes the smaller digit from the larger in that column, so no borrowing is done. The hidden digit is \\(2\\), because \\(5111 − 1246 = 3865\\).",
        "misconceptionId": "G4-BORROW:r1-A"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That adds the digits of the other two numbers in that column instead of working out what is taken away. The hidden digit is \\(2\\), because \\(5111 − 1246 = 3865\\).",
        "misconceptionId": "G4-WRONGOP:r1-B"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That is the digit of the answer in that column, not the digit that makes the whole subtraction true. The hidden digit is \\(2\\), because \\(5111 − 1246 = 3865\\).",
        "misconceptionId": "G4-WRONGQ:r1-C"
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. The hidden digit is \\(2\\), because \\(5111 − 1246 = 3865\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing digit in a subtraction by checking with column subtraction and borrowing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:r1-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in that column, so no borrowing is done.",
        "remediation": "The hidden digit is \\(2\\), because \\(5111 − 1246 = 3865\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r1-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Wrong Operation Substituted — That adds the digits of the other two numbers in that column instead of working out what is taken away.",
        "remediation": "The hidden digit is \\(2\\), because \\(5111 − 1246 = 3865\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:r1-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Value Reported — That is the digit of the answer in that column, not the digit that makes the whole subtraction true.",
        "remediation": "The hidden digit is \\(2\\), because \\(5111 − 1246 = 3865\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "At a school fair, four stalls sold \\(45\\), \\(70\\), \\(55\\) and \\(128\\) tickets. How many tickets were sold altogether?",
    "options": [
      {
        "text": "\\(170\\)",
        "correct": false,
        "feedback": "Chose \\(170\\). That leaves out the biggest number, \\(128\\). All four numbers are added: \\(45 + 55 = 100\\), then \\(100 + 70 = 170\\), then \\(170 + 128 = 298\\).",
        "misconceptionId": "G4-INCOMPLETE:r2-A"
      },
      {
        "text": "\\(398\\)",
        "correct": false,
        "feedback": "Chose \\(398\\). That counts the \\(100\\) made by the pair twice. The pair is used once: \\(45 + 55 = 100\\), then \\(100 + 70 = 170\\), then \\(170 + 128 = 298\\).",
        "misconceptionId": "G4-PAIRS:r2-B"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). That takes the last number away instead of adding it, but every stall's tickets are added. \\(45 + 55 = 100\\), then \\(100 + 70 = 170\\), then \\(170 + 128 = 298\\).",
        "misconceptionId": "G4-OPSWAP:r2-C"
      },
      {
        "text": "\\(298\\)",
        "correct": true,
        "feedback": "Correct. \\(45 + 55 = 100\\), then \\(100 + 70 = 170\\), then \\(170 + 128 = 298\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding four numbers by first making a round total from a pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r2-A",
        "description": "Chose \\(170\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That leaves out the biggest number, \\(128\\).",
        "remediation": "All four numbers are added: \\(45 + 55 = 100\\), then \\(100 + 70 = 170\\), then \\(170 + 128 = 298\\)."
      },
      {
        "misconceptionId": "G4-PAIRS:r2-B",
        "description": "Chose \\(398\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That counts the \\(100\\) made by the pair twice.",
        "remediation": "The pair is used once: \\(45 + 55 = 100\\), then \\(100 + 70 = 170\\), then \\(170 + 128 = 298\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r2-C",
        "description": "Chose \\(42\\)",
        "rootCause": "Wrong Operation Substituted — That takes the last number away instead of adding it, but every stall's tickets are added.",
        "remediation": "\\(45 + 55 = 100\\), then \\(100 + 70 = 170\\), then \\(170 + 128 = 298\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "A water tank shows \\(5930\\) litres. Every hour another \\(100\\) litres flow in. What does the tank show after two hours?",
    "options": [
      {
        "text": "\\(5730\\)",
        "correct": false,
        "feedback": "Chose \\(5730\\). That goes the wrong way: the water level goes up. Two hours of \\(100\\) litres is \\(200\\) litres: \\(5930 + 200 = 6130\\).",
        "misconceptionId": "G4-STEPCOUNT:r3-A"
      },
      {
        "text": "\\(6130\\)",
        "correct": true,
        "feedback": "Correct. Two hours of \\(100\\) litres is \\(200\\) litres: \\(5930 + 200 = 6130\\)."
      },
      {
        "text": "\\(5130\\)",
        "correct": false,
        "feedback": "Chose \\(5130\\). That adds \\(2\\) to the hundreds digit but does not carry the extra thousand. Two hours of \\(100\\) litres is \\(200\\) litres: \\(5930 + 200 = 6130\\).",
        "misconceptionId": "G4-CARRY:r3-C"
      },
      {
        "text": "\\(7930\\)",
        "correct": false,
        "feedback": "Chose \\(7930\\). That counts on in thousands, but each hour adds only \\(100\\) litres. Two hours of \\(100\\) litres is \\(200\\) litres: \\(5930 + 200 = 6130\\).",
        "misconceptionId": "G4-TIME:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting on two steps of one hundred from a four-digit number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r3-A",
        "description": "Chose \\(5730\\)",
        "rootCause": "Counting Pattern Step Misapplied — That goes the wrong way: the water level goes up.",
        "remediation": "Two hours of \\(100\\) litres is \\(200\\) litres: \\(5930 + 200 = 6130\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r3-C",
        "description": "Chose \\(5130\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That adds \\(2\\) to the hundreds digit but does not carry the extra thousand.",
        "remediation": "Two hours of \\(100\\) litres is \\(200\\) litres: \\(5930 + 200 = 6130\\)."
      },
      {
        "misconceptionId": "G4-TIME:r3-D",
        "description": "Chose \\(7930\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — That counts on in thousands, but each hour adds only \\(100\\) litres.",
        "remediation": "Two hours of \\(100\\) litres is \\(200\\) litres: \\(5930 + 200 = 6130\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A bookshop sent away \\(486\\) books and then received \\(275\\) new books. It now has \\(5124\\) books. How many books did it have at the start?",
    "options": [
      {
        "text": "\\(4913\\)",
        "correct": false,
        "feedback": "Chose \\(4913\\). That applies the two changes forward from the end, but the start is found by undoing them. Undo each change from the end: \\(5124 − 275 = 4849\\), then \\(4849 + 486 = 5335\\).",
        "misconceptionId": "G4-INVERSE:r4-A"
      },
      {
        "text": "\\(5335\\)",
        "correct": true,
        "feedback": "Correct. Undo each change from the end: \\(5124 − 275 = 4849\\), then \\(4849 + 486 = 5335\\)."
      },
      {
        "text": "\\(4849\\)",
        "correct": false,
        "feedback": "Chose \\(4849\\). That undoes only the last change and stops, but there are two changes to undo. Undo each change from the end: \\(5124 − 275 = 4849\\), then \\(4849 + 486 = 5335\\).",
        "misconceptionId": "G4-INVERSE:r4-C"
      },
      {
        "text": "\\(4363\\)",
        "correct": false,
        "feedback": "Chose \\(4363\\). That takes both numbers away from the end, but the \\(486\\) sent away has to be put back. Undo each change from the end: \\(5124 − 275 = 4849\\), then \\(4849 + 486 = 5335\\).",
        "misconceptionId": "G4-INVERSE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working backwards through two changes by reversing each add and take away in turn.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:r4-A",
        "description": "Chose \\(4913\\)",
        "rootCause": "Inverse Operation Not Used to Check — That applies the two changes forward from the end, but the start is found by undoing them.",
        "remediation": "Undo each change from the end: \\(5124 − 275 = 4849\\), then \\(4849 + 486 = 5335\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:r4-C",
        "description": "Chose \\(4849\\)",
        "rootCause": "Inverse Operation Not Used to Check — That undoes only the last change and stops, but there are two changes to undo.",
        "remediation": "Undo each change from the end: \\(5124 − 275 = 4849\\), then \\(4849 + 486 = 5335\\)."
      },
      {
        "misconceptionId": "G4-INVERSE:r4-D",
        "description": "Chose \\(4363\\)",
        "rootCause": "Inverse Operation Not Used to Check — That takes both numbers away from the end, but the \\(486\\) sent away has to be put back.",
        "remediation": "Undo each change from the end: \\(5124 − 275 = 4849\\), then \\(4849 + 486 = 5335\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "The bars show the tickets sold for two shows so far. Then \\(859\\) more tickets are sold for the Sunday show and none for the Saturday show. How many more tickets has the Saturday show sold than the Sunday show now?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 124\" width=\"760\" height=\"124\" role=\"img\" aria-label=\"bar model: bar Saturday show of 5316, bar Sunday show of 2478, the gap between the ends of the bars is marked with a question mark\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>bar model: bar Saturday show of 5316, bar Sunday show of 2478, the gap between the ends of the bars is marked with a question mark</title>\n<rect width=\"760\" height=\"124\" rx=\"10\" fill=\"#fff4d6\"/>\n<rect class=\"bar\" data-value=\"5316\" x=\"130\" y=\"18\" width=\"560.00\" height=\"34\" rx=\"3\" fill=\"#1f4fa3\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"40.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#1d2a3a\">Saturday show</text>\n<text class=\"val\" x=\"410.0\" y=\"40.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#fff4d6\" style=\"stroke:none\">5316</text>\n<rect class=\"bar\" data-value=\"2478\" x=\"130\" y=\"70\" width=\"261.04\" height=\"34\" rx=\"3\" fill=\"#1f9a55\" stroke=\"#1d2a3a\" stroke-width=\"1.5\"/>\n<text x=\"122\" y=\"92.0\" text-anchor=\"end\" font-size=\"15\" fill=\"#1d2a3a\">Sunday show</text>\n<text class=\"val\" x=\"260.5\" y=\"92.0\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#fff4d6\" style=\"stroke:none\">2478</text>\n<line x1=\"391.0\" y1=\"52\" x2=\"391.0\" y2=\"70\" stroke=\"#e03a24\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><line x1=\"690.0\" y1=\"52\" x2=\"690.0\" y2=\"70\" stroke=\"#e03a24\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/>\n<line x1=\"391.0\" y1=\"61\" x2=\"690.0\" y2=\"61\" stroke=\"#e03a24\" stroke-width=\"2.5\"/>\n<rect x=\"526.5\" y=\"48\" width=\"28\" height=\"26\" rx=\"4\" fill=\"#fff4d6\" stroke=\"#e03a24\" stroke-width=\"2\"/>\n<text x=\"540.5\" y=\"67\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#e03a24\">?</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(1979\\)",
        "correct": true,
        "feedback": "Correct. The Sunday show is now \\(2478 + 859 = 3337\\). The difference is \\(5316 − 3337 = 1979\\)."
      },
      {
        "text": "\\(3697\\)",
        "correct": false,
        "feedback": "Chose \\(3697\\). That adds the new tickets to the Saturday show instead of the Sunday show. The Sunday show is now \\(2478 + 859 = 3337\\). The difference is \\(5316 − 3337 = 1979\\).",
        "misconceptionId": "G4-WRONGOP:r5-B"
      },
      {
        "text": "\\(3337\\)",
        "correct": false,
        "feedback": "Chose \\(3337\\). That stops after the first stage, which gives the new Sunday total, not the difference. The Sunday show is now \\(2478 + 859 = 3337\\). The difference is \\(5316 − 3337 = 1979\\).",
        "misconceptionId": "G4-INCOMPLETE:r5-C"
      },
      {
        "text": "\\(8653\\)",
        "correct": false,
        "feedback": "Chose \\(8653\\). That adds all three numbers, but the question asks how many more one show has than the other. The Sunday show is now \\(2478 + 859 = 3337\\). The difference is \\(5316 − 3337 = 1979\\).",
        "misconceptionId": "G4-WRONGQ:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding to the smaller amount before finding the difference with the larger amount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r5-B",
        "description": "Chose \\(3697\\)",
        "rootCause": "Wrong Operation Substituted — That adds the new tickets to the Saturday show instead of the Sunday show.",
        "remediation": "The Sunday show is now \\(2478 + 859 = 3337\\). The difference is \\(5316 − 3337 = 1979\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r5-C",
        "description": "Chose \\(3337\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That stops after the first stage, which gives the new Sunday total, not the difference.",
        "remediation": "The Sunday show is now \\(2478 + 859 = 3337\\). The difference is \\(5316 − 3337 = 1979\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:r5-D",
        "description": "Chose \\(8653\\)",
        "rootCause": "Wrong Value Reported — That adds all three numbers, but the question asks how many more one show has than the other.",
        "remediation": "The Sunday show is now \\(2478 + 859 = 3337\\). The difference is \\(5316 − 3337 = 1979\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Written and mental methods",
    "question": "A rice godown in Warangal had \\(5412\\) kg of rice. \\(868\\) kg were sent out. How many kg of rice are left?",
    "options": [
      {
        "text": "\\(6280\\)",
        "correct": false,
        "feedback": "Chose \\(6280\\). That adds the two numbers, but the rice sent out is taken away. \\(5412 − 868 = 4544\\).",
        "misconceptionId": "G4-WRONGOP:r6-A"
      },
      {
        "text": "\\(4512\\)",
        "correct": false,
        "feedback": "Chose \\(4512\\). That takes away \\(900\\) in place of \\(868\\) and does not put back the extra \\(32\\). \\(5412 − 868 = 4544\\).",
        "misconceptionId": "G4-OTHER:r6-B"
      },
      {
        "text": "\\(4544\\)",
        "correct": true,
        "feedback": "Correct. \\(5412 − 868 = 4544\\)."
      },
      {
        "text": "\\(5456\\)",
        "correct": false,
        "feedback": "Chose \\(5456\\). That takes the smaller digit from the larger in each column, so no borrowing is done. \\(5412 − 868 = 4544\\).",
        "misconceptionId": "G4-BORROW:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting a three-digit number from a four-digit number with borrowing across columns.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r6-A",
        "description": "Chose \\(6280\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two numbers, but the rice sent out is taken away.",
        "remediation": "\\(5412 − 868 = 4544\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r6-B",
        "description": "Chose \\(4512\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That takes away \\(900\\) in place of \\(868\\) and does not put back the extra \\(32\\).",
        "remediation": "\\(5412 − 868 = 4544\\)."
      },
      {
        "misconceptionId": "G4-BORROW:r6-D",
        "description": "Chose \\(5456\\)",
        "rootCause": "Borrowing Error in Subtraction — That takes the smaller digit from the larger in each column, so no borrowing is done.",
        "remediation": "\\(5412 − 868 = 4544\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Mixed problems and reasoning",
    "question": "A ledger shows \\(3\\)?\\(6\\) tickets sold on Friday and ?\\(47\\) on Saturday, \\(933\\) altogether. Two digits are smudged and shown as ?. Reading the smudges from left to right, what two-digit number do they make?",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). That adds the two hidden digits \\((8 + 5)\\) instead of writing them side by side. Work the ones column first, then the tens, then the hundreds: the hidden digits are \\(8\\) and \\(5\\), so the number is \\(85\\).",
        "misconceptionId": "G4-WRONGOP:r7-A"
      },
      {
        "text": "\\(58\\)",
        "correct": false,
        "feedback": "Chose \\(58\\). That has the two hidden digits the wrong way round. Work the ones column first, then the tens, then the hundreds: the hidden digits are \\(8\\) and \\(5\\), so the number is \\(85\\).",
        "misconceptionId": "G4-ROUND:r7-B"
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). That copies the digits of \\(933\\) from the same columns instead of working out what is missing. Work the ones column first, then the tens, then the hundreds: the hidden digits are \\(8\\) and \\(5\\), so the number is \\(85\\).",
        "misconceptionId": "G4-WRONGOP:r7-C"
      },
      {
        "text": "\\(85\\)",
        "correct": true,
        "feedback": "Correct. Work the ones column first, then the tens, then the hundreds: the hidden digits are \\(8\\) and \\(5\\), so the number is \\(85\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding hidden digits in an addition by working from the ones column and using carrying.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r7-A",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — That adds the two hidden digits \\((8 + 5)\\) instead of writing them side by side.",
        "remediation": "Work the ones column first, then the tens, then the hundreds: the hidden digits are \\(8\\) and \\(5\\), so the number is \\(85\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r7-B",
        "description": "Chose \\(58\\)",
        "rootCause": "Rounding or Significant Figures Error — That has the two hidden digits the wrong way round.",
        "remediation": "Work the ones column first, then the tens, then the hundreds: the hidden digits are \\(8\\) and \\(5\\), so the number is \\(85\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r7-C",
        "description": "Chose \\(39\\)",
        "rootCause": "Wrong Operation Substituted — That copies the digits of \\(933\\) from the same columns instead of working out what is missing.",
        "remediation": "Work the ones column first, then the tens, then the hundreds: the hidden digits are \\(8\\) and \\(5\\), so the number is \\(85\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Near multiples and several numbers",
    "question": "A tailor earns ₹ \\(3748\\) in the morning and ₹ \\(599\\) in the afternoon. Use a near multiple of a hundred to find the total in rupees.",
    "options": [
      {
        "text": "\\(4349\\)",
        "correct": false,
        "feedback": "Chose \\(4349\\). That adjusts the wrong way: \\(599\\) is less than \\(600\\), so the \\(1\\) is taken away, not added. \\(3748 + 600 = 4348\\), then take away \\(1\\): \\(4347\\).",
        "misconceptionId": "G4-NEARMULT:r8-A"
      },
      {
        "text": "\\(3149\\)",
        "correct": false,
        "feedback": "Chose \\(3149\\). That takes \\(599\\) away, but the afternoon earnings are added. \\(3748 + 600 = 4348\\), then take away \\(1\\): \\(4347\\).",
        "misconceptionId": "G4-OTHER:r8-B"
      },
      {
        "text": "\\(4347\\)",
        "correct": true,
        "feedback": "Correct. \\(599\\) is \\(1\\) less than \\(600\\). \\(3748 + 600 = 4348\\), then take away \\(1\\): \\(4347\\)."
      },
      {
        "text": "\\(4248\\)",
        "correct": false,
        "feedback": "Chose \\(4248\\). That adds only \\(500\\) and leaves out the extra \\(99\\). \\(3748 + 600 = 4348\\), then take away \\(1\\): \\(4347\\).",
        "misconceptionId": "G4-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding a number just below a multiple of a hundred by adding the hundred and taking back the difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEARMULT:r8-A",
        "description": "Chose \\(4349\\)",
        "rootCause": "Adjustment Made the Wrong Way (Rounding and Compensating) — That adjusts the wrong way: \\(599\\) is less than \\(600\\), so the \\(1\\) is taken away, not added.",
        "remediation": "\\(3748 + 600 = 4348\\), then take away \\(1\\): \\(4347\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r8-B",
        "description": "Chose \\(3149\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That takes \\(599\\) away, but the afternoon earnings are added.",
        "remediation": "\\(3748 + 600 = 4348\\), then take away \\(1\\): \\(4347\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r8-D",
        "description": "Chose \\(4248\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That adds only \\(500\\) and leaves out the extra \\(99\\).",
        "remediation": "\\(3748 + 600 = 4348\\), then take away \\(1\\): \\(4347\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Counting and the number line",
    "question": "Anita's savings box holds ₹ \\(235\\) after week \\(1\\) and ₹ \\(410\\) after week \\(2\\). She saves the same amount each week. How many rupees will be in the box after week \\(3\\)?",
    "options": [
      {
        "text": "\\(760\\)",
        "correct": false,
        "feedback": "Chose \\(760\\). That counts on two weeks from \\(410\\), but only one more week is needed. The step is \\(410 − 235 = 175\\), so the box holds \\(410 + 175 = 585\\).",
        "misconceptionId": "G4-PARTIAL:r9-A"
      },
      {
        "text": "\\(585\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(410 − 235 = 175\\), so the box holds \\(410 + 175 = 585\\)."
      },
      {
        "text": "\\(175\\)",
        "correct": false,
        "feedback": "Chose \\(175\\). That is the amount saved each week, not the total in the box. The total after week \\(3\\) is one step on: \\(410 + 175 = 585\\).",
        "misconceptionId": "G4-WRONGQ:r9-C"
      },
      {
        "text": "\\(645\\)",
        "correct": false,
        "feedback": "Chose \\(645\\). That adds the two totals together, but the count goes on by equal steps. The step is \\(410 − 235 = 175\\), so the box holds \\(410 + 175 = 585\\).",
        "misconceptionId": "G4-STEPCOUNT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the equal step between two numbers and continuing the count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARTIAL:r9-A",
        "description": "Chose \\(760\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — That counts on two weeks from \\(410\\), but only one more week is needed.",
        "remediation": "The step is \\(410 − 235 = 175\\), so the box holds \\(410 + 175 = 585\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:r9-C",
        "description": "Chose \\(175\\)",
        "rootCause": "Wrong Value Reported — That is the amount saved each week, not the total in the box.",
        "remediation": "The total after week \\(3\\) is one step on: \\(410 + 175 = 585\\)."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r9-D",
        "description": "Chose \\(645\\)",
        "rootCause": "Counting Pattern Step Misapplied — That adds the two totals together, but the count goes on by equal steps.",
        "remediation": "The step is \\(410 − 235 = 175\\), so the box holds \\(410 + 175 = 585\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "A school raised ₹ \\(7640\\) in one year and ₹ \\(4268\\) in the next. Round each amount to the nearest hundred to estimate how many rupees more it raised in the first year.",
    "options": [
      {
        "text": "\\(4000\\)",
        "correct": false,
        "feedback": "Chose \\(4000\\). That rounds to the nearest thousand, not the nearest hundred. Round each amount to the nearest hundred: \\(7600 − 4300 = 3300\\).",
        "misconceptionId": "G4-ROUND:r10-A"
      },
      {
        "text": "\\(3300\\)",
        "correct": true,
        "feedback": "Correct. Round each amount to the nearest hundred: \\(7600 − 4300 = 3300\\)."
      },
      {
        "text": "\\(3400\\)",
        "correct": false,
        "feedback": "Chose \\(3400\\). That rounds \\(4268\\) down to \\(4200\\), but \\(68\\) is more than half of \\(100\\), so it rounds up to \\(4300\\). Round each amount to the nearest hundred: \\(7600 − 4300 = 3300\\).",
        "misconceptionId": "G4-ROUND:r10-C"
      },
      {
        "text": "\\(11\\,900\\)",
        "correct": false,
        "feedback": "Chose \\(11\\,900\\). That adds the two rounded amounts, but the question asks how many more one year raised than the other. Round each amount to the nearest hundred: \\(7600 − 4300 = 3300\\).",
        "misconceptionId": "G4-WRONGQ:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating a difference by rounding each four-digit number to the nearest hundred before subtracting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r10-A",
        "description": "Chose \\(4000\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds to the nearest thousand, not the nearest hundred.",
        "remediation": "Round each amount to the nearest hundred: \\(7600 − 4300 = 3300\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r10-C",
        "description": "Chose \\(3400\\)",
        "rootCause": "Rounding or Significant Figures Error — That rounds \\(4268\\) down to \\(4200\\), but \\(68\\) is more than half of \\(100\\), so it rounds up to \\(4300\\).",
        "remediation": "Round each amount to the nearest hundred: \\(7600 − 4300 = 3300\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:r10-D",
        "description": "Chose \\(11\\,900\\)",
        "rootCause": "Wrong Value Reported — That adds the two rounded amounts, but the question asks how many more one year raised than the other.",
        "remediation": "Round each amount to the nearest hundred: \\(7600 − 4300 = 3300\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Problems in context",
    "question": "At a fair, Zara spends ₹ \\(356\\) on food, ₹ \\(278\\) on rides and ₹ \\(189\\) on gifts. How many rupees does she spend altogether?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 438 92\" width=\"438\" height=\"92\" role=\"img\" aria-label=\"price list: food ₹ 356; rides ₹ 278; gifts ₹ 189\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>price list: food ₹ 356; rides ₹ 278; gifts ₹ 189</title>\n<rect width=\"438\" height=\"92\" rx=\"10\" fill=\"#effcf7\"/>\n<rect class=\"tag\" x=\"12\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"24\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"76.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">food</text>\n<text class=\"price\" x=\"76.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 356</text>\n<rect class=\"tag\" x=\"150\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"162\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"214.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">rides</text>\n<text class=\"price\" x=\"214.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 278</text>\n<rect class=\"tag\" x=\"288\" y=\"14\" width=\"128\" height=\"62\" rx=\"8\" fill=\"#c8f2e6\" stroke=\"#103a3a\" stroke-width=\"1.5\"/>\n<circle cx=\"300\" cy=\"26\" r=\"3.5\" fill=\"#effcf7\" stroke=\"#103a3a\"/>\n<text x=\"352.0\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"#103a3a\">gifts</text>\n<text class=\"price\" x=\"352.0\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#103a3a\">₹ 189</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(1179\\)",
        "correct": false,
        "feedback": "Chose \\(1179\\). That counts the food spending twice. All three amounts are added once: \\(356 + 278 + 189 = 823\\).",
        "misconceptionId": "G4-DOUBLE:r11-A"
      },
      {
        "text": "\\(803\\)",
        "correct": false,
        "feedback": "Chose \\(803\\). That leaves out the carry from the ones column. All three amounts are added: \\(356 + 278 + 189 = 823\\).",
        "misconceptionId": "G4-CARRY:r11-B"
      },
      {
        "text": "\\(1003\\)",
        "correct": false,
        "feedback": "Chose \\(1003\\). That puts the carry from the ones column into the hundreds column instead of the tens column. All three amounts are added: \\(356 + 278 + 189 = 823\\).",
        "misconceptionId": "G4-CARRY:r11-C"
      },
      {
        "text": "\\(823\\)",
        "correct": true,
        "feedback": "Correct. All three amounts are added: \\(356 + 278 + 189 = 823\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding three three-digit prices in rupees with carrying to find a total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:r11-A",
        "description": "Chose \\(1179\\)",
        "rootCause": "Number Counted Twice or Left Out — That counts the food spending twice.",
        "remediation": "All three amounts are added once: \\(356 + 278 + 189 = 823\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r11-B",
        "description": "Chose \\(803\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That leaves out the carry from the ones column.",
        "remediation": "All three amounts are added: \\(356 + 278 + 189 = 823\\)."
      },
      {
        "misconceptionId": "G4-CARRY:r11-C",
        "description": "Chose \\(1003\\)",
        "rootCause": "Carry Missed or Doubled When Adding — That puts the carry from the ones column into the hundreds column instead of the tens column.",
        "remediation": "All three amounts are added: \\(356 + 278 + 189 = 823\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "Estimating and checking",
    "question": "Rekha adds \\(3817\\) kg of wheat and \\(2468\\) kg of rice and says the total is \\(6385\\) kg. This is not right. Which check shows that it is wrong?",
    "options": [
      {
        "text": "\\(6385\\) is bigger than both amounts, so the total is right",
        "correct": false,
        "feedback": "Chose \"\\(6385\\) is bigger than both amounts, so the total is right\". Any wrong total that is larger than both amounts would pass this check, so it does not show the total is right. The check is \\(6385 − 2468 = 3917\\), which is not \\(3817\\), so the total is wrong.",
        "misconceptionId": "G4-INVERSE:r12-A"
      },
      {
        "text": "The estimate \\(3800 + 2500 = 6300\\) is close to \\(6385\\), so the total is right",
        "correct": false,
        "feedback": "Chose \"The estimate \\(3800 + 2500 = 6300\\) is close to \\(6385\\), so the total is right\". An estimate only shows the total is about the right size; it cannot show it is exact. The check is \\(6385 − 2468 = 3917\\), which is not \\(3817\\), so the total is wrong.",
        "misconceptionId": "G4-INVERSE:r12-B"
      },
      {
        "text": "\\(6385 − 3817 = 2468\\), so the total is right",
        "correct": false,
        "feedback": "Chose \"\\(6385 − 3817 = 2468\\), so the total is right\". That claims a result that is not true; the check gives \\(6385 − 3817 = 2568\\), not \\(2468\\). The check is \\(6385 − 2468 = 3917\\), which is not \\(3817\\), so the total is wrong.",
        "misconceptionId": "G4-INVERSE:r12-C"
      },
      {
        "text": "\\(6385 − 2468 = 3917\\), which is not \\(3817\\)",
        "correct": true,
        "feedback": "Correct. The check is \\(6385 − 2468 = 3917\\), which is not \\(3817\\), so the total is wrong."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking an addition by subtracting one addend from the total and comparing with the other addend.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INVERSE:r12-A",
        "description": "Chose \\(6385\\) is bigger than both amounts, so the total is right",
        "rootCause": "Inverse Operation Not Used to Check — The total is right\".",
        "remediation": "Any wrong total that is larger than both amounts would pass this check, so it does not show the total is right. The check is \\(6385 − 2468 = 3917\\), which is not \\(3817\\), so the total is wrong."
      },
      {
        "misconceptionId": "G4-INVERSE:r12-B",
        "description": "Chose The estimate \\(3800 + 2500 = 6300\\) is close to \\(6385\\), so the total is right",
        "rootCause": "Inverse Operation Not Used to Check — The total is right\".",
        "remediation": "An estimate only shows the total is about the right size; it cannot show it is exact. The check is \\(6385 − 2468 = 3917\\), which is not \\(3817\\), so the total is wrong."
      },
      {
        "misconceptionId": "G4-INVERSE:r12-C",
        "description": "Chose \\(6385 − 3817 = 2468\\), so the total is right",
        "rootCause": "Inverse Operation Not Used to Check — The total is right\".",
        "remediation": "That claims a result that is not true; the check gives \\(6385 − 3817 = 2568\\), not \\(2468\\). The check is \\(6385 − 2468 = 3917\\), which is not \\(3817\\), so the total is wrong."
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
  title: "Addition and Subtraction — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "Counting on and back on the number line, written and mental methods, near multiples and adding several numbers, estimating and checking, and problems in context — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, add and then check, or find a missing part and then use it. Write each step on paper before you choose. Most wrong options come from a common slip, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
