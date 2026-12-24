// Integers — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-integers-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch2IntegersL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-2-integers";
const CHAPTER_NAME = "Integers";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Where negative numbers come from",
  "C2": "Integers on the number line",
  "C3": "Comparing and ordering integers",
  "C4": "Adding and subtracting integers",
  "C5": "Multiplying and dividing integers",
  "C6": "Mixed and multi-step integer problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Liquid sits \\(5\\) degrees under the zero mark. What does it read?",
    "options": [
      {
        "text": "\\(5\\) °C",
        "correct": false,
        "feedback": "Chose \\(5\\) °C. Left out the minus sign, so the liquid seems \\(5\\) degrees above the zero mark. Under the zero mark is \\(−5\\) °C.",
        "misconceptionId": "G6-SIGNRULE:w1-A"
      },
      {
        "text": "\\(−4\\) °C",
        "correct": false,
        "feedback": "Chose \\(−4\\) °C. Counted the zero mark as the first of the \\(5\\) steps down: \\(0\\); \\(−1\\); \\(−2\\); \\(−3\\); \\(−4\\). Five steps below zero reach \\(−5\\) °C.",
        "misconceptionId": "G6-ORIGIN:w1-B"
      },
      {
        "text": "\\(−5\\) °C",
        "correct": true,
        "feedback": "Correct. Five degrees under zero is \\(−5\\) °C."
      },
      {
        "text": "\\(−6\\) °C",
        "correct": false,
        "feedback": "Chose \\(−6\\) °C. Started at \\(−1\\) and counted \\(5\\) more degrees down, one past the \\(5\\) needed. Five degrees under zero is \\(−5\\) °C.",
        "misconceptionId": "G6-ORIGIN:w1-D"
      }
    ],
    "retryHint": "Picture a thermometer and count the degrees down from the zero mark, one at a time.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:w1-A",
        "description": "Chose \\(5\\) °C",
        "rootCause": "Sign Rule for Products and Quotients Confused — Left out the minus sign, so the liquid seems \\(5\\) degrees above the zero mark.",
        "remediation": "Under the zero mark is \\(−5\\) °C."
      },
      {
        "misconceptionId": "G6-ORIGIN:w1-B",
        "description": "Chose \\(−4\\) °C",
        "rootCause": "Count Through the Origin Miscounted — Counted the zero mark as the first of the \\(5\\) steps down: \\(0\\); \\(−1\\); \\(−2\\); \\(−3\\); \\(−4\\).",
        "remediation": "Five steps below zero reach \\(−5\\) °C."
      },
      {
        "misconceptionId": "G6-ORIGIN:w1-D",
        "description": "Chose \\(−6\\) °C",
        "rootCause": "Count Through the Origin Miscounted — Started at \\(−1\\) and counted \\(5\\) more degrees down, one past the \\(5\\) needed.",
        "remediation": "Five degrees under zero is \\(−5\\) °C."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "A cave floor: \\(12\\) metres below the entrance; a ridge: \\(7\\) above. How far apart?",
    "options": [
      {
        "text": "\\(19\\) metres apart",
        "correct": true,
        "feedback": "Correct. Floor to entrance is \\(12\\) and entrance to ridge is \\(7\\): \\(12 + 7 = 19\\)."
      },
      {
        "text": "\\(7\\) metres apart",
        "correct": false,
        "feedback": "Chose \\(7\\) metres apart. Measured only from the entrance up to the ridge and left out the \\(12\\) metres below: \\(7 − 0 = 7\\). The floor is \\(12\\) below the entrance: \\(12 + 7 = 19\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-B"
      },
      {
        "text": "\\(20\\) metres apart",
        "correct": false,
        "feedback": "Chose \\(20\\) metres apart. Added \\(12\\) and \\(7\\) and then counted the entrance as one more metre: \\(12 + 7 + 1 = 20\\). The entrance is a position, not a metre: \\(12 + 7 = 19\\).",
        "misconceptionId": "G6-COUNT:w2-C"
      },
      {
        "text": "\\(5\\) metres apart",
        "correct": false,
        "feedback": "Chose \\(5\\) metres apart. Subtracted \\(7\\) from \\(12\\) as if both heights were below the entrance: \\(12 − 7 = 5\\). They are on opposite sides, so the distances add: \\(12 + 7 = 19\\).",
        "misconceptionId": "G6-ACROSS:w2-D"
      }
    ],
    "retryHint": "Count the metres from the floor up to the entrance, then on up to the ridge, and join the two counts.",
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w2-B",
        "description": "Chose \\(7\\) metres apart",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Measured only from the entrance up to the ridge and left out the \\(12\\) metres below: \\(7 − 0 = 7\\).",
        "remediation": "The floor is \\(12\\) below the entrance: \\(12 + 7 = 19\\)."
      },
      {
        "misconceptionId": "G6-COUNT:w2-C",
        "description": "Chose \\(20\\) metres apart",
        "rootCause": "Counting Off-By-One — Added \\(12\\) and \\(7\\) and then counted the entrance as one more metre: \\(12 + 7 + 1 = 20\\).",
        "remediation": "The entrance is a position, not a metre: \\(12 + 7 = 19\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:w2-D",
        "description": "Chose \\(5\\) metres apart",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted \\(7\\) from \\(12\\) as if both heights were below the entrance: \\(12 − 7 = 5\\).",
        "remediation": "They are on opposite sides, so the distances add: \\(12 + 7 = 19\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(1\\), \\(0\\) labelled. Which number is \\(5\\) steps left of \\(2\\)?",
    "options": [
      {
        "text": "mark \\(7\\)",
        "correct": false,
        "feedback": "Chose mark \\(7\\). Went right instead of left, \\(2 + 5 = 7\\), but left is towards the negative side.",
        "misconceptionId": "G6-NEGATIVE:w3-A"
      },
      {
        "text": "mark \\(3\\)",
        "correct": false,
        "feedback": "Chose mark \\(3\\). Took \\(2\\) from \\(5\\) and dropped the sign, \\(5 − 2 = 3\\), but the count passes zero and ends at \\(−3\\).",
        "misconceptionId": "G6-ACROSS:w3-B"
      },
      {
        "text": "mark \\(−4\\)",
        "correct": false,
        "feedback": "Chose mark \\(−4\\). Skipped \\(0\\) while counting left, \\(1\\), \\(−1\\), \\(−2\\), \\(−3\\), \\(−4\\), but the labelled \\(0\\) is a mark and counts as a step.",
        "misconceptionId": "G6-NUMLINE:w3-C"
      },
      {
        "text": "mark \\(−3\\)",
        "correct": true,
        "feedback": "Correct. Five steps left of \\(2\\) go \\(1\\), \\(0\\), \\(−1\\), \\(−2\\), \\(−3\\), so the mark is \\(−3\\)."
      }
    ],
    "retryHint": "Count the steps one at a time from \\(2\\), saying every mark you pass, including \\(0\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:w3-A",
        "description": "Chose mark \\(7\\)",
        "rootCause": "Negative Number Error (Temperature) — Went right instead of left, \\(2 + 5 = 7\\), but left is towards the negative side.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-ACROSS:w3-B",
        "description": "Chose mark \\(3\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Took \\(2\\) from \\(5\\) and dropped the sign, \\(5 − 2 = 3\\), but the count passes zero and ends at \\(−3\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-NUMLINE:w3-C",
        "description": "Chose mark \\(−4\\)",
        "rootCause": "Number Line Reading Error — Skipped \\(0\\) while counting left, \\(1\\), \\(−1\\), \\(−2\\), \\(−3\\), \\(−4\\), but the labelled \\(0\\) is a mark and counts as a step.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Two numbers multiply to a positive number. Which pair could they be?",
    "options": [
      {
        "text": "\\(4\\) and \\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(−9\\). Took the sign from the first number only, and \\(4\\) is positive. One negative number makes the product negative: \\(4 × (−9) = −36\\).",
        "misconceptionId": "G6-SIGNRULE:w4-A"
      },
      {
        "text": "\\(−5\\) and \\(−8\\)",
        "correct": true,
        "feedback": "Correct. Two negative numbers multiply to a positive: \\((−5) × (−8) = 40\\)."
      },
      {
        "text": "\\(−3\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\) and \\(6\\). Took the sign from the second number only, and \\(6\\) is positive. One negative number makes the product negative: \\((−3) × 6 = −18\\).",
        "misconceptionId": "G6-SIGNRULE:w4-C"
      },
      {
        "text": "\\(0\\) and \\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(0\\) and \\(−7\\). Treated \\(0\\) as a positive number. Zero is neither positive nor negative, and \\(0 × (−7) = 0\\).",
        "misconceptionId": "G6-NEGATIVE:w4-D"
      }
    ],
    "retryHint": "Count how many of the two numbers are negative, then decide whether one minus sign, two minus signs or none can give a positive product.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:w4-A",
        "description": "Chose \\(4\\) and \\(−9\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the first number only, and \\(4\\) is positive.",
        "remediation": "One negative number makes the product negative: \\(4 × (−9) = −36\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w4-C",
        "description": "Chose \\(−3\\) and \\(6\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the second number only, and \\(6\\) is positive.",
        "remediation": "One negative number makes the product negative: \\((−3) × 6 = −18\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:w4-D",
        "description": "Chose \\(0\\) and \\(−7\\)",
        "rootCause": "Negative Number Error (Temperature) — Treated \\(0\\) as a positive number.",
        "remediation": "Zero is neither positive nor negative, and \\(0 × (−7) = 0\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Asha is at \\(−8\\) m, Ben at \\(−5\\) m. Who is higher up?",
    "options": [
      {
        "text": "Asha",
        "correct": false,
        "feedback": "Chose Asha. Took \\(8\\) as bigger than \\(5\\) and so called \\(−8\\) the higher position. On a line with depths going down, \\(−8\\) lies below \\(−5\\), so Asha is lower.",
        "misconceptionId": "G6-COMPARE:w5-A"
      },
      {
        "text": "Neither, both are below sea level",
        "correct": false,
        "feedback": "Chose Neither, both are below sea level. Read higher up as meaning above sea level, which neither diver is. The question only compares the two, and \\(−5\\) is higher than \\(−8\\).",
        "misconceptionId": "G6-COMPARE:w5-B"
      },
      {
        "text": "They are level",
        "correct": false,
        "feedback": "Chose They are level. Saw two minus signs and read both as just below sea level, so the positions looked equal. The depths differ: \\(−8\\) is three steps below \\(−5\\).",
        "misconceptionId": "G6-SIGNRULE:w5-C"
      },
      {
        "text": "Ben",
        "correct": true,
        "feedback": "Correct. Higher means further right on the line, and \\(−5\\) lies to the right of \\(−8\\), so Ben is higher."
      }
    ],
    "retryHint": "Picture a vertical line with sea level at \\(0\\) and mark each diver's depth downwards.",
    "backward": "Ordering and comparing negative integers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:w5-A",
        "description": "Chose Asha",
        "rootCause": "Values Not Actually Compared — Took \\(8\\) as bigger than \\(5\\) and so called \\(−8\\) the higher position.",
        "remediation": "On a line with depths going down, \\(−8\\) lies below \\(−5\\), so Asha is lower."
      },
      {
        "misconceptionId": "G6-COMPARE:w5-B",
        "description": "Chose Neither, both are below sea level",
        "rootCause": "Values Not Actually Compared — Read higher up as meaning above sea level, which neither diver is.",
        "remediation": "The question only compares the two, and \\(−5\\) is higher than \\(−8\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w5-C",
        "description": "Chose They are level",
        "rootCause": "Sign Rule for Products and Quotients Confused — Saw two minus signs and read both as just below sea level, so the positions looked equal.",
        "remediation": "The depths differ: \\(−8\\) is three steps below \\(−5\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Quiz score \\(−6\\). It gains \\(8\\), then loses \\(5\\). Score now?",
    "options": [
      {
        "text": "\\(9\\) points in the quiz",
        "correct": false,
        "feedback": "Chose \\(9\\) points in the quiz. Dropped the minus on \\(−6\\) and worked \\(6 + 8 = 14\\), then \\(14 − 5 = 9\\); the score starts below zero, so the sign stays.",
        "misconceptionId": "G6-ACROSS:w6-A"
      },
      {
        "text": "\\(7\\) points in the quiz",
        "correct": false,
        "feedback": "Chose \\(7\\) points in the quiz. Added the loss as well, \\((−6) + 8 = 2\\) and then \\(2 + 5 = 7\\); losing points takes them away, \\(2 − 5 = −3\\).",
        "misconceptionId": "G6-OTHER:w6-B"
      },
      {
        "text": "\\(−3\\) points in the quiz",
        "correct": true,
        "feedback": "Correct. \\((−6) + 8 = 2\\), then \\(2 − 5 = −3\\), so the score is \\(−3\\) points."
      },
      {
        "text": "\\(3\\) points in the quiz",
        "correct": false,
        "feedback": "Chose \\(3\\) points in the quiz. Combined only the gain and the loss, \\(8 − 5 = 3\\), and left out the starting \\(−6\\); the working begins from the start, \\((−6) + 8 = 2\\).",
        "misconceptionId": "G6-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Apply the first change to the starting score and write down where you are, then apply the second change to that.",
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:w6-A",
        "description": "Chose \\(9\\) points in the quiz",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Dropped the minus on \\(−6\\) and worked \\(6 + 8 = 14\\), then \\(14 − 5 = 9\\); the score starts below zero, so the sign stays.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-OTHER:w6-B",
        "description": "Chose \\(7\\) points in the quiz",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the loss as well, \\((−6) + 8 = 2\\) and then \\(2 + 5 = 7\\); losing points takes them away, \\(2 − 5 = −3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-D",
        "description": "Chose \\(3\\) points in the quiz",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Combined only the gain and the loss, \\(8 − 5 = 3\\), and left out the starting \\(−6\\); the working begins from the start, \\((−6) + 8 = 2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Thermometer rises in 5s: \\(−10\\); \\(−5\\); \\(0\\). What is next?",
    "options": [
      {
        "text": "\\(5\\) °C",
        "correct": true,
        "feedback": "Correct. The readings rise \\(5\\) each time, so after \\(0\\) °C comes \\(5\\) °C."
      },
      {
        "text": "\\(1\\) °C",
        "correct": false,
        "feedback": "Chose \\(1\\) °C. Went back to counting in ones after \\(0\\), \\(0\\), \\(1\\), but the readings still rise in 5s.",
        "misconceptionId": "G6-MULTIPLES:w7-B"
      },
      {
        "text": "\\(−15\\) °C",
        "correct": false,
        "feedback": "Chose \\(−15\\) °C. Counted back by \\(5\\) from \\(−10\\), \\(−15\\), but a rising thermometer continues upwards from \\(0\\) °C.",
        "misconceptionId": "G6-NEGATIVE:w7-C"
      },
      {
        "text": "\\(10\\) °C",
        "correct": false,
        "feedback": "Chose \\(10\\) °C. Counted on two steps of \\(5\\), \\(0 + 5 + 5 = 10\\), but only one step is taken to the next reading.",
        "misconceptionId": "G6-NEGATIVE:w7-D"
      }
    ],
    "retryHint": "Look at how far each reading is from the one before it, then take one more step the same size.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:w7-B",
        "description": "Chose \\(1\\) °C",
        "rootCause": "Multiple Missed When Counting in a Table — Went back to counting in ones after \\(0\\), \\(0\\), \\(1\\), but the readings still rise in 5s.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-NEGATIVE:w7-C",
        "description": "Chose \\(−15\\) °C",
        "rootCause": "Negative Number Error (Temperature) — Counted back by \\(5\\) from \\(−10\\), \\(−15\\), but a rising thermometer continues upwards from \\(0\\) °C.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-NEGATIVE:w7-D",
        "description": "Chose \\(10\\) °C",
        "rootCause": "Negative Number Error (Temperature) — Counted on two steps of \\(5\\), \\(0 + 5 + 5 = 10\\), but only one step is taken to the next reading.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "A temperature falls \\(12\\) °C evenly over \\(4\\) hours. Change per hour?",
    "options": [
      {
        "text": "\\(−8\\) °C per hour",
        "correct": false,
        "feedback": "Chose \\(−8\\) °C per hour. Subtracted the hours from the fall, \\(12 − 4 = 8\\), instead of dividing. \\((−12) ÷ 4 = −3\\).",
        "misconceptionId": "G6-OPSWAP:w8-A"
      },
      {
        "text": "\\(−3\\) °C per hour",
        "correct": true,
        "feedback": "Correct. A fall is negative: \\((−12) ÷ 4 = −3\\)."
      },
      {
        "text": "\\(−48\\) °C per hour",
        "correct": false,
        "feedback": "Chose \\(−48\\) °C per hour. Multiplied the fall by the hours, \\(12 × 4 = 48\\), instead of dividing. \\((−12) ÷ 4 = −3\\).",
        "misconceptionId": "G6-OPSWAP:w8-C"
      },
      {
        "text": "\\(3\\) °C per hour",
        "correct": false,
        "feedback": "Chose \\(3\\) °C per hour. Read a fall as a rise by dropping the minus sign. A fall is negative, and \\((−12) ÷ 4 = −3\\).",
        "misconceptionId": "G6-SIGNRULE:w8-D"
      }
    ],
    "retryHint": "A fall is a negative change. Write the total as a negative number, then share it equally between the hours.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w8-A",
        "description": "Chose \\(−8\\) °C per hour",
        "rootCause": "Wrong Operation Substituted — Subtracted the hours from the fall, \\(12 − 4 = 8\\), instead of dividing.",
        "remediation": "\\((−12) ÷ 4 = −3\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:w8-C",
        "description": "Chose \\(−48\\) °C per hour",
        "rootCause": "Wrong Operation Substituted — Multiplied the fall by the hours, \\(12 × 4 = 48\\), instead of dividing.",
        "remediation": "\\((−12) ÷ 4 = −3\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w8-D",
        "description": "Chose \\(3\\) °C per hour",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read a fall as a rise by dropping the minus sign.",
        "remediation": "A fall is negative, and \\((−12) ÷ 4 = −3\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Which of these needs a negative number to describe it?",
    "options": [
      {
        "text": "a cave floor level with sea level",
        "correct": false,
        "feedback": "Chose a cave floor level with sea level. Treated height \\(0\\) as a negative number, but zero is neither positive nor negative. Level with sea level is height \\(0\\), so no negative number is needed.",
        "misconceptionId": "G6-NEGATIVE:d1-A"
      },
      {
        "text": "a balcony \\(4\\) floors above ground",
        "correct": false,
        "feedback": "Chose a balcony \\(4\\) floors above ground. Read a count of \\(4\\) floors as a number below zero, though above ground is positive. Only a place below ground needs a negative number.",
        "misconceptionId": "G6-ACROSS:d1-B"
      },
      {
        "text": "a basement \\(3\\) floors below ground",
        "correct": true,
        "feedback": "Correct. Only below ground is below zero, so \\(3\\) floors below ground is \\(−3\\); level, above ground and a cold but positive \\(9\\) °C need no negative number."
      },
      {
        "text": "a temperature of \\(9\\) °C on a cold morning",
        "correct": false,
        "feedback": "Chose a temperature of \\(9\\) °C on a cold morning. Took the word 'cold' to mean a negative number, though \\(9\\) °C is above zero. Cold weather alone does not make a temperature negative.",
        "misconceptionId": "G6-ACROSS:d1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d1-A",
        "description": "Chose a cave floor level with sea level",
        "rootCause": "Negative Number Error (Temperature) — Treated height \\(0\\) as a negative number, but zero is neither positive nor negative.",
        "remediation": "Level with sea level is height \\(0\\), so no negative number is needed."
      },
      {
        "misconceptionId": "G6-ACROSS:d1-B",
        "description": "Chose a balcony \\(4\\) floors above ground",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Read a count of \\(4\\) floors as a number below zero, though above ground is positive.",
        "remediation": "Only a place below ground needs a negative number."
      },
      {
        "misconceptionId": "G6-ACROSS:d1-D",
        "description": "Chose a temperature of \\(9\\) °C on a cold morning",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Took the word 'cold' to mean a negative number, though \\(9\\) °C is above zero.",
        "remediation": "Cold weather alone does not make a temperature negative."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "A team has \\(7\\) points. A \\((−2)\\) penalty is cancelled. New score?",
    "options": [
      {
        "text": "\\(−9\\) points",
        "correct": false,
        "feedback": "Chose \\(−9\\) points. Added \\(7\\) and \\(2\\) and put a minus on the total because the penalty is negative: \\(7 + 2 = 9\\), so \\(−9\\). Cancelling a penalty gives points back: \\(7 − (−2) = 9\\).",
        "misconceptionId": "G6-NEGATIVE:d2-A"
      },
      {
        "text": "\\(9\\) points",
        "correct": true,
        "feedback": "Correct. Cancelling a \\((−2)\\) penalty means subtracting \\((−2)\\), which adds \\(2\\): \\(7 − (−2) = 9\\)."
      },
      {
        "text": "\\(5\\) points",
        "correct": false,
        "feedback": "Chose \\(5\\) points. Subtracted \\(2\\) from \\(7\\), as if cancelling took points away: \\(7 − 2 = 5\\). Cancelling \\((−2)\\) means subtracting \\((−2)\\): \\(7 − (−2) = 9\\).",
        "misconceptionId": "G6-SUBNEG:d2-C"
      },
      {
        "text": "\\(−5\\) points",
        "correct": false,
        "feedback": "Chose \\(−5\\) points. Subtracted the other way round, taking \\(7\\) from \\(2\\): \\(2 − 7 = −5\\). The cancelled amount comes off the score: \\(7 − (−2) = 9\\).",
        "misconceptionId": "G6-ROUND:d2-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d2-A",
        "description": "Chose \\(−9\\) points",
        "rootCause": "Negative Number Error (Temperature) — Added \\(7\\) and \\(2\\) and put a minus on the total because the penalty is negative: \\(7 + 2 = 9\\), so \\(−9\\).",
        "remediation": "Cancelling a penalty gives points back: \\(7 − (−2) = 9\\)."
      },
      {
        "misconceptionId": "G6-SUBNEG:d2-C",
        "description": "Chose \\(5\\) points",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Subtracted \\(2\\) from \\(7\\), as if cancelling took points away: \\(7 − 2 = 5\\).",
        "remediation": "Cancelling \\((−2)\\) means subtracting \\((−2)\\): \\(7 − (−2) = 9\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d2-D",
        "description": "Chose \\(−5\\) points",
        "rootCause": "Rounding or Significant Figures Error — Subtracted the other way round, taking \\(7\\) from \\(2\\): \\(2 − 7 = −5\\).",
        "remediation": "The cancelled amount comes off the score: \\(7 − (−2) = 9\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(2\\), \\(0\\) labelled. Which mark is \\(3\\) steps left of \\(0\\)?",
    "options": [
      {
        "text": "mark \\(−3\\)",
        "correct": false,
        "feedback": "Chose mark \\(−3\\). Counted the steps and forgot their size, so three steps became \\(−3\\), but each step is \\(2\\) and \\(3 × 2 = 6\\).",
        "misconceptionId": "G6-ORIGIN:d3-A"
      },
      {
        "text": "mark \\(−4\\)",
        "correct": false,
        "feedback": "Chose mark \\(−4\\). Counted the \\(0\\) mark as the first step, so only two steps of \\(2\\) were taken and \\(2 × 2 = 4\\), but the first step starts after \\(0\\).",
        "misconceptionId": "G6-ORIGIN:d3-B"
      },
      {
        "text": "mark \\(6\\)",
        "correct": false,
        "feedback": "Chose mark \\(6\\). Went right instead of left, \\(3 × 2 = 6\\), but left of \\(0\\) is the negative side.",
        "misconceptionId": "G6-NEGATIVE:d3-C"
      },
      {
        "text": "mark \\(−6\\)",
        "correct": true,
        "feedback": "Correct. Each step is \\(2\\), so three steps left of \\(0\\) is \\(3 × 2 = 6\\) to the left, which is \\(−6\\)."
      }
    ],
    "backward": "Counting on and back through zero, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORIGIN:d3-A",
        "description": "Chose mark \\(−3\\)",
        "rootCause": "Count Through the Origin Miscounted — Counted the steps and forgot their size, so three steps became \\(−3\\), but each step is \\(2\\) and \\(3 × 2 = 6\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-ORIGIN:d3-B",
        "description": "Chose mark \\(−4\\)",
        "rootCause": "Count Through the Origin Miscounted — Counted the \\(0\\) mark as the first step, so only two steps of \\(2\\) were taken and \\(2 × 2 = 4\\), but the first step starts after \\(0\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d3-C",
        "description": "Chose mark \\(6\\)",
        "rootCause": "Negative Number Error (Temperature) — Went right instead of left, \\(3 × 2 = 6\\), but left of \\(0\\) is the negative side.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "A shop loses ₹\\(35\\) a day for \\(4\\) days. Total change in money?",
    "options": [
      {
        "text": "\\(−\\)₹\\(140\\) in all",
        "correct": true,
        "feedback": "Correct. A loss is negative, so \\(4\\) days give \\(4 × (−35) = −140\\)."
      },
      {
        "text": "\\(−\\)₹\\(39\\) in all",
        "correct": false,
        "feedback": "Chose \\(−\\)₹\\(39\\) in all. Added the numbers, \\((−35) + (−4) = −39\\), instead of multiplying by the \\(4\\) days. \\(4 × (−35) = −140\\).",
        "misconceptionId": "G6-OPSWAP:d4-B"
      },
      {
        "text": "\\(−\\)₹\\(120\\) in all",
        "correct": false,
        "feedback": "Chose \\(−\\)₹\\(120\\) in all. Multiplied only the tens, \\(30 × 4 = 120\\), and left out \\(5 × 4 = 20\\). The full product is \\(4 × (−35) = −140\\).",
        "misconceptionId": "G6-INCOMPLETE:d4-C"
      },
      {
        "text": "₹\\(140\\) in all",
        "correct": false,
        "feedback": "Chose ₹\\(140\\) in all. Dropped the minus sign, so a loss became a gain. A loss of ₹\\(35\\) a day is \\(−35\\), and \\(4 × (−35) = −140\\).",
        "misconceptionId": "G6-SIGNRULE:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d4-B",
        "description": "Chose \\(−\\)₹\\(39\\) in all",
        "rootCause": "Wrong Operation Substituted — Added the numbers, \\((−35) + (−4) = −39\\), instead of multiplying by the \\(4\\) days.",
        "remediation": "\\(4 × (−35) = −140\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-C",
        "description": "Chose \\(−\\)₹\\(120\\) in all",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the tens, \\(30 × 4 = 120\\), and left out \\(5 × 4 = 20\\).",
        "remediation": "The full product is \\(4 × (−35) = −140\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d4-D",
        "description": "Chose ₹\\(140\\) in all",
        "rootCause": "Sign Rule for Products and Quotients Confused — Dropped the minus sign, so a loss became a gain.",
        "remediation": "A loss of ₹\\(35\\) a day is \\(−35\\), and \\(4 × (−35) = −140\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Which is the least of \\(−14\\); \\(6\\); \\(−9\\); \\(0\\); \\(−17\\)?",
    "options": [
      {
        "text": "\\(0\\) is the least",
        "correct": false,
        "feedback": "Chose \\(0\\) is the least. Read \\(0\\) as smaller than every number because it means none. Zero lies to the right of \\(−9\\), \\(−14\\) and \\(−17\\), so all three are less than \\(0\\).",
        "misconceptionId": "G6-COMPARE:d5-A"
      },
      {
        "text": "\\(−9\\) is the least",
        "correct": false,
        "feedback": "Chose \\(−9\\) is the least. Compared \\(9\\), \\(14\\) and \\(17\\) as plain numbers and took the smallest, \\(9\\). A minus puts the larger digits further left, so \\(−17 &lt; −14 &lt; −9\\).",
        "misconceptionId": "G6-COMPARE:d5-B"
      },
      {
        "text": "\\(−17\\) is the least",
        "correct": true,
        "feedback": "Correct. The negatives are \\(−14\\); \\(−9\\); \\(−17\\), and the one furthest left is \\(−17\\), since \\(17\\) is the largest of \\(14\\), \\(9\\) and \\(17\\)."
      },
      {
        "text": "\\(−14\\) is the least",
        "correct": false,
        "feedback": "Chose \\(−14\\) is the least. Compared only the ones digits of the negatives, \\(4\\), \\(9\\) and \\(7\\), and took the smallest digit. Tens and ones together make the number, and \\(−17\\) lies to the left of \\(−14\\).",
        "misconceptionId": "G6-SIGN:d5-D"
      }
    ],
    "backward": "Ordering and comparing negative integers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d5-A",
        "description": "Chose \\(0\\) is the least",
        "rootCause": "Values Not Actually Compared — Read \\(0\\) as smaller than every number because it means none.",
        "remediation": "Zero lies to the right of \\(−9\\), \\(−14\\) and \\(−17\\), so all three are less than \\(0\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d5-B",
        "description": "Chose \\(−9\\) is the least",
        "rootCause": "Values Not Actually Compared — Compared \\(9\\), \\(14\\) and \\(17\\) as plain numbers and took the smallest, \\(9\\).",
        "remediation": "A minus puts the larger digits further left, so \\(−17 &lt; −14 &lt; −9\\)."
      },
      {
        "misconceptionId": "G6-SIGN:d5-D",
        "description": "Chose \\(−14\\) is the least",
        "rootCause": "Sign Error (Negative Numbers) — Compared only the ones digits of the negatives, \\(4\\), \\(9\\) and \\(7\\), and took the smallest digit.",
        "remediation": "Tens and ones together make the number, and \\(−17\\) lies to the left of \\(−14\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "A room at \\(5\\) °C falls \\(3\\) °C each hour for \\(4\\) hours. Final temperature?",
    "options": [
      {
        "text": "\\(7\\) °C in the room",
        "correct": false,
        "feedback": "Chose \\(7\\) °C in the room. Found the \\(12\\)-degree fall and subtracted the start from it, \\(12 − 5 = 7\\), dropping the sign; the room starts at \\(5\\) and loses \\(12\\), \\(5 − 12 = −7\\).",
        "misconceptionId": "G6-ACROSS:d6-A"
      },
      {
        "text": "\\(17\\) °C in the room",
        "correct": false,
        "feedback": "Chose \\(17\\) °C in the room. Added the total fall to the start, \\(5 + 12 = 17\\), reading a fall as a rise; a fall takes degrees away, \\(5 − 12 = −7\\).",
        "misconceptionId": "G6-NEGATIVE:d6-B"
      },
      {
        "text": "\\(−2\\) °C in the room",
        "correct": false,
        "feedback": "Chose \\(−2\\) °C in the room. Added the \\(3\\) and the \\(4\\) instead of multiplying, \\(3 + 4 = 7\\), then took that from \\(5\\), \\(5 − 7 = −2\\); the fall happens \\(4\\) times, \\(4 × 3 = 12\\).",
        "misconceptionId": "G6-OPSWAP:d6-C"
      },
      {
        "text": "\\(−7\\) °C in the room",
        "correct": true,
        "feedback": "Correct. The room falls \\(4 × 3 = 12\\), then \\(5 − 12 = −7\\), so it reaches \\(−7\\) °C."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:d6-A",
        "description": "Chose \\(7\\) °C in the room",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Found the \\(12\\)-degree fall and subtracted the start from it, \\(12 − 5 = 7\\), dropping the sign; the room starts at \\(5\\) and loses \\(12\\), \\(5 − 12 = −7\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d6-B",
        "description": "Chose \\(17\\) °C in the room",
        "rootCause": "Negative Number Error (Temperature) — Added the total fall to the start, \\(5 + 12 = 17\\), reading a fall as a rise; a fall takes degrees away, \\(5 − 12 = −7\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-OPSWAP:d6-C",
        "description": "Chose \\(−2\\) °C in the room",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) and the \\(4\\) instead of multiplying, \\(3 + 4 = 7\\), then took that from \\(5\\), \\(5 − 7 = −2\\); the fall happens \\(4\\) times, \\(4 × 3 = 12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "A lift is \\(4\\) floors below ground. Which button shows it?",
    "options": [
      {
        "text": "the button marked \\(−4\\)",
        "correct": true,
        "feedback": "Correct. Each floor below ground steps down \\(1\\) from \\(0\\), so \\(4\\) floors below ground is \\(−4\\)."
      },
      {
        "text": "the button marked \\(−3\\)",
        "correct": false,
        "feedback": "Chose the button marked \\(−3\\). Counted the ground floor, \\(0\\), as the first of the \\(4\\) floors: \\(0\\); \\(−1\\); \\(−2\\); \\(−3\\). Four floors below ground is \\(4\\) steps down from \\(0\\), which is \\(−4\\).",
        "misconceptionId": "G6-ORIGIN:d7-B"
      },
      {
        "text": "the button marked \\(4\\)",
        "correct": false,
        "feedback": "Chose the button marked \\(4\\). Dropped the minus sign, which gives the button for \\(4\\) floors above ground. Below ground is below zero, so the button is \\(−4\\).",
        "misconceptionId": "G6-SIGNRULE:d7-C"
      },
      {
        "text": "the button marked \\(−5\\)",
        "correct": false,
        "feedback": "Chose the button marked \\(−5\\). Started at \\(−1\\) and then went down \\(4\\) more floors, one past the \\(4\\) needed. The first floor below ground is \\(−1\\), so \\(4\\) floors below is \\(−4\\).",
        "misconceptionId": "G6-ORIGIN:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORIGIN:d7-B",
        "description": "Chose the button marked \\(−3\\)",
        "rootCause": "Count Through the Origin Miscounted — Counted the ground floor, \\(0\\), as the first of the \\(4\\) floors: \\(0\\); \\(−1\\); \\(−2\\); \\(−3\\).",
        "remediation": "Four floors below ground is \\(4\\) steps down from \\(0\\), which is \\(−4\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d7-C",
        "description": "Chose the button marked \\(4\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Dropped the minus sign, which gives the button for \\(4\\) floors above ground.",
        "remediation": "Below ground is below zero, so the button is \\(−4\\)."
      },
      {
        "misconceptionId": "G6-ORIGIN:d7-D",
        "description": "Chose the button marked \\(−5\\)",
        "rootCause": "Count Through the Origin Miscounted — Started at \\(−1\\) and then went down \\(4\\) more floors, one past the \\(4\\) needed.",
        "remediation": "The first floor below ground is \\(−1\\), so \\(4\\) floors below is \\(−4\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "On a metre line, start at \\(−5\\). Move \\(8\\) right, then \\(6\\) left. Where?",
    "options": [
      {
        "text": "the \\(7\\) metre mark",
        "correct": false,
        "feedback": "Chose the \\(7\\) metre mark. Dropped the minus on \\(−5\\) and moved from \\(5\\): \\(5 + 8 − 6 = 7\\). The start is \\(−5\\): \\(−5 + 8 − 6 = −3\\).",
        "misconceptionId": "G6-ACROSS:d8-A"
      },
      {
        "text": "the \\(−3\\) metre mark",
        "correct": true,
        "feedback": "Correct. Right \\(8\\) from \\(−5\\) reaches \\(3\\), then left \\(6\\) reaches \\(−3\\): \\(−5 + 8 = 3\\) and \\(3 − 6 = −3\\)."
      },
      {
        "text": "the \\(−19\\) metre mark",
        "correct": false,
        "feedback": "Chose the \\(−19\\) metre mark. Moved both ways to the left from \\(−5\\): \\(−5 − 8 − 6 = −19\\). The \\(8\\) is to the right: \\(−5 + 8 = 3\\).",
        "misconceptionId": "G6-NUMLINE:d8-C"
      },
      {
        "text": "the \\(9\\) metre mark",
        "correct": false,
        "feedback": "Chose the \\(9\\) metre mark. Moved the \\(6\\) to the right as well: \\(−5 + 8 + 6 = 9\\). The \\(6\\) is to the left, so subtract it: \\(3 − 6 = −3\\).",
        "misconceptionId": "G6-NUMLINE:d8-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:d8-A",
        "description": "Chose the \\(7\\) metre mark",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Dropped the minus on \\(−5\\) and moved from \\(5\\): \\(5 + 8 − 6 = 7\\).",
        "remediation": "The start is \\(−5\\): \\(−5 + 8 − 6 = −3\\)."
      },
      {
        "misconceptionId": "G6-NUMLINE:d8-C",
        "description": "Chose the \\(−19\\) metre mark",
        "rootCause": "Number Line Reading Error — Moved both ways to the left from \\(−5\\): \\(−5 − 8 − 6 = −19\\).",
        "remediation": "The \\(8\\) is to the right: \\(−5 + 8 = 3\\)."
      },
      {
        "misconceptionId": "G6-NUMLINE:d8-D",
        "description": "Chose the \\(9\\) metre mark",
        "rootCause": "Number Line Reading Error — Moved the \\(6\\) to the right as well: \\(−5 + 8 + 6 = 9\\).",
        "remediation": "The \\(6\\) is to the left, so subtract it: \\(3 − 6 = −3\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Count back in 5s from \\(10\\) °C. Which reading comes after \\(5\\) steps?",
    "options": [
      {
        "text": "\\(−15\\) °C",
        "correct": true,
        "feedback": "Correct. Counting back in 5s gives \\(5\\), \\(0\\), \\(−5\\), \\(−10\\), \\(−15\\), so five steps reach \\(−15\\) °C."
      },
      {
        "text": "\\(−20\\) °C",
        "correct": false,
        "feedback": "Chose \\(−20\\) °C. Skipped \\(0\\) °C while counting back, \\(10\\), \\(5\\), \\(−5\\), \\(−10\\), \\(−15\\), \\(−20\\), but \\(0\\) is a mark and counts as a step.",
        "misconceptionId": "G6-NUMLINE:d9-B"
      },
      {
        "text": "\\(−10\\) °C",
        "correct": false,
        "feedback": "Chose \\(−10\\) °C. Counted the starting reading \\(10\\) as the first step, so only four steps were taken, ending at \\(−10\\) °C, but the first step is below \\(10\\).",
        "misconceptionId": "G6-ORIGIN:d9-C"
      },
      {
        "text": "\\(15\\) °C",
        "correct": false,
        "feedback": "Chose \\(15\\) °C. Took \\(10\\) from the \\(25\\) counted, \\(25 − 10 = 15\\), and left the sign off, but the count passes zero and ends at \\(−15\\) °C.",
        "misconceptionId": "G6-ACROSS:d9-D"
      }
    ],
    "backward": "Counting on and back through zero, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NUMLINE:d9-B",
        "description": "Chose \\(−20\\) °C",
        "rootCause": "Number Line Reading Error — Skipped \\(0\\) °C while counting back, \\(10\\), \\(5\\), \\(−5\\), \\(−10\\), \\(−15\\), \\(−20\\), but \\(0\\) is a mark and counts as a step.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G6-ORIGIN:d9-C",
        "description": "Chose \\(−10\\) °C",
        "rootCause": "Count Through the Origin Miscounted — Counted the starting reading \\(10\\) as the first step, so only four steps were taken, ending at \\(−10\\) °C, but the first step is below \\(10\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-ACROSS:d9-D",
        "description": "Chose \\(15\\) °C",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Took \\(10\\) from the \\(25\\) counted, \\(25 − 10 = 15\\), and left the sign off, but the count passes zero and ends at \\(−15\\) °C.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "A diver's depth changes by \\(−63\\) metres in \\(7\\) minutes. Change each minute?",
    "options": [
      {
        "text": "\\(9\\) metres per minute",
        "correct": false,
        "feedback": "Chose \\(9\\) metres per minute. Dropped the minus sign, so a fall in depth became a rise. A fall is negative, and \\((−63) ÷ 7 = −9\\).",
        "misconceptionId": "G6-SIGNRULE:d10-A"
      },
      {
        "text": "\\(−9\\) metres per minute",
        "correct": true,
        "feedback": "Correct. Share the change over the minutes: \\((−63) ÷ 7 = −9\\)."
      },
      {
        "text": "\\(−8\\) metres per minute",
        "correct": false,
        "feedback": "Chose \\(−8\\) metres per minute. Divided using \\(7 × 8 = 56\\) instead of \\(7 × 9 = 63\\), so \\(63 ÷ 7\\) came out as \\(8\\). The correct division is \\((−63) ÷ 7 = −9\\).",
        "misconceptionId": "G6-WRONGOP:d10-C"
      },
      {
        "text": "\\(−56\\) metres per minute",
        "correct": false,
        "feedback": "Chose \\(−56\\) metres per minute. Added the minutes to the change, \\((−63) + 7 = −56\\), instead of dividing by them. \\((−63) ÷ 7 = −9\\).",
        "misconceptionId": "G6-OPSWAP:d10-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d10-A",
        "description": "Chose \\(9\\) metres per minute",
        "rootCause": "Sign Rule for Products and Quotients Confused — Dropped the minus sign, so a fall in depth became a rise.",
        "remediation": "A fall is negative, and \\((−63) ÷ 7 = −9\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d10-C",
        "description": "Chose \\(−8\\) metres per minute",
        "rootCause": "Wrong Operation Substituted — Divided using \\(7 × 8 = 56\\) instead of \\(7 × 9 = 63\\), so \\(63 ÷ 7\\) came out as \\(8\\).",
        "remediation": "The correct division is \\((−63) ÷ 7 = −9\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d10-D",
        "description": "Chose \\(−56\\) metres per minute",
        "rootCause": "Wrong Operation Substituted — Added the minutes to the change, \\((−63) + 7 = −56\\), instead of dividing by them.",
        "remediation": "\\((−63) ÷ 7 = −9\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Arrange in descending order: \\(−4\\); \\(0\\); \\(9\\); \\(−12\\).",
    "options": [
      {
        "text": "\\(−12\\); \\(9\\); \\(−4\\); \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\); \\(9\\); \\(−4\\); \\(0\\). Ordered the numbers by size with the signs ignored, \\(12\\), \\(9\\), \\(4\\), \\(0\\). A minus sign puts a number to the left of \\(0\\), so \\(−12\\) is the least and comes last.",
        "misconceptionId": "G6-SIGN:d11-A"
      },
      {
        "text": "\\(9\\); \\(−4\\); \\(−12\\); \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(9\\); \\(−4\\); \\(−12\\); \\(0\\). Placed \\(0\\) last as if it were the least, below the negatives. Zero lies to the right of every negative number, so it comes straight after \\(9\\).",
        "misconceptionId": "G6-SIGN:d11-B"
      },
      {
        "text": "\\(9\\); \\(0\\); \\(−12\\); \\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(9\\); \\(0\\); \\(−12\\); \\(−4\\). Ordered the two negatives by their digits, \\(12\\) before \\(4\\), as if the larger digits made the greater number. The number \\(−12\\) lies to the left of \\(−4\\), so \\(−4\\) comes first.",
        "misconceptionId": "G6-SIGNRULE:d11-C"
      },
      {
        "text": "\\(9\\); \\(0\\); \\(−4\\); \\(−12\\)",
        "correct": true,
        "feedback": "Correct. \\(9\\) is the greatest, then \\(0\\), and of the negatives \\(−4\\) lies right of \\(−12\\), so the order is \\(9\\); \\(0\\); \\(−4\\); \\(−12\\)."
      }
    ],
    "backward": "Ordering and comparing negative integers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d11-A",
        "description": "Chose \\(−12\\); \\(9\\); \\(−4\\); \\(0\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ordered the numbers by size with the signs ignored, \\(12\\), \\(9\\), \\(4\\), \\(0\\).",
        "remediation": "A minus sign puts a number to the left of \\(0\\), so \\(−12\\) is the least and comes last."
      },
      {
        "misconceptionId": "G6-SIGN:d11-B",
        "description": "Chose \\(9\\); \\(−4\\); \\(−12\\); \\(0\\)",
        "rootCause": "Sign Error (Negative Numbers) — Placed \\(0\\) last as if it were the least, below the negatives.",
        "remediation": "Zero lies to the right of every negative number, so it comes straight after \\(9\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d11-C",
        "description": "Chose \\(9\\); \\(0\\); \\(−12\\); \\(−4\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Ordered the two negatives by their digits, \\(12\\) before \\(4\\), as if the larger digits made the greater number.",
        "remediation": "The number \\(−12\\) lies to the left of \\(−4\\), so \\(−4\\) comes first."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Subtract \\(−4\\) from \\(6\\), then double: \\(6 − (−4) = 2\\); \\(2 × 2 = 4\\). First error?",
    "options": [
      {
        "text": "the second line",
        "correct": false,
        "feedback": "Chose the second line. Checked the doubling and rejected \\(4\\) as the answer, but \\(2 × 2 = 4\\) is right for the \\(2\\) above it; the slip comes earlier, \\(6 − (−4) = 10\\).",
        "misconceptionId": "G6-ARITH:d12-A"
      },
      {
        "text": "neither line",
        "correct": false,
        "feedback": "Chose neither line. Read \\(6 − (−4)\\) as \\(6 − 4 = 2\\), the same slip as the working, so found nothing wrong; subtracting \\(−4\\) adds \\(4\\), \\(6 − (−4) = 10\\).",
        "misconceptionId": "G6-WRONGOP:d12-B"
      },
      {
        "text": "the first line",
        "correct": true,
        "feedback": "Correct. Subtracting \\(−4\\) adds \\(4\\), so \\(6 − (−4) = 10\\), not \\(2\\); the second line then follows correctly from its \\(2\\), so the first line is the first error."
      },
      {
        "text": "both lines",
        "correct": false,
        "feedback": "Chose both lines. Redid the whole sum, \\(10 × 2 = 20\\), and saw that the final answer \\(4\\) was wrong, so marked both lines; \\(2 × 2 = 4\\) follows correctly from its \\(2\\), so only the first line is wrong.",
        "misconceptionId": "G6-PARTIAL:d12-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ARITH:d12-A",
        "description": "Chose the second line",
        "rootCause": "Computation Error — Checked the doubling and rejected \\(4\\) as the answer, but \\(2 × 2 = 4\\) is right for the \\(2\\) above it; the slip comes earlier, \\(6 − (−4) = 10\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G6-WRONGOP:d12-B",
        "description": "Chose neither line",
        "rootCause": "Wrong Operation Substituted — Read \\(6 − (−4)\\) as \\(6 − 4 = 2\\), the same slip as the working, so found nothing wrong; subtracting \\(−4\\) adds \\(4\\), \\(6 − (−4) = 10\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PARTIAL:d12-D",
        "description": "Chose both lines",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Redid the whole sum, \\(10 × 2 = 20\\), and saw that the final answer \\(4\\) was wrong, so marked both lines; \\(2 × 2 = 4\\) follows correctly from its \\(2\\), so only the first line is wrong.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Write \\(9\\) metres below sea level as an integer. Which is its opposite?",
    "options": [
      {
        "text": "\\(−8\\) m (relative to sea level)",
        "correct": false,
        "feedback": "Chose \\(−8\\) m (relative to sea level). Moved one step toward zero from \\(−9\\) instead of crossing zero. The opposite lies the same distance on the other side: \\(9\\) m.",
        "misconceptionId": "G6-STEPCOUNT:d13-A"
      },
      {
        "text": "\\(−9\\) m (relative to sea level)",
        "correct": false,
        "feedback": "Chose \\(−9\\) m (relative to sea level). Wrote the integer for \\(9\\) metres below sea level and stopped, without changing its sign. The opposite of \\(−9\\) m is \\(9\\) m.",
        "misconceptionId": "G6-SIGN:d13-B"
      },
      {
        "text": "\\(0\\) m (relative to sea level)",
        "correct": false,
        "feedback": "Chose \\(0\\) m (relative to sea level). Took the opposite to mean nothing is left, so \\(0\\). The opposite of \\(−9\\) m is the same distance from zero on the other side, \\(9\\) m.",
        "misconceptionId": "G6-WRONGOP:d13-C"
      },
      {
        "text": "\\(9\\) m (relative to sea level)",
        "correct": true,
        "feedback": "Correct. Nine metres below sea level is \\(−9\\) m; its opposite is the same distance on the other side of zero, \\(9\\) m."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:d13-A",
        "description": "Chose \\(−8\\) m (relative to sea level)",
        "rootCause": "Counting Pattern Step Misapplied — Moved one step toward zero from \\(−9\\) instead of crossing zero.",
        "remediation": "The opposite lies the same distance on the other side: \\(9\\) m."
      },
      {
        "misconceptionId": "G6-SIGN:d13-B",
        "description": "Chose \\(−9\\) m (relative to sea level)",
        "rootCause": "Sign Error (Negative Numbers) — Wrote the integer for \\(9\\) metres below sea level and stopped, without changing its sign.",
        "remediation": "The opposite of \\(−9\\) m is \\(9\\) m."
      },
      {
        "misconceptionId": "G6-WRONGOP:d13-C",
        "description": "Chose \\(0\\) m (relative to sea level)",
        "rootCause": "Wrong Operation Substituted — Took the opposite to mean nothing is left, so \\(0\\).",
        "remediation": "The opposite of \\(−9\\) m is the same distance from zero on the other side, \\(9\\) m."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "Readings \\(−9\\); \\(6\\) and \\(−4\\) °C. What is the gap, highest to lowest?",
    "options": [
      {
        "text": "a difference of \\(10\\) degrees",
        "correct": false,
        "feedback": "Chose a difference of \\(10\\) degrees. Found the gap from the highest reading, \\(6\\), to the middle one, \\(−4\\), not to the lowest: \\(6 − (−4) = 10\\). The lowest is \\(−9\\): \\(6 − (−9) = 15\\).",
        "misconceptionId": "G6-RULE:d14-A"
      },
      {
        "text": "a difference of \\(3\\) degrees",
        "correct": false,
        "feedback": "Chose a difference of \\(3\\) degrees. Subtracted \\(6\\) from \\(9\\) as if both readings were on one side of zero: \\(9 − 6 = 3\\). They are on opposite sides, so the distances add: \\(9 + 6 = 15\\).",
        "misconceptionId": "G6-ACROSS:d14-B"
      },
      {
        "text": "a difference of \\(15\\) degrees",
        "correct": true,
        "feedback": "Correct. Highest is \\(6\\) and lowest is \\(−9\\), so the gap is \\(6 − (−9) = 15\\)."
      },
      {
        "text": "a difference of \\(16\\) degrees",
        "correct": false,
        "feedback": "Chose a difference of \\(16\\) degrees. Added \\(9\\) and \\(6\\) and counted the \\(0\\) mark as one more: \\(9 + 6 + 1 = 16\\). The \\(0\\) mark is not a degree: \\(9 + 6 = 15\\).",
        "misconceptionId": "G6-NUMLINE:d14-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:d14-A",
        "description": "Chose a difference of \\(10\\) degrees",
        "rootCause": "Sequence Rule Misread — Found the gap from the highest reading, \\(6\\), to the middle one, \\(−4\\), not to the lowest: \\(6 − (−4) = 10\\).",
        "remediation": "The lowest is \\(−9\\): \\(6 − (−9) = 15\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:d14-B",
        "description": "Chose a difference of \\(3\\) degrees",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted \\(6\\) from \\(9\\) as if both readings were on one side of zero: \\(9 − 6 = 3\\).",
        "remediation": "They are on opposite sides, so the distances add: \\(9 + 6 = 15\\)."
      },
      {
        "misconceptionId": "G6-NUMLINE:d14-D",
        "description": "Chose a difference of \\(16\\) degrees",
        "rootCause": "Number Line Reading Error — Added \\(9\\) and \\(6\\) and counted the \\(0\\) mark as one more: \\(9 + 6 + 1 = 16\\).",
        "remediation": "The \\(0\\) mark is not a degree: \\(9 + 6 = 15\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(5\\) m. How far from \\(0\\) m is the mark \\(3\\) steps down?",
    "options": [
      {
        "text": "\\(15\\) m from \\(0\\) m",
        "correct": true,
        "feedback": "Correct. Each step is \\(5\\) m, so three steps are \\(3 × 5 = 15\\) m from \\(0\\) m, whichever way down it lies."
      },
      {
        "text": "\\(3\\) m from \\(0\\) m",
        "correct": false,
        "feedback": "Chose \\(3\\) m from \\(0\\) m. Gave the number of steps as the distance, \\(3\\) m, but each step is \\(5\\) m long and \\(3 × 5 = 15\\).",
        "misconceptionId": "G6-STEPCOUNT:d15-B"
      },
      {
        "text": "\\(−15\\) m from \\(0\\) m",
        "correct": false,
        "feedback": "Chose \\(−15\\) m from \\(0\\) m. Wrote the distance with a minus sign because the mark is below \\(0\\) m, but a distance has no sign: it is \\(15\\) m.",
        "misconceptionId": "G6-SIGNRULE:d15-C"
      },
      {
        "text": "\\(8\\) m from \\(0\\) m",
        "correct": false,
        "feedback": "Chose \\(8\\) m from \\(0\\) m. Added the step size to the number of steps, \\(5 + 3 = 8\\), but the distance is \\(3\\) steps of \\(5\\) m, so \\(3 × 5 = 15\\).",
        "misconceptionId": "G6-STEPCOUNT:d15-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:d15-B",
        "description": "Chose \\(3\\) m from \\(0\\) m",
        "rootCause": "Counting Pattern Step Misapplied — Gave the number of steps as the distance, \\(3\\) m, but each step is \\(5\\) m long and \\(3 × 5 = 15\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d15-C",
        "description": "Chose \\(−15\\) m from \\(0\\) m",
        "rootCause": "Sign Rule for Products and Quotients Confused — Wrote the distance with a minus sign because the mark is below \\(0\\) m, but a distance has no sign: it is \\(15\\) m.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d15-D",
        "description": "Chose \\(8\\) m from \\(0\\) m",
        "rootCause": "Counting Pattern Step Misapplied — Added the step size to the number of steps, \\(5 + 3 = 8\\), but the distance is \\(3\\) steps of \\(5\\) m, so \\(3 × 5 = 15\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "A referee cancels \\(7\\) penalties of \\(−6\\) points each. Score change?",
    "options": [
      {
        "text": "\\(48\\) points",
        "correct": false,
        "feedback": "Chose \\(48\\) points. Used \\(6 × 8 = 48\\) in place of \\(6 × 7 = 42\\). The correct product is \\((−7) × (−6) = 42\\).",
        "misconceptionId": "G6-TABLES:d16-A"
      },
      {
        "text": "\\(42\\) points",
        "correct": true,
        "feedback": "Correct. Cancelling \\(7\\) penalties of \\(−6\\) points removes \\((−7) × (−6)\\): two negatives give a positive, and \\((−7) × (−6) = 42\\)."
      },
      {
        "text": "\\(13\\) points",
        "correct": false,
        "feedback": "Chose \\(13\\) points. Added the magnitudes, \\(7 + 6 = 13\\), instead of multiplying them. \\((−7) × (−6) = 42\\).",
        "misconceptionId": "G6-OPSWAP:d16-C"
      },
      {
        "text": "\\(−42\\) points",
        "correct": false,
        "feedback": "Chose \\(−42\\) points. Multiplied the magnitudes and kept a minus, as if two negatives made a negative. Two negative factors make a positive: \\((−7) × (−6) = 42\\).",
        "misconceptionId": "G6-SIGNRULE:d16-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TABLES:d16-A",
        "description": "Chose \\(48\\) points",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Used \\(6 × 8 = 48\\) in place of \\(6 × 7 = 42\\).",
        "remediation": "The correct product is \\((−7) × (−6) = 42\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d16-C",
        "description": "Chose \\(13\\) points",
        "rootCause": "Wrong Operation Substituted — Added the magnitudes, \\(7 + 6 = 13\\), instead of multiplying them.",
        "remediation": "\\((−7) × (−6) = 42\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d16-D",
        "description": "Chose \\(−42\\) points",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied the magnitudes and kept a minus, as if two negatives made a negative.",
        "remediation": "Two negative factors make a positive: \\((−7) × (−6) = 42\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Which diver's depth is between \\(−9\\) m and \\(−3\\) m?",
    "options": [
      {
        "text": "Dev, \\(−12\\) m",
        "correct": false,
        "feedback": "Chose Dev, \\(−12\\) m. Added the two magnitudes, \\(9 + 3 = 12\\), and kept the minus sign. A number between \\(−9\\) and \\(−3\\) must be greater than \\(−9\\), but \\(−12\\) lies to the left of \\(−9\\).",
        "misconceptionId": "G6-SIGNRULE:d17-A"
      },
      {
        "text": "Eli, \\(−3\\) m",
        "correct": false,
        "feedback": "Chose Eli, \\(−3\\) m. Took the end value \\(−3\\) as lying between the two. An end is not between: the depth must be greater than \\(−9\\) and less than \\(−3\\).",
        "misconceptionId": "G6-ORDER:d17-B"
      },
      {
        "text": "Fay, \\(6\\) m",
        "correct": false,
        "feedback": "Chose Fay, \\(6\\) m. Dropped both minus signs, saw that \\(6\\) lies between \\(3\\) and \\(9\\), and used \\(6\\) m. The number \\(6\\) is greater than \\(−3\\), so it lies to the right of both depths.",
        "misconceptionId": "G6-SIGNRULE:d17-C"
      },
      {
        "text": "Cara, \\(−6\\) m",
        "correct": true,
        "feedback": "Correct. It must lie right of \\(−9\\) and left of \\(−3\\), and \\(−6\\) does, as \\(−9 &lt; −6 &lt; −3\\)."
      }
    ],
    "backward": "Ordering and comparing negative integers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d17-A",
        "description": "Chose Dev, \\(−12\\) m",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added the two magnitudes, \\(9 + 3 = 12\\), and kept the minus sign.",
        "remediation": "A number between \\(−9\\) and \\(−3\\) must be greater than \\(−9\\), but \\(−12\\) lies to the left of \\(−9\\)."
      },
      {
        "misconceptionId": "G6-ORDER:d17-B",
        "description": "Chose Eli, \\(−3\\) m",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Took the end value \\(−3\\) as lying between the two.",
        "remediation": "An end is not between: the depth must be greater than \\(−9\\) and less than \\(−3\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d17-C",
        "description": "Chose Fay, \\(6\\) m",
        "rootCause": "Sign Rule for Products and Quotients Confused — Dropped both minus signs, saw that \\(6\\) lies between \\(3\\) and \\(9\\), and used \\(6\\) m.",
        "remediation": "The number \\(6\\) is greater than \\(−3\\), so it lies to the right of both depths."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Score change \\(−38\\) points. Round to the nearest ten, then multiply by \\(5\\).",
    "options": [
      {
        "text": "an estimated total of \\(200\\) points",
        "correct": false,
        "feedback": "Chose an estimated total of \\(200\\) points. Dropped the minus from \\(−40\\) and multiplied, \\(40 × 5 = 200\\); a negative times a positive is negative, \\((−40) × 5 = −200\\).",
        "misconceptionId": "G6-ACROSS:d18-A"
      },
      {
        "text": "an estimated total of \\(−200\\) points",
        "correct": true,
        "feedback": "Correct. \\(−38\\) rounds to \\(−40\\), then \\((−40) × 5 = −200\\)."
      },
      {
        "text": "an estimated total of \\(−150\\) points",
        "correct": false,
        "feedback": "Chose an estimated total of \\(−150\\) points. Rounded \\(−38\\) to \\(−30\\), thinking the \\(8\\) rounds down for a negative, then multiplied, \\((−30) × 5 = −150\\); \\(−38\\) is nearer \\(−40\\), \\((−40) × 5 = −200\\).",
        "misconceptionId": "G6-ROUND:d18-C"
      },
      {
        "text": "an estimated total of \\(−190\\) points",
        "correct": false,
        "feedback": "Chose an estimated total of \\(−190\\) points. Multiplied \\(−38\\) by \\(5\\) without rounding, \\((−38) × 5 = −190\\); the question rounds to \\(−40\\) first, \\((−40) × 5 = −200\\).",
        "misconceptionId": "G6-ROUND:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:d18-A",
        "description": "Chose an estimated total of \\(200\\) points",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Dropped the minus from \\(−40\\) and multiplied, \\(40 × 5 = 200\\); a negative times a positive is negative, \\((−40) × 5 = −200\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-ROUND:d18-C",
        "description": "Chose an estimated total of \\(−150\\) points",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(−38\\) to \\(−30\\), thinking the \\(8\\) rounds down for a negative, then multiplied, \\((−30) × 5 = −150\\); \\(−38\\) is nearer \\(−40\\), \\((−40) × 5 = −200\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d18-D",
        "description": "Chose an estimated total of \\(−190\\) points",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(−38\\) by \\(5\\) without rounding, \\((−38) × 5 = −190\\); the question rounds to \\(−40\\) first, \\((−40) × 5 = −200\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Which of these can never be a negative number?",
    "options": [
      {
        "text": "the number of coins in a purse",
        "correct": true,
        "feedback": "Correct. A count of coins starts at \\(0\\) and cannot fall below it, but temperatures, heights and button numbers can all go below \\(0\\)."
      },
      {
        "text": "a height measured from sea level",
        "correct": false,
        "feedback": "Chose a height measured from sea level. Took sea level as the lowest place, but land below sea level has a negative height, such as \\(−5\\) m. Heights can be negative.",
        "misconceptionId": "G6-NEGATIVE:d19-B"
      },
      {
        "text": "the number on a lift button",
        "correct": false,
        "feedback": "Chose the number on a lift button. Treated the ground floor, \\(0\\), as the lowest button, but basement buttons are \\(−1\\); \\(−2\\) and below. Button numbers can be negative.",
        "misconceptionId": "G6-NEGATIVE:d19-C"
      },
      {
        "text": "the temperature of a freezer, in °C",
        "correct": false,
        "feedback": "Chose the temperature of a freezer, in °C. Thought temperatures stop at \\(0\\), but a freezer's reading goes below \\(0\\), such as \\(−18\\) °C. A temperature can be negative.",
        "misconceptionId": "G6-NEGATIVE:d19-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d19-B",
        "description": "Chose a height measured from sea level",
        "rootCause": "Negative Number Error (Temperature) — Took sea level as the lowest place, but land below sea level has a negative height, such as \\(−5\\) m.",
        "remediation": "Heights can be negative."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d19-C",
        "description": "Chose the number on a lift button",
        "rootCause": "Negative Number Error (Temperature) — Treated the ground floor, \\(0\\), as the lowest button, but basement buttons are \\(−1\\); \\(−2\\) and below.",
        "remediation": "Button numbers can be negative."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d19-D",
        "description": "Chose the temperature of a freezer, in °C",
        "rootCause": "Negative Number Error (Temperature) — Thought temperatures stop at \\(0\\), but a freezer's reading goes below \\(0\\), such as \\(−18\\) °C.",
        "remediation": "A temperature can be negative."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "Balance \\(−\\)₹\\(12\\). A \\((−\\)₹\\(7)\\) charge is cancelled, then ₹\\(3\\) is paid in. New balance?",
    "options": [
      {
        "text": "₹\\(22\\) in credit",
        "correct": false,
        "feedback": "Chose ₹\\(22\\) in credit. Read \\(−\\)₹\\(12\\) as ₹\\(12\\) in credit and added both changes: \\(12 + 7 + 3 = 22\\). The balance starts below zero: \\(−12 − (−7) + 3 = −2\\).",
        "misconceptionId": "G6-ACROSS:d20-A"
      },
      {
        "text": "₹\\(16\\) overdrawn",
        "correct": false,
        "feedback": "Chose ₹\\(16\\) overdrawn. Subtracted \\(7\\) as though cancelling added another charge, then added \\(3\\): \\(−12 − 7 + 3 = −16\\). Cancelling \\((−7)\\) removes it: \\(−12 − (−7) = −5\\).",
        "misconceptionId": "G6-SUBNEG:d20-B"
      },
      {
        "text": "₹\\(2\\) overdrawn",
        "correct": true,
        "feedback": "Correct. Cancelling the \\((−7)\\) charge is \\(−12 − (−7) = −5\\); paying in \\(3\\) gives \\(−5 + 3 = −2\\)."
      },
      {
        "text": "₹\\(5\\) overdrawn",
        "correct": false,
        "feedback": "Chose ₹\\(5\\) overdrawn. Cancelled the charge but left out the ₹\\(3\\) paid in: \\(−12 − (−7) = −5\\). The payment in adds \\(3\\) more: \\(−5 + 3 = −2\\).",
        "misconceptionId": "G6-SUBNEG:d20-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:d20-A",
        "description": "Chose ₹\\(22\\) in credit",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Read \\(−\\)₹\\(12\\) as ₹\\(12\\) in credit and added both changes: \\(12 + 7 + 3 = 22\\).",
        "remediation": "The balance starts below zero: \\(−12 − (−7) + 3 = −2\\)."
      },
      {
        "misconceptionId": "G6-SUBNEG:d20-B",
        "description": "Chose ₹\\(16\\) overdrawn",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Subtracted \\(7\\) as though cancelling added another charge, then added \\(3\\): \\(−12 − 7 + 3 = −16\\).",
        "remediation": "Cancelling \\((−7)\\) removes it: \\(−12 − (−7) = −5\\)."
      },
      {
        "misconceptionId": "G6-SUBNEG:d20-D",
        "description": "Chose ₹\\(5\\) overdrawn",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Cancelled the charge but left out the ₹\\(3\\) paid in: \\(−12 − (−7) = −5\\).",
        "remediation": "The payment in adds \\(3\\) more: \\(−5 + 3 = −2\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(2\\) from \\(−14\\). Which number is \\(9\\) steps right of \\(−14\\)?",
    "options": [
      {
        "text": "mark \\(−5\\)",
        "correct": false,
        "feedback": "Chose mark \\(−5\\). Added the step count to the start, \\((−14) + 9 = −5\\), but each step is \\(2\\), so \\(9\\) steps move \\(18\\).",
        "misconceptionId": "G6-MULTIPLES:d21-A"
      },
      {
        "text": "mark \\(−32\\)",
        "correct": false,
        "feedback": "Chose mark \\(−32\\). Moved left instead of right, \\((−14) − 18 = −32\\), but right is the positive direction.",
        "misconceptionId": "G6-NEGATIVE:d21-B"
      },
      {
        "text": "mark \\(2\\)",
        "correct": false,
        "feedback": "Chose mark \\(2\\). Counted the starting mark \\(−14\\) as the first step, so only eight steps of \\(2\\) were taken, \\((−14) + 16 = 2\\), but the first step lands on \\(−12\\).",
        "misconceptionId": "G6-ORIGIN:d21-C"
      },
      {
        "text": "mark \\(4\\)",
        "correct": true,
        "feedback": "Correct. Nine steps of \\(2\\) move \\(9 × 2 = 18\\) to the right, and \\((−14) + 18 = 4\\), so the mark is \\(4\\)."
      }
    ],
    "backward": "Counting on and back through zero, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:d21-A",
        "description": "Chose mark \\(−5\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the step count to the start, \\((−14) + 9 = −5\\), but each step is \\(2\\), so \\(9\\) steps move \\(18\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d21-B",
        "description": "Chose mark \\(−32\\)",
        "rootCause": "Negative Number Error (Temperature) — Moved left instead of right, \\((−14) − 18 = −32\\), but right is the positive direction.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-ORIGIN:d21-C",
        "description": "Chose mark \\(2\\)",
        "rootCause": "Count Through the Origin Miscounted — Counted the starting mark \\(−14\\) as the first step, so only eight steps of \\(2\\) were taken, \\((−14) + 16 = 2\\), but the first step lands on \\(−12\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "A diver's depth changes \\(−9\\) metres each minute, \\(−72\\) metres in all. How many minutes?",
    "options": [
      {
        "text": "\\(81\\) minutes",
        "correct": false,
        "feedback": "Chose \\(81\\) minutes. Added the magnitudes, \\(72 + 9 = 81\\), instead of dividing. \\((−72) ÷ (−9) = 8\\).",
        "misconceptionId": "G6-OPSWAP:d22-A"
      },
      {
        "text": "\\(−8\\) minutes",
        "correct": false,
        "feedback": "Chose \\(−8\\) minutes. Divided the magnitudes and kept a minus, as if two negatives made a negative. Two negative numbers make a positive quotient: \\((−72) ÷ (−9) = 8\\).",
        "misconceptionId": "G6-SIGNRULE:d22-B"
      },
      {
        "text": "\\(8\\) minutes",
        "correct": true,
        "feedback": "Correct. The minutes are the total change divided by the change each minute: both are negative, so the quotient is positive: \\((−72) ÷ (−9) = 8\\)."
      },
      {
        "text": "\\(648\\) minutes",
        "correct": false,
        "feedback": "Chose \\(648\\) minutes. Multiplied the magnitudes, \\(72 × 9 = 648\\), instead of dividing. \\((−72) ÷ (−9) = 8\\).",
        "misconceptionId": "G6-OPSWAP:d22-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d22-A",
        "description": "Chose \\(81\\) minutes",
        "rootCause": "Wrong Operation Substituted — Added the magnitudes, \\(72 + 9 = 81\\), instead of dividing.",
        "remediation": "\\((−72) ÷ (−9) = 8\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d22-B",
        "description": "Chose \\(−8\\) minutes",
        "rootCause": "Sign Rule for Products and Quotients Confused — Divided the magnitudes and kept a minus, as if two negatives made a negative.",
        "remediation": "Two negative numbers make a positive quotient: \\((−72) ÷ (−9) = 8\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d22-D",
        "description": "Chose \\(648\\) minutes",
        "rootCause": "Wrong Operation Substituted — Multiplied the magnitudes, \\(72 × 9 = 648\\), instead of dividing.",
        "remediation": "\\((−72) ÷ (−9) = 8\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Arrange from coldest to warmest: \\(−11\\); \\(5\\); \\(−2\\); \\(−8\\); \\(0\\).",
    "options": [
      {
        "text": "\\(−11\\); \\(−8\\); \\(−2\\); \\(0\\); \\(5\\)",
        "correct": true,
        "feedback": "Correct. The coldest is furthest left: \\(−11 &lt; −8 &lt; −2 &lt; 0 &lt; 5\\)."
      },
      {
        "text": "\\(0\\); \\(−2\\); \\(5\\); \\(−8\\); \\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(0\\); \\(−2\\); \\(5\\); \\(−8\\); \\(−11\\). Ordered the numbers by size with the signs ignored, \\(0\\), \\(2\\), \\(5\\), \\(8\\), \\(11\\). A minus sign puts a number to the left of \\(0\\), so \\(−2\\) is less than \\(0\\) and \\(5\\).",
        "misconceptionId": "G6-SIGN:d23-B"
      },
      {
        "text": "\\(5\\); \\(0\\); \\(−2\\); \\(−8\\); \\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(5\\); \\(0\\); \\(−2\\); \\(−8\\); \\(−11\\). Listed the temperatures from warmest to coldest, which is the wrong direction. Coldest first starts at the least number, \\(−11\\), and ends at \\(5\\).",
        "misconceptionId": "G6-NEGATIVE:d23-C"
      },
      {
        "text": "\\(0\\); \\(−11\\); \\(−8\\); \\(−2\\); \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(0\\); \\(−11\\); \\(−8\\); \\(−2\\); \\(5\\). Put \\(0\\) first as the least number and then sorted the rest. Zero lies to the right of every negative number, so it comes after \\(−2\\).",
        "misconceptionId": "G6-COMPARE:d23-D"
      }
    ],
    "backward": "Ordering and comparing negative integers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d23-B",
        "description": "Chose \\(0\\); \\(−2\\); \\(5\\); \\(−8\\); \\(−11\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ordered the numbers by size with the signs ignored, \\(0\\), \\(2\\), \\(5\\), \\(8\\), \\(11\\).",
        "remediation": "A minus sign puts a number to the left of \\(0\\), so \\(−2\\) is less than \\(0\\) and \\(5\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d23-C",
        "description": "Chose \\(5\\); \\(0\\); \\(−2\\); \\(−8\\); \\(−11\\)",
        "rootCause": "Negative Number Error (Temperature) — Listed the temperatures from warmest to coldest, which is the wrong direction.",
        "remediation": "Coldest first starts at the least number, \\(−11\\), and ends at \\(5\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d23-D",
        "description": "Chose \\(0\\); \\(−11\\); \\(−8\\); \\(−2\\); \\(5\\)",
        "rootCause": "Values Not Actually Compared — Put \\(0\\) first as the least number and then sorted the rest.",
        "remediation": "Zero lies to the right of every negative number, so it comes after \\(−2\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Each right answer scores \\(4\\), each wrong \\(−3\\). Getting \\(5\\) right, \\(9\\) wrong scores?",
    "options": [
      {
        "text": "\\(7\\) points in the scoring",
        "correct": false,
        "feedback": "Chose \\(7\\) points in the scoring. Found \\(5 × 4 = 20\\) and \\(9 × 3 = 27\\), then took \\(27 − 20 = 7\\), subtracting the sizes and dropping the sign; the wrong answers outweigh, \\(20 + (−27) = −7\\).",
        "misconceptionId": "G6-ACROSS:d24-A"
      },
      {
        "text": "\\(−7\\) points in the scoring",
        "correct": true,
        "feedback": "Correct. \\(5 × 4 = 20\\) and \\(9 × (−3) = −27\\), then \\(20 + (−27) = −7\\) points."
      },
      {
        "text": "\\(47\\) points in the scoring",
        "correct": false,
        "feedback": "Chose \\(47\\) points in the scoring. Treated the wrong answers as gaining points, adding \\(20 + 27 = 47\\); each wrong answer scores \\(−3\\), so \\(9 × (−3) = −27\\).",
        "misconceptionId": "G6-OTHER:d24-C"
      },
      {
        "text": "\\(−27\\) points in the scoring",
        "correct": false,
        "feedback": "Chose \\(−27\\) points in the scoring. Multiplied the wrong answers only, \\(9 × (−3) = −27\\), and left out the right answers' \\(5 × 4 = 20\\); both count, \\(20 + (−27) = −7\\).",
        "misconceptionId": "G6-INCOMPLETE:d24-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:d24-A",
        "description": "Chose \\(7\\) points in the scoring",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Found \\(5 × 4 = 20\\) and \\(9 × 3 = 27\\), then took \\(27 − 20 = 7\\), subtracting the sizes and dropping the sign; the wrong answers outweigh, \\(20 + (−27) = −7\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-OTHER:d24-C",
        "description": "Chose \\(47\\) points in the scoring",
        "rootCause": "Not Yet Grouped (Grade 6) — Treated the wrong answers as gaining points, adding \\(20 + 27 = 47\\); each wrong answer scores \\(−3\\), so \\(9 × (−3) = −27\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d24-D",
        "description": "Chose \\(−27\\) points in the scoring",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the wrong answers only, \\(9 × (−3) = −27\\), and left out the right answers' \\(5 × 4 = 20\\); both count, \\(20 + (−27) = −7\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Which quantity has \\(0\\) as the least value it can take?",
    "options": [
      {
        "text": "a bucket's level measured from the rim",
        "correct": false,
        "feedback": "Chose a bucket's level measured from the rim. Treated the rim as the lowest point, but a bucket hangs below it at \\(−2\\) m or lower. A level from the rim can be negative.",
        "misconceptionId": "G6-NEGATIVE:r1-A"
      },
      {
        "text": "the number of steps climbed on a staircase",
        "correct": true,
        "feedback": "Correct. Steps climbed are counted from \\(0\\) and cannot be fewer than none, but a level, a balance and a temperature can all fall below \\(0\\)."
      },
      {
        "text": "the temperature on a winter night, in °C",
        "correct": false,
        "feedback": "Chose the temperature on a winter night, in °C. Assumed a temperature cannot drop under \\(0\\), though winter nights reach \\(−3\\) °C or lower. A temperature can be negative.",
        "misconceptionId": "G6-NEGATIVE:r1-C"
      },
      {
        "text": "a balance in a bank account",
        "correct": false,
        "feedback": "Chose a balance in a bank account. Assumed an account cannot hold less than nothing, but a debt makes a balance negative, such as \\(−\\)₹\\(50\\).",
        "misconceptionId": "G6-NEGATIVE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling which quantities can be negative.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:r1-A",
        "description": "Chose a bucket's level measured from the rim",
        "rootCause": "Negative Number Error (Temperature) — Treated the rim as the lowest point, but a bucket hangs below it at \\(−2\\) m or lower.",
        "remediation": "A level from the rim can be negative."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r1-C",
        "description": "Chose the temperature on a winter night, in °C",
        "rootCause": "Negative Number Error (Temperature) — Assumed a temperature cannot drop under \\(0\\), though winter nights reach \\(−3\\) °C or lower.",
        "remediation": "A temperature can be negative."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r1-D",
        "description": "Chose a balance in a bank account",
        "rootCause": "Negative Number Error (Temperature) — Assumed an account cannot hold less than nothing, but a debt makes a balance negative, such as \\(−\\)₹\\(50\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "A thermometer shows \\(−9\\) °C. Subtract \\((−3)\\), then subtract \\(2\\). New reading?",
    "options": [
      {
        "text": "\\(14\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(14\\) degrees below zero. Took \\(3\\) and \\(2\\) away from \\(−9\\), reading subtract \\((−3)\\) as taking \\(3\\) away: \\(−9 − 3 − 2 = −14\\). Subtracting \\((−3)\\) adds \\(3\\): \\(−9 − (−3) = −6\\).",
        "misconceptionId": "G6-NEGATIVE:r2-A"
      },
      {
        "text": "\\(4\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(4\\) degrees below zero. Did the first step correctly, \\(−9 − (−3) = −6\\), then added \\(2\\) instead of subtracting it: \\(−6 + 2 = −4\\). The second step takes \\(2\\) away: \\(−6 − 2 = −8\\).",
        "misconceptionId": "G6-ORIGIN:r2-B"
      },
      {
        "text": "\\(11\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(11\\) degrees below zero. Subtracted only the \\(2\\) and left out the \\((−3)\\) step: \\(−9 − 2 = −11\\). The first step gives \\(−9 − (−3) = −6\\), then \\(−6 − 2 = −8\\).",
        "misconceptionId": "G6-STEPCOUNT:r2-C"
      },
      {
        "text": "\\(8\\) degrees below zero",
        "correct": true,
        "feedback": "Correct. Subtracting \\((−3)\\) adds \\(3\\): \\(−9 − (−3) = −6\\), then \\(−6 − 2 = −8\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting a negative amount from a balance.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:r2-A",
        "description": "Chose \\(14\\) degrees below zero",
        "rootCause": "Negative Number Error (Temperature) — Took \\(3\\) and \\(2\\) away from \\(−9\\), reading subtract \\((−3)\\) as taking \\(3\\) away: \\(−9 − 3 − 2 = −14\\).",
        "remediation": "Subtracting \\((−3)\\) adds \\(3\\): \\(−9 − (−3) = −6\\)."
      },
      {
        "misconceptionId": "G6-ORIGIN:r2-B",
        "description": "Chose \\(4\\) degrees below zero",
        "rootCause": "Count Through the Origin Miscounted — Did the first step correctly, \\(−9 − (−3) = −6\\), then added \\(2\\) instead of subtracting it: \\(−6 + 2 = −4\\).",
        "remediation": "The second step takes \\(2\\) away: \\(−6 − 2 = −8\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r2-C",
        "description": "Chose \\(11\\) degrees below zero",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted only the \\(2\\) and left out the \\((−3)\\) step: \\(−9 − 2 = −11\\).",
        "remediation": "The first step gives \\(−9 − (−3) = −6\\), then \\(−6 − 2 = −8\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(3\\) m from \\(−18\\) m. Which reading is \\(8\\) steps up?",
    "options": [
      {
        "text": "\\(−10\\) m",
        "correct": false,
        "feedback": "Chose \\(−10\\) m. Added the step count to the start, \\((−18) + 8 = −10\\), but each step is \\(3\\) m, so \\(8\\) steps move \\(24\\) m.",
        "misconceptionId": "G6-MULTIPLES:r3-A"
      },
      {
        "text": "\\(−6\\) m",
        "correct": false,
        "feedback": "Chose \\(−6\\) m. Subtracted the \\(18\\) from the \\(24\\) moved, \\(24 − 18 = 6\\), but then gave it the minus sign of the start, though the mark ends above \\(0\\) m.",
        "misconceptionId": "G6-SIGNRULE:r3-B"
      },
      {
        "text": "\\(6\\) m",
        "correct": true,
        "feedback": "Correct. Eight steps of \\(3\\) m move up \\(8 × 3 = 24\\) m, and \\((−18) + 24 = 6\\), so the reading is \\(6\\) m."
      },
      {
        "text": "\\(42\\) m",
        "correct": false,
        "feedback": "Chose \\(42\\) m. Added the two sizes without their signs, \\(18 + 24 = 42\\), but the start is below \\(0\\) m, so the \\(24\\) m climb first cancels \\(18\\) m.",
        "misconceptionId": "G6-SUBNEG:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a mark a number of steps from a labelled mark.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:r3-A",
        "description": "Chose \\(−10\\) m",
        "rootCause": "Multiple Missed When Counting in a Table — Added the step count to the start, \\((−18) + 8 = −10\\), but each step is \\(3\\) m, so \\(8\\) steps move \\(24\\) m.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r3-B",
        "description": "Chose \\(−6\\) m",
        "rootCause": "Sign Rule for Products and Quotients Confused — Subtracted the \\(18\\) from the \\(24\\) moved, \\(24 − 18 = 6\\), but then gave it the minus sign of the start, though the mark ends above \\(0\\) m.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-SUBNEG:r3-D",
        "description": "Chose \\(42\\) m",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Added the two sizes without their signs, \\(18 + 24 = 42\\), but the start is below \\(0\\) m, so the \\(24\\) m climb first cancels \\(18\\) m.",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Money falls ₹\\(18\\) a day. It is down ₹\\(90\\). How many days?",
    "options": [
      {
        "text": "\\(5\\) days",
        "correct": true,
        "feedback": "Correct. A fall is negative: the days are the total change divided by the change each day, both negative, so the quotient is positive: \\((−90) ÷ (−18) = 5\\)."
      },
      {
        "text": "\\(72\\) days",
        "correct": false,
        "feedback": "Chose \\(72\\) days. Subtracted the daily fall from the total, \\(90 − 18 = 72\\), instead of dividing. \\((−90) ÷ (−18) = 5\\).",
        "misconceptionId": "G6-OPSWAP:r4-B"
      },
      {
        "text": "\\(−5\\) days",
        "correct": false,
        "feedback": "Chose \\(−5\\) days. Divided the magnitudes and kept a minus, as if two negatives made a negative. Two negative numbers make a positive quotient: \\((−90) ÷ (−18) = 5\\).",
        "misconceptionId": "G6-SIGNRULE:r4-C"
      },
      {
        "text": "\\(18\\) days",
        "correct": false,
        "feedback": "Chose \\(18\\) days. Handed back the daily fall instead of dividing the total by it. The days are \\((−90) ÷ (−18) = 5\\).",
        "misconceptionId": "G6-OPSWAP:r4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r4-B",
        "description": "Chose \\(72\\) days",
        "rootCause": "Wrong Operation Substituted — Subtracted the daily fall from the total, \\(90 − 18 = 72\\), instead of dividing.",
        "remediation": "\\((−90) ÷ (−18) = 5\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r4-C",
        "description": "Chose \\(−5\\) days",
        "rootCause": "Sign Rule for Products and Quotients Confused — Divided the magnitudes and kept a minus, as if two negatives made a negative.",
        "remediation": "Two negative numbers make a positive quotient: \\((−90) ÷ (−18) = 5\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r4-D",
        "description": "Chose \\(18\\) days",
        "rootCause": "Wrong Operation Substituted — Handed back the daily fall instead of dividing the total by it.",
        "remediation": "The days are \\((−90) ÷ (−18) = 5\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Divers' positions in metres, deepest first: \\(−5\\); \\(3\\); \\(−14\\); \\(−9\\); \\(0\\).",
    "options": [
      {
        "text": "\\(3\\); \\(0\\); \\(−5\\); \\(−9\\); \\(−14\\)",
        "correct": false,
        "feedback": "Chose \\(3\\); \\(0\\); \\(−5\\); \\(−9\\); \\(−14\\). Listed the positions from highest to deepest, which is the wrong direction. Deepest first starts at the least number, \\(−14\\), and ends at \\(3\\).",
        "misconceptionId": "G6-COMPARE:r5-A"
      },
      {
        "text": "\\(−14\\); \\(−9\\); \\(−5\\); \\(0\\); \\(3\\)",
        "correct": true,
        "feedback": "Correct. Deepest is furthest left: \\(−14 &lt; −9 &lt; −5 &lt; 0 &lt; 3\\)."
      },
      {
        "text": "\\(−14\\); \\(−9\\); \\(−5\\); \\(3\\); \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(−14\\); \\(−9\\); \\(−5\\); \\(3\\); \\(0\\). Placed \\(0\\) last as if it meant nothing there, after the positive number. Zero lies to the left of \\(3\\), so \\(0\\) comes before \\(3\\).",
        "misconceptionId": "G6-NEGATIVE:r5-C"
      },
      {
        "text": "\\(0\\); \\(3\\); \\(−14\\); \\(−5\\); \\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(0\\); \\(3\\); \\(−14\\); \\(−5\\); \\(−9\\). Ordered the numbers by their last digits, \\(0\\), \\(3\\), \\(4\\), \\(5\\), \\(9\\), and ignored tens and signs. The whole number and sign decide: \\(−14\\) lies to the left of \\(−5\\).",
        "misconceptionId": "G6-SIGN:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering five integers from least to greatest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r5-A",
        "description": "Chose \\(3\\); \\(0\\); \\(−5\\); \\(−9\\); \\(−14\\)",
        "rootCause": "Values Not Actually Compared — Listed the positions from highest to deepest, which is the wrong direction.",
        "remediation": "Deepest first starts at the least number, \\(−14\\), and ends at \\(3\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r5-C",
        "description": "Chose \\(−14\\); \\(−9\\); \\(−5\\); \\(3\\); \\(0\\)",
        "rootCause": "Negative Number Error (Temperature) — Placed \\(0\\) last as if it meant nothing there, after the positive number.",
        "remediation": "Zero lies to the left of \\(3\\), so \\(0\\) comes before \\(3\\)."
      },
      {
        "misconceptionId": "G6-SIGN:r5-D",
        "description": "Chose \\(0\\); \\(3\\); \\(−14\\); \\(−5\\); \\(−9\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ordered the numbers by their last digits, \\(0\\), \\(3\\), \\(4\\), \\(5\\), \\(9\\), and ignored tens and signs.",
        "remediation": "The whole number and sign decide: \\(−14\\) lies to the left of \\(−5\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Sales earn ₹\\(6\\) each, returns cost ₹\\(5\\) each. \\(6\\) sales, \\(8\\) returns: net?",
    "options": [
      {
        "text": "a net loss of ₹\\(4\\)",
        "correct": true,
        "feedback": "Correct. Sales earn \\(6 × 6 = 36\\) and returns cost \\(8 × 5 = 40\\), so \\(36 − 40 = −4\\): a net loss of ₹\\(4\\)."
      },
      {
        "text": "a net gain of ₹\\(4\\)",
        "correct": false,
        "feedback": "Chose a net gain of ₹\\(4\\). Found \\(6 × 6 = 36\\) and \\(8 × 5 = 40\\), then took \\(40 − 36 = 4\\) and wrote it as a gain; the returns cost more than the sales earn, \\(36 − 40 = −4\\).",
        "misconceptionId": "G6-OTHER:r6-B"
      },
      {
        "text": "a net loss of ₹\\(76\\)",
        "correct": false,
        "feedback": "Chose a net loss of ₹\\(76\\). Added the two amounts, \\(36 + 40 = 76\\), treating the sales as a cost as well; the sales earn money, \\(36 − 40 = −4\\).",
        "misconceptionId": "G6-OTHER:r6-C"
      },
      {
        "text": "a net loss of ₹\\(2\\)",
        "correct": false,
        "feedback": "Chose a net loss of ₹\\(2\\). Took the difference of the counts, \\(8 − 6 = 2\\), and ignored the ₹\\(6\\) and ₹\\(5\\); each count is multiplied by its amount, \\(36 − 40 = −4\\).",
        "misconceptionId": "G6-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for scoring right and wrong answers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r6-B",
        "description": "Chose a net gain of ₹\\(4\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Found \\(6 × 6 = 36\\) and \\(8 × 5 = 40\\), then took \\(40 − 36 = 4\\) and wrote it as a gain; the returns cost more than the sales earn, \\(36 − 40 = −4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:r6-C",
        "description": "Chose a net loss of ₹\\(76\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the two amounts, \\(36 + 40 = 76\\), treating the sales as a cost as well; the sales earn money, \\(36 − 40 = −4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r6-D",
        "description": "Chose a net loss of ₹\\(2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the difference of the counts, \\(8 − 6 = 2\\), and ignored the ₹\\(6\\) and ₹\\(5\\); each count is multiplied by its amount, \\(36 − 40 = −4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "On a lift panel, which floor is marked \\(0\\)?",
    "options": [
      {
        "text": "the lowest floor of the building",
        "correct": false,
        "feedback": "Chose the lowest floor of the building. Took \\(0\\) as the smallest number on the panel, though basement buttons such as \\(−1\\) and \\(−2\\) are lower. Zero marks the ground floor.",
        "misconceptionId": "G6-NUMLINE:r7-A"
      },
      {
        "text": "both above and below ground at once",
        "correct": false,
        "feedback": "Chose both above and below ground at once. Treated \\(0\\) as belonging to both sides of the panel, but zero is neither above nor below. The button marked \\(0\\) is the ground floor itself.",
        "misconceptionId": "G6-REARRANGE:r7-B"
      },
      {
        "text": "the first floor below ground",
        "correct": false,
        "feedback": "Chose the first floor below ground. Read \\(0\\) as the first negative button, though that is \\(−1\\). Zero is the ground floor itself.",
        "misconceptionId": "G6-NEGATIVE:r7-C"
      },
      {
        "text": "the ground floor",
        "correct": true,
        "feedback": "Correct. The panel counts up from \\(0\\) and down from \\(0\\), so \\(0\\) is the ground floor itself."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading what \\(0\\) means on a height scale.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NUMLINE:r7-A",
        "description": "Chose the lowest floor of the building",
        "rootCause": "Number Line Reading Error — Took \\(0\\) as the smallest number on the panel, though basement buttons such as \\(−1\\) and \\(−2\\) are lower.",
        "remediation": "Zero marks the ground floor."
      },
      {
        "misconceptionId": "G6-REARRANGE:r7-B",
        "description": "Chose both above and below ground at once",
        "rootCause": "Inverse Operations Applied in Wrong Order — Treated \\(0\\) as belonging to both sides of the panel, but zero is neither above nor below.",
        "remediation": "The button marked \\(0\\) is the ground floor itself."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r7-C",
        "description": "Chose the first floor below ground",
        "rootCause": "Negative Number Error (Temperature) — Read \\(0\\) as the first negative button, though that is \\(−1\\).",
        "remediation": "Zero is the ground floor itself."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "A pond is at \\(4\\) °C. Add \\((−10)\\) degrees. What is the new reading?",
    "options": [
      {
        "text": "\\(10\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(10\\) degrees below zero. Added \\((−10)\\) to \\(0\\) instead of to \\(4\\): \\(0 + (−10) = −10\\). The pond starts at \\(4\\): \\(4 + (−10) = −6\\).",
        "misconceptionId": "G6-WRONGOP:r8-A"
      },
      {
        "text": "\\(7\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(7\\) degrees below zero. Counted down \\(10\\) from \\(4\\) and skipped zero: \\(3\\), \\(2\\), \\(1\\), \\(−1\\), \\(−2\\), \\(−3\\), \\(−4\\), \\(−5\\), \\(−6\\), \\(−7\\). Zero is a step of its own: \\(3\\), \\(2\\), \\(1\\), \\(0\\), \\(−1\\), \\(−2\\), \\(−3\\), \\(−4\\), \\(−5\\), \\(−6\\) ends at \\(−6\\).",
        "misconceptionId": "G6-ORIGIN:r8-B"
      },
      {
        "text": "\\(6\\) degrees below zero",
        "correct": true,
        "feedback": "Correct. Going down \\(10\\) from \\(4\\) passes \\(0\\) after \\(4\\) steps, then \\(6\\) more: \\(4 + (−10) = −6\\)."
      },
      {
        "text": "\\(6\\) degrees above zero",
        "correct": false,
        "feedback": "Chose \\(6\\) degrees above zero. Took \\(4\\) from \\(10\\) and dropped the minus sign: \\(10 − 4 = 6\\). The \\(10\\) is the larger part and it is negative: \\(4 + (−10) = −6\\).",
        "misconceptionId": "G6-SIGNRULE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding a negative number to a score.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r8-A",
        "description": "Chose \\(10\\) degrees below zero",
        "rootCause": "Wrong Operation Substituted — Added \\((−10)\\) to \\(0\\) instead of to \\(4\\): \\(0 + (−10) = −10\\).",
        "remediation": "The pond starts at \\(4\\): \\(4 + (−10) = −6\\)."
      },
      {
        "misconceptionId": "G6-ORIGIN:r8-B",
        "description": "Chose \\(7\\) degrees below zero",
        "rootCause": "Count Through the Origin Miscounted — Counted down \\(10\\) from \\(4\\) and skipped zero: \\(3\\), \\(2\\), \\(1\\), \\(−1\\), \\(−2\\), \\(−3\\), \\(−4\\), \\(−5\\), \\(−6\\), \\(−7\\).",
        "remediation": "Zero is a step of its own: \\(3\\), \\(2\\), \\(1\\), \\(0\\), \\(−1\\), \\(−2\\), \\(−3\\), \\(−4\\), \\(−5\\), \\(−6\\) ends at \\(−6\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r8-D",
        "description": "Chose \\(6\\) degrees above zero",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took \\(4\\) from \\(10\\) and dropped the minus sign: \\(10 − 4 = 6\\).",
        "remediation": "The \\(10\\) is the larger part and it is negative: \\(4 + (−10) = −6\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Lift display counts back in 2s: \\(7\\); \\(5\\); \\(3\\); \\(1\\). Next floor?",
    "options": [
      {
        "text": "floor \\(−2\\)",
        "correct": false,
        "feedback": "Chose floor \\(−2\\). Started the last step from floor \\(0\\) instead of floor \\(1\\), \\(0 − 2 = −2\\), but the step begins at \\(1\\), so it ends at \\(−1\\).",
        "misconceptionId": "G6-STEPCOUNT:r9-A"
      },
      {
        "text": "floor \\(−3\\)",
        "correct": false,
        "feedback": "Chose floor \\(−3\\). Added the \\(1\\) and the \\(2\\) and put a minus in front, \\(1 + 2 = 3\\), but the step is \\(2\\) down from \\(1\\), which is \\(−1\\).",
        "misconceptionId": "G6-STEPCOUNT:r9-B"
      },
      {
        "text": "floor \\(1\\)",
        "correct": false,
        "feedback": "Chose floor \\(1\\). Took \\(1\\) from \\(2\\) and dropped the sign, \\(2 − 1 = 1\\), but two steps down from \\(1\\) pass zero and end below it.",
        "misconceptionId": "G6-ACROSS:r9-C"
      },
      {
        "text": "floor \\(−1\\)",
        "correct": true,
        "feedback": "Correct. Counting back \\(2\\) from \\(1\\) goes \\(0\\), \\(−1\\), so the next floor is \\(−1\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting back through zero in equal steps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:r9-A",
        "description": "Chose floor \\(−2\\)",
        "rootCause": "Counting Pattern Step Misapplied — Started the last step from floor \\(0\\) instead of floor \\(1\\), \\(0 − 2 = −2\\), but the step begins at \\(1\\), so it ends at \\(−1\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r9-B",
        "description": "Chose floor \\(−3\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the \\(1\\) and the \\(2\\) and put a minus in front, \\(1 + 2 = 3\\), but the step is \\(2\\) down from \\(1\\), which is \\(−1\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-ACROSS:r9-C",
        "description": "Chose floor \\(1\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Took \\(1\\) from \\(2\\) and dropped the sign, \\(2 − 1 = 1\\), but two steps down from \\(1\\) pass zero and end below it.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Which quotient is a gain in score?",
    "options": [
      {
        "text": "\\((−35) ÷ 7\\)",
        "correct": false,
        "feedback": "Chose \\((−35) ÷ 7\\). Read the two different signs as cancelling to a plus. Different signs make a negative quotient, a loss: \\((−35) ÷ 7 = −5\\).",
        "misconceptionId": "G6-SUBNEG:r10-A"
      },
      {
        "text": "\\(54 ÷ (−6)\\)",
        "correct": false,
        "feedback": "Chose \\(54 ÷ (−6)\\). Took the sign of the larger number, \\(54\\), for the whole quotient. One negative number makes the quotient negative, a loss: \\(54 ÷ (−6) = −9\\).",
        "misconceptionId": "G6-REMAINDER:r10-B"
      },
      {
        "text": "\\((−45) ÷ (−9)\\)",
        "correct": true,
        "feedback": "Correct. Both numbers are negative, so the quotient is positive, a gain: \\((−45) ÷ (−9) = 5\\)."
      },
      {
        "text": "\\(0 ÷ (−4)\\)",
        "correct": false,
        "feedback": "Chose \\(0 ÷ (−4)\\). Counted a change of \\(0\\) as a gain. Zero is neither a gain nor a loss, and \\(0 ÷ (−4) = 0\\).",
        "misconceptionId": "G6-COUNT:r10-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SUBNEG:r10-A",
        "description": "Chose \\((−35) ÷ 7\\)",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Read the two different signs as cancelling to a plus.",
        "remediation": "Different signs make a negative quotient, a loss: \\((−35) ÷ 7 = −5\\)."
      },
      {
        "misconceptionId": "G6-REMAINDER:r10-B",
        "description": "Chose \\(54 ÷ (−6)\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Took the sign of the larger number, \\(54\\), for the whole quotient.",
        "remediation": "One negative number makes the quotient negative, a loss: \\(54 ÷ (−6) = −9\\)."
      },
      {
        "misconceptionId": "G6-COUNT:r10-D",
        "description": "Chose \\(0 ÷ (−4)\\)",
        "rootCause": "Counting Off-By-One — Counted a change of \\(0\\) as a gain.",
        "remediation": "Zero is neither a gain nor a loss, and \\(0 ÷ (−4) = 0\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Which temperature lies between \\(−15\\) °C and \\(−8\\) °C?",
    "options": [
      {
        "text": "Kufri, \\(−5\\) °C",
        "correct": false,
        "feedback": "Chose Kufri, \\(−5\\) °C. Judged \\(−15\\) to be the greater end because \\(15\\) is the larger digit, then chose a value beyond the other end. A temperature between must be less than \\(−8\\), and \\(−5\\) lies to the right of \\(−8\\).",
        "misconceptionId": "G6-NUMLINE:r11-A"
      },
      {
        "text": "Shimla, \\(−11\\) °C",
        "correct": true,
        "feedback": "Correct. It must lie right of \\(−15\\) and left of \\(−8\\), and \\(−11\\) does, as \\(−15 &lt; −11 &lt; −8\\)."
      },
      {
        "text": "Dras, \\(−8\\) °C",
        "correct": false,
        "feedback": "Chose Dras, \\(−8\\) °C. Used an end value as the answer. An end is not between: the temperature must be greater than \\(−15\\) and less than \\(−8\\).",
        "misconceptionId": "G6-NEGATIVE:r11-C"
      },
      {
        "text": "Leh, \\(−20\\) °C",
        "correct": false,
        "feedback": "Chose Leh, \\(−20\\) °C. Went on past \\(−15\\) away from zero, treating between as beyond. The number \\(−20\\) lies to the left of \\(−15\\), outside the pair.",
        "misconceptionId": "G6-ORDER:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an integer between two others.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NUMLINE:r11-A",
        "description": "Chose Kufri, \\(−5\\) °C",
        "rootCause": "Number Line Reading Error — Judged \\(−15\\) to be the greater end because \\(15\\) is the larger digit, then chose a value beyond the other end.",
        "remediation": "A temperature between must be less than \\(−8\\), and \\(−5\\) lies to the right of \\(−8\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r11-C",
        "description": "Chose Dras, \\(−8\\) °C",
        "rootCause": "Negative Number Error (Temperature) — Used an end value as the answer.",
        "remediation": "An end is not between: the temperature must be greater than \\(−15\\) and less than \\(−8\\)."
      },
      {
        "misconceptionId": "G6-ORDER:r11-D",
        "description": "Chose Leh, \\(−20\\) °C",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Went on past \\(−15\\) away from zero, treating between as beyond.",
        "remediation": "The number \\(−20\\) lies to the left of \\(−15\\), outside the pair."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "A balance changes by \\(−\\)₹\\(27\\) daily. Round to tens: estimate the change over \\(6\\) days.",
    "options": [
      {
        "text": "an estimated change of \\(−\\)₹\\(180\\)",
        "correct": true,
        "feedback": "Correct. \\(−27\\) rounds to \\(−30\\), then \\((−30) × 6 = −180\\)."
      },
      {
        "text": "an estimated change of \\(−\\)₹\\(33\\)",
        "correct": false,
        "feedback": "Chose an estimated change of \\(−\\)₹\\(33\\). Added the \\(27\\) and the \\(6\\) instead of multiplying, \\((−27) + (−6) = −33\\); the change happens on each of \\(6\\) days, so multiply, \\((−30) × 6 = −180\\).",
        "misconceptionId": "G6-OPSWAP:r12-B"
      },
      {
        "text": "an estimated change of \\(−\\)₹\\(162\\)",
        "correct": false,
        "feedback": "Chose an estimated change of \\(−\\)₹\\(162\\). Multiplied \\(−27\\) by \\(6\\) without rounding, \\((−27) × 6 = −162\\); the question rounds to \\(−30\\) first, \\((−30) × 6 = −180\\).",
        "misconceptionId": "G6-ROUND:r12-C"
      },
      {
        "text": "an estimated change of \\(−\\)₹\\(120\\)",
        "correct": false,
        "feedback": "Chose an estimated change of \\(−\\)₹\\(120\\). Rounded \\(27\\) down to \\(20\\) by cutting off the \\(7\\), then multiplied, \\((−20) × 6 = −120\\); \\(27\\) is nearer \\(30\\), \\((−30) × 6 = −180\\).",
        "misconceptionId": "G6-ROUND:r12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r12-B",
        "description": "Chose an estimated change of \\(−\\)₹\\(33\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(27\\) and the \\(6\\) instead of multiplying, \\((−27) + (−6) = −33\\); the change happens on each of \\(6\\) days, so multiply, \\((−30) × 6 = −180\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-ROUND:r12-C",
        "description": "Chose an estimated change of \\(−\\)₹\\(162\\)",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(−27\\) by \\(6\\) without rounding, \\((−27) × 6 = −162\\); the question rounds to \\(−30\\) first, \\((−30) × 6 = −180\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:r12-D",
        "description": "Chose an estimated change of \\(−\\)₹\\(120\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(27\\) down to \\(20\\) by cutting off the \\(7\\), then multiplied, \\((−20) × 6 = −120\\); \\(27\\) is nearer \\(30\\), \\((−30) × 6 = −180\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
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
  title: "Integers — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Where negative numbers come from, integers on the number line, comparing and ordering, adding and subtracting, multiplying and dividing, and mixed multi-step integer problems — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with numbers that reach below zero and questions that take two steps. It is untimed. Write your working on paper before you choose. A negative number is written with a minus sign in front of it, like −5, and when it sits inside a calculation it is put in brackets, like 7 + (−4).</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
