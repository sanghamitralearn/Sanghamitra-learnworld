// Integers — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-integers-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch2IntegersL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-2-integers";
const CHAPTER_NAME = "Integers";
const LEVEL = 1;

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
    "question": "A number below zero is written with which sign in front?",
    "options": [
      {
        "text": "a plus sign",
        "correct": false,
        "feedback": "Chose a plus sign. Used the sign that goes with numbers above zero, which lie on the other side of zero. A number below zero takes a minus sign.",
        "misconceptionId": "G6-ACROSS:w1-A"
      },
      {
        "text": "an equals sign",
        "correct": false,
        "feedback": "Chose an equals sign. Picked the sign that means 'the same as', which says nothing about being below zero. A number below zero takes a minus sign.",
        "misconceptionId": "G6-ACROSS:w1-B"
      },
      {
        "text": "a minus sign",
        "correct": true,
        "feedback": "Correct. Numbers above zero are written without a sign or with a plus; a number below zero has a minus sign in front, such as \\(−4\\)."
      },
      {
        "text": "no sign at all",
        "correct": false,
        "feedback": "Chose no sign at all. Wrote the bare number as in counting, so \\(4\\) below zero would look the same as \\(4\\) above zero. The minus sign is what shows it is below zero.",
        "misconceptionId": "G6-ACROSS:w1-D"
      }
    ],
    "retryHint": "Think of a thermometer: how is a temperature colder than zero written?",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:w1-A",
        "description": "Chose a plus sign",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Used the sign that goes with numbers above zero, which lie on the other side of zero.",
        "remediation": "A number below zero takes a minus sign."
      },
      {
        "misconceptionId": "G6-ACROSS:w1-B",
        "description": "Chose an equals sign",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Picked the sign that means 'the same as', which says nothing about being below zero.",
        "remediation": "A number below zero takes a minus sign."
      },
      {
        "misconceptionId": "G6-ACROSS:w1-D",
        "description": "Chose no sign at all",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Wrote the bare number as in counting, so \\(4\\) below zero would look the same as \\(4\\) above zero.",
        "remediation": "The minus sign is what shows it is below zero."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "Temperature moves from \\(−3\\) °C to \\(0\\) °C. What is the change?",
    "options": [
      {
        "text": "a rise of \\(2\\) degrees",
        "correct": false,
        "feedback": "Chose a rise of \\(2\\) degrees. Counted the numbers \\(−2\\) and \\(−1\\) and stopped before \\(0\\), which gives \\(2\\). Counting up from \\(−3\\) to \\(0\\) takes \\(3\\) steps: \\(−2\\), \\(−1\\), \\(0\\).",
        "misconceptionId": "G6-COUNT:w2-A"
      },
      {
        "text": "a rise of \\(3\\) degrees",
        "correct": true,
        "feedback": "Correct. Counting up from \\(−3\\): \\(−2\\), \\(−1\\), \\(0\\) is \\(3\\) steps."
      },
      {
        "text": "a fall of \\(3\\) degrees",
        "correct": false,
        "feedback": "Chose a fall of \\(3\\) degrees. Read the move from \\(−3\\) to \\(0\\) as a fall because of the minus sign. Zero is higher than \\(−3\\), so the reading goes up by \\(3\\).",
        "misconceptionId": "G6-SIGNRULE:w2-C"
      },
      {
        "text": "a rise of \\(4\\) degrees",
        "correct": false,
        "feedback": "Chose a rise of \\(4\\) degrees. Counted every number named from \\(−3\\) to \\(0\\), which gives \\(−3\\), \\(−2\\), \\(−1\\), \\(0\\) as \\(4\\) numbers. The change is the gaps between them: \\(3\\).",
        "misconceptionId": "G6-COUNT:w2-D"
      }
    ],
    "retryHint": "Count the steps from \\(−3\\) up to \\(0\\) on a number line, one step at a time.",
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:w2-A",
        "description": "Chose a rise of \\(2\\) degrees",
        "rootCause": "Counting Off-By-One — Counted the numbers \\(−2\\) and \\(−1\\) and stopped before \\(0\\), which gives \\(2\\).",
        "remediation": "Counting up from \\(−3\\) to \\(0\\) takes \\(3\\) steps: \\(−2\\), \\(−1\\), \\(0\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w2-C",
        "description": "Chose a fall of \\(3\\) degrees",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read the move from \\(−3\\) to \\(0\\) as a fall because of the minus sign.",
        "remediation": "Zero is higher than \\(−3\\), so the reading goes up by \\(3\\)."
      },
      {
        "misconceptionId": "G6-COUNT:w2-D",
        "description": "Chose a rise of \\(4\\) degrees",
        "rootCause": "Counting Off-By-One — Counted every number named from \\(−3\\) to \\(0\\), which gives \\(−3\\), \\(−2\\), \\(−1\\), \\(0\\) as \\(4\\) numbers.",
        "remediation": "The change is the gaps between them: \\(3\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(2\\) °C. Which reading is \\(3\\) steps above \\(0\\) °C?",
    "options": [
      {
        "text": "\\(6\\) °C",
        "correct": true,
        "feedback": "Correct. Each step is \\(2\\) °C, so three steps up from \\(0\\) °C is \\(3 × 2 = 6\\), giving \\(6\\) °C."
      },
      {
        "text": "\\(−6\\) °C",
        "correct": false,
        "feedback": "Chose \\(−6\\) °C. Counted down three steps of \\(2\\) from \\(0\\) °C, to \\(−6\\) °C, but steps above \\(0\\) °C go up, not down.",
        "misconceptionId": "G6-STEPCOUNT:w3-B"
      },
      {
        "text": "\\(3\\) °C",
        "correct": false,
        "feedback": "Chose \\(3\\) °C. Counted the steps and forgot their size, so three steps became \\(3\\) °C, but each step is \\(2\\) °C and \\(3 × 2 = 6\\).",
        "misconceptionId": "G6-ORIGIN:w3-C"
      },
      {
        "text": "\\(4\\) °C",
        "correct": false,
        "feedback": "Chose \\(4\\) °C. Counted the \\(0\\) °C mark as the first step, so only two steps of \\(2\\) were taken and \\(2 × 2 = 4\\), but the first step starts after \\(0\\) °C.",
        "misconceptionId": "G6-ORIGIN:w3-D"
      }
    ],
    "retryHint": "Say the marks in order from \\(0\\) °C, one step at a time, and keep count of the steps.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:w3-B",
        "description": "Chose \\(−6\\) °C",
        "rootCause": "Counting Pattern Step Misapplied — Counted down three steps of \\(2\\) from \\(0\\) °C, to \\(−6\\) °C, but steps above \\(0\\) °C go up, not down.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-ORIGIN:w3-C",
        "description": "Chose \\(3\\) °C",
        "rootCause": "Count Through the Origin Miscounted — Counted the steps and forgot their size, so three steps became \\(3\\) °C, but each step is \\(2\\) °C and \\(3 × 2 = 6\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-ORIGIN:w3-D",
        "description": "Chose \\(4\\) °C",
        "rootCause": "Count Through the Origin Miscounted — Counted the \\(0\\) °C mark as the first step, so only two steps of \\(2\\) were taken and \\(2 × 2 = 4\\), but the first step starts after \\(0\\) °C.",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Each wrong answer scores \\(−2\\). Total after \\(3\\) wrong answers?",
    "options": [
      {
        "text": "\\(−5\\) points in total",
        "correct": false,
        "feedback": "Chose \\(−5\\) points in total. Added instead of repeating: \\((−2) + (−3) = −5\\), which uses \\(3\\) as if it were a score. Three wrong answers of \\(−2\\) each give \\(3 × (−2) = −6\\).",
        "misconceptionId": "G6-WRONGOP:w4-A"
      },
      {
        "text": "\\(−1\\) point in total",
        "correct": false,
        "feedback": "Chose \\(−1\\) point in total. Subtracted the number of answers from the score, \\(2 − 3 = −1\\). Three wrong answers of \\(−2\\) each give \\(3 × (−2) = −6\\).",
        "misconceptionId": "G6-OTHER:w4-B"
      },
      {
        "text": "\\(6\\) points in total",
        "correct": false,
        "feedback": "Chose \\(6\\) points in total. Dropped the minus sign, so a loss became a gain. Each wrong answer is \\(−2\\), so \\(3 × (−2) = −6\\).",
        "misconceptionId": "G6-SIGNRULE:w4-C"
      },
      {
        "text": "\\(−6\\) points in total",
        "correct": true,
        "feedback": "Correct. Each wrong answer is \\(−2\\), so \\(3\\) of them give \\(3 × (−2) = −6\\)."
      }
    ],
    "retryHint": "Write the change once for each wrong answer, \\(−2\\) three times, and add the three together.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w4-A",
        "description": "Chose \\(−5\\) points in total",
        "rootCause": "Wrong Operation Substituted — Added instead of repeating: \\((−2) + (−3) = −5\\), which uses \\(3\\) as if it were a score.",
        "remediation": "Three wrong answers of \\(−2\\) each give \\(3 × (−2) = −6\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w4-B",
        "description": "Chose \\(−1\\) point in total",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted the number of answers from the score, \\(2 − 3 = −1\\).",
        "remediation": "Three wrong answers of \\(−2\\) each give \\(3 × (−2) = −6\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w4-C",
        "description": "Chose \\(6\\) points in total",
        "rootCause": "Sign Rule for Products and Quotients Confused — Dropped the minus sign, so a loss became a gain.",
        "remediation": "Each wrong answer is \\(−2\\), so \\(3 × (−2) = −6\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Which statement about \\(0\\) is true?",
    "options": [
      {
        "text": "\\(0\\) is a positive number",
        "correct": false,
        "feedback": "Chose \\(0\\) is a positive number. Placed \\(0\\) with the numbers above it because it is not below anything shown. Zero is the starting point between the positive and negative numbers, and it is neither.",
        "misconceptionId": "G6-NEGATIVE:w5-A"
      },
      {
        "text": "\\(0\\) is neither positive nor negative",
        "correct": true,
        "feedback": "Correct. Positive numbers lie to the right of \\(0\\) and negative numbers to the left, and \\(0\\) itself is on neither side."
      },
      {
        "text": "\\(0\\) is a negative number",
        "correct": false,
        "feedback": "Chose \\(0\\) is a negative number. Grouped \\(0\\) with the numbers on its left because it feels like nothing or less. Zero sits on neither side of itself, so it is not negative.",
        "misconceptionId": "G6-NEGATIVE:w5-C"
      },
      {
        "text": "\\(0\\) is the least integer",
        "correct": false,
        "feedback": "Chose \\(0\\) is the least integer. Ranked \\(0\\) as the smallest because it means none. The numbers \\(−1\\) and \\(−9\\) lie to the left of \\(0\\), so they are less than \\(0\\).",
        "misconceptionId": "G6-COMPARE:w5-D"
      }
    ],
    "retryHint": "Picture a line with \\(0\\) in the middle and ask which numbers lie on each side of it.",
    "backward": "Ordering and comparing negative integers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:w5-A",
        "description": "Chose \\(0\\) is a positive number",
        "rootCause": "Negative Number Error (Temperature) — Placed \\(0\\) with the numbers above it because it is not below anything shown.",
        "remediation": "Zero is the starting point between the positive and negative numbers, and it is neither."
      },
      {
        "misconceptionId": "G6-NEGATIVE:w5-C",
        "description": "Chose \\(0\\) is a negative number",
        "rootCause": "Negative Number Error (Temperature) — Grouped \\(0\\) with the numbers on its left because it feels like nothing or less.",
        "remediation": "Zero sits on neither side of itself, so it is not negative."
      },
      {
        "misconceptionId": "G6-COMPARE:w5-D",
        "description": "Chose \\(0\\) is the least integer",
        "rootCause": "Values Not Actually Compared — Ranked \\(0\\) as the smallest because it means none.",
        "remediation": "The numbers \\(−1\\) and \\(−9\\) lie to the left of \\(0\\), so they are less than \\(0\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Lift on floor \\(3\\) goes down \\(5\\) floors. Where does it stop?",
    "options": [
      {
        "text": "floor \\(−3\\) of the car park",
        "correct": false,
        "feedback": "Chose floor \\(−3\\) of the car park. Counted back five floors but skipped zero: \\(2\\), \\(1\\), \\(−1\\), \\(−2\\), \\(−3\\) lands on floor \\(−3\\); counting \\(2\\), \\(1\\), \\(0\\), \\(−1\\), \\(−2\\) lands on floor \\(−2\\).",
        "misconceptionId": "G6-ORIGIN:w6-A"
      },
      {
        "text": "floor \\(8\\) of the car park",
        "correct": false,
        "feedback": "Chose floor \\(8\\) of the car park. Added the five floors to the starting floor, \\(3 + 5 = 8\\), which goes up; going down is \\(3 − 5 = −2\\).",
        "misconceptionId": "G6-OTHER:w6-B"
      },
      {
        "text": "floor \\(−2\\) of the car park",
        "correct": true,
        "feedback": "Correct. Count back \\(5\\) from \\(3\\) and include zero: \\(2\\), \\(1\\), \\(0\\), \\(−1\\), \\(−2\\), so the lift stops at floor \\(−2\\)."
      },
      {
        "text": "floor \\(2\\) of the car park",
        "correct": false,
        "feedback": "Chose floor \\(2\\) of the car park. Subtracted the smaller number from the larger, \\(5 − 3 = 2\\), and dropped the sign; going down from \\(3\\) by \\(5\\) gives \\(3 − 5 = −2\\).",
        "misconceptionId": "G6-ACROSS:w6-D"
      }
    ],
    "retryHint": "Write the floors in a row going down from \\(3\\), and count five of them one at a time.",
    "backward": "Counting on and back through zero, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORIGIN:w6-A",
        "description": "Chose floor \\(−3\\) of the car park",
        "rootCause": "Count Through the Origin Miscounted — Counted back five floors but skipped zero: \\(2\\), \\(1\\), \\(−1\\), \\(−2\\), \\(−3\\) lands on floor \\(−3\\); counting \\(2\\), \\(1\\), \\(0\\), \\(−1\\), \\(−2\\) lands on floor \\(−2\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-OTHER:w6-B",
        "description": "Chose floor \\(8\\) of the car park",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the five floors to the starting floor, \\(3 + 5 = 8\\), which goes up; going down is \\(3 − 5 = −2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-ACROSS:w6-D",
        "description": "Chose floor \\(2\\) of the car park",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted the smaller number from the larger, \\(5 − 3 = 2\\), and dropped the sign; going down from \\(3\\) by \\(5\\) gives \\(3 − 5 = −2\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Which temperature is colder than \\(0\\) °C?",
    "options": [
      {
        "text": "\\(9\\) °C",
        "correct": false,
        "feedback": "Chose \\(9\\) °C. Took the biggest number to be the coldest, but \\(9\\) °C has no minus sign, so it is above zero.",
        "misconceptionId": "G6-SIGNRULE:w7-A"
      },
      {
        "text": "\\(4\\) °C",
        "correct": false,
        "feedback": "Chose \\(4\\) °C. Read \\(4\\) °C as \\(4\\) degrees below zero, ignoring that it has no minus sign. Without a minus sign \\(4\\) °C is above zero.",
        "misconceptionId": "G6-SIGNRULE:w7-B"
      },
      {
        "text": "\\(0\\) °C",
        "correct": false,
        "feedback": "Chose \\(0\\) °C. Counted zero as colder than itself, but \\(0\\) °C is neither above nor below zero.",
        "misconceptionId": "G6-ACROSS:w7-C"
      },
      {
        "text": "\\(−4\\) °C",
        "correct": true,
        "feedback": "Correct. The minus sign puts it below the zero mark, so it is colder than \\(0\\) °C."
      }
    ],
    "retryHint": "Look for a minus sign. Which readings lie below the zero mark on a thermometer?",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:w7-A",
        "description": "Chose \\(9\\) °C",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the biggest number to be the coldest, but \\(9\\) °C has no minus sign, so it is above zero.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w7-B",
        "description": "Chose \\(4\\) °C",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read \\(4\\) °C as \\(4\\) degrees below zero, ignoring that it has no minus sign.",
        "remediation": "Without a minus sign \\(4\\) °C is above zero."
      },
      {
        "misconceptionId": "G6-ACROSS:w7-C",
        "description": "Chose \\(0\\) °C",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Counted zero as colder than itself, but \\(0\\) °C is neither above nor below zero.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "From \\(2\\) metres above camp, descend \\(5\\) metres. Where now?",
    "options": [
      {
        "text": "\\(3\\) metres below camp",
        "correct": true,
        "feedback": "Correct. Going down \\(5\\) from \\(2\\) passes camp after \\(2\\) metres, then goes \\(3\\) more: \\(2 − 5 = −3\\)."
      },
      {
        "text": "\\(7\\) metres above camp",
        "correct": false,
        "feedback": "Chose \\(7\\) metres above camp. Added the \\(2\\) and the \\(5\\) and kept the word above: \\(2 + 5 = 7\\). A descent goes down, past camp: \\(2 − 5 = −3\\).",
        "misconceptionId": "G6-OTHER:w8-B"
      },
      {
        "text": "\\(3\\) metres above camp",
        "correct": false,
        "feedback": "Chose \\(3\\) metres above camp. Took \\(2\\) from \\(5\\) and kept the word above: \\(5 − 2 = 3\\). The descent is longer than \\(2\\), so it ends below camp: \\(2 − 5 = −3\\).",
        "misconceptionId": "G6-OTHER:w8-C"
      },
      {
        "text": "\\(7\\) metres below camp",
        "correct": false,
        "feedback": "Chose \\(7\\) metres below camp. Added the \\(2\\) and the \\(5\\), counting the \\(2\\) as part of the descent: \\(2 + 5 = 7\\). The \\(2\\) metres above camp are used up first: \\(2 − 5 = −3\\).",
        "misconceptionId": "G6-COUNT:w8-D"
      }
    ],
    "retryHint": "Step down one metre at a time from \\(2\\) metres above camp and note when you pass camp itself.",
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w8-B",
        "description": "Chose \\(7\\) metres above camp",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the \\(2\\) and the \\(5\\) and kept the word above: \\(2 + 5 = 7\\).",
        "remediation": "A descent goes down, past camp: \\(2 − 5 = −3\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w8-C",
        "description": "Chose \\(3\\) metres above camp",
        "rootCause": "Not Yet Grouped (Grade 6) — Took \\(2\\) from \\(5\\) and kept the word above: \\(5 − 2 = 3\\).",
        "remediation": "The descent is longer than \\(2\\), so it ends below camp: \\(2 − 5 = −3\\)."
      },
      {
        "misconceptionId": "G6-COUNT:w8-D",
        "description": "Chose \\(7\\) metres below camp",
        "rootCause": "Counting Off-By-One — Added the \\(2\\) and the \\(5\\), counting the \\(2\\) as part of the descent: \\(2 + 5 = 7\\).",
        "remediation": "The \\(2\\) metres above camp are used up first: \\(2 − 5 = −3\\)."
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
    "question": "A town is \\(7\\) degrees below zero. How is that written?",
    "options": [
      {
        "text": "\\(7\\) °C",
        "correct": false,
        "feedback": "Chose \\(7\\) °C. Kept the \\(7\\) and left out the minus sign, so it reads \\(7\\) degrees above zero. Below zero is written \\(−7\\) °C.",
        "misconceptionId": "G6-SIGNRULE:d1-A"
      },
      {
        "text": "\\(−7\\) °C",
        "correct": true,
        "feedback": "Correct. Below zero takes a minus sign and the number of degrees, so \\(7\\) degrees below zero is \\(−7\\) °C."
      },
      {
        "text": "\\(−6\\) °C",
        "correct": false,
        "feedback": "Chose \\(−6\\) °C. Counted \\(0\\) as the first of the \\(7\\) steps down: \\(0\\); \\(−1\\); \\(−2\\); \\(−3\\); \\(−4\\); \\(−5\\); \\(−6\\). The first step down from zero is \\(−1\\), so \\(7\\) steps down reach \\(−7\\) °C.",
        "misconceptionId": "G6-ORIGIN:d1-C"
      },
      {
        "text": "\\(0\\) °C",
        "correct": false,
        "feedback": "Chose \\(0\\) °C. Wrote the zero the stem measures from and left out the \\(7\\) degrees below it. Seven degrees below zero is \\(−7\\) °C.",
        "misconceptionId": "G6-NEGATIVE:d1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d1-A",
        "description": "Chose \\(7\\) °C",
        "rootCause": "Sign Rule for Products and Quotients Confused — Kept the \\(7\\) and left out the minus sign, so it reads \\(7\\) degrees above zero.",
        "remediation": "Below zero is written \\(−7\\) °C."
      },
      {
        "misconceptionId": "G6-ORIGIN:d1-C",
        "description": "Chose \\(−6\\) °C",
        "rootCause": "Count Through the Origin Miscounted — Counted \\(0\\) as the first of the \\(7\\) steps down: \\(0\\); \\(−1\\); \\(−2\\); \\(−3\\); \\(−4\\); \\(−5\\); \\(−6\\).",
        "remediation": "The first step down from zero is \\(−1\\), so \\(7\\) steps down reach \\(−7\\) °C."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d1-D",
        "description": "Chose \\(0\\) °C",
        "rootCause": "Negative Number Error (Temperature) — Wrote the zero the stem measures from and left out the \\(7\\) degrees below it.",
        "remediation": "Seven degrees below zero is \\(−7\\) °C."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "Noon: \\(7\\) °C. Midnight: \\(−4\\) °C. What is the difference?",
    "options": [
      {
        "text": "a difference of \\(3\\) degrees",
        "correct": false,
        "feedback": "Chose a difference of \\(3\\) degrees. Subtracted \\(4\\) from \\(7\\) as if the midnight reading were above zero: \\(7 − 4 = 3\\). The readings sit on opposite sides of zero, so the distances add: \\(4 + 7 = 11\\).",
        "misconceptionId": "G6-ACROSS:d2-A"
      },
      {
        "text": "a difference of \\(12\\) degrees",
        "correct": false,
        "feedback": "Chose a difference of \\(12\\) degrees. Added \\(4\\) and \\(7\\) and then counted the \\(0\\) mark as one more: \\(4 + 7 + 1 = 12\\). The \\(0\\) mark is not a step: \\(4 + 7 = 11\\).",
        "misconceptionId": "G6-NUMLINE:d2-B"
      },
      {
        "text": "a difference of \\(7\\) degrees",
        "correct": false,
        "feedback": "Chose a difference of \\(7\\) degrees. Measured only from \\(0\\) up to noon and left out the \\(4\\) degrees below zero: \\(7 − 0 = 7\\). The gap also includes midnight up to \\(0\\): \\(4 + 7 = 11\\).",
        "misconceptionId": "G6-ACROSS:d2-C"
      },
      {
        "text": "a difference of \\(11\\) degrees",
        "correct": true,
        "feedback": "Correct. Midnight to \\(0\\) is \\(4\\) and \\(0\\) to noon is \\(7\\): \\(4 + 7 = 11\\)."
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:d2-A",
        "description": "Chose a difference of \\(3\\) degrees",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted \\(4\\) from \\(7\\) as if the midnight reading were above zero: \\(7 − 4 = 3\\).",
        "remediation": "The readings sit on opposite sides of zero, so the distances add: \\(4 + 7 = 11\\)."
      },
      {
        "misconceptionId": "G6-NUMLINE:d2-B",
        "description": "Chose a difference of \\(12\\) degrees",
        "rootCause": "Number Line Reading Error — Added \\(4\\) and \\(7\\) and then counted the \\(0\\) mark as one more: \\(4 + 7 + 1 = 12\\).",
        "remediation": "The \\(0\\) mark is not a step: \\(4 + 7 = 11\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:d2-C",
        "description": "Chose a difference of \\(7\\) degrees",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Measured only from \\(0\\) up to noon and left out the \\(4\\) degrees below zero: \\(7 − 0 = 7\\).",
        "remediation": "The gap also includes midnight up to \\(0\\): \\(4 + 7 = 11\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(1\\). Which floor is \\(3\\) steps below floor \\(1\\)?",
    "options": [
      {
        "text": "floor \\(4\\)",
        "correct": false,
        "feedback": "Chose floor \\(4\\). Counted up three marks instead of down, \\(1 + 3 = 4\\), but below means towards the negative side.",
        "misconceptionId": "G6-NEGATIVE:d3-A"
      },
      {
        "text": "floor \\(−3\\)",
        "correct": false,
        "feedback": "Chose floor \\(−3\\). Skipped floor \\(0\\) while counting down, going \\(1\\), \\(−1\\), \\(−2\\), \\(−3\\), but \\(0\\) is a mark and counts as a step: \\(0\\), \\(−1\\), \\(−2\\).",
        "misconceptionId": "G6-ORIGIN:d3-B"
      },
      {
        "text": "floor \\(−2\\)",
        "correct": true,
        "feedback": "Correct. From floor \\(1\\) count down three marks: \\(0\\), \\(−1\\), \\(−2\\), so the display shows floor \\(−2\\)."
      },
      {
        "text": "floor \\(2\\)",
        "correct": false,
        "feedback": "Chose floor \\(2\\). Took \\(1\\) from \\(3\\) and dropped the sign, \\(3 − 1 = 2\\), but the count passes zero and ends below it, at \\(−2\\).",
        "misconceptionId": "G6-ACROSS:d3-D"
      }
    ],
    "backward": "Counting on and back through zero, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d3-A",
        "description": "Chose floor \\(4\\)",
        "rootCause": "Negative Number Error (Temperature) — Counted up three marks instead of down, \\(1 + 3 = 4\\), but below means towards the negative side.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-ORIGIN:d3-B",
        "description": "Chose floor \\(−3\\)",
        "rootCause": "Count Through the Origin Miscounted — Skipped floor \\(0\\) while counting down, going \\(1\\), \\(−1\\), \\(−2\\), \\(−3\\), but \\(0\\) is a mark and counts as a step: \\(0\\), \\(−1\\), \\(−2\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-ACROSS:d3-D",
        "description": "Chose floor \\(2\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Took \\(1\\) from \\(3\\) and dropped the sign, \\(3 − 1 = 2\\), but the count passes zero and ends below it, at \\(−2\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Which product is positive?",
    "options": [
      {
        "text": "\\((−6) × (−4)\\)",
        "correct": true,
        "feedback": "Correct. Both factors are negative, so the product is positive: \\((−6) × (−4) = 24\\)."
      },
      {
        "text": "\\((−7) × 2\\)",
        "correct": false,
        "feedback": "Chose \\((−7) × 2\\). Took the sign from the second factor only, and \\(2\\) is positive. One negative factor makes the product negative: \\((−7) × 2 = −14\\).",
        "misconceptionId": "G6-SIGNRULE:d4-B"
      },
      {
        "text": "\\(5 × (−3)\\)",
        "correct": false,
        "feedback": "Chose \\(5 × (−3)\\). Took the sign from the first factor only, and \\(5\\) is positive. One negative factor makes the product negative: \\(5 × (−3) = −15\\).",
        "misconceptionId": "G6-SIGNRULE:d4-C"
      },
      {
        "text": "\\(0 × (−8)\\)",
        "correct": false,
        "feedback": "Chose \\(0 × (−8)\\). Treated \\(0\\) as a positive number, so the product looked positive. Zero is neither positive nor negative, and \\(0 × (−8) = 0\\).",
        "misconceptionId": "G6-NEGATIVE:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d4-B",
        "description": "Chose \\((−7) × 2\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the second factor only, and \\(2\\) is positive.",
        "remediation": "One negative factor makes the product negative: \\((−7) × 2 = −14\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d4-C",
        "description": "Chose \\(5 × (−3)\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the first factor only, and \\(5\\) is positive.",
        "remediation": "One negative factor makes the product negative: \\(5 × (−3) = −15\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d4-D",
        "description": "Chose \\(0 × (−8)\\)",
        "rootCause": "Negative Number Error (Temperature) — Treated \\(0\\) as a positive number, so the product looked positive.",
        "remediation": "Zero is neither positive nor negative, and \\(0 × (−8) = 0\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Which place is warmer than Leh, at \\(−9\\) °C?",
    "options": [
      {
        "text": "Manali, \\(−14\\) °C",
        "correct": false,
        "feedback": "Chose Manali, \\(−14\\) °C. Took the number with the larger digits, \\(14\\), as the warmer one and ignored the minus sign. On the line \\(−14\\) lies to the left of \\(−9\\), so it is colder.",
        "misconceptionId": "G6-SIGNRULE:d5-A"
      },
      {
        "text": "Kufri, \\(−11\\) °C",
        "correct": false,
        "feedback": "Chose Kufri, \\(−11\\) °C. Counted two steps down from \\(−9\\) to reach \\(−11\\) and took that as a rise. Counting away from zero makes a number smaller: \\(−11\\) lies to the left of \\(−9\\).",
        "misconceptionId": "G6-STEPCOUNT:d5-B"
      },
      {
        "text": "Dras, \\(−9\\) °C",
        "correct": false,
        "feedback": "Chose Dras, \\(−9\\) °C. Matched the number given for Leh and took equal as warmer. A temperature of \\(−9\\) °C is the same as Leh's, not warmer.",
        "misconceptionId": "G6-NEGATIVE:d5-C"
      },
      {
        "text": "Shimla, \\(−6\\) °C",
        "correct": true,
        "feedback": "Correct. Warmer means further right on the line, and \\(−6\\) lies to the right of \\(−9\\) (\\(−9\\), \\(−8\\), \\(−7\\), \\(−6\\))."
      }
    ],
    "backward": "Ordering and comparing negative integers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d5-A",
        "description": "Chose Manali, \\(−14\\) °C",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the number with the larger digits, \\(14\\), as the warmer one and ignored the minus sign.",
        "remediation": "On the line \\(−14\\) lies to the left of \\(−9\\), so it is colder."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d5-B",
        "description": "Chose Kufri, \\(−11\\) °C",
        "rootCause": "Counting Pattern Step Misapplied — Counted two steps down from \\(−9\\) to reach \\(−11\\) and took that as a rise.",
        "remediation": "Counting away from zero makes a number smaller: \\(−11\\) lies to the left of \\(−9\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d5-C",
        "description": "Chose Dras, \\(−9\\) °C",
        "rootCause": "Negative Number Error (Temperature) — Matched the number given for Leh and took equal as warmer.",
        "remediation": "A temperature of \\(−9\\) °C is the same as Leh's, not warmer."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Freezer: \\(−4\\) °C. It rises \\(9\\), then falls \\(3\\). Final reading?",
    "options": [
      {
        "text": "\\(10\\) °C on the freezer dial",
        "correct": false,
        "feedback": "Chose \\(10\\) °C on the freezer dial. Dropped the minus on \\(−4\\) and worked \\(4 + 9 = 13\\), then \\(13 − 3 = 10\\); the start is below zero, so it needs its sign.",
        "misconceptionId": "G6-ACROSS:d6-A"
      },
      {
        "text": "\\(2\\) °C on the freezer dial",
        "correct": true,
        "feedback": "Correct. \\((−4) + 9 = 5\\), then \\(5 − 3 = 2\\), so the reading is \\(2\\) °C."
      },
      {
        "text": "\\(8\\) °C on the freezer dial",
        "correct": false,
        "feedback": "Chose \\(8\\) °C on the freezer dial. Added the fall as well, \\((−4) + 9 = 5\\) and then \\(5 + 3 = 8\\); a fall takes degrees away, \\(5 − 3 = 2\\).",
        "misconceptionId": "G6-NEGATIVE:d6-C"
      },
      {
        "text": "\\(6\\) °C on the freezer dial",
        "correct": false,
        "feedback": "Chose \\(6\\) °C on the freezer dial. Combined only the rise and the fall, \\(9 − 3 = 6\\), and left out the start of \\(−4\\); the working begins from the start, \\((−4) + 9 = 5\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:d6-A",
        "description": "Chose \\(10\\) °C on the freezer dial",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Dropped the minus on \\(−4\\) and worked \\(4 + 9 = 13\\), then \\(13 − 3 = 10\\); the start is below zero, so it needs its sign.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d6-C",
        "description": "Chose \\(8\\) °C on the freezer dial",
        "rootCause": "Negative Number Error (Temperature) — Added the fall as well, \\((−4) + 9 = 5\\) and then \\(5 + 3 = 8\\); a fall takes degrees away, \\(5 − 3 = 2\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-D",
        "description": "Chose \\(6\\) °C on the freezer dial",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Combined only the rise and the fall, \\(9 − 3 = 6\\), and left out the start of \\(−4\\); the working begins from the start, \\((−4) + 9 = 5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "A place has height \\(0\\) metres. Where is it?",
    "options": [
      {
        "text": "exactly at sea level",
        "correct": true,
        "feedback": "Correct. Heights are measured from sea level, so height \\(0\\) metres is exactly at sea level, neither above nor below."
      },
      {
        "text": "just above sea level",
        "correct": false,
        "feedback": "Chose just above sea level. Took \\(0\\) to be the first height going up, as if counting started above the sea. Zero is the sea level itself, so height \\(0\\) metres is exactly at sea level.",
        "misconceptionId": "G6-COUNT:d7-B"
      },
      {
        "text": "just below sea level",
        "correct": false,
        "feedback": "Chose just below sea level. Treated \\(0\\) as a negative number, but zero is neither positive nor negative; it is the level of the sea itself. Height \\(0\\) metres is exactly at sea level.",
        "misconceptionId": "G6-NEGATIVE:d7-C"
      },
      {
        "text": "nowhere, because zero means nothing is there",
        "correct": false,
        "feedback": "Chose nowhere, because zero means nothing is there. Read \\(0\\) as 'no place at all', but here \\(0\\) is the level that heights are measured from. A height of \\(0\\) metres is a real place, exactly at sea level.",
        "misconceptionId": "G6-OTHER:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d7-B",
        "description": "Chose just above sea level",
        "rootCause": "Counting Off-By-One — Took \\(0\\) to be the first height going up, as if counting started above the sea.",
        "remediation": "Zero is the sea level itself, so height \\(0\\) metres is exactly at sea level."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d7-C",
        "description": "Chose just below sea level",
        "rootCause": "Negative Number Error (Temperature) — Treated \\(0\\) as a negative number, but zero is neither positive nor negative; it is the level of the sea itself.",
        "remediation": "Height \\(0\\) metres is exactly at sea level."
      },
      {
        "misconceptionId": "G6-OTHER:d7-D",
        "description": "Chose nowhere, because zero means nothing is there",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(0\\) as 'no place at all', but here \\(0\\) is the level that heights are measured from.",
        "remediation": "A height of \\(0\\) metres is a real place, exactly at sea level."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "A score is \\(6\\) points. Work out \\(6 + (−9)\\) in points.",
    "options": [
      {
        "text": "\\(15\\) points",
        "correct": false,
        "feedback": "Chose \\(15\\) points. Added \\(6\\) and \\(9\\) as though \\((−9)\\) were \\(9\\): \\(6 + 9 = 15\\). Adding \\((−9)\\) moves \\(9\\) down from \\(6\\): \\(6 + (−9) = −3\\).",
        "misconceptionId": "G6-OTHER:d8-A"
      },
      {
        "text": "\\(3\\) points",
        "correct": false,
        "feedback": "Chose \\(3\\) points. Took \\(6\\) from \\(9\\) and dropped the minus sign: \\(9 − 6 = 3\\). The \\(9\\) is the larger part and it is negative, so the score falls below zero: \\(6 + (−9) = −3\\).",
        "misconceptionId": "G6-SIGNRULE:d8-B"
      },
      {
        "text": "\\(−3\\) points",
        "correct": true,
        "feedback": "Correct. Adding \\((−9)\\) is the same as taking \\(9\\) away from \\(6\\): \\(6 + (−9) = −3\\)."
      },
      {
        "text": "\\(−15\\) points",
        "correct": false,
        "feedback": "Chose \\(−15\\) points. Added the two sizes and put a minus on the total: \\(6 + 9 = 15\\), so \\(−15\\). Going down \\(9\\) from \\(6\\) stops at \\(−3\\): \\(6 + (−9) = −3\\).",
        "misconceptionId": "G6-SIGN:d8-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d8-A",
        "description": "Chose \\(15\\) points",
        "rootCause": "Not Yet Grouped (Grade 6) — Added \\(6\\) and \\(9\\) as though \\((−9)\\) were \\(9\\): \\(6 + 9 = 15\\).",
        "remediation": "Adding \\((−9)\\) moves \\(9\\) down from \\(6\\): \\(6 + (−9) = −3\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d8-B",
        "description": "Chose \\(3\\) points",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took \\(6\\) from \\(9\\) and dropped the minus sign: \\(9 − 6 = 3\\).",
        "remediation": "The \\(9\\) is the larger part and it is negative, so the score falls below zero: \\(6 + (−9) = −3\\)."
      },
      {
        "misconceptionId": "G6-SIGN:d8-D",
        "description": "Chose \\(−15\\) points",
        "rootCause": "Sign Error (Negative Numbers) — Added the two sizes and put a minus on the total: \\(6 + 9 = 15\\), so \\(−15\\).",
        "remediation": "Going down \\(9\\) from \\(6\\) stops at \\(−3\\): \\(6 + (−9) = −3\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Thermometer readings count back in 3s: \\(7\\); \\(4\\); \\(1\\). What is next?",
    "options": [
      {
        "text": "\\(0\\) °C",
        "correct": false,
        "feedback": "Chose \\(0\\) °C. Stopped counting at zero after \\(1 − 1 = 0\\), but the step of \\(3\\) carries on past zero: two more steps to \\(−2\\).",
        "misconceptionId": "G6-ACROSS:d9-A"
      },
      {
        "text": "\\(−3\\) °C",
        "correct": false,
        "feedback": "Chose \\(−3\\) °C. Skipped \\(0\\) °C while counting back from \\(1\\), going \\(−1\\), \\(−2\\), \\(−3\\), but \\(0\\) is a mark and counts as a step: \\(0\\), \\(−1\\), \\(−2\\).",
        "misconceptionId": "G6-NUMLINE:d9-B"
      },
      {
        "text": "\\(−2\\) °C",
        "correct": true,
        "feedback": "Correct. Counting back \\(3\\) from \\(1\\) goes \\(0\\), \\(−1\\), \\(−2\\), so the next reading is \\(−2\\) °C."
      },
      {
        "text": "\\(2\\) °C",
        "correct": false,
        "feedback": "Chose \\(2\\) °C. Took \\(1\\) from \\(3\\) and dropped the sign, \\(3 − 1 = 2\\), but counting back \\(3\\) from \\(1\\) passes zero and ends at \\(−2\\).",
        "misconceptionId": "G6-ACROSS:d9-D"
      }
    ],
    "backward": "Counting on and back through zero, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:d9-A",
        "description": "Chose \\(0\\) °C",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Stopped counting at zero after \\(1 − 1 = 0\\), but the step of \\(3\\) carries on past zero: two more steps to \\(−2\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-NUMLINE:d9-B",
        "description": "Chose \\(−3\\) °C",
        "rootCause": "Number Line Reading Error — Skipped \\(0\\) °C while counting back from \\(1\\), going \\(−1\\), \\(−2\\), \\(−3\\), but \\(0\\) is a mark and counts as a step: \\(0\\), \\(−1\\), \\(−2\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G6-ACROSS:d9-D",
        "description": "Chose \\(2\\) °C",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Took \\(1\\) from \\(3\\) and dropped the sign, \\(3 − 1 = 2\\), but counting back \\(3\\) from \\(1\\) passes zero and ends at \\(−2\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Which quotient is positive?",
    "options": [
      {
        "text": "\\((−28) ÷ 4\\)",
        "correct": false,
        "feedback": "Chose \\((−28) ÷ 4\\). Took the sign from the second number only, and \\(4\\) is positive. One negative number makes the quotient negative: \\((−28) ÷ 4 = −7\\).",
        "misconceptionId": "G6-SIGNRULE:d10-A"
      },
      {
        "text": "\\(0 ÷ (−5)\\)",
        "correct": false,
        "feedback": "Chose \\(0 ÷ (−5)\\). Treated \\(0\\) as a positive number, so the quotient looked positive. Zero is neither positive nor negative, and \\(0 ÷ (−5) = 0\\).",
        "misconceptionId": "G6-REMAINDER:d10-B"
      },
      {
        "text": "\\(18 ÷ (−3)\\)",
        "correct": false,
        "feedback": "Chose \\(18 ÷ (−3)\\). Took the sign from the first number only, and \\(18\\) is positive. One negative number makes the quotient negative: \\(18 ÷ (−3) = −6\\).",
        "misconceptionId": "G6-SIGNRULE:d10-C"
      },
      {
        "text": "\\((−20) ÷ (−5)\\)",
        "correct": true,
        "feedback": "Correct. Both numbers are negative, so the quotient is positive: \\((−20) ÷ (−5) = 4\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d10-A",
        "description": "Chose \\((−28) ÷ 4\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the second number only, and \\(4\\) is positive.",
        "remediation": "One negative number makes the quotient negative: \\((−28) ÷ 4 = −7\\)."
      },
      {
        "misconceptionId": "G6-REMAINDER:d10-B",
        "description": "Chose \\(0 ÷ (−5)\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Treated \\(0\\) as a positive number, so the quotient looked positive.",
        "remediation": "Zero is neither positive nor negative, and \\(0 ÷ (−5) = 0\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d10-C",
        "description": "Chose \\(18 ÷ (−3)\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the first number only, and \\(18\\) is positive.",
        "remediation": "One negative number makes the quotient negative: \\(18 ÷ (−3) = −6\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Which place is coldest?",
    "options": [
      {
        "text": "Leh, \\(−13\\) °C",
        "correct": false,
        "feedback": "Chose Leh, \\(−13\\) °C. Compared only the ones digits, \\(3\\) and \\(8\\), and took the smaller digit as the colder. The digit alone does not decide it: \\(−18\\) lies to the left of \\(−13\\), so \\(−18\\) °C is colder.",
        "misconceptionId": "G6-NEGATIVE:d11-A"
      },
      {
        "text": "Dras, \\(−18\\) °C",
        "correct": true,
        "feedback": "Correct. The coldest is the one furthest left on the line: \\(−18\\) lies left of \\(−13\\), \\(−4\\) and \\(0\\)."
      },
      {
        "text": "Kufri, \\(−4\\) °C",
        "correct": false,
        "feedback": "Chose Kufri, \\(−4\\) °C. Took the smallest digit, \\(4\\), as the least number and ignored its minus sign. The number \\(−4\\) is greater than \\(−13\\) and \\(−18\\), so it is warmer than both.",
        "misconceptionId": "G6-SIGNRULE:d11-C"
      },
      {
        "text": "Pune, \\(0\\) °C",
        "correct": false,
        "feedback": "Chose Pune, \\(0\\) °C. Read \\(0\\) as the least number because it means none. Zero lies to the right of every negative number, so \\(0\\) °C is the warmest here, not the coldest.",
        "misconceptionId": "G6-COMPARE:d11-D"
      }
    ],
    "backward": "Ordering and comparing negative integers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d11-A",
        "description": "Chose Leh, \\(−13\\) °C",
        "rootCause": "Negative Number Error (Temperature) — Compared only the ones digits, \\(3\\) and \\(8\\), and took the smaller digit as the colder.",
        "remediation": "The digit alone does not decide it: \\(−18\\) lies to the left of \\(−13\\), so \\(−18\\) °C is colder."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d11-C",
        "description": "Chose Kufri, \\(−4\\) °C",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the smallest digit, \\(4\\), as the least number and ignored its minus sign.",
        "remediation": "The number \\(−4\\) is greater than \\(−13\\) and \\(−18\\), so it is warmer than both."
      },
      {
        "misconceptionId": "G6-COMPARE:d11-D",
        "description": "Chose Pune, \\(0\\) °C",
        "rootCause": "Values Not Actually Compared — Read \\(0\\) as the least number because it means none.",
        "remediation": "Zero lies to the right of every negative number, so \\(0\\) °C is the warmest here, not the coldest."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Round \\(−57\\) and \\(24\\) points to tens, then add.",
    "options": [
      {
        "text": "an estimate of \\(−40\\) points",
        "correct": true,
        "feedback": "Correct. \\(−57\\) rounds to \\(−60\\) and \\(24\\) rounds to \\(20\\), then \\((−60) + 20 = −40\\)."
      },
      {
        "text": "an estimate of \\(40\\) points",
        "correct": false,
        "feedback": "Chose an estimate of \\(40\\) points. Dropped the minus from \\(−60\\) and subtracted, \\(60 − 20 = 40\\); keeping the sign, \\((−60) + 20 = −40\\).",
        "misconceptionId": "G6-ACROSS:d12-B"
      },
      {
        "text": "an estimate of \\(−80\\) points",
        "correct": false,
        "feedback": "Chose an estimate of \\(−80\\) points. Subtracted \\(20\\) from \\(−60\\) instead of adding it, \\((−60) − 20 = −80\\); adding gives \\((−60) + 20 = −40\\).",
        "misconceptionId": "G6-OPSWAP:d12-C"
      },
      {
        "text": "an estimate of \\(−33\\) points",
        "correct": false,
        "feedback": "Chose an estimate of \\(−33\\) points. Added the exact numbers without rounding, \\((−57) + 24 = −33\\); rounding first gives \\((−60) + 20 = −40\\).",
        "misconceptionId": "G6-ROUND:d12-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:d12-B",
        "description": "Chose an estimate of \\(40\\) points",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Dropped the minus from \\(−60\\) and subtracted, \\(60 − 20 = 40\\); keeping the sign, \\((−60) + 20 = −40\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-OPSWAP:d12-C",
        "description": "Chose an estimate of \\(−80\\) points",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(20\\) from \\(−60\\) instead of adding it, \\((−60) − 20 = −80\\); adding gives \\((−60) + 20 = −40\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-ROUND:d12-D",
        "description": "Chose an estimate of \\(−33\\) points",
        "rootCause": "Rounding or Significant Figures Error — Added the exact numbers without rounding, \\((−57) + 24 = −33\\); rounding first gives \\((−60) + 20 = −40\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Rim of a well is \\(0\\). Bucket \\(9\\) metres down. Its level?",
    "options": [
      {
        "text": "a level of \\(−8\\) m from the rim",
        "correct": false,
        "feedback": "Chose a level of \\(−8\\) m from the rim. Counted the rim itself as the first of the \\(9\\) metres: \\(0\\); \\(−1\\); \\(−2\\); \\(−3\\); \\(−4\\); \\(−5\\); \\(−6\\); \\(−7\\); \\(−8\\). Nine metres down is nine steps below \\(0\\), which is \\(−9\\) m.",
        "misconceptionId": "G6-ORIGIN:d13-A"
      },
      {
        "text": "a level of \\(−10\\) m from the rim",
        "correct": false,
        "feedback": "Chose a level of \\(−10\\) m from the rim. Started at \\(−1\\) and then counted \\(9\\) more metres down, one past the \\(9\\) needed. The first metre down is already \\(−1\\), so \\(9\\) metres down is \\(−9\\) m.",
        "misconceptionId": "G6-ORIGIN:d13-B"
      },
      {
        "text": "a level of \\(9\\) m from the rim",
        "correct": false,
        "feedback": "Chose a level of \\(9\\) m from the rim. Left off the minus sign, so the bucket reads \\(9\\) metres above the rim. Down from the rim is below zero, so the level is \\(−9\\) m.",
        "misconceptionId": "G6-SIGNRULE:d13-C"
      },
      {
        "text": "a level of \\(−9\\) m from the rim",
        "correct": true,
        "feedback": "Correct. The bucket is \\(9\\) metres below the rim, which is \\(0\\), so its level is \\(−9\\) m."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORIGIN:d13-A",
        "description": "Chose a level of \\(−8\\) m from the rim",
        "rootCause": "Count Through the Origin Miscounted — Counted the rim itself as the first of the \\(9\\) metres: \\(0\\); \\(−1\\); \\(−2\\); \\(−3\\); \\(−4\\); \\(−5\\); \\(−6\\); \\(−7\\); \\(−8\\).",
        "remediation": "Nine metres down is nine steps below \\(0\\), which is \\(−9\\) m."
      },
      {
        "misconceptionId": "G6-ORIGIN:d13-B",
        "description": "Chose a level of \\(−10\\) m from the rim",
        "rootCause": "Count Through the Origin Miscounted — Started at \\(−1\\) and then counted \\(9\\) more metres down, one past the \\(9\\) needed.",
        "remediation": "The first metre down is already \\(−1\\), so \\(9\\) metres down is \\(−9\\) m."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d13-C",
        "description": "Chose a level of \\(9\\) m from the rim",
        "rootCause": "Sign Rule for Products and Quotients Confused — Left off the minus sign, so the bucket reads \\(9\\) metres above the rim.",
        "remediation": "Down from the rim is below zero, so the level is \\(−9\\) m."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "Climbing from \\(7\\) metres below a ridge to \\(4\\) above: how far?",
    "options": [
      {
        "text": "a climb of \\(3\\) metres",
        "correct": false,
        "feedback": "Chose a climb of \\(3\\) metres. Subtracted \\(4\\) from \\(7\\) as if both heights were on one side of the ridge: \\(7 − 4 = 3\\). They are on opposite sides, so the distances add: \\(7 + 4 = 11\\).",
        "misconceptionId": "G6-ACROSS:d14-A"
      },
      {
        "text": "a climb of \\(11\\) metres",
        "correct": true,
        "feedback": "Correct. \\(7\\) metres up to the ridge, then \\(4\\) more: \\(7 + 4 = 11\\)."
      },
      {
        "text": "a climb of \\(4\\) metres",
        "correct": false,
        "feedback": "Chose a climb of \\(4\\) metres. Counted only the climb from the ridge up to \\(4\\) and left out the \\(7\\) metres below it: \\(4 − 0 = 4\\). The climb starts \\(7\\) below: \\(7 + 4 = 11\\).",
        "misconceptionId": "G6-COUNT:d14-C"
      },
      {
        "text": "a descent of \\(11\\) metres",
        "correct": false,
        "feedback": "Chose a descent of \\(11\\) metres. Added \\(7\\) and \\(4\\) correctly but called the move a descent: \\(7 + 4 = 11\\). Going from below the ridge to above it is a climb.",
        "misconceptionId": "G6-OTHER:d14-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:d14-A",
        "description": "Chose a climb of \\(3\\) metres",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted \\(4\\) from \\(7\\) as if both heights were on one side of the ridge: \\(7 − 4 = 3\\).",
        "remediation": "They are on opposite sides, so the distances add: \\(7 + 4 = 11\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d14-C",
        "description": "Chose a climb of \\(4\\) metres",
        "rootCause": "Counting Off-By-One — Counted only the climb from the ridge up to \\(4\\) and left out the \\(7\\) metres below it: \\(4 − 0 = 4\\).",
        "remediation": "The climb starts \\(7\\) below: \\(7 + 4 = 11\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d14-D",
        "description": "Chose a descent of \\(11\\) metres",
        "rootCause": "Not Yet Grouped (Grade 6) — Added \\(7\\) and \\(4\\) correctly but called the move a descent: \\(7 + 4 = 11\\).",
        "remediation": "Going from below the ridge to above it is a climb."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(5\\) m, \\(0\\) m labelled. Which mark holds \\(−10\\) m?",
    "options": [
      {
        "text": "\\(2\\) steps below \\(0\\) m",
        "correct": true,
        "feedback": "Correct. Two steps of \\(5\\) m make \\(10\\) m, and \\(−10\\) m is below \\(0\\) m, so the mark is \\(2\\) steps below \\(0\\) m."
      },
      {
        "text": "\\(3\\) steps below \\(0\\) m",
        "correct": false,
        "feedback": "Chose \\(3\\) steps below \\(0\\) m. Counted the \\(0\\) m mark as the first step, so \\(0\\) m, \\(−5\\) m, \\(−10\\) m made three, but the steps between them are only two.",
        "misconceptionId": "G6-ORIGIN:d15-B"
      },
      {
        "text": "\\(10\\) steps below \\(0\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) steps below \\(0\\) m. Counted one step for each metre, \\(10\\) steps of \\(1\\) m, but each step is \\(5\\) m, so \\(10\\) m is only \\(2\\) steps.",
        "misconceptionId": "G6-STEPCOUNT:d15-C"
      },
      {
        "text": "\\(2\\) steps above \\(0\\) m",
        "correct": false,
        "feedback": "Chose \\(2\\) steps above \\(0\\) m. Counted up from \\(0\\) m, \\(2\\) steps above, but \\(−10\\) m is a negative reading, so it lies below \\(0\\) m.",
        "misconceptionId": "G6-NEGATIVE:d15-D"
      }
    ],
    "backward": "Counting on and back through zero, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORIGIN:d15-B",
        "description": "Chose \\(3\\) steps below \\(0\\) m",
        "rootCause": "Count Through the Origin Miscounted — Counted the \\(0\\) m mark as the first step, so \\(0\\) m, \\(−5\\) m, \\(−10\\) m made three, but the steps between them are only two.",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d15-C",
        "description": "Chose \\(10\\) steps below \\(0\\) m",
        "rootCause": "Counting Pattern Step Misapplied — Counted one step for each metre, \\(10\\) steps of \\(1\\) m, but each step is \\(5\\) m, so \\(10\\) m is only \\(2\\) steps.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d15-D",
        "description": "Chose \\(2\\) steps above \\(0\\) m",
        "rootCause": "Negative Number Error (Temperature) — Counted up from \\(0\\) m, \\(2\\) steps above, but \\(−10\\) m is a negative reading, so it lies below \\(0\\) m.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Which product is negative?",
    "options": [
      {
        "text": "\\((−9) × (−2)\\)",
        "correct": false,
        "feedback": "Chose \\((−9) × (−2)\\). Kept the minus of the first factor, \\(−9\\), and ignored the second. Two negative factors make a positive product: \\((−9) × (−2) = 18\\).",
        "misconceptionId": "G6-FACTORS:d16-A"
      },
      {
        "text": "\\(0 × (−3)\\)",
        "correct": false,
        "feedback": "Chose \\(0 × (−3)\\). Treated \\(0\\) as negative because the other factor is negative. Zero is neither positive nor negative, and \\(0 × (−3) = 0\\).",
        "misconceptionId": "G6-FACTORS:d16-B"
      },
      {
        "text": "\\(8 × (−3)\\)",
        "correct": true,
        "feedback": "Correct. Exactly one factor is negative, so the product is negative: \\(8 × (−3) = −24\\)."
      },
      {
        "text": "\\((−4) × (−6)\\)",
        "correct": false,
        "feedback": "Chose \\((−4) × (−6)\\). Kept the minus of the second factor, \\(−6\\), and ignored the first. Two negative factors make a positive product: \\((−4) × (−6) = 24\\).",
        "misconceptionId": "G6-FACTORS:d16-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:d16-A",
        "description": "Chose \\((−9) × (−2)\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Kept the minus of the first factor, \\(−9\\), and ignored the second.",
        "remediation": "Two negative factors make a positive product: \\((−9) × (−2) = 18\\)."
      },
      {
        "misconceptionId": "G6-FACTORS:d16-B",
        "description": "Chose \\(0 × (−3)\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Treated \\(0\\) as negative because the other factor is negative.",
        "remediation": "Zero is neither positive nor negative, and \\(0 × (−3) = 0\\)."
      },
      {
        "misconceptionId": "G6-FACTORS:d16-D",
        "description": "Chose \\((−4) × (−6)\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Kept the minus of the second factor, \\(−6\\), and ignored the first.",
        "remediation": "Two negative factors make a positive product: \\((−4) × (−6) = 24\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(−9 &gt; −4\\)",
        "correct": false,
        "feedback": "Chose \\(−9 &gt; −4\\). Compared \\(9\\) with \\(4\\) and kept the signs, so \\(9\\) looked greater and \\(−9\\) looked greater. On the line \\(−9\\) lies to the left of \\(−4\\), so \\(−9 &lt; −4\\) and the statement is false.",
        "misconceptionId": "G6-SIGN:d17-A"
      },
      {
        "text": "\\(−7 &lt; −12\\)",
        "correct": false,
        "feedback": "Chose \\(−7 &lt; −12\\). Put the smaller digit first, \\(7\\) before \\(12\\), and ignored the signs. The number \\(−12\\) lies to the left of \\(−7\\), so \\(−12 &lt; −7\\) and the statement is false.",
        "misconceptionId": "G6-SIGN:d17-B"
      },
      {
        "text": "\\(0 &lt; −5\\)",
        "correct": false,
        "feedback": "Chose \\(0 &lt; −5\\). Read \\(0\\) as the least number, below every negative. Zero lies to the right of \\(−5\\), so \\(0 &gt; −5\\) and the statement is false.",
        "misconceptionId": "G6-NEGATIVE:d17-C"
      },
      {
        "text": "\\(−10 &lt; −3\\)",
        "correct": true,
        "feedback": "Correct. \\(−10\\) lies to the left of \\(−3\\) on the line, so \\(−10\\) is less than \\(−3\\)."
      }
    ],
    "backward": "The greater than and less than signs, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d17-A",
        "description": "Chose \\(−9 &gt; −4\\)",
        "rootCause": "Sign Error (Negative Numbers) — Compared \\(9\\) with \\(4\\) and kept the signs, so \\(9\\) looked greater and \\(−9\\) looked greater.",
        "remediation": "On the line \\(−9\\) lies to the left of \\(−4\\), so \\(−9 &lt; −4\\) and the statement is false."
      },
      {
        "misconceptionId": "G6-SIGN:d17-B",
        "description": "Chose \\(−7 &lt; −12\\)",
        "rootCause": "Sign Error (Negative Numbers) — Put the smaller digit first, \\(7\\) before \\(12\\), and ignored the signs.",
        "remediation": "The number \\(−12\\) lies to the left of \\(−7\\), so \\(−12 &lt; −7\\) and the statement is false."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d17-C",
        "description": "Chose \\(0 &lt; −5\\)",
        "rootCause": "Negative Number Error (Temperature) — Read \\(0\\) as the least number, below every negative.",
        "remediation": "Zero lies to the right of \\(−5\\), so \\(0 &gt; −5\\) and the statement is false."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Diver rises \\(4\\) metres, ending \\(11\\) metres below the boat. Start?",
    "options": [
      {
        "text": "\\(7\\) metres below the boat",
        "correct": false,
        "feedback": "Chose \\(7\\) metres below the boat. Subtracted the rise from the depth, \\(11 − 4 = 7\\), as if the diver had sunk; the diver rose, so the start was deeper, \\(11 + 4 = 15\\).",
        "misconceptionId": "G6-OTHER:d18-A"
      },
      {
        "text": "\\(15\\) metres above the boat",
        "correct": false,
        "feedback": "Chose \\(15\\) metres above the boat. Added the rise to the depth, \\(11 + 4 = 15\\), but wrote the answer above the boat; the end is below the boat, so the start is too.",
        "misconceptionId": "G6-OTHER:d18-B"
      },
      {
        "text": "\\(15\\) metres below the boat",
        "correct": true,
        "feedback": "Correct. The end is \\(−11\\), and undoing a rise of \\(4\\) means going down \\(4\\), \\((−11) − 4 = −15\\), which is \\(15\\) metres below the boat."
      },
      {
        "text": "\\(7\\) metres above the boat",
        "correct": false,
        "feedback": "Chose \\(7\\) metres above the boat. Read \\(11\\) metres below as above and subtracted the rise, \\(11 − 4 = 7\\); the end is below the boat, so the start is \\((−11) − 4 = −15\\).",
        "misconceptionId": "G6-OTHER:d18-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d18-A",
        "description": "Chose \\(7\\) metres below the boat",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted the rise from the depth, \\(11 − 4 = 7\\), as if the diver had sunk; the diver rose, so the start was deeper, \\(11 + 4 = 15\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:d18-B",
        "description": "Chose \\(15\\) metres above the boat",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the rise to the depth, \\(11 + 4 = 15\\), but wrote the answer above the boat; the end is below the boat, so the start is too.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:d18-D",
        "description": "Chose \\(7\\) metres above the boat",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(11\\) metres below as above and subtracted the rise, \\(11 − 4 = 7\\); the end is below the boat, so the start is \\((−11) − 4 = −15\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Ravi owes ₹\\(35\\). What balance, as an integer, shows that?",
    "options": [
      {
        "text": "a balance of \\(−\\)₹\\(53\\)",
        "correct": false,
        "feedback": "Chose a balance of \\(−\\)₹\\(53\\). Wrote the digits of \\(35\\) in the wrong order after the minus sign, giving \\(53\\) not \\(35\\). Owing ₹\\(35\\) is a balance of \\(−\\)₹\\(35\\).",
        "misconceptionId": "G6-SIGNRULE:d19-A"
      },
      {
        "text": "a balance of \\(−\\)₹\\(35\\)",
        "correct": true,
        "feedback": "Correct. A debt is money below zero, so owing ₹\\(35\\) is written \\(−\\)₹\\(35\\)."
      },
      {
        "text": "a balance of ₹\\(0\\)",
        "correct": false,
        "feedback": "Chose a balance of ₹\\(0\\). Took owing as having nothing, so ₹\\(0\\), though a debt is below zero, not equal to it. Owing ₹\\(35\\) is a balance of \\(−\\)₹\\(35\\).",
        "misconceptionId": "G6-ACROSS:d19-C"
      },
      {
        "text": "a balance of ₹\\(35\\)",
        "correct": false,
        "feedback": "Chose a balance of ₹\\(35\\). Read a debt as money held, leaving out the minus sign. A balance of ₹\\(35\\) means Ravi has ₹\\(35\\); owing ₹\\(35\\) is \\(−\\)₹\\(35\\).",
        "misconceptionId": "G6-SIGNRULE:d19-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d19-A",
        "description": "Chose a balance of \\(−\\)₹\\(53\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Wrote the digits of \\(35\\) in the wrong order after the minus sign, giving \\(53\\) not \\(35\\).",
        "remediation": "Owing ₹\\(35\\) is a balance of \\(−\\)₹\\(35\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:d19-C",
        "description": "Chose a balance of ₹\\(0\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Took owing as having nothing, so ₹\\(0\\), though a debt is below zero, not equal to it.",
        "remediation": "Owing ₹\\(35\\) is a balance of \\(−\\)₹\\(35\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d19-D",
        "description": "Chose a balance of ₹\\(35\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read a debt as money held, leaving out the minus sign.",
        "remediation": "A balance of ₹\\(35\\) means Ravi has ₹\\(35\\); owing ₹\\(35\\) is \\(−\\)₹\\(35\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "A freezer reads \\(−7\\) °C. Add \\((−2)\\) degrees. New reading?",
    "options": [
      {
        "text": "\\(9\\) degrees below zero",
        "correct": true,
        "feedback": "Correct. Both numbers are negative, so the sizes add and the sign stays: \\(−7 + (−2) = −9\\)."
      },
      {
        "text": "\\(9\\) degrees above zero",
        "correct": false,
        "feedback": "Chose \\(9\\) degrees above zero. Added \\(7\\) and \\(2\\), then dropped the minus sign as if two negatives cancelled: \\(7 + 2 = 9\\). Both are below zero, so \\(−7 + (−2) = −9\\).",
        "misconceptionId": "G6-SIGNRULE:d20-B"
      },
      {
        "text": "\\(5\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(5\\) degrees below zero. Subtracted \\(2\\) from \\(7\\) and kept the minus sign, as if \\((−2)\\) were \\(2\\): \\(−7 + 2 = −5\\). Adding \\((−2)\\) goes further down: \\(−7 + (−2) = −9\\).",
        "misconceptionId": "G6-SIGNRULE:d20-C"
      },
      {
        "text": "\\(14\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(14\\) degrees below zero. Multiplied \\(7\\) by \\(2\\) instead of adding, then kept the minus sign: \\(7 × 2 = 14\\). Adding means \\(−7 + (−2) = −9\\).",
        "misconceptionId": "G6-SIGNRULE:d20-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d20-B",
        "description": "Chose \\(9\\) degrees above zero",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added \\(7\\) and \\(2\\), then dropped the minus sign as if two negatives cancelled: \\(7 + 2 = 9\\).",
        "remediation": "Both are below zero, so \\(−7 + (−2) = −9\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d20-C",
        "description": "Chose \\(5\\) degrees below zero",
        "rootCause": "Sign Rule for Products and Quotients Confused — Subtracted \\(2\\) from \\(7\\) and kept the minus sign, as if \\((−2)\\) were \\(2\\): \\(−7 + 2 = −5\\).",
        "remediation": "Adding \\((−2)\\) goes further down: \\(−7 + (−2) = −9\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d20-D",
        "description": "Chose \\(14\\) degrees below zero",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied \\(7\\) by \\(2\\) instead of adding, then kept the minus sign: \\(7 × 2 = 14\\).",
        "remediation": "Adding means \\(−7 + (−2) = −9\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(4\\) °C. Which is \\(5\\) steps down from \\(8\\) °C?",
    "options": [
      {
        "text": "\\(28\\) °C",
        "correct": false,
        "feedback": "Chose \\(28\\) °C. Counted up five marks instead of down, \\(8 + 20 = 28\\), but down goes below \\(8\\) °C.",
        "misconceptionId": "G6-NUMLINE:d21-A"
      },
      {
        "text": "\\(12\\) °C",
        "correct": false,
        "feedback": "Chose \\(12\\) °C. Took \\(8\\) from the \\(20\\) moved, \\(20 − 8 = 12\\), and left the sign off, but the count passes zero and ends below it, at \\(−12\\) °C.",
        "misconceptionId": "G6-ACROSS:d21-B"
      },
      {
        "text": "\\(−12\\) °C",
        "correct": true,
        "feedback": "Correct. Count down in 4s: \\(8\\), \\(4\\), \\(0\\), \\(−4\\), \\(−8\\), \\(−12\\), so five steps give \\(−12\\) °C."
      },
      {
        "text": "\\(−16\\) °C",
        "correct": false,
        "feedback": "Chose \\(−16\\) °C. Skipped \\(0\\) °C while counting down, \\(8\\), \\(4\\), \\(−4\\), \\(−8\\), \\(−12\\), \\(−16\\), but \\(0\\) is a mark and counts as a step.",
        "misconceptionId": "G6-NUMLINE:d21-D"
      }
    ],
    "backward": "Counting on and back through zero, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NUMLINE:d21-A",
        "description": "Chose \\(28\\) °C",
        "rootCause": "Number Line Reading Error — Counted up five marks instead of down, \\(8 + 20 = 28\\), but down goes below \\(8\\) °C.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G6-ACROSS:d21-B",
        "description": "Chose \\(12\\) °C",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Took \\(8\\) from the \\(20\\) moved, \\(20 − 8 = 12\\), and left the sign off, but the count passes zero and ends below it, at \\(−12\\) °C.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-NUMLINE:d21-D",
        "description": "Chose \\(−16\\) °C",
        "rootCause": "Number Line Reading Error — Skipped \\(0\\) °C while counting down, \\(8\\), \\(4\\), \\(−4\\), \\(−8\\), \\(−12\\), \\(−16\\), but \\(0\\) is a mark and counts as a step.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Which quotient is negative?",
    "options": [
      {
        "text": "\\(0 ÷ (−9)\\)",
        "correct": false,
        "feedback": "Chose \\(0 ÷ (−9)\\). Treated \\(0\\) as negative because it is divided by a negative number. Zero is neither positive nor negative, and \\(0 ÷ (−9) = 0\\).",
        "misconceptionId": "G6-NEGATIVE:d22-A"
      },
      {
        "text": "\\((−84) ÷ (−12)\\)",
        "correct": false,
        "feedback": "Chose \\((−84) ÷ (−12)\\). Took the sign from the divisor only, \\(−12\\), and ignored the first number. Two negative numbers make a positive quotient: \\((−84) ÷ (−12) = 7\\).",
        "misconceptionId": "G6-SIGNRULE:d22-B"
      },
      {
        "text": "\\((−72) ÷ (−6)\\)",
        "correct": false,
        "feedback": "Chose \\((−72) ÷ (−6)\\). Read the two minus signs as adding up to a bigger minus. Two negative numbers make a positive quotient: \\((−72) ÷ (−6) = 12\\).",
        "misconceptionId": "G6-SIGNRULE:d22-C"
      },
      {
        "text": "\\(63 ÷ (−9)\\)",
        "correct": true,
        "feedback": "Correct. Exactly one number is negative, so the quotient is negative: \\(63 ÷ (−9) = −7\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d22-A",
        "description": "Chose \\(0 ÷ (−9)\\)",
        "rootCause": "Negative Number Error (Temperature) — Treated \\(0\\) as negative because it is divided by a negative number.",
        "remediation": "Zero is neither positive nor negative, and \\(0 ÷ (−9) = 0\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d22-B",
        "description": "Chose \\((−84) ÷ (−12)\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the divisor only, \\(−12\\), and ignored the first number.",
        "remediation": "Two negative numbers make a positive quotient: \\((−84) ÷ (−12) = 7\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d22-C",
        "description": "Chose \\((−72) ÷ (−6)\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read the two minus signs as adding up to a bigger minus.",
        "remediation": "Two negative numbers make a positive quotient: \\((−72) ÷ (−6) = 12\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Arrange in ascending order: \\(−4\\); \\(7\\); \\(−11\\); \\(0\\).",
    "options": [
      {
        "text": "\\(−11\\); \\(−4\\); \\(0\\); \\(7\\)",
        "correct": true,
        "feedback": "Correct. Negatives lie left of \\(0\\) and positives right; of two negatives the one with the larger digits lies further left: \\(−11 &lt; −4 &lt; 0 &lt; 7\\)."
      },
      {
        "text": "\\(7\\); \\(0\\); \\(−4\\); \\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(7\\); \\(0\\); \\(−4\\); \\(−11\\). Arranged the numbers from greatest to least, which is descending order. Ascending starts at the least number, \\(−11\\), and ends at \\(7\\).",
        "misconceptionId": "G6-COMPARE:d23-B"
      },
      {
        "text": "\\(0\\); \\(−4\\); \\(7\\); \\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(0\\); \\(−4\\); \\(7\\); \\(−11\\). Ordered the numbers by their size with the signs ignored, \\(0\\), \\(4\\), \\(7\\), \\(11\\). A minus sign puts a number to the left of \\(0\\), so \\(−4\\) and \\(−11\\) come before \\(0\\) and \\(7\\).",
        "misconceptionId": "G6-SIGN:d23-C"
      },
      {
        "text": "\\(0\\); \\(−11\\); \\(−4\\); \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(0\\); \\(−11\\); \\(−4\\); \\(7\\). Put \\(0\\) first as the least number and then sorted the rest. Zero lies to the right of every negative number, so \\(−11\\) and \\(−4\\) come before it.",
        "misconceptionId": "G6-COMPARE:d23-D"
      }
    ],
    "backward": "Ordering and comparing negative integers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d23-B",
        "description": "Chose \\(7\\); \\(0\\); \\(−4\\); \\(−11\\)",
        "rootCause": "Values Not Actually Compared — Arranged the numbers from greatest to least, which is descending order.",
        "remediation": "Ascending starts at the least number, \\(−11\\), and ends at \\(7\\)."
      },
      {
        "misconceptionId": "G6-SIGN:d23-C",
        "description": "Chose \\(0\\); \\(−4\\); \\(7\\); \\(−11\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ordered the numbers by their size with the signs ignored, \\(0\\), \\(4\\), \\(7\\), \\(11\\).",
        "remediation": "A minus sign puts a number to the left of \\(0\\), so \\(−4\\) and \\(−11\\) come before \\(0\\) and \\(7\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d23-D",
        "description": "Chose \\(0\\); \\(−11\\); \\(−4\\); \\(7\\)",
        "rootCause": "Values Not Actually Compared — Put \\(0\\) first as the least number and then sorted the rest.",
        "remediation": "Zero lies to the right of every negative number, so \\(−11\\) and \\(−4\\) come before it."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Balance \\(−\\)₹\\(38\\). Deposit ₹\\(80\\), then spend ₹\\(50\\). New balance?",
    "options": [
      {
        "text": "an account in credit by ₹\\(8\\)",
        "correct": false,
        "feedback": "Chose an account in credit by ₹\\(8\\). Added \\(80\\) to \\(−38\\) and took off \\(50\\), \\((−38) + 80 = 42\\) and \\(42 − 50 = −8\\), but read the \\(8\\) as credit; the minus sign means debt.",
        "misconceptionId": "G6-SIGNRULE:d24-A"
      },
      {
        "text": "an account in debt by ₹\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\((−38) + 80 = 42\\), then \\(42 − 50 = −8\\), so the account is in debt by ₹\\(8\\)."
      },
      {
        "text": "an account in credit by ₹\\(68\\)",
        "correct": false,
        "feedback": "Chose an account in credit by ₹\\(68\\). Dropped the minus on \\(−\\)₹\\(38\\) and worked \\(38 + 80 = 118\\), then \\(118 − 50 = 68\\); the starting debt must be kept as negative.",
        "misconceptionId": "G6-ACROSS:d24-C"
      },
      {
        "text": "an account in debt by ₹\\(68\\)",
        "correct": false,
        "feedback": "Chose an account in debt by ₹\\(68\\). Subtracted the deposit instead of adding it, \\((−38) − 80 = −118\\), then added the spending, \\((−118) + 50 = −68\\); a deposit adds to the balance.",
        "misconceptionId": "G6-OPSWAP:d24-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d24-A",
        "description": "Chose an account in credit by ₹\\(8\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added \\(80\\) to \\(−38\\) and took off \\(50\\), \\((−38) + 80 = 42\\) and \\(42 − 50 = −8\\), but read the \\(8\\) as credit; the minus sign means debt.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-ACROSS:d24-C",
        "description": "Chose an account in credit by ₹\\(68\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Dropped the minus on \\(−\\)₹\\(38\\) and worked \\(38 + 80 = 118\\), then \\(118 − 50 = 68\\); the starting debt must be kept as negative.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-OPSWAP:d24-D",
        "description": "Chose an account in debt by ₹\\(68\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the deposit instead of adding it, \\((−38) − 80 = −118\\), then added the spending, \\((−118) + 50 = −68\\); a deposit adds to the balance.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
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
    "question": "A shop owes its supplier ₹\\(45\\). Which ledger entry shows that?",
    "options": [
      {
        "text": "an entry of ₹\\(45\\)",
        "correct": false,
        "feedback": "Chose an entry of ₹\\(45\\). Wrote the amount owed as a plain number, leaving off the minus sign, so it reads as money the shop is owed. Owing ₹\\(45\\) is \\(−\\)₹\\(45\\).",
        "misconceptionId": "G6-SIGNRULE:r1-A"
      },
      {
        "text": "an entry of \\(−\\)₹\\(40\\)",
        "correct": false,
        "feedback": "Chose an entry of \\(−\\)₹\\(40\\). Rounded ₹\\(45\\) down to the nearest ten before writing it. The ledger needs the exact amount, so \\(−\\)₹\\(45\\).",
        "misconceptionId": "G6-ROUND:r1-B"
      },
      {
        "text": "an entry of \\(−\\)₹\\(5\\)",
        "correct": false,
        "feedback": "Chose an entry of \\(−\\)₹\\(5\\). Kept only the last digit of \\(45\\) after the minus sign, losing the tens. The entry must show the whole ₹\\(45\\), so \\(−\\)₹\\(45\\).",
        "misconceptionId": "G6-SIGNRULE:r1-C"
      },
      {
        "text": "an entry of \\(−\\)₹\\(45\\)",
        "correct": true,
        "feedback": "Correct. Owing is below zero, so the ₹\\(45\\) owed is written \\(−\\)₹\\(45\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a debt as an integer.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:r1-A",
        "description": "Chose an entry of ₹\\(45\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Wrote the amount owed as a plain number, leaving off the minus sign, so it reads as money the shop is owed.",
        "remediation": "Owing ₹\\(45\\) is \\(−\\)₹\\(45\\)."
      },
      {
        "misconceptionId": "G6-ROUND:r1-B",
        "description": "Chose an entry of \\(−\\)₹\\(40\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded ₹\\(45\\) down to the nearest ten before writing it.",
        "remediation": "The ledger needs the exact amount, so \\(−\\)₹\\(45\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r1-C",
        "description": "Chose an entry of \\(−\\)₹\\(5\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Kept only the last digit of \\(45\\) after the minus sign, losing the tens.",
        "remediation": "The entry must show the whole ₹\\(45\\), so \\(−\\)₹\\(45\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "An account shows \\(−\\)₹\\(2\\). A payment of \\((−\\)₹\\(3)\\) is added. New balance?",
    "options": [
      {
        "text": "₹\\(3\\) overdrawn",
        "correct": false,
        "feedback": "Chose ₹\\(3\\) overdrawn. Added the payment to a balance of \\(0\\) instead of to \\(−2\\): \\(0 + (−3) = −3\\). The payment goes onto the \\(−2\\): \\(−2 + (−3) = −5\\).",
        "misconceptionId": "G6-WRONGOP:r2-A"
      },
      {
        "text": "₹\\(5\\) overdrawn",
        "correct": true,
        "feedback": "Correct. Two negatives, so the sizes add and the balance stays below zero: \\(−2 + (−3) = −5\\)."
      },
      {
        "text": "₹\\(1\\) overdrawn",
        "correct": false,
        "feedback": "Chose ₹\\(1\\) overdrawn. Read \\(−2\\) as \\(2\\) and added the payment: \\(2 + (−3) = −1\\). The balance starts below zero: \\(−2 + (−3) = −5\\).",
        "misconceptionId": "G6-ACROSS:r2-C"
      },
      {
        "text": "₹\\(5\\) in credit",
        "correct": false,
        "feedback": "Chose ₹\\(5\\) in credit. Added \\(2\\) and \\(3\\) and called the total credit, as if two negatives made a positive: \\(2 + 3 = 5\\). Both are owed, so \\(−2 + (−3) = −5\\).",
        "misconceptionId": "G6-SIGNRULE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding a negative number to a freezer reading.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r2-A",
        "description": "Chose ₹\\(3\\) overdrawn",
        "rootCause": "Wrong Operation Substituted — Added the payment to a balance of \\(0\\) instead of to \\(−2\\): \\(0 + (−3) = −3\\).",
        "remediation": "The payment goes onto the \\(−2\\): \\(−2 + (−3) = −5\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:r2-C",
        "description": "Chose ₹\\(1\\) overdrawn",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Read \\(−2\\) as \\(2\\) and added the payment: \\(2 + (−3) = −1\\).",
        "remediation": "The balance starts below zero: \\(−2 + (−3) = −5\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r2-D",
        "description": "Chose ₹\\(5\\) in credit",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added \\(2\\) and \\(3\\) and called the total credit, as if two negatives made a positive: \\(2 + 3 = 5\\).",
        "remediation": "Both are owed, so \\(−2 + (−3) = −5\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Stops every \\(3\\) floors. Down \\(6\\) stops from floor \\(9\\): which floor?",
    "options": [
      {
        "text": "floor \\(−9\\)",
        "correct": true,
        "feedback": "Correct. Six stops of \\(3\\) floors move down \\(6 × 3 = 18\\), and \\(9 − 18\\) reaches floor \\(−9\\)."
      },
      {
        "text": "floor \\(−12\\)",
        "correct": false,
        "feedback": "Chose floor \\(−12\\). Skipped floor \\(0\\) while counting down, \\(9\\), \\(6\\), \\(3\\), \\(−3\\), \\(−6\\), \\(−9\\), \\(−12\\), but \\(0\\) is a stop and counts as one.",
        "misconceptionId": "G6-ORIGIN:r3-B"
      },
      {
        "text": "floor \\(−6\\)",
        "correct": false,
        "feedback": "Chose floor \\(−6\\). Counted the starting floor \\(9\\) as the first stop, so only five stops were taken, ending at floor \\(−6\\), but the first stop is below floor \\(9\\).",
        "misconceptionId": "G6-ORIGIN:r3-C"
      },
      {
        "text": "floor \\(0\\)",
        "correct": false,
        "feedback": "Chose floor \\(0\\). Stopped counting at floor \\(0\\), as if the display ended there, but the stops carry on past zero to floor \\(−9\\).",
        "misconceptionId": "G6-ACROSS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting down through zero in equal steps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORIGIN:r3-B",
        "description": "Chose floor \\(−12\\)",
        "rootCause": "Count Through the Origin Miscounted — Skipped floor \\(0\\) while counting down, \\(9\\), \\(6\\), \\(3\\), \\(−3\\), \\(−6\\), \\(−9\\), \\(−12\\), but \\(0\\) is a stop and counts as one.",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-ORIGIN:r3-C",
        "description": "Chose floor \\(−6\\)",
        "rootCause": "Count Through the Origin Miscounted — Counted the starting floor \\(9\\) as the first stop, so only five stops were taken, ending at floor \\(−6\\), but the first stop is below floor \\(9\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-ACROSS:r3-D",
        "description": "Chose floor \\(0\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Stopped counting at floor \\(0\\), as if the display ended there, but the stops carry on past zero to floor \\(−9\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Which quotient shows a fall in temperature?",
    "options": [
      {
        "text": "\\(0 ÷ (−7)\\)",
        "correct": false,
        "feedback": "Chose \\(0 ÷ (−7)\\). Counted no change as a fall. Zero is neither a rise nor a fall, and \\(0 ÷ (−7) = 0\\).",
        "misconceptionId": "G6-COUNT:r4-A"
      },
      {
        "text": "\\(42 ÷ 7\\)",
        "correct": false,
        "feedback": "Chose \\(42 ÷ 7\\). Read dividing as making a number smaller, so a fall. Dividing two positive numbers gives a positive quotient, a rise: \\(42 ÷ 7 = 6\\).",
        "misconceptionId": "G6-COMPARE:r4-B"
      },
      {
        "text": "\\(40 ÷ (−8)\\)",
        "correct": true,
        "feedback": "Correct. Exactly one number is negative, so the quotient is negative, which is a fall: \\(40 ÷ (−8) = −5\\)."
      },
      {
        "text": "\\((−36) ÷ (−9)\\)",
        "correct": false,
        "feedback": "Chose \\((−36) ÷ (−9)\\). Took the sign from the first number only, \\(−36\\), and ignored the divisor. Two negative numbers make a positive quotient: \\((−36) ÷ (−9) = 4\\).",
        "misconceptionId": "G6-SIGNRULE:r4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:r4-A",
        "description": "Chose \\(0 ÷ (−7)\\)",
        "rootCause": "Counting Off-By-One — Counted no change as a fall.",
        "remediation": "Zero is neither a rise nor a fall, and \\(0 ÷ (−7) = 0\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:r4-B",
        "description": "Chose \\(42 ÷ 7\\)",
        "rootCause": "Values Not Actually Compared — Read dividing as making a number smaller, so a fall.",
        "remediation": "Dividing two positive numbers gives a positive quotient, a rise: \\(42 ÷ 7 = 6\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r4-D",
        "description": "Chose \\((−36) ÷ (−9)\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the first number only, \\(−36\\), and ignored the divisor.",
        "remediation": "Two negative numbers make a positive quotient: \\((−36) ÷ (−9) = 4\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "List coldest to warmest: \\(−6\\); \\(4\\); \\(−13\\); \\(−1\\).",
    "options": [
      {
        "text": "\\(4\\); \\(−1\\); \\(−6\\); \\(−13\\)",
        "correct": false,
        "feedback": "Chose \\(4\\); \\(−1\\); \\(−6\\); \\(−13\\). Listed the temperatures from warmest to coldest, which is the wrong direction. Coldest first starts at the least number, \\(−13\\), and ends at \\(4\\).",
        "misconceptionId": "G6-NEGATIVE:r5-A"
      },
      {
        "text": "\\(−13\\); \\(−6\\); \\(−1\\); \\(4\\)",
        "correct": true,
        "feedback": "Correct. The coldest is furthest left: \\(−13 &lt; −6 &lt; −1 &lt; 4\\)."
      },
      {
        "text": "\\(4\\); \\(−13\\); \\(−6\\); \\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(4\\); \\(−13\\); \\(−6\\); \\(−1\\). Put \\(4\\) first as if a positive number were the smallest, then wrote the negatives in order. Every negative number is less than \\(4\\), so \\(4\\) comes last.",
        "misconceptionId": "G6-NEGATIVE:r5-C"
      },
      {
        "text": "\\(−1\\); \\(−13\\); \\(4\\); \\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\); \\(−13\\); \\(4\\); \\(−6\\). Ordered the numbers by their last digits, \\(1\\), \\(3\\), \\(4\\), \\(6\\), and ignored tens and signs. The whole number and its sign decide: \\(−13\\) lies to the left of \\(−1\\), so it comes first.",
        "misconceptionId": "G6-SIGN:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for putting four integers in ascending order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:r5-A",
        "description": "Chose \\(4\\); \\(−1\\); \\(−6\\); \\(−13\\)",
        "rootCause": "Negative Number Error (Temperature) — Listed the temperatures from warmest to coldest, which is the wrong direction.",
        "remediation": "Coldest first starts at the least number, \\(−13\\), and ends at \\(4\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r5-C",
        "description": "Chose \\(4\\); \\(−13\\); \\(−6\\); \\(−1\\)",
        "rootCause": "Negative Number Error (Temperature) — Put \\(4\\) first as if a positive number were the smallest, then wrote the negatives in order.",
        "remediation": "Every negative number is less than \\(4\\), so \\(4\\) comes last."
      },
      {
        "misconceptionId": "G6-SIGN:r5-D",
        "description": "Chose \\(−1\\); \\(−13\\); \\(4\\); \\(−6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ordered the numbers by their last digits, \\(1\\), \\(3\\), \\(4\\), \\(6\\), and ignored tens and signs.",
        "remediation": "The whole number and its sign decide: \\(−13\\) lies to the left of \\(−1\\), so it comes first."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "A diver \\(4\\) metres down rises \\(3\\), then dives \\(6\\). Where?",
    "options": [
      {
        "text": "\\(7\\) metres above the surface",
        "correct": false,
        "feedback": "Chose \\(7\\) metres above the surface. Added \\(3\\) to \\(−4\\) and took off \\(6\\), \\((−4) + 3 = −1\\) and \\((−1) − 6 = −7\\), then wrote the answer above the surface; \\(−7\\) is below.",
        "misconceptionId": "G6-OTHER:r6-A"
      },
      {
        "text": "\\(5\\) metres above the surface",
        "correct": false,
        "feedback": "Chose \\(5\\) metres above the surface. Added the dive as well, \\((−4) + 3 = −1\\) and then \\((−1) + 6 = 5\\); diving goes down, so it is taken away, \\((−1) − 6 = −7\\).",
        "misconceptionId": "G6-OTHER:r6-B"
      },
      {
        "text": "\\(13\\) metres above the surface",
        "correct": false,
        "feedback": "Chose \\(13\\) metres above the surface. Added all three sizes, \\(4 + 3 = 7\\) and then \\(7 + 6 = 13\\), ignoring the directions; going down, up, then down must be tracked from the start.",
        "misconceptionId": "G6-INCOMPLETE:r6-C"
      },
      {
        "text": "\\(7\\) metres below the surface",
        "correct": true,
        "feedback": "Correct. \\((−4) + 3 = −1\\), then \\((−1) − 6 = −7\\), so the diver is \\(7\\) metres below the surface."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for combining a deposit and a spending from a negative balance.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r6-A",
        "description": "Chose \\(7\\) metres above the surface",
        "rootCause": "Not Yet Grouped (Grade 6) — Added \\(3\\) to \\(−4\\) and took off \\(6\\), \\((−4) + 3 = −1\\) and \\((−1) − 6 = −7\\), then wrote the answer above the surface; \\(−7\\) is below.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:r6-B",
        "description": "Chose \\(5\\) metres above the surface",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the dive as well, \\((−4) + 3 = −1\\) and then \\((−1) + 6 = 5\\); diving goes down, so it is taken away, \\((−1) − 6 = −7\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r6-C",
        "description": "Chose \\(13\\) metres above the surface",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added all three sizes, \\(4 + 3 = 7\\) and then \\(7 + 6 = 13\\), ignoring the directions; going down, up, then down must be tracked from the start.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "Sea level is \\(0\\). A seabed is \\(6\\) metres below. Its height?",
    "options": [
      {
        "text": "\\(−16\\) m (relative to sea level)",
        "correct": false,
        "feedback": "Chose \\(−16\\) m (relative to sea level). Put a \\(1\\) in front of the \\(6\\) after the minus sign, as if a second digit were needed. Six metres below zero is \\(−6\\) m, a single digit.",
        "misconceptionId": "G6-SIGNRULE:r7-A"
      },
      {
        "text": "\\(0\\) m (relative to sea level)",
        "correct": false,
        "feedback": "Chose \\(0\\) m (relative to sea level). Wrote the \\(0\\) that marks sea level instead of the seabed's own height. The seabed is \\(6\\) metres below it, so \\(−6\\) m.",
        "misconceptionId": "G6-NUMLINE:r7-B"
      },
      {
        "text": "\\(−6\\) m (relative to sea level)",
        "correct": true,
        "feedback": "Correct. Six metres below the zero mark of sea level is \\(−6\\) m."
      },
      {
        "text": "\\(6\\) m (relative to sea level)",
        "correct": false,
        "feedback": "Chose \\(6\\) m (relative to sea level). Dropped the minus sign, so the seabed reads \\(6\\) metres above sea level. Below sea level is below zero, so \\(−6\\) m.",
        "misconceptionId": "G6-SIGNRULE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a depth as an integer.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:r7-A",
        "description": "Chose \\(−16\\) m (relative to sea level)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Put a \\(1\\) in front of the \\(6\\) after the minus sign, as if a second digit were needed.",
        "remediation": "Six metres below zero is \\(−6\\) m, a single digit."
      },
      {
        "misconceptionId": "G6-NUMLINE:r7-B",
        "description": "Chose \\(0\\) m (relative to sea level)",
        "rootCause": "Number Line Reading Error — Wrote the \\(0\\) that marks sea level instead of the seabed's own height.",
        "remediation": "The seabed is \\(6\\) metres below it, so \\(−6\\) m."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r7-D",
        "description": "Chose \\(6\\) m (relative to sea level)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Dropped the minus sign, so the seabed reads \\(6\\) metres above sea level.",
        "remediation": "Below sea level is below zero, so \\(−6\\) m."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "Score went from \\(−9\\) points to \\(6\\) points. What was the gain?",
    "options": [
      {
        "text": "a net gain of \\(15\\) points",
        "correct": true,
        "feedback": "Correct. From \\(−9\\) up to \\(0\\) is \\(9\\), then \\(0\\) up to \\(6\\) is \\(6\\): \\(9 + 6 = 15\\)."
      },
      {
        "text": "a net gain of \\(16\\) points",
        "correct": false,
        "feedback": "Chose a net gain of \\(16\\) points. Added \\(9\\) and \\(6\\) and then counted the \\(0\\) as one more point: \\(9 + 6 + 1 = 16\\). Zero is a position, not a step: \\(9 + 6 = 15\\).",
        "misconceptionId": "G6-COUNT:r8-B"
      },
      {
        "text": "a net gain of \\(9\\) points",
        "correct": false,
        "feedback": "Chose a net gain of \\(9\\) points. Counted only the \\(9\\) points below zero and left out the rise above it: \\(0 − (−9) = 9\\). The score also climbs from \\(0\\) to \\(6\\): \\(9 + 6 = 15\\).",
        "misconceptionId": "G6-ACROSS:r8-C"
      },
      {
        "text": "a net gain of \\(3\\) points",
        "correct": false,
        "feedback": "Chose a net gain of \\(3\\) points. Subtracted \\(6\\) from \\(9\\) as if both scores were on one side of zero: \\(9 − 6 = 3\\). They are on opposite sides, so the distances add: \\(9 + 6 = 15\\).",
        "misconceptionId": "G6-ACROSS:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the climb from below a ridge to above it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:r8-B",
        "description": "Chose a net gain of \\(16\\) points",
        "rootCause": "Counting Off-By-One — Added \\(9\\) and \\(6\\) and then counted the \\(0\\) as one more point: \\(9 + 6 + 1 = 16\\).",
        "remediation": "Zero is a position, not a step: \\(9 + 6 = 15\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:r8-C",
        "description": "Chose a net gain of \\(9\\) points",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Counted only the \\(9\\) points below zero and left out the rise above it: \\(0 − (−9) = 9\\).",
        "remediation": "The score also climbs from \\(0\\) to \\(6\\): \\(9 + 6 = 15\\)."
      },
      {
        "misconceptionId": "G6-ACROSS:r8-D",
        "description": "Chose a net gain of \\(3\\) points",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted \\(6\\) from \\(9\\) as if both scores were on one side of zero: \\(9 − 6 = 3\\).",
        "remediation": "They are on opposite sides, so the distances add: \\(9 + 6 = 15\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(2\\) °C, \\(0\\) °C labelled. Where is \\(−8\\) °C?",
    "options": [
      {
        "text": "\\(4\\) steps above \\(0\\) °C",
        "correct": false,
        "feedback": "Chose \\(4\\) steps above \\(0\\) °C. Counted up from \\(0\\) °C, \\(4\\) steps above, but \\(−8\\) °C is a negative reading, so it lies below \\(0\\) °C.",
        "misconceptionId": "G6-NEGATIVE:r9-A"
      },
      {
        "text": "\\(6\\) steps below \\(0\\) °C",
        "correct": false,
        "feedback": "Chose \\(6\\) steps below \\(0\\) °C. Subtracted the step size from the reading, \\(8 − 2 = 6\\), but the steps are found by fitting \\(2\\) into \\(8\\), which is \\(4\\).",
        "misconceptionId": "G6-NEGATIVE:r9-B"
      },
      {
        "text": "\\(4\\) steps below \\(0\\) °C",
        "correct": true,
        "feedback": "Correct. Four steps of \\(2\\) °C make \\(8\\) °C, and \\(−8\\) °C is below \\(0\\) °C, so the mark is \\(4\\) steps below \\(0\\) °C."
      },
      {
        "text": "\\(16\\) steps below \\(0\\) °C",
        "correct": false,
        "feedback": "Chose \\(16\\) steps below \\(0\\) °C. Multiplied the reading by the step size, \\(8 × 2 = 16\\), but the steps come from fitting \\(2\\) into \\(8\\), which is \\(4\\).",
        "misconceptionId": "G6-NEGATIVE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing a negative reading on a line marked in equal steps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:r9-A",
        "description": "Chose \\(4\\) steps above \\(0\\) °C",
        "rootCause": "Negative Number Error (Temperature) — Counted up from \\(0\\) °C, \\(4\\) steps above, but \\(−8\\) °C is a negative reading, so it lies below \\(0\\) °C.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r9-B",
        "description": "Chose \\(6\\) steps below \\(0\\) °C",
        "rootCause": "Negative Number Error (Temperature) — Subtracted the step size from the reading, \\(8 − 2 = 6\\), but the steps are found by fitting \\(2\\) into \\(8\\), which is \\(4\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r9-D",
        "description": "Chose \\(16\\) steps below \\(0\\) °C",
        "rootCause": "Negative Number Error (Temperature) — Multiplied the reading by the step size, \\(8 × 2 = 16\\), but the steps come from fitting \\(2\\) into \\(8\\), which is \\(4\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "question": "Which product is a fall in score?",
    "options": [
      {
        "text": "\\((−9) × (−2)\\)",
        "correct": false,
        "feedback": "Chose \\((−9) × (−2)\\). Took the sign of the larger number, \\(−9\\), for the whole product. Two negative factors make a positive product: \\((−9) × (−2) = 18\\).",
        "misconceptionId": "G6-SIGN:r10-A"
      },
      {
        "text": "\\(6 × (−5)\\)",
        "correct": true,
        "feedback": "Correct. One negative factor makes the product negative, which is a fall: \\(6 × (−5) = −30\\)."
      },
      {
        "text": "\\((−6) × (−5)\\)",
        "correct": false,
        "feedback": "Chose \\((−6) × (−5)\\). Read two minus signs as two losses piling up. Two negative factors make a positive product, a rise: \\((−6) × (−5) = 30\\).",
        "misconceptionId": "G6-SIGNRULE:r10-C"
      },
      {
        "text": "\\(0 × (−5)\\)",
        "correct": false,
        "feedback": "Chose \\(0 × (−5)\\). Counted a score of \\(0\\) change as a fall. Zero is neither a rise nor a fall, and \\(0 × (−5) = 0\\).",
        "misconceptionId": "G6-COUNT:r10-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:r10-A",
        "description": "Chose \\((−9) × (−2)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took the sign of the larger number, \\(−9\\), for the whole product.",
        "remediation": "Two negative factors make a positive product: \\((−9) × (−2) = 18\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r10-C",
        "description": "Chose \\((−6) × (−5)\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read two minus signs as two losses piling up.",
        "remediation": "Two negative factors make a positive product, a rise: \\((−6) × (−5) = 30\\)."
      },
      {
        "misconceptionId": "G6-COUNT:r10-D",
        "description": "Chose \\(0 × (−5)\\)",
        "rootCause": "Counting Off-By-One — Counted a score of \\(0\\) change as a fall.",
        "remediation": "Zero is neither a rise nor a fall, and \\(0 × (−5) = 0\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Which is true of \\(−15\\) and \\(−4\\)?",
    "options": [
      {
        "text": "\\(−15 &gt; −4\\)",
        "correct": false,
        "feedback": "Chose \\(−15 &gt; −4\\). Treated \\(−15\\) as the larger number because it has more digits. On the line \\(−15\\) lies to the left of \\(−4\\), so \\(−15 &lt; −4\\).",
        "misconceptionId": "G6-COMPARE:r11-A"
      },
      {
        "text": "\\(−15 = −4\\)",
        "correct": false,
        "feedback": "Chose \\(−15 = −4\\). Read the two minus signs as making the numbers alike, so they looked equal. Different numbers are never equal: \\(−15\\) lies to the left of \\(−4\\).",
        "misconceptionId": "G6-SIGNRULE:r11-B"
      },
      {
        "text": "\\(−15\\) is nearer to \\(0\\) than \\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−15\\) is nearer to \\(0\\) than \\(−4\\). Took the bigger-looking number as the one closer to zero. Distance from \\(0\\) is \\(15\\) for \\(−15\\) and \\(4\\) for \\(−4\\), so \\(−4\\) is the nearer one.",
        "misconceptionId": "G6-NEGATIVE:r11-C"
      },
      {
        "text": "\\(−15 &lt; −4\\)",
        "correct": true,
        "feedback": "Correct. \\(−15\\) lies to the left of \\(−4\\) on the line, so \\(−15\\) is less than \\(−4\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the true greater-than or less-than statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r11-A",
        "description": "Chose \\(−15 &gt; −4\\)",
        "rootCause": "Values Not Actually Compared — Treated \\(−15\\) as the larger number because it has more digits.",
        "remediation": "On the line \\(−15\\) lies to the left of \\(−4\\), so \\(−15 &lt; −4\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r11-B",
        "description": "Chose \\(−15 = −4\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read the two minus signs as making the numbers alike, so they looked equal.",
        "remediation": "Different numbers are never equal: \\(−15\\) lies to the left of \\(−4\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:r11-C",
        "description": "Chose \\(−15\\) is nearer to \\(0\\) than \\(−4\\)",
        "rootCause": "Negative Number Error (Temperature) — Took the bigger-looking number as the one closer to zero.",
        "remediation": "Distance from \\(0\\) is \\(15\\) for \\(−15\\) and \\(4\\) for \\(−4\\), so \\(−4\\) is the nearer one."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Freezer rose \\(7\\) °C and now reads \\(−9\\) °C. Earlier reading?",
    "options": [
      {
        "text": "\\(−16\\) °C on the freezer dial",
        "correct": true,
        "feedback": "Correct. Undoing a rise of \\(7\\) means going down \\(7\\) from \\(−9\\), \\((−9) − 7 = −16\\), so it read \\(−16\\) °C."
      },
      {
        "text": "\\(16\\) °C on the freezer dial",
        "correct": false,
        "feedback": "Chose \\(16\\) °C on the freezer dial. Dropped the minus from \\(−9\\) and added the rise, \\(9 + 7 = 16\\); the reading is below zero, so the sign stays.",
        "misconceptionId": "G6-ACROSS:r12-B"
      },
      {
        "text": "\\(−15\\) °C on the freezer dial",
        "correct": false,
        "feedback": "Chose \\(−15\\) °C on the freezer dial. Counted back seven numbers starting with \\(−9\\) itself as the first count, so the count ends at \\(−15\\); counting seven steps from \\(−9\\) ends at \\(−16\\).",
        "misconceptionId": "G6-SIGNRULE:r12-C"
      },
      {
        "text": "\\(−2\\) °C on the freezer dial",
        "correct": false,
        "feedback": "Chose \\(−2\\) °C on the freezer dial. Added the rise to the reading again, \\((−9) + 7 = −2\\); to undo a rise the freezer must go back down, \\((−9) − 7 = −16\\).",
        "misconceptionId": "G6-SUBNEG:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a depth after a rise.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:r12-B",
        "description": "Chose \\(16\\) °C on the freezer dial",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Dropped the minus from \\(−9\\) and added the rise, \\(9 + 7 = 16\\); the reading is below zero, so the sign stays.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r12-C",
        "description": "Chose \\(−15\\) °C on the freezer dial",
        "rootCause": "Sign Rule for Products and Quotients Confused — Counted back seven numbers starting with \\(−9\\) itself as the first count, so the count ends at \\(−15\\); counting seven steps from \\(−9\\) ends at \\(−16\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-SUBNEG:r12-D",
        "description": "Chose \\(−2\\) °C on the freezer dial",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Added the rise to the reading again, \\((−9) + 7 = −2\\); to undo a rise the freezer must go back down, \\((−9) − 7 = −16\\).",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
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
  title: "Integers — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Where negative numbers come from, integers on the number line, comparing and ordering, adding and subtracting, multiplying and dividing, and mixed multi-step integer problems — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: where negative numbers come from and what zero means in each setting, integers on the number line, comparing and ordering integers, adding and subtracting integers, multiplying and dividing integers, and problems that need several of these at once. Write your working on paper before you choose. A negative number is written with a minus sign in front of it, like −5, and when it sits inside a calculation it is put in brackets, like 7 + (−4).</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
