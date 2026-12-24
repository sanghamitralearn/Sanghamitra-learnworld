// Integers — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-integers-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch2IntegersL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-2-integers";
const CHAPTER_NAME = "Integers";
const LEVEL = 4;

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
    "tier": "S",
    "question": "A lift panel and a thermometer both show \\(0\\). What is true?",
    "options": [
      {
        "text": "each \\(0\\) is a different starting point",
        "correct": true,
        "feedback": "Correct. The lift's \\(0\\) is the ground floor and the thermometer's \\(0\\) is the freezing point of water, so each \\(0\\) is a different starting point."
      },
      {
        "text": "both 0s are the same place",
        "correct": false,
        "feedback": "Chose both 0s are the same place. Matched the two numbers and ignored what each scale measures. A lift's \\(0\\) is a floor and a thermometer's \\(0\\) is a temperature, so they are different.",
        "misconceptionId": "G6-INCOMPLETE:w1-B"
      },
      {
        "text": "both 0s mean nothing is there",
        "correct": false,
        "feedback": "Chose both 0s mean nothing is there. Read \\(0\\) as 'empty' on both, but on each scale it is a starting point: the ground floor and the freezing point of water.",
        "misconceptionId": "G6-OTHER:w1-C"
      },
      {
        "text": "the thermometer's \\(0\\) is lower than the lift's \\(0\\)",
        "correct": false,
        "feedback": "Chose the thermometer's \\(0\\) is lower than the lift's \\(0\\). Compared the two zeros as if they were on one scale. They measure different things, so neither is lower than the other.",
        "misconceptionId": "G6-COMPARE:w1-D"
      }
    ],
    "retryHint": "Ask what each scale starts counting from: a floor, or a temperature.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w1-B",
        "description": "Chose both 0s are the same place",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched the two numbers and ignored what each scale measures.",
        "remediation": "A lift's \\(0\\) is a floor and a thermometer's \\(0\\) is a temperature, so they are different."
      },
      {
        "misconceptionId": "G6-OTHER:w1-C",
        "description": "Chose both 0s mean nothing is there",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(0\\) as 'empty' on both, but on each scale it is a starting point: the ground floor and the freezing point of water.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-COMPARE:w1-D",
        "description": "Chose the thermometer's \\(0\\) is lower than the lift's \\(0\\)",
        "rootCause": "Values Not Actually Compared — Compared the two zeros as if they were on one scale.",
        "remediation": "They measure different things, so neither is lower than the other."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "tier": "C",
    "question": "After a rise of \\(7\\) degrees the reading is \\(3\\) °C. What was it before?",
    "options": [
      {
        "text": "\\(10\\) degrees above zero",
        "correct": false,
        "feedback": "Chose \\(10\\) degrees above zero. Added the \\(7\\) to the \\(3\\) instead of undoing the rise: \\(3 + 7 = 10\\). Undoing a rise subtracts it: \\(3 − 7 = −4\\).",
        "misconceptionId": "G6-SUBNEG:w2-A"
      },
      {
        "text": "\\(4\\) degrees below zero",
        "correct": true,
        "feedback": "Correct. Take the rise off the finish: \\(3 − 7 = −4\\), which is \\(4\\) below zero."
      },
      {
        "text": "\\(4\\) degrees above zero",
        "correct": false,
        "feedback": "Chose \\(4\\) degrees above zero. Took \\(3\\) from \\(7\\) and dropped the minus sign: \\(7 − 3 = 4\\). The rise is taken from the \\(3\\), which passes below zero: \\(3 − 7 = −4\\).",
        "misconceptionId": "G6-SIGNRULE:w2-C"
      },
      {
        "text": "\\(10\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(10\\) degrees below zero. Added \\(3\\) and \\(7\\) and put a minus on it because the start must be colder: \\(3 + 7 = 10\\), so \\(−10\\). The start is \\(7\\) below \\(3\\): \\(3 − 7 = −4\\).",
        "misconceptionId": "G6-NEGATIVE:w2-D"
      }
    ],
    "retryHint": "Rewind the rise: picture the reading \\(7\\) degrees lower than \\(3\\) °C and count down past zero.",
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SUBNEG:w2-A",
        "description": "Chose \\(10\\) degrees above zero",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Added the \\(7\\) to the \\(3\\) instead of undoing the rise: \\(3 + 7 = 10\\).",
        "remediation": "Undoing a rise subtracts it: \\(3 − 7 = −4\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w2-C",
        "description": "Chose \\(4\\) degrees above zero",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took \\(3\\) from \\(7\\) and dropped the minus sign: \\(7 − 3 = 4\\).",
        "remediation": "The rise is taken from the \\(3\\), which passes below zero: \\(3 − 7 = −4\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:w2-D",
        "description": "Chose \\(10\\) degrees below zero",
        "rootCause": "Negative Number Error (Temperature) — Added \\(3\\) and \\(7\\) and put a minus on it because the start must be colder: \\(3 + 7 = 10\\), so \\(−10\\).",
        "remediation": "The start is \\(7\\) below \\(3\\): \\(3 − 7 = −4\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "tier": "C",
    "question": "\\(−6\\) and \\(6\\) are \\(4\\) steps apart. Which reading is \\(1\\) step above \\(6\\)?",
    "options": [
      {
        "text": "\\(3\\) °C",
        "correct": false,
        "feedback": "Chose \\(3\\) °C. Gave the step size alone, \\(12 ÷ 4 = 3\\), and forgot to add it to \\(6\\), but the reading is \\(1\\) step above \\(6\\).",
        "misconceptionId": "G6-NEGATIVE:w3-A"
      },
      {
        "text": "\\(10\\) °C",
        "correct": false,
        "feedback": "Chose \\(10\\) °C. Took the step count \\(4\\) as the step size, \\(6 + 4 = 10\\), but the size is the gap \\(12\\) shared over \\(4\\) steps, which is \\(3\\).",
        "misconceptionId": "G6-MULTIPLES:w3-B"
      },
      {
        "text": "\\(9\\) °C",
        "correct": true,
        "feedback": "Correct. From \\(−6\\) to \\(6\\) is \\(12\\) over \\(4\\) steps, so each step is \\(3\\), and \\(6 + 3 = 9\\) °C."
      },
      {
        "text": "\\(7\\) °C",
        "correct": false,
        "feedback": "Chose \\(7\\) °C. Moved \\(1\\) unit instead of \\(1\\) step, \\(6 + 1 = 7\\), but each step is \\(3\\), not \\(1\\).",
        "misconceptionId": "G6-STEPCOUNT:w3-D"
      }
    ],
    "retryHint": "Find the gap between the two readings, share it equally among the steps, then move one step.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:w3-A",
        "description": "Chose \\(3\\) °C",
        "rootCause": "Negative Number Error (Temperature) — Gave the step size alone, \\(12 ÷ 4 = 3\\), and forgot to add it to \\(6\\), but the reading is \\(1\\) step above \\(6\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-MULTIPLES:w3-B",
        "description": "Chose \\(10\\) °C",
        "rootCause": "Multiple Missed When Counting in a Table — Took the step count \\(4\\) as the step size, \\(6 + 4 = 10\\), but the size is the gap \\(12\\) shared over \\(4\\) steps, which is \\(3\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:w3-D",
        "description": "Chose \\(7\\) °C",
        "rootCause": "Counting Pattern Step Misapplied — Moved \\(1\\) unit instead of \\(1\\) step, \\(6 + 1 = 7\\), but each step is \\(3\\), not \\(1\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "tier": "C",
    "question": "A score changes by \\((−2) × (−5) × (−1)\\) points. What is the change?",
    "options": [
      {
        "text": "\\(10\\) points",
        "correct": false,
        "feedback": "Chose \\(10\\) points. Took the sign from the last two factors only, \\((−5) × (−1) = 5\\), and ignored the first. Three negative factors leave a negative: \\((−2) × (−5) × (−1) = −10\\).",
        "misconceptionId": "G6-SIGNRULE:w4-A"
      },
      {
        "text": "\\(−8\\) points",
        "correct": false,
        "feedback": "Chose \\(−8\\) points. Added the three numbers, \\((−2) + (−5) + (−1) = −8\\), instead of multiplying. \\((−2) × (−5) × (−1) = −10\\).",
        "misconceptionId": "G6-OPSWAP:w4-B"
      },
      {
        "text": "\\(8\\) points",
        "correct": false,
        "feedback": "Chose \\(8\\) points. Added the magnitudes, \\(2 + 5 + 1 = 8\\), instead of multiplying. \\((−2) × (−5) × (−1) = −10\\).",
        "misconceptionId": "G6-OPSWAP:w4-C"
      },
      {
        "text": "\\(−10\\) points",
        "correct": true,
        "feedback": "Correct. Three negative factors leave a negative product: \\((−2) × (−5) × (−1) = −10\\)."
      }
    ],
    "retryHint": "Count the negative factors first. Pairs of negatives give a positive, so decide whether anything is left over.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:w4-A",
        "description": "Chose \\(10\\) points",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the sign from the last two factors only, \\((−5) × (−1) = 5\\), and ignored the first.",
        "remediation": "Three negative factors leave a negative: \\((−2) × (−5) × (−1) = −10\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:w4-B",
        "description": "Chose \\(−8\\) points",
        "rootCause": "Wrong Operation Substituted — Added the three numbers, \\((−2) + (−5) + (−1) = −8\\), instead of multiplying.",
        "remediation": "\\((−2) × (−5) × (−1) = −10\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:w4-C",
        "description": "Chose \\(8\\) points",
        "rootCause": "Wrong Operation Substituted — Added the magnitudes, \\(2 + 5 + 1 = 8\\), instead of multiplying.",
        "remediation": "\\((−2) × (−5) × (−1) = −10\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "tier": "C",
    "question": "A learner wrote \\(−4 &lt; −9 &lt; 2 &lt; 7\\). Which sign is wrong?",
    "options": [
      {
        "text": "none, the chain is true",
        "correct": false,
        "feedback": "Chose none, the chain is true. Read \\(−4 &lt; −9\\) as true because \\(4\\) is less than \\(9\\). A minus sign reverses that order: \\(−9\\) is the lesser of the two.",
        "misconceptionId": "G6-SIGNRULE:w5-A"
      },
      {
        "text": "the second \\(&lt;\\)",
        "correct": false,
        "feedback": "Chose the second \\(&lt;\\). Judged \\(−9 &lt; 2\\) false because \\(9\\) is more than \\(2\\) as plain digits. A negative number is less than every positive number, so \\(−9 &lt; 2\\) is right.",
        "misconceptionId": "G6-NEGATIVE:w5-B"
      },
      {
        "text": "the third \\(&lt;\\)",
        "correct": false,
        "feedback": "Chose the third \\(&lt;\\). Looked only at the last pair, \\(2\\) and \\(7\\), and judged it wrong because it has no minus sign. The pair is right, since \\(2\\) lies to the left of \\(7\\).",
        "misconceptionId": "G6-SIGNRULE:w5-C"
      },
      {
        "text": "the first \\(&lt;\\)",
        "correct": true,
        "feedback": "Correct. The number \\(−4\\) lies to the right of \\(−9\\), so \\(−4 &gt; −9\\) and the first sign is the wrong one."
      }
    ],
    "retryHint": "Check each sign on its own pair, placing both numbers of the pair on a line.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:w5-A",
        "description": "Chose none, the chain is true",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read \\(−4 &lt; −9\\) as true because \\(4\\) is less than \\(9\\).",
        "remediation": "A minus sign reverses that order: \\(−9\\) is the lesser of the two."
      },
      {
        "misconceptionId": "G6-NEGATIVE:w5-B",
        "description": "Chose the second \\(&lt;\\)",
        "rootCause": "Negative Number Error (Temperature) — Judged \\(−9 &lt; 2\\) false because \\(9\\) is more than \\(2\\) as plain digits.",
        "remediation": "A negative number is less than every positive number, so \\(−9 &lt; 2\\) is right."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w5-C",
        "description": "Chose the third \\(&lt;\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Looked only at the last pair, \\(2\\) and \\(7\\), and judged it wrong because it has no minus sign.",
        "remediation": "The pair is right, since \\(2\\) lies to the left of \\(7\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "tier": "C",
    "question": "A freezer at \\(−7\\) °C rises \\(10\\) °C to \\(3\\) °C, then falls \\(5\\) °C to \\(2\\) °C. Which step first goes wrong?",
    "options": [
      {
        "text": "the rise",
        "correct": false,
        "feedback": "Chose the rise. Added the sizes, \\(7 + 10 = 17\\), and expected \\(17\\) for the rise; the start is below zero, so the rise gives \\((−7) + 10 = 3\\).",
        "misconceptionId": "G6-ACROSS:w6-A"
      },
      {
        "text": "the fall",
        "correct": true,
        "feedback": "Correct. \\((−7) + 10 = 3\\) is right, but \\(3 − 5 = −2\\), not \\(2\\), so the fall is the first error."
      },
      {
        "text": "neither step",
        "correct": false,
        "feedback": "Chose neither step. Subtracted the smaller number from the larger, \\(5 − 3 = 2\\), the same slip as the working, so found nothing wrong; the fall passes zero, \\(3 − 5 = −2\\).",
        "misconceptionId": "G6-ACROSS:w6-C"
      },
      {
        "text": "both steps",
        "correct": false,
        "feedback": "Chose both steps. Redid the rise as \\(7 + 10 = 17\\) and the fall as \\(3 − 5 = −2\\), and marked both; \\((−7) + 10 = 3\\) is right, so only the fall is wrong.",
        "misconceptionId": "G6-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Work out each stated temperature yourself from the one before it and compare with what is written.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:w6-A",
        "description": "Chose the rise",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Added the sizes, \\(7 + 10 = 17\\), and expected \\(17\\) for the rise; the start is below zero, so the rise gives \\((−7) + 10 = 3\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-ACROSS:w6-C",
        "description": "Chose neither step",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted the smaller number from the larger, \\(5 − 3 = 2\\), the same slip as the working, so found nothing wrong; the fall passes zero, \\(3 − 5 = −2\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-D",
        "description": "Chose both steps",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Redid the rise as \\(7 + 10 = 17\\) and the fall as \\(3 − 5 = −2\\), and marked both; \\((−7) + 10 = 3\\) is right, so only the fall is wrong.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "tier": "S",
    "question": "A scale runs \\(4\\) m above a rim to \\(6\\) m below. Lowest mark?",
    "options": [
      {
        "text": "a level of \\(−6\\) m from the rim",
        "correct": true,
        "feedback": "Correct. The marks below the rim run \\(−1\\); \\(−2\\); down to \\(−6\\), so \\(−6\\) m is the lowest."
      },
      {
        "text": "a level of \\(0\\) m from the rim",
        "correct": false,
        "feedback": "Chose a level of \\(0\\) m from the rim. Took \\(0\\) as the lowest because it looks the smallest, but the marks below the rim are lower than \\(0\\).",
        "misconceptionId": "G6-NUMLINE:w7-B"
      },
      {
        "text": "a level of \\(−4\\) m from the rim",
        "correct": false,
        "feedback": "Chose a level of \\(−4\\) m from the rim. Gave the \\(4\\) a minus sign, though the \\(4\\) m is above the rim. The marks below the rim run down to \\(−6\\) m.",
        "misconceptionId": "G6-SIGNRULE:w7-C"
      },
      {
        "text": "a level of \\(4\\) m from the rim",
        "correct": false,
        "feedback": "Chose a level of \\(4\\) m from the rim. Took the first number in the stem as the answer, though \\(4\\) m is above the rim and is the highest mark.",
        "misconceptionId": "G6-NUMLINE:w7-D"
      }
    ],
    "retryHint": "List the marks from the top: above the rim, the rim, then below. Which is last?",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NUMLINE:w7-B",
        "description": "Chose a level of \\(0\\) m from the rim",
        "rootCause": "Number Line Reading Error — Took \\(0\\) as the lowest because it looks the smallest, but the marks below the rim are lower than \\(0\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G6-SIGNRULE:w7-C",
        "description": "Chose a level of \\(−4\\) m from the rim",
        "rootCause": "Sign Rule for Products and Quotients Confused — Gave the \\(4\\) a minus sign, though the \\(4\\) m is above the rim.",
        "remediation": "The marks below the rim run down to \\(−6\\) m."
      },
      {
        "misconceptionId": "G6-NUMLINE:w7-D",
        "description": "Chose a level of \\(4\\) m from the rim",
        "rootCause": "Number Line Reading Error — Took the first number in the stem as the answer, though \\(4\\) m is above the rim and is the highest mark.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "tier": "H",
    "question": "Height changes by \\(−19\\) metres each minute for \\(31\\) minutes. Estimate the total change, rounding to tens.",
    "options": [
      {
        "text": "an estimated change of \\(600\\) metres",
        "correct": false,
        "feedback": "Chose an estimated change of \\(600\\) metres. Dropped the minus from \\(−20\\) and multiplied, \\(20 × 30 = 600\\); one negative factor makes the product negative, \\((−20) × 30 = −600\\).",
        "misconceptionId": "G6-SIGNRULE:w8-A"
      },
      {
        "text": "an estimated change of \\(−589\\) metres",
        "correct": false,
        "feedback": "Chose an estimated change of \\(−589\\) metres. Multiplied \\(−19\\) by \\(31\\) without rounding, \\((−19) × 31 = −589\\); the question rounds to tens first, \\((−20) × 30 = −600\\).",
        "misconceptionId": "G6-ROUND:w8-B"
      },
      {
        "text": "an estimated change of \\(−600\\) metres",
        "correct": true,
        "feedback": "Correct. \\(−19\\) rounds to \\(−20\\) and \\(31\\) rounds to \\(30\\), then \\((−20) × 30 = −600\\)."
      },
      {
        "text": "an estimated change of \\(−50\\) metres",
        "correct": false,
        "feedback": "Chose an estimated change of \\(−50\\) metres. Added \\(−20\\) and \\(−30\\) instead of multiplying, \\((−20) + (−30) = −50\\); the change repeats every minute, so multiply, \\((−20) × 30 = −600\\).",
        "misconceptionId": "G6-OPSWAP:w8-D"
      }
    ],
    "retryHint": "Round each number to the nearest ten first, then multiply the two rounded numbers.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:w8-A",
        "description": "Chose an estimated change of \\(600\\) metres",
        "rootCause": "Sign Rule for Products and Quotients Confused — Dropped the minus from \\(−20\\) and multiplied, \\(20 × 30 = 600\\); one negative factor makes the product negative, \\((−20) × 30 = −600\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-ROUND:w8-B",
        "description": "Chose an estimated change of \\(−589\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(−19\\) by \\(31\\) without rounding, \\((−19) × 31 = −589\\); the question rounds to tens first, \\((−20) × 30 = −600\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-OPSWAP:w8-D",
        "description": "Chose an estimated change of \\(−50\\) metres",
        "rootCause": "Wrong Operation Substituted — Added \\(−20\\) and \\(−30\\) instead of multiplying, \\((−20) + (−30) = −50\\); the change repeats every minute, so multiply, \\((−20) × 30 = −600\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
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
    "tier": "S",
    "question": "Which situation does the integer \\(−9\\) describe?",
    "options": [
      {
        "text": "a bucket \\(9\\) metres above the rim",
        "correct": false,
        "feedback": "Chose a bucket \\(9\\) metres above the rim. Reversed the direction: above the rim is a positive level, \\(9\\). The minus sign in \\(−9\\) means below zero, so below the rim.",
        "misconceptionId": "G6-NEGATIVE:d1-A"
      },
      {
        "text": "a balance of ₹\\(9\\) in credit",
        "correct": false,
        "feedback": "Chose a balance of ₹\\(9\\) in credit. Took money held to be below zero as well as money owed, but a credit is above zero, so it is \\(9\\), not \\(−9\\).",
        "misconceptionId": "G6-ACROSS:d1-B"
      },
      {
        "text": "a thermometer reading of \\(9\\) °C",
        "correct": false,
        "feedback": "Chose a thermometer reading of \\(9\\) °C. Ignored the minus sign and matched only the \\(9\\). A reading of \\(9\\) °C is above zero; \\(−9\\) °C would be below.",
        "misconceptionId": "G6-SIGNRULE:d1-C"
      },
      {
        "text": "a bucket \\(9\\) metres below the rim",
        "correct": true,
        "feedback": "Correct. The minus sign means below zero, and \\(9\\) metres below the rim is \\(−9\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d1-A",
        "description": "Chose a bucket \\(9\\) metres above the rim",
        "rootCause": "Negative Number Error (Temperature) — Reversed the direction: above the rim is a positive level, \\(9\\).",
        "remediation": "The minus sign in \\(−9\\) means below zero, so below the rim."
      },
      {
        "misconceptionId": "G6-ACROSS:d1-B",
        "description": "Chose a balance of ₹\\(9\\) in credit",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Took money held to be below zero as well as money owed, but a credit is above zero, so it is \\(9\\), not \\(−9\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d1-C",
        "description": "Chose a thermometer reading of \\(9\\) °C",
        "rootCause": "Sign Rule for Products and Quotients Confused — Ignored the minus sign and matched only the \\(9\\).",
        "remediation": "A reading of \\(9\\) °C is above zero; \\(−9\\) °C would be below."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "tier": "S",
    "question": "Ledge B is \\(−4\\) metres. Ledge A is \\(9\\) metres higher. Ledge A's height?",
    "options": [
      {
        "text": "a height of \\(5\\) metres",
        "correct": true,
        "feedback": "Correct. Higher means add: \\(−4 + 9 = 5\\)."
      },
      {
        "text": "a height of \\(13\\) metres",
        "correct": false,
        "feedback": "Chose a height of \\(13\\) metres. Added \\(4\\) and \\(9\\) and dropped the minus sign: \\(4 + 9 = 13\\). The \\(4\\) metres are below zero, so they use up part of the \\(9\\): \\(−4 + 9 = 5\\).",
        "misconceptionId": "G6-SIGNRULE:d2-B"
      },
      {
        "text": "a height of \\(−5\\) metres",
        "correct": false,
        "feedback": "Chose a height of \\(−5\\) metres. Took \\(9\\) from \\(4\\) the wrong way round: \\(4 − 9 = −5\\). Higher means adding \\(9\\) to \\(−4\\): \\(−4 + 9 = 5\\).",
        "misconceptionId": "G6-ROUND:d2-C"
      },
      {
        "text": "a height of \\(−13\\) metres",
        "correct": false,
        "feedback": "Chose a height of \\(−13\\) metres. Added \\(4\\) and \\(9\\) and kept the minus sign: \\(4 + 9 = 13\\), so \\(−13\\). Higher means moving up from \\(−4\\): \\(−4 + 9 = 5\\).",
        "misconceptionId": "G6-SIGNRULE:d2-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d2-B",
        "description": "Chose a height of \\(13\\) metres",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added \\(4\\) and \\(9\\) and dropped the minus sign: \\(4 + 9 = 13\\).",
        "remediation": "The \\(4\\) metres are below zero, so they use up part of the \\(9\\): \\(−4 + 9 = 5\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d2-C",
        "description": "Chose a height of \\(−5\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Took \\(9\\) from \\(4\\) the wrong way round: \\(4 − 9 = −5\\).",
        "remediation": "Higher means adding \\(9\\) to \\(−4\\): \\(−4 + 9 = 5\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d2-D",
        "description": "Chose a height of \\(−13\\) metres",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added \\(4\\) and \\(9\\) and kept the minus sign: \\(4 + 9 = 13\\), so \\(−13\\).",
        "remediation": "Higher means moving up from \\(−4\\): \\(−4 + 9 = 5\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "tier": "T",
    "question": "A floor is \\(8\\) from zero and below floor \\(−3\\). Which floor?",
    "options": [
      {
        "text": "floor \\(8\\)",
        "correct": false,
        "feedback": "Chose floor \\(8\\). Gave the distance as the floor, floor \\(8\\), but floor \\(8\\) is not below floor \\(−3\\): the floor is on the negative side.",
        "misconceptionId": "G6-NEGATIVE:d3-A"
      },
      {
        "text": "floor \\(−8\\)",
        "correct": true,
        "feedback": "Correct. Floors \\(8\\) from zero are \\(8\\) and \\(−8\\), and only \\(−8\\) is below \\(−3\\), so the floor is floor \\(−8\\)."
      },
      {
        "text": "floor \\(−4\\)",
        "correct": false,
        "feedback": "Chose floor \\(−4\\). Took the first floor below floor \\(−3\\), ignoring that it must be \\(8\\) from zero, but floor \\(−4\\) is only \\(4\\) from zero.",
        "misconceptionId": "G6-INCOMPLETE:d3-C"
      },
      {
        "text": "floor \\(−11\\)",
        "correct": false,
        "feedback": "Chose floor \\(−11\\). Measured \\(8\\) from floor \\(−3\\) instead of from zero, \\((−3) − 8 = −11\\), but \\(8\\) from zero means floor \\(−8\\) or floor \\(8\\).",
        "misconceptionId": "G6-WRONGOP:d3-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d3-A",
        "description": "Chose floor \\(8\\)",
        "rootCause": "Negative Number Error (Temperature) — Gave the distance as the floor, floor \\(8\\), but floor \\(8\\) is not below floor \\(−3\\): the floor is on the negative side.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-C",
        "description": "Chose floor \\(−4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the first floor below floor \\(−3\\), ignoring that it must be \\(8\\) from zero, but floor \\(−4\\) is only \\(4\\) from zero.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d3-D",
        "description": "Chose floor \\(−11\\)",
        "rootCause": "Wrong Operation Substituted — Measured \\(8\\) from floor \\(−3\\) instead of from zero, \\((−3) − 8 = −11\\), but \\(8\\) from zero means floor \\(−8\\) or floor \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "tier": "H",
    "question": "Start at \\(4\\) points. Add \\(−6\\), then multiply the total by \\(−3\\). Result?",
    "options": [
      {
        "text": "\\(22\\) points",
        "correct": false,
        "feedback": "Chose \\(22\\) points. Multiplied only the \\(−6\\) by \\(−3\\), \\((−6) × (−3) = 18\\), then added \\(4\\) to it. The multiplication applies to the total after adding: \\(4 + (−6) = −2\\), and \\((−2) × (−3) = 6\\).",
        "misconceptionId": "G6-INCOMPLETE:d4-A"
      },
      {
        "text": "\\(−18\\) points",
        "correct": false,
        "feedback": "Chose \\(−18\\) points. Multiplied only the \\(4\\) by \\(−3\\), \\(4 × (−3) = −12\\), then added \\(−6\\). The multiplication applies to the total after adding: \\(4 + (−6) = −2\\), and \\((−2) × (−3) = 6\\).",
        "misconceptionId": "G6-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(6\\) points",
        "correct": true,
        "feedback": "Correct. First \\(4 + (−6) = −2\\). Then \\((−2) × (−3) = 6\\), since two negatives give a positive."
      },
      {
        "text": "\\(−6\\) points",
        "correct": false,
        "feedback": "Chose \\(−6\\) points. Added to get \\(−2\\), then multiplied by \\(−3\\) and kept a minus, as if two negatives made a negative. Two negative factors make a positive: \\((−2) × (−3) = 6\\).",
        "misconceptionId": "G6-SIGNRULE:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d4-A",
        "description": "Chose \\(22\\) points",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(−6\\) by \\(−3\\), \\((−6) × (−3) = 18\\), then added \\(4\\) to it.",
        "remediation": "The multiplication applies to the total after adding: \\(4 + (−6) = −2\\), and \\((−2) × (−3) = 6\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-B",
        "description": "Chose \\(−18\\) points",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(4\\) by \\(−3\\), \\(4 × (−3) = −12\\), then added \\(−6\\).",
        "remediation": "The multiplication applies to the total after adding: \\(4 + (−6) = −2\\), and \\((−2) × (−3) = 6\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d4-D",
        "description": "Chose \\(−6\\) points",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added to get \\(−2\\), then multiplied by \\(−3\\) and kept a minus, as if two negatives made a negative.",
        "remediation": "Two negative factors make a positive: \\((−2) × (−3) = 6\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "tier": "C",
    "question": "Greatest to least: \\(−5\\); \\(5\\); \\(−2\\); \\(0\\).",
    "options": [
      {
        "text": "\\(−5\\); \\(−2\\); \\(0\\); \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\); \\(−2\\); \\(0\\); \\(5\\). Arranged the numbers from least to greatest, which is ascending order. Greatest to least starts at \\(5\\) and ends at \\(−5\\).",
        "misconceptionId": "G6-COMPARE:d5-A"
      },
      {
        "text": "\\(5\\); \\(0\\); \\(−2\\); \\(−5\\)",
        "correct": true,
        "feedback": "Correct. The order from right to left on the line is \\(5\\), then \\(0\\), then \\(−2\\), then \\(−5\\)."
      },
      {
        "text": "\\(0\\); \\(5\\); \\(−2\\); \\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(0\\); \\(5\\); \\(−2\\); \\(−5\\). Put \\(0\\) first as if it were the greatest, above the positive number. Zero lies to the left of \\(5\\), so \\(5\\) comes first.",
        "misconceptionId": "G6-NEGATIVE:d5-C"
      },
      {
        "text": "\\(5\\); \\(−5\\); \\(−2\\); \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(5\\); \\(−5\\); \\(−2\\); \\(0\\). Ordered the numbers by size with the signs ignored, \\(5\\), \\(5\\), \\(2\\), \\(0\\), putting the positive first. A minus sign puts a number to the left of \\(0\\), so \\(−5\\) and \\(−2\\) come after \\(0\\).",
        "misconceptionId": "G6-NEGATIVE:d5-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d5-A",
        "description": "Chose \\(−5\\); \\(−2\\); \\(0\\); \\(5\\)",
        "rootCause": "Values Not Actually Compared — Arranged the numbers from least to greatest, which is ascending order.",
        "remediation": "Greatest to least starts at \\(5\\) and ends at \\(−5\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d5-C",
        "description": "Chose \\(0\\); \\(5\\); \\(−2\\); \\(−5\\)",
        "rootCause": "Negative Number Error (Temperature) — Put \\(0\\) first as if it were the greatest, above the positive number.",
        "remediation": "Zero lies to the left of \\(5\\), so \\(5\\) comes first."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d5-D",
        "description": "Chose \\(5\\); \\(−5\\); \\(−2\\); \\(0\\)",
        "rootCause": "Negative Number Error (Temperature) — Ordered the numbers by size with the signs ignored, \\(5\\), \\(5\\), \\(2\\), \\(0\\), putting the positive first.",
        "remediation": "A minus sign puts a number to the left of \\(0\\), so \\(−5\\) and \\(−2\\) come after \\(0\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "tier": "T",
    "question": "Temperatures: \\(−7\\) °C; \\(2\\) °C; \\(−12\\) °C. How far is the coldest below the warmest?",
    "options": [
      {
        "text": "\\(9\\) °C below the warmest reading",
        "correct": false,
        "feedback": "Chose \\(9\\) °C below the warmest reading. Ordered by the size of the digits and took \\(−7\\) as the coldest, then found the gap to \\(2\\), \\(2 − (−7) = 9\\); \\(−12\\) is colder than \\(−7\\), so the gap is \\(2 − (−12) = 14\\).",
        "misconceptionId": "G6-RULE:d6-A"
      },
      {
        "text": "\\(10\\) °C below the warmest reading",
        "correct": false,
        "feedback": "Chose \\(10\\) °C below the warmest reading. Subtracted the sizes, \\(12 − 2 = 10\\), as if both were above zero; the gap from \\(−12\\) up to \\(2\\) passes zero, \\(2 − (−12) = 14\\).",
        "misconceptionId": "G6-ACROSS:d6-B"
      },
      {
        "text": "\\(19\\) °C below the warmest reading",
        "correct": false,
        "feedback": "Chose \\(19\\) °C below the warmest reading. Added the sizes of the two negative readings, \\(12 + 7 = 19\\), and never used the warmest; the warmest is \\(2\\), so the gap is \\(2 − (−12) = 14\\).",
        "misconceptionId": "G6-RULE:d6-C"
      },
      {
        "text": "\\(14\\) °C below the warmest reading",
        "correct": true,
        "feedback": "Correct. The coldest is \\(−12\\) and the warmest is \\(2\\), so the gap is \\(2 − (−12) = 14\\) degrees."
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:d6-A",
        "description": "Chose \\(9\\) °C below the warmest reading",
        "rootCause": "Sequence Rule Misread — Ordered by the size of the digits and took \\(−7\\) as the coldest, then found the gap to \\(2\\), \\(2 − (−7) = 9\\); \\(−12\\) is colder than \\(−7\\), so the gap is \\(2 − (−12) = 14\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-ACROSS:d6-B",
        "description": "Chose \\(10\\) °C below the warmest reading",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted the sizes, \\(12 − 2 = 10\\), as if both were above zero; the gap from \\(−12\\) up to \\(2\\) passes zero, \\(2 − (−12) = 14\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-RULE:d6-C",
        "description": "Chose \\(19\\) °C below the warmest reading",
        "rootCause": "Sequence Rule Misread — Added the sizes of the two negative readings, \\(12 + 7 = 19\\), and never used the warmest; the warmest is \\(2\\), so the gap is \\(2 − (−12) = 14\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "tier": "S",
    "question": "A lift button reads \\(−5\\). Which floor is that?",
    "options": [
      {
        "text": "\\(5\\) floors below ground",
        "correct": true,
        "feedback": "Correct. The minus sign means below zero, and \\(−5\\) is \\(5\\) steps below \\(0\\), so \\(5\\) floors below ground."
      },
      {
        "text": "\\(4\\) floors below ground",
        "correct": false,
        "feedback": "Chose \\(4\\) floors below ground. Counted the ground floor as the first of the \\(5\\): \\(0\\); \\(−1\\); \\(−2\\); \\(−3\\); \\(−4\\). The first floor below ground is \\(−1\\), so \\(−5\\) is \\(5\\) floors below.",
        "misconceptionId": "G6-ORIGIN:d7-B"
      },
      {
        "text": "\\(5\\) floors above ground",
        "correct": false,
        "feedback": "Chose \\(5\\) floors above ground. Reversed the direction, reading the minus sign as upward. A minus sign means below zero, so below ground.",
        "misconceptionId": "G6-SIGNRULE:d7-C"
      },
      {
        "text": "\\(6\\) floors below ground",
        "correct": false,
        "feedback": "Chose \\(6\\) floors below ground. Started at \\(−1\\) and then counted \\(5\\) more floors down to \\(−6\\), one past the \\(5\\) needed. \\(−5\\) is \\(5\\) floors below ground.",
        "misconceptionId": "G6-ORIGIN:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORIGIN:d7-B",
        "description": "Chose \\(4\\) floors below ground",
        "rootCause": "Count Through the Origin Miscounted — Counted the ground floor as the first of the \\(5\\): \\(0\\); \\(−1\\); \\(−2\\); \\(−3\\); \\(−4\\).",
        "remediation": "The first floor below ground is \\(−1\\), so \\(−5\\) is \\(5\\) floors below."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d7-C",
        "description": "Chose \\(5\\) floors above ground",
        "rootCause": "Sign Rule for Products and Quotients Confused — Reversed the direction, reading the minus sign as upward.",
        "remediation": "A minus sign means below zero, so below ground."
      },
      {
        "misconceptionId": "G6-ORIGIN:d7-D",
        "description": "Chose \\(6\\) floors below ground",
        "rootCause": "Count Through the Origin Miscounted — Started at \\(−1\\) and then counted \\(5\\) more floors down to \\(−6\\), one past the \\(5\\) needed.",
        "remediation": "\\(−5\\) is \\(5\\) floors below ground."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "tier": "C",
    "question": "Two scores add to \\(−2\\) points. One score is \\(6\\) points. The other score?",
    "options": [
      {
        "text": "\\(4\\) points",
        "correct": false,
        "feedback": "Chose \\(4\\) points. Added the \\(6\\) to the total instead of taking it away: \\(−2 + 6 = 4\\). The other score is the total less \\(6\\): \\(−2 − 6 = −8\\).",
        "misconceptionId": "G6-OPSWAP:d8-A"
      },
      {
        "text": "\\(−4\\) points",
        "correct": false,
        "feedback": "Chose \\(−4\\) points. Took \\(6\\) from \\(2\\) the wrong way round: \\(2 − 6 = −4\\). The total is \\(−2\\), so \\(−2 − 6 = −8\\).",
        "misconceptionId": "G6-ROUND:d8-B"
      },
      {
        "text": "\\(−8\\) points",
        "correct": true,
        "feedback": "Correct. The other score is the total less the known one: \\(−2 − 6 = −8\\). Check: \\(6 + (−8) = −2\\)."
      },
      {
        "text": "\\(8\\) points",
        "correct": false,
        "feedback": "Chose \\(8\\) points. Added \\(2\\) and \\(6\\) and dropped the minus sign: \\(2 + 6 = 8\\). The total is below zero, so the missing score is \\(−2 − 6 = −8\\).",
        "misconceptionId": "G6-SIGNRULE:d8-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d8-A",
        "description": "Chose \\(4\\) points",
        "rootCause": "Wrong Operation Substituted — Added the \\(6\\) to the total instead of taking it away: \\(−2 + 6 = 4\\).",
        "remediation": "The other score is the total less \\(6\\): \\(−2 − 6 = −8\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d8-B",
        "description": "Chose \\(−4\\) points",
        "rootCause": "Rounding or Significant Figures Error — Took \\(6\\) from \\(2\\) the wrong way round: \\(2 − 6 = −4\\).",
        "remediation": "The total is \\(−2\\), so \\(−2 − 6 = −8\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d8-D",
        "description": "Chose \\(8\\) points",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added \\(2\\) and \\(6\\) and dropped the minus sign: \\(2 + 6 = 8\\).",
        "remediation": "The total is below zero, so the missing score is \\(−2 − 6 = −8\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "tier": "H",
    "question": "\\(−14\\) and \\(10\\) are \\(8\\) steps apart. Which mark is halfway between?",
    "options": [
      {
        "text": "mark \\(−4\\)",
        "correct": false,
        "feedback": "Chose mark \\(−4\\). Added the two marks without halving, \\((−14) + 10 = −4\\), but halfway needs half of the gap.",
        "misconceptionId": "G6-RULE:d9-A"
      },
      {
        "text": "mark \\(−2\\)",
        "correct": true,
        "feedback": "Correct. From \\(−14\\) to \\(10\\) is \\(24\\) over \\(8\\) steps, so each step is \\(3\\); halfway is \\(4\\) steps, and \\((−14) + 4 × 3 = −2\\)."
      },
      {
        "text": "mark \\(2\\)",
        "correct": false,
        "feedback": "Chose mark \\(2\\). Subtracted the magnitudes, \\(14 − 10 = 4\\) and \\(4 ÷ 2 = 2\\), but \\(−14\\) and \\(10\\) are on opposite sides of \\(0\\), so the gap is \\(24\\).",
        "misconceptionId": "G6-ACROSS:d9-C"
      },
      {
        "text": "mark \\(−10\\)",
        "correct": false,
        "feedback": "Chose mark \\(−10\\). Moved \\(4\\) units instead of \\(4\\) steps, \\((−14) + 4 = −10\\), but each step is \\(3\\), so halfway is \\(12\\) from \\(−14\\).",
        "misconceptionId": "G6-NUMLINE:d9-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:d9-A",
        "description": "Chose mark \\(−4\\)",
        "rootCause": "Sequence Rule Misread — Added the two marks without halving, \\((−14) + 10 = −4\\), but halfway needs half of the gap.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-ACROSS:d9-C",
        "description": "Chose mark \\(2\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted the magnitudes, \\(14 − 10 = 4\\) and \\(4 ÷ 2 = 2\\), but \\(−14\\) and \\(10\\) are on opposite sides of \\(0\\), so the gap is \\(24\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-NUMLINE:d9-D",
        "description": "Chose mark \\(−10\\)",
        "rootCause": "Number Line Reading Error — Moved \\(4\\) units instead of \\(4\\) steps, \\((−14) + 4 = −10\\), but each step is \\(3\\), so halfway is \\(12\\) from \\(−14\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "tier": "T",
    "question": "Score \\(2\\) points. Multiply \\(3\\) by \\(−2\\), then subtract that result from the score.",
    "options": [
      {
        "text": "\\(8\\) points",
        "correct": true,
        "feedback": "Correct. First \\(3 × (−2) = −6\\). Then subtracting a negative adds: \\(2 − (−6) = 8\\)."
      },
      {
        "text": "\\(−8\\) points",
        "correct": false,
        "feedback": "Chose \\(−8\\) points. Subtracted the score from the result, \\((−6) − 2 = −8\\), the wrong way round. The result is taken from the score: \\(2 − (−6) = 8\\).",
        "misconceptionId": "G6-ROUND:d10-B"
      },
      {
        "text": "\\(−4\\) points",
        "correct": false,
        "feedback": "Chose \\(−4\\) points. Treated the product \\(−6\\) as \\(6\\) when subtracting, \\(2 − 6 = −4\\). Taking away \\(−6\\) adds \\(6\\): \\(2 − (−6) = 8\\).",
        "misconceptionId": "G6-WRONGOP:d10-C"
      },
      {
        "text": "\\(2\\) points",
        "correct": false,
        "feedback": "Chose \\(2\\) points. Subtracted \\(3\\) from the score first, \\(2 − 3 = −1\\), then multiplied by \\(−2\\). The product is made first: \\(3 × (−2) = −6\\), and \\(2 − (−6) = 8\\).",
        "misconceptionId": "G6-OTHER:d10-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d10-B",
        "description": "Chose \\(−8\\) points",
        "rootCause": "Rounding or Significant Figures Error — Subtracted the score from the result, \\((−6) − 2 = −8\\), the wrong way round.",
        "remediation": "The result is taken from the score: \\(2 − (−6) = 8\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d10-C",
        "description": "Chose \\(−4\\) points",
        "rootCause": "Wrong Operation Substituted — Treated the product \\(−6\\) as \\(6\\) when subtracting, \\(2 − 6 = −4\\).",
        "remediation": "Taking away \\(−6\\) adds \\(6\\): \\(2 − (−6) = 8\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d10-D",
        "description": "Chose \\(2\\) points",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted \\(3\\) from the score first, \\(2 − 3 = −1\\), then multiplied by \\(−2\\).",
        "remediation": "The product is made first: \\(3 × (−2) = −6\\), and \\(2 − (−6) = 8\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "tier": "C",
    "question": "Which comparison is true?",
    "options": [
      {
        "text": "\\(−14 &gt; −4\\)",
        "correct": false,
        "feedback": "Chose \\(−14 &gt; −4\\). Counted digits, and two digits beat one, so \\(−14\\) looked the greater. The number \\(−14\\) lies to the left of \\(−4\\), so \\(−14 &lt; −4\\).",
        "misconceptionId": "G6-COUNT:d11-A"
      },
      {
        "text": "\\(−7 &lt; −27\\)",
        "correct": false,
        "feedback": "Chose \\(−7 &lt; −27\\). Compared \\(7\\) with \\(27\\) and carried the order over to the negatives unchanged. The number \\(−27\\) lies to the left of \\(−7\\), so \\(−7 &gt; −27\\).",
        "misconceptionId": "G6-CARRY:d11-B"
      },
      {
        "text": "\\(−6 &gt; 0\\)",
        "correct": false,
        "feedback": "Chose \\(−6 &gt; 0\\). Read \\(6 &gt; 0\\) and carried that order over to \\(−6\\) and \\(0\\). A negative number is less than \\(0\\), so \\(−6 &lt; 0\\).",
        "misconceptionId": "G6-CARRY:d11-C"
      },
      {
        "text": "\\(−13 &gt; −31\\)",
        "correct": true,
        "feedback": "Correct. \\(−13\\) lies to the right of \\(−31\\) on the line, so \\(−13\\) is greater than \\(−31\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d11-A",
        "description": "Chose \\(−14 &gt; −4\\)",
        "rootCause": "Counting Off-By-One — Counted digits, and two digits beat one, so \\(−14\\) looked the greater.",
        "remediation": "The number \\(−14\\) lies to the left of \\(−4\\), so \\(−14 &lt; −4\\)."
      },
      {
        "misconceptionId": "G6-CARRY:d11-B",
        "description": "Chose \\(−7 &lt; −27\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Compared \\(7\\) with \\(27\\) and carried the order over to the negatives unchanged.",
        "remediation": "The number \\(−27\\) lies to the left of \\(−7\\), so \\(−7 &gt; −27\\)."
      },
      {
        "misconceptionId": "G6-CARRY:d11-C",
        "description": "Chose \\(−6 &gt; 0\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Read \\(6 &gt; 0\\) and carried that order over to \\(−6\\) and \\(0\\).",
        "remediation": "A negative number is less than \\(0\\), so \\(−6 &lt; 0\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "tier": "S",
    "question": "Dividing a score by \\(−4\\) gives \\(−2\\). Starting score?",
    "options": [
      {
        "text": "a starting score of \\(−8\\) points",
        "correct": false,
        "feedback": "Chose a starting score of \\(−8\\) points. Multiplied the sizes, \\(2 × 4 = 8\\), and wrote a negative, believing two negatives make a negative; \\((−2) × (−4) = 8\\).",
        "misconceptionId": "G6-SIGNRULE:d12-A"
      },
      {
        "text": "a starting score of \\(−6\\) points",
        "correct": false,
        "feedback": "Chose a starting score of \\(−6\\) points. Added the two numbers instead of multiplying, \\((−2) + (−4) = −6\\); undoing a division needs a multiplication, \\((−2) × (−4) = 8\\).",
        "misconceptionId": "G6-SUBNEG:d12-B"
      },
      {
        "text": "a starting score of \\(8\\) points",
        "correct": true,
        "feedback": "Correct. Undo the division by multiplying: \\((−2) × (−4) = 8\\)."
      },
      {
        "text": "a starting score of \\(6\\) points",
        "correct": false,
        "feedback": "Chose a starting score of \\(6\\) points. Subtracted \\(−2\\) from \\(4\\), \\(4 − (−2) = 6\\), mixing up the operation; undoing a division by \\(−4\\) means multiplying by \\(−4\\), \\((−2) × (−4) = 8\\).",
        "misconceptionId": "G6-SUBNEG:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:d12-A",
        "description": "Chose a starting score of \\(−8\\) points",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied the sizes, \\(2 × 4 = 8\\), and wrote a negative, believing two negatives make a negative; \\((−2) × (−4) = 8\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-SUBNEG:d12-B",
        "description": "Chose a starting score of \\(−6\\) points",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Added the two numbers instead of multiplying, \\((−2) + (−4) = −6\\); undoing a division needs a multiplication, \\((−2) × (−4) = 8\\).",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      },
      {
        "misconceptionId": "G6-SUBNEG:d12-D",
        "description": "Chose a starting score of \\(6\\) points",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Subtracted \\(−2\\) from \\(4\\), \\(4 − (−2) = 6\\), mixing up the operation; undoing a division by \\(−4\\) means multiplying by \\(−4\\), \\((−2) × (−4) = 8\\).",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "tier": "H",
    "question": "A stone is at \\(−7\\) m from a well's rim. Where is its opposite?",
    "options": [
      {
        "text": "\\(7\\) metres below the rim",
        "correct": false,
        "feedback": "Chose \\(7\\) metres below the rim. Kept the stone's own level, \\(−7\\), without reversing the sign. The opposite of \\(−7\\) is \\(7\\), which is above the rim.",
        "misconceptionId": "G6-SIGN:d13-A"
      },
      {
        "text": "level with the rim",
        "correct": false,
        "feedback": "Chose level with the rim. Took the opposite as \\(0\\), the starting point of the scale. The opposite of \\(−7\\) is \\(7\\), the same distance from \\(0\\) on the other side.",
        "misconceptionId": "G6-WRONGOP:d13-B"
      },
      {
        "text": "\\(7\\) metres above the rim",
        "correct": true,
        "feedback": "Correct. \\(−7\\) is \\(7\\) metres below the rim; its opposite is \\(7\\), the same distance from \\(0\\) on the other side, which is \\(7\\) metres above the rim."
      },
      {
        "text": "\\(14\\) metres above the rim",
        "correct": false,
        "feedback": "Chose \\(14\\) metres above the rim. Found the gap between \\(−7\\) and \\(7\\), which is \\(7 − (−7) = 14\\), instead of the opposite itself. The opposite is \\(7\\), which is \\(7\\) metres above the rim.",
        "misconceptionId": "G6-RULE:d13-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d13-A",
        "description": "Chose \\(7\\) metres below the rim",
        "rootCause": "Sign Error (Negative Numbers) — Kept the stone's own level, \\(−7\\), without reversing the sign.",
        "remediation": "The opposite of \\(−7\\) is \\(7\\), which is above the rim."
      },
      {
        "misconceptionId": "G6-WRONGOP:d13-B",
        "description": "Chose level with the rim",
        "rootCause": "Wrong Operation Substituted — Took the opposite as \\(0\\), the starting point of the scale.",
        "remediation": "The opposite of \\(−7\\) is \\(7\\), the same distance from \\(0\\) on the other side."
      },
      {
        "misconceptionId": "G6-RULE:d13-D",
        "description": "Chose \\(14\\) metres above the rim",
        "rootCause": "Sequence Rule Misread — Found the gap between \\(−7\\) and \\(7\\), which is \\(7 − (−7) = 14\\), instead of the opposite itself.",
        "remediation": "The opposite is \\(7\\), which is \\(7\\) metres above the rim."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "tier": "T",
    "question": "A reading is \\(3\\) °C. Subtract \\((−5)\\), then add \\((−12)\\), then subtract \\((−2)\\). Final reading?",
    "options": [
      {
        "text": "\\(2\\) degrees below zero",
        "correct": true,
        "feedback": "Correct. \\(3 − (−5) = 8\\); then \\(8 + (−12) = −4\\); then \\(−4 − (−2) = −2\\), which is \\(2\\) below zero."
      },
      {
        "text": "\\(22\\) degrees above zero",
        "correct": false,
        "feedback": "Chose \\(22\\) degrees above zero. Added \\(12\\) where the stem adds \\((−12)\\): \\(3 + 5 + 12 + 2 = 22\\). Adding \\((−12)\\) takes \\(12\\) away: \\(8 + (−12) = −4\\).",
        "misconceptionId": "G6-WRONGOP:d14-B"
      },
      {
        "text": "\\(6\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(6\\) degrees below zero. Handled the first two steps correctly but took \\(2\\) away at the last step: \\(8 + (−12) = −4\\), then \\(−4 − 2 = −6\\). Subtracting \\((−2)\\) adds \\(2\\): \\(−4 − (−2) = −2\\).",
        "misconceptionId": "G6-STEPCOUNT:d14-C"
      },
      {
        "text": "\\(16\\) degrees below zero",
        "correct": false,
        "feedback": "Chose \\(16\\) degrees below zero. Took away \\(5\\) and \\(2\\) where the stem subtracts \\((−5)\\) and \\((−2)\\): \\(3 − 5 + (−12) − 2 = −16\\). Each subtracted negative adds: \\(3 − (−5) = 8\\).",
        "misconceptionId": "G6-SUBNEG:d14-D"
      }
    ],
    "backward": "Finding the difference between positive and negative integers in a context, from Stage 6, extended here beyond a difference in context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d14-B",
        "description": "Chose \\(22\\) degrees above zero",
        "rootCause": "Wrong Operation Substituted — Added \\(12\\) where the stem adds \\((−12)\\): \\(3 + 5 + 12 + 2 = 22\\).",
        "remediation": "Adding \\((−12)\\) takes \\(12\\) away: \\(8 + (−12) = −4\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d14-C",
        "description": "Chose \\(6\\) degrees below zero",
        "rootCause": "Counting Pattern Step Misapplied — Handled the first two steps correctly but took \\(2\\) away at the last step: \\(8 + (−12) = −4\\), then \\(−4 − 2 = −6\\).",
        "remediation": "Subtracting \\((−2)\\) adds \\(2\\): \\(−4 − (−2) = −2\\)."
      },
      {
        "misconceptionId": "G6-SUBNEG:d14-D",
        "description": "Chose \\(16\\) degrees below zero",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Took away \\(5\\) and \\(2\\) where the stem subtracts \\((−5)\\) and \\((−2)\\): \\(3 − 5 + (−12) − 2 = −16\\).",
        "remediation": "Each subtracted negative adds: \\(3 − (−5) = 8\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "tier": "C",
    "question": "Marks every \\(4\\). A is \\(3\\) steps left of \\(0\\); B is \\(2\\) steps right of A. Which number is B?",
    "options": [
      {
        "text": "mark \\(−20\\)",
        "correct": false,
        "feedback": "Chose mark \\(−20\\). Moved left from A instead of right, \\((−12) − 8 = −20\\), but B is right of A.",
        "misconceptionId": "G6-WRONGOP:d15-A"
      },
      {
        "text": "mark \\(−10\\)",
        "correct": false,
        "feedback": "Chose mark \\(−10\\). Moved \\(2\\) units instead of \\(2\\) steps, \\((−12) + 2 = −10\\), but each step is \\(4\\), so B is \\(8\\) right of A.",
        "misconceptionId": "G6-STEPCOUNT:d15-B"
      },
      {
        "text": "mark \\(4\\)",
        "correct": false,
        "feedback": "Chose mark \\(4\\). Subtracted the magnitudes, \\(12 − 8 = 4\\), and lost the sign, but A is left of \\(0\\) and B is still left of \\(0\\), at \\(−4\\).",
        "misconceptionId": "G6-SIGN:d15-C"
      },
      {
        "text": "mark \\(−4\\)",
        "correct": true,
        "feedback": "Correct. A is \\(3 × 4 = 12\\) left of \\(0\\), which is \\(−12\\); B is \\(2 × 4 = 8\\) right of A, and \\((−12) + 8 = −4\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d15-A",
        "description": "Chose mark \\(−20\\)",
        "rootCause": "Wrong Operation Substituted — Moved left from A instead of right, \\((−12) − 8 = −20\\), but B is right of A.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d15-B",
        "description": "Chose mark \\(−10\\)",
        "rootCause": "Counting Pattern Step Misapplied — Moved \\(2\\) units instead of \\(2\\) steps, \\((−12) + 2 = −10\\), but each step is \\(4\\), so B is \\(8\\) right of A.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-SIGN:d15-C",
        "description": "Chose mark \\(4\\)",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted the magnitudes, \\(12 − 8 = 4\\), and lost the sign, but A is left of \\(0\\) and B is still left of \\(0\\), at \\(−4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing integers",
    "tier": "S",
    "question": "Ravi's score is \\(4\\) times Meena's. Meena scores \\(−7\\) points. Ravi's score?",
    "options": [
      {
        "text": "\\(−3\\) points",
        "correct": false,
        "feedback": "Chose \\(−3\\) points. Added \\(4\\) to \\(−7\\) instead of multiplying, \\((−7) + 4 = −3\\). 'Times' means multiply: \\(4 × (−7) = −28\\).",
        "misconceptionId": "G6-OPSWAP:d16-A"
      },
      {
        "text": "\\(−28\\) points",
        "correct": true,
        "feedback": "Correct. Four times a score of \\(−7\\) is \\(4 × (−7) = −28\\)."
      },
      {
        "text": "\\(28\\) points",
        "correct": false,
        "feedback": "Chose \\(28\\) points. Dropped the minus sign, so a negative score became positive. Meena's score is \\(−7\\), and \\(4 × (−7) = −28\\).",
        "misconceptionId": "G6-SIGNRULE:d16-C"
      },
      {
        "text": "\\(−32\\) points",
        "correct": false,
        "feedback": "Chose \\(−32\\) points. Used \\(8 × 4 = 32\\) in place of \\(7 × 4 = 28\\). The correct product is \\(4 × (−7) = −28\\).",
        "misconceptionId": "G6-TABLES:d16-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d16-A",
        "description": "Chose \\(−3\\) points",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) to \\(−7\\) instead of multiplying, \\((−7) + 4 = −3\\). 'Times' means multiply: \\(4 × (−7) = −28\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d16-C",
        "description": "Chose \\(28\\) points",
        "rootCause": "Sign Rule for Products and Quotients Confused — Dropped the minus sign, so a negative score became positive.",
        "remediation": "Meena's score is \\(−7\\), and \\(4 × (−7) = −28\\)."
      },
      {
        "misconceptionId": "G6-TABLES:d16-D",
        "description": "Chose \\(−32\\) points",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Used \\(8 × 4 = 32\\) in place of \\(7 × 4 = 28\\).",
        "remediation": "The correct product is \\(4 × (−7) = −28\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "tier": "H",
    "question": "From \\(−8\\); \\(8\\); \\(−3\\); \\(3\\); \\(0\\), which is the second least?",
    "options": [
      {
        "text": "\\(−3\\) is the second least",
        "correct": true,
        "feedback": "Correct. Ordered left to right: \\(−8\\), \\(−3\\), \\(0\\), \\(3\\), \\(8\\), so the second least is \\(−3\\)."
      },
      {
        "text": "\\(−8\\) is the second least",
        "correct": false,
        "feedback": "Chose \\(−8\\) is the second least. Placed \\(0\\) as the least number, below the negatives, so \\(−8\\) came second. Zero lies to the right of \\(−8\\) and \\(−3\\), so it is not the least.",
        "misconceptionId": "G6-SIGN:d17-B"
      },
      {
        "text": "\\(0\\) is the second least",
        "correct": false,
        "feedback": "Chose \\(0\\) is the second least. Took the middle value of the five instead of the second from the left. The order is \\(−8\\), \\(−3\\), \\(0\\), \\(3\\), \\(8\\), and the middle is \\(0\\).",
        "misconceptionId": "G6-WRONGOP:d17-C"
      },
      {
        "text": "\\(3\\) is the second least",
        "correct": false,
        "feedback": "Chose \\(3\\) is the second least. Ranked the numbers by distance from \\(0\\), which puts \\(0\\) first, and took the positive \\(3\\) of the pair \\(3\\) and \\(−3\\) as second. The order along the line is what counts, and \\(3\\) is fourth from the left.",
        "misconceptionId": "G6-NEGATIVE:d17-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d17-B",
        "description": "Chose \\(−8\\) is the second least",
        "rootCause": "Sign Error (Negative Numbers) — Placed \\(0\\) as the least number, below the negatives, so \\(−8\\) came second.",
        "remediation": "Zero lies to the right of \\(−8\\) and \\(−3\\), so it is not the least."
      },
      {
        "misconceptionId": "G6-WRONGOP:d17-C",
        "description": "Chose \\(0\\) is the second least",
        "rootCause": "Wrong Operation Substituted — Took the middle value of the five instead of the second from the left.",
        "remediation": "The order is \\(−8\\), \\(−3\\), \\(0\\), \\(3\\), \\(8\\), and the middle is \\(0\\)."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d17-D",
        "description": "Chose \\(3\\) is the second least",
        "rootCause": "Negative Number Error (Temperature) — Ranked the numbers by distance from \\(0\\), which puts \\(0\\) first, and took the positive \\(3\\) of the pair \\(3\\) and \\(−3\\) as second.",
        "remediation": "The order along the line is what counts, and \\(3\\) is fourth from the left."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "tier": "H",
    "question": "\\(a = −6\\); \\(b = a × 3 = −18\\); \\(c = b − a = −24\\). First error?",
    "options": [
      {
        "text": "the value of b",
        "correct": false,
        "feedback": "Chose the value of b. Multiplied the sizes, \\(6 × 3 = 18\\), and thought the product should be positive; a negative times a positive is negative, \\((−6) × 3 = −18\\), so b is right.",
        "misconceptionId": "G6-NEGATIVE:d18-A"
      },
      {
        "text": "both values",
        "correct": false,
        "feedback": "Chose both values. Found c wrong, then doubted b as well and replaced \\((−6) × 3\\) by \\(6 × 3 = 18\\); but \\(b = −18\\) is right, and only c is wrong, \\((−18) − (−6) = −12\\).",
        "misconceptionId": "G6-INCOMPLETE:d18-B"
      },
      {
        "text": "the value of c",
        "correct": true,
        "feedback": "Correct. \\((−6) × 3 = −18\\) is right, but \\((−18) − (−6) = −12\\), not \\(−24\\), so the value of c is the first error."
      },
      {
        "text": "neither value",
        "correct": false,
        "feedback": "Chose neither value. Subtracted \\(−6\\) from \\(−18\\) as \\((−18) − 6 = −24\\), the same slip as the working, so found nothing wrong; subtracting \\(−6\\) adds \\(6\\), \\((−18) − (−6) = −12\\).",
        "misconceptionId": "G6-WRONGOP:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:d18-A",
        "description": "Chose the value of b",
        "rootCause": "Negative Number Error (Temperature) — Multiplied the sizes, \\(6 × 3 = 18\\), and thought the product should be positive; a negative times a positive is negative, \\((−6) × 3 = −18\\), so b is right.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d18-B",
        "description": "Chose both values",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found c wrong, then doubted b as well and replaced \\((−6) × 3\\) by \\(6 × 3 = 18\\); but \\(b = −18\\) is right, and only c is wrong, \\((−18) − (−6) = −12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d18-D",
        "description": "Chose neither value",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(−6\\) from \\(−18\\) as \\((−18) − 6 = −24\\), the same slip as the working, so found nothing wrong; subtracting \\(−6\\) adds \\(6\\), \\((−18) − (−6) = −12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "tier": "H",
    "question": "Marks every \\(4\\) on A, every \\(10\\) on B. Which is the nearest mark left of \\(0\\) on both lines?",
    "options": [
      {
        "text": "mark \\(−40\\)",
        "correct": false,
        "feedback": "Chose mark \\(−40\\). Multiplied the step sizes, \\(4 × 10 = 40\\), but a mark nearer to \\(0\\) is on both lines: \\(−20\\) is \\(5\\) steps on A and \\(2\\) on B.",
        "misconceptionId": "G6-NUMLINE:d19-A"
      },
      {
        "text": "mark \\(−6\\)",
        "correct": false,
        "feedback": "Chose mark \\(−6\\). Subtracted the step sizes, \\(10 − 4 = 6\\), but \\(−6\\) is not on either line: it is not a mark of \\(4\\) or of \\(10\\).",
        "misconceptionId": "G6-NUMLINE:d19-B"
      },
      {
        "text": "mark \\(−14\\)",
        "correct": false,
        "feedback": "Chose mark \\(−14\\). Added the step sizes, \\(4 + 10 = 14\\), but \\(−14\\) is on neither line: it is not a mark of \\(4\\) or of \\(10\\).",
        "misconceptionId": "G6-NUMLINE:d19-C"
      },
      {
        "text": "mark \\(−20\\)",
        "correct": true,
        "feedback": "Correct. Marks left of \\(0\\) on A are \\(−4\\), \\(−8\\), \\(−12\\), \\(−16\\), \\(−20\\) and on B are \\(−10\\), \\(−20\\), so the first mark on both is \\(−20\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NUMLINE:d19-A",
        "description": "Chose mark \\(−40\\)",
        "rootCause": "Number Line Reading Error — Multiplied the step sizes, \\(4 × 10 = 40\\), but a mark nearer to \\(0\\) is on both lines: \\(−20\\) is \\(5\\) steps on A and \\(2\\) on B.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G6-NUMLINE:d19-B",
        "description": "Chose mark \\(−6\\)",
        "rootCause": "Number Line Reading Error — Subtracted the step sizes, \\(10 − 4 = 6\\), but \\(−6\\) is not on either line: it is not a mark of \\(4\\) or of \\(10\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G6-NUMLINE:d19-C",
        "description": "Chose mark \\(−14\\)",
        "rootCause": "Number Line Reading Error — Added the step sizes, \\(4 + 10 = 14\\), but \\(−14\\) is on neither line: it is not a mark of \\(4\\) or of \\(10\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "tier": "H",
    "question": "Subtract \\(3\\) from a number, multiply by \\(−4\\), then add \\(6\\). Result: \\(−10\\). Number?",
    "options": [
      {
        "text": "the starting number is \\(4\\)",
        "correct": false,
        "feedback": "Chose the starting number is \\(4\\). Added \\(6\\) instead of taking it off, \\((−10) + 6 = −4\\); then \\((−4) ÷ (−4) = 1\\) and \\(1 + 3 = 4\\). Undoing +\\(6\\) means subtracting \\(6\\): \\((−10) − 6 = −16\\), and the number is \\(7\\).",
        "misconceptionId": "G6-WRONGOP:d20-A"
      },
      {
        "text": "the starting number is \\(7\\)",
        "correct": true,
        "feedback": "Correct. Undo in reverse: \\((−10) − 6 = −16\\); \\((−16) ÷ (−4) = 4\\); \\(4 + 3 = 7\\). Check: \\((7 − 3) × (−4) + 6 = −10\\)."
      },
      {
        "text": "the starting number is \\(−1\\)",
        "correct": false,
        "feedback": "Chose the starting number is \\(−1\\). Divided \\((−16)\\) by \\(−4\\) and kept a minus, \\(−4\\), as if two negatives made a negative; then \\((−4) + 3 = −1\\). Two negatives make a positive: \\((−16) ÷ (−4) = 4\\), and \\(4 + 3 = 7\\).",
        "misconceptionId": "G6-SIGNRULE:d20-C"
      },
      {
        "text": "the starting number is \\(1\\)",
        "correct": false,
        "feedback": "Chose the starting number is \\(1\\). Undid the multiplication correctly, \\((−16) ÷ (−4) = 4\\), then subtracted \\(3\\) again instead of adding it back: \\(4 − 3 = 1\\). Undoing \\(−3\\) means adding \\(3\\): \\(4 + 3 = 7\\).",
        "misconceptionId": "G6-OPSWAP:d20-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d20-A",
        "description": "Chose the starting number is \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) instead of taking it off, \\((−10) + 6 = −4\\); then \\((−4) ÷ (−4) = 1\\) and \\(1 + 3 = 4\\).",
        "remediation": "Undoing +\\(6\\) means subtracting \\(6\\): \\((−10) − 6 = −16\\), and the number is \\(7\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:d20-C",
        "description": "Chose the starting number is \\(−1\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Divided \\((−16)\\) by \\(−4\\) and kept a minus, \\(−4\\), as if two negatives made a negative; then \\((−4) + 3 = −1\\).",
        "remediation": "Two negatives make a positive: \\((−16) ÷ (−4) = 4\\), and \\(4 + 3 = 7\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d20-D",
        "description": "Chose the starting number is \\(1\\)",
        "rootCause": "Wrong Operation Substituted — Undid the multiplication correctly, \\((−16) ÷ (−4) = 4\\), then subtracted \\(3\\) again instead of adding it back: \\(4 − 3 = 1\\).",
        "remediation": "Undoing \\(−3\\) means adding \\(3\\): \\(4 + 3 = 7\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Comparing and ordering integers",
    "question": "Heights from sea level: Asha \\(−9\\) m; Ben \\(4\\) m; Cara \\(−4\\) m; Dev \\(0\\) m; Eli \\(9\\) m. Who is second lowest?",
    "options": [
      {
        "text": "Ben",
        "correct": false,
        "feedback": "Chose Ben. Counted from the highest end, Eli first and Ben second. Second lowest counts from the left end of the line: Asha \\(−9\\), then Cara \\(−4\\).",
        "misconceptionId": "G6-COUNT:r1-A"
      },
      {
        "text": "Dev",
        "correct": false,
        "feedback": "Chose Dev. Took the middle height of the five instead of the second from the lowest. The order is Asha, Cara, Dev, Ben, Eli, and Dev is third.",
        "misconceptionId": "G6-WRONGOP:r1-B"
      },
      {
        "text": "Cara",
        "correct": true,
        "feedback": "Correct. Ordered lowest to highest: \\(−9\\), \\(−4\\), \\(0\\), \\(4\\), \\(9\\), so the second lowest is Cara."
      },
      {
        "text": "Asha",
        "correct": false,
        "feedback": "Chose Asha. Named the lowest height and stopped, instead of the second lowest. Asha at \\(−9\\) m is the lowest, and Cara at \\(−4\\) m is the second.",
        "misconceptionId": "G6-WRONGOP:r1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:r1-A",
        "description": "Chose Ben",
        "rootCause": "Counting Off-By-One — Counted from the highest end, Eli first and Ben second.",
        "remediation": "Second lowest counts from the left end of the line: Asha \\(−9\\), then Cara \\(−4\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:r1-B",
        "description": "Chose Dev",
        "rootCause": "Wrong Operation Substituted — Took the middle height of the five instead of the second from the lowest.",
        "remediation": "The order is Asha, Cara, Dev, Ben, Eli, and Dev is third."
      },
      {
        "misconceptionId": "G6-WRONGOP:r1-D",
        "description": "Chose Asha",
        "rootCause": "Wrong Operation Substituted — Named the lowest height and stopped, instead of the second lowest.",
        "remediation": "Asha at \\(−9\\) m is the lowest, and Cara at \\(−4\\) m is the second."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Working: \\(5 − 9 = −4\\); \\((−4) × (−3) = −12\\); \\((−12) + 7 = −5\\). Which step first goes wrong?",
    "options": [
      {
        "text": "Step 1, the subtraction",
        "correct": false,
        "feedback": "Chose Step 1, the subtraction. Read \\(5 − 9\\) as \\(9 − 5 = 4\\) and rejected \\(−4\\); taking \\(9\\) from \\(5\\) goes below zero, \\(5 − 9 = −4\\), so that line is right.",
        "misconceptionId": "G6-ACROSS:r2-A"
      },
      {
        "text": "no step is wrong",
        "correct": false,
        "feedback": "Chose no step is wrong. Multiplied the sizes, \\(4 × 3 = 12\\), and kept a negative, believing two negatives make a negative, the same slip as the working; so found nothing wrong, \\((−4) × (−3) = 12\\).",
        "misconceptionId": "G6-SIGNRULE:r2-B"
      },
      {
        "text": "Step 3, the addition",
        "correct": false,
        "feedback": "Chose Step 3, the addition. Took the final \\(−5\\) as the error, expecting a positive after a positive product, and blamed the last step; but \\((−12) + 7 = −5\\) is right for the \\(−12\\) shown, and the slip is \\((−4) × (−3) = 12\\).",
        "misconceptionId": "G6-SIGNRULE:r2-C"
      },
      {
        "text": "Step 2, the multiplication",
        "correct": true,
        "feedback": "Correct. \\(5 − 9 = −4\\) is right, but \\((−4) × (−3) = 12\\), not \\(−12\\), so Step 2 is the first error; the last line then follows correctly from the \\(−12\\) shown."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step when a later line follows from it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:r2-A",
        "description": "Chose Step 1, the subtraction",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Read \\(5 − 9\\) as \\(9 − 5 = 4\\) and rejected \\(−4\\); taking \\(9\\) from \\(5\\) goes below zero, \\(5 − 9 = −4\\), so that line is right.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r2-B",
        "description": "Chose no step is wrong",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied the sizes, \\(4 × 3 = 12\\), and kept a negative, believing two negatives make a negative, the same slip as the working; so found nothing wrong, \\((−4) × (−3) = 12\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r2-C",
        "description": "Chose Step 3, the addition",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took the final \\(−5\\) as the error, expecting a positive after a positive product, and blamed the last step; but \\((−12) + 7 = −5\\) is right for the \\(−12\\) shown, and the slip is \\((−4) × (−3) = 12\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Stops every \\(4\\) floors on P, every \\(6\\) on Q. Which is the nearest floor below \\(0\\) where both stop?",
    "options": [
      {
        "text": "floor \\(−12\\)",
        "correct": true,
        "feedback": "Correct. Stops left of \\(0\\) for P are \\(−4\\), \\(−8\\), \\(−12\\) and for Q are \\(−6\\), \\(−12\\), so the first floor for both is \\(−12\\)."
      },
      {
        "text": "floor \\(−10\\)",
        "correct": false,
        "feedback": "Chose floor \\(−10\\). Added the step sizes, \\(4 + 6 = 10\\), but \\(−10\\) is not a stop of either lift: it is not a multiple of \\(4\\) or of \\(6\\).",
        "misconceptionId": "G6-MULTIPLES:r3-B"
      },
      {
        "text": "floor \\(−6\\)",
        "correct": false,
        "feedback": "Chose floor \\(−6\\). Named the first stop of the lift that stops every \\(6\\) floors, \\(−6\\), without checking that the \\(4\\)-floor lift stops there.",
        "misconceptionId": "G6-INCOMPLETE:r3-C"
      },
      {
        "text": "floor \\(−4\\)",
        "correct": false,
        "feedback": "Chose floor \\(−4\\). Named the first stop of the lift that stops every \\(4\\) floors, \\(−4\\), without checking that the \\(6\\)-floor lift stops there.",
        "misconceptionId": "G6-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a mark that two lines share.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:r3-B",
        "description": "Chose floor \\(−10\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the step sizes, \\(4 + 6 = 10\\), but \\(−10\\) is not a stop of either lift: it is not a multiple of \\(4\\) or of \\(6\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-C",
        "description": "Chose floor \\(−6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Named the first stop of the lift that stops every \\(6\\) floors, \\(−6\\), without checking that the \\(4\\)-floor lift stops there.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-D",
        "description": "Chose floor \\(−4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Named the first stop of the lift that stops every \\(4\\) floors, \\(−4\\), without checking that the \\(6\\)-floor lift stops there.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Marks every \\(5\\). Which mark is \\(3\\) steps from \\(0\\) and left of \\(5\\)?",
    "options": [
      {
        "text": "mark \\(15\\)",
        "correct": false,
        "feedback": "Chose mark \\(15\\). Dropped the sign of the mark, \\(3 × 5 = 15\\), but \\(15\\) is to the right of \\(5\\), not left of it.",
        "misconceptionId": "G6-ACROSS:r4-A"
      },
      {
        "text": "mark \\(−15\\)",
        "correct": true,
        "feedback": "Correct. Marks \\(3\\) steps from \\(0\\) are \\(3 × 5 = 15\\) and \\(−15\\), and only \\(−15\\) is left of \\(5\\), so the mark is \\(−15\\)."
      },
      {
        "text": "mark \\(−3\\)",
        "correct": false,
        "feedback": "Chose mark \\(−3\\). Counted the steps and forgot their size, so \\(3\\) steps became \\(−3\\), but each step is \\(5\\) and \\(3 × 5 = 15\\).",
        "misconceptionId": "G6-ORIGIN:r4-C"
      },
      {
        "text": "mark \\(−10\\)",
        "correct": false,
        "feedback": "Chose mark \\(−10\\). Counted the \\(0\\) mark as the first step, so only two steps of \\(5\\) were taken, \\(2 × 5 = 10\\), but the first step starts after \\(0\\).",
        "misconceptionId": "G6-ORIGIN:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing between a distance's two possible marks.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:r4-A",
        "description": "Chose mark \\(15\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Dropped the sign of the mark, \\(3 × 5 = 15\\), but \\(15\\) is to the right of \\(5\\), not left of it.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-ORIGIN:r4-C",
        "description": "Chose mark \\(−3\\)",
        "rootCause": "Count Through the Origin Miscounted — Counted the steps and forgot their size, so \\(3\\) steps became \\(−3\\), but each step is \\(5\\) and \\(3 × 5 = 15\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      },
      {
        "misconceptionId": "G6-ORIGIN:r4-D",
        "description": "Chose mark \\(−10\\)",
        "rootCause": "Count Through the Origin Miscounted — Counted the \\(0\\) mark as the first step, so only two steps of \\(5\\) were taken, \\(2 × 5 = 10\\), but the first step starts after \\(0\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "The sum of \\(−7\\) and \\(3\\) is multiplied by \\(−2\\). Result in °C?",
    "options": [
      {
        "text": "\\(−8\\) °C",
        "correct": false,
        "feedback": "Chose \\(−8\\) °C. Multiplied the sum by \\(−2\\) and kept a minus, as if two negatives made a negative. Two negative factors make a positive: \\((−4) × (−2) = 8\\).",
        "misconceptionId": "G6-SIGNRULE:r5-A"
      },
      {
        "text": "\\(−4\\) °C",
        "correct": false,
        "feedback": "Chose \\(−4\\) °C. Added \\(−7\\) and \\(3\\) to get \\(−4\\) and stopped before multiplying by \\(−2\\). The sum is then multiplied: \\((−4) × (−2) = 8\\).",
        "misconceptionId": "G6-REARRANGE:r5-B"
      },
      {
        "text": "\\(−6\\) °C",
        "correct": false,
        "feedback": "Chose \\(−6\\) °C. Added \\(−2\\) to the sum instead of multiplying, \\((−4) + (−2) = −6\\). 'Multiplied by' means a product: \\((−4) × (−2) = 8\\).",
        "misconceptionId": "G6-OPSWAP:r5-C"
      },
      {
        "text": "\\(8\\) °C",
        "correct": true,
        "feedback": "Correct. First \\((−7) + 3 = −4\\). Then \\((−4) × (−2) = 8\\), since two negatives give a positive."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGNRULE:r5-A",
        "description": "Chose \\(−8\\) °C",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied the sum by \\(−2\\) and kept a minus, as if two negatives made a negative.",
        "remediation": "Two negative factors make a positive: \\((−4) × (−2) = 8\\)."
      },
      {
        "misconceptionId": "G6-REARRANGE:r5-B",
        "description": "Chose \\(−4\\) °C",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(−7\\) and \\(3\\) to get \\(−4\\) and stopped before multiplying by \\(−2\\).",
        "remediation": "The sum is then multiplied: \\((−4) × (−2) = 8\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r5-C",
        "description": "Chose \\(−6\\) °C",
        "rootCause": "Wrong Operation Substituted — Added \\(−2\\) to the sum instead of multiplying, \\((−4) + (−2) = −6\\). 'Multiplied by' means a product: \\((−4) × (−2) = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Integers on the number line",
    "question": "Balances ₹\\(4\\); \\(−\\)₹\\(13\\); \\(−\\)₹\\(6\\). How much more does the richest have than the poorest?",
    "options": [
      {
        "text": "₹\\(9\\) more than the poorest",
        "correct": false,
        "feedback": "Chose ₹\\(9\\) more than the poorest. Subtracted the sizes, \\(13 − 4 = 9\\), as if both balances were above zero; from \\(−\\)₹\\(13\\) up to ₹\\(4\\) passes zero, \\(4 − (−13) = 17\\).",
        "misconceptionId": "G6-ACROSS:r6-A"
      },
      {
        "text": "₹\\(17\\) more than the poorest",
        "correct": true,
        "feedback": "Correct. The richest has ₹\\(4\\) and the poorest has \\(−\\)₹\\(13\\), so the gap is \\(4 − (−13) = 17\\)."
      },
      {
        "text": "₹\\(7\\) more than the poorest",
        "correct": false,
        "feedback": "Chose ₹\\(7\\) more than the poorest. Found the gap between the two debts, \\(13 − 6 = 7\\), instead of using the richest and the poorest; the richest is ₹\\(4\\), so \\(4 − (−13) = 17\\).",
        "misconceptionId": "G6-RULE:r6-C"
      },
      {
        "text": "₹\\(23\\) more than the poorest",
        "correct": false,
        "feedback": "Chose ₹\\(23\\) more than the poorest. Added all three sizes, \\(4 + 13 = 17\\) and then \\(17 + 6 = 23\\), which includes a balance outside the gap; only the richest and the poorest count, \\(4 − (−13) = 17\\).",
        "misconceptionId": "G6-MULTIPLES:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the gap between the greatest and the least of three readings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ACROSS:r6-A",
        "description": "Chose ₹\\(9\\) more than the poorest",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Subtracted the sizes, \\(13 − 4 = 9\\), as if both balances were above zero; from \\(−\\)₹\\(13\\) up to ₹\\(4\\) passes zero, \\(4 − (−13) = 17\\).",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G6-RULE:r6-C",
        "description": "Chose ₹\\(7\\) more than the poorest",
        "rootCause": "Sequence Rule Misread — Found the gap between the two debts, \\(13 − 6 = 7\\), instead of using the richest and the poorest; the richest is ₹\\(4\\), so \\(4 − (−13) = 17\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-MULTIPLES:r6-D",
        "description": "Chose ₹\\(23\\) more than the poorest",
        "rootCause": "Multiple Missed When Counting in a Table — Added all three sizes, \\(4 + 13 = 17\\) and then \\(17 + 6 = 23\\), which includes a balance outside the gap; only the richest and the poorest count, \\(4 − (−13) = 17\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "A gauge reads \\(−15\\) m and \\(9\\) m, \\(8\\) steps apart. Which reading is halfway?",
    "options": [
      {
        "text": "\\(−3\\) m",
        "correct": true,
        "feedback": "Correct. From \\(−15\\) m to \\(9\\) m is \\(24\\) over \\(8\\) steps, so each step is \\(3\\) m; halfway is \\(4\\) steps, and \\((−15) + 12 = −3\\), so \\(−3\\) m."
      },
      {
        "text": "\\(−6\\) m",
        "correct": false,
        "feedback": "Chose \\(−6\\) m. Added the two readings without halving, \\((−15) + 9 = −6\\), but halfway needs half of the gap.",
        "misconceptionId": "G6-RULE:r7-B"
      },
      {
        "text": "\\(12\\) m",
        "correct": false,
        "feedback": "Chose \\(12\\) m. Took half the gap, \\(24 ÷ 2 = 12\\), as the reading itself, but the halfway reading is \\(12\\) above \\(−15\\) m.",
        "misconceptionId": "G6-RULE:r7-C"
      },
      {
        "text": "\\(−7\\) m",
        "correct": false,
        "feedback": "Chose \\(−7\\) m. Moved \\(8\\) m for the \\(8\\) steps, \\((−15) + 8 = −7\\), but halfway is only \\(4\\) steps, and each step is \\(3\\) m.",
        "misconceptionId": "G6-NUMLINE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the mark halfway between two labelled marks.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:r7-B",
        "description": "Chose \\(−6\\) m",
        "rootCause": "Sequence Rule Misread — Added the two readings without halving, \\((−15) + 9 = −6\\), but halfway needs half of the gap.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-RULE:r7-C",
        "description": "Chose \\(12\\) m",
        "rootCause": "Sequence Rule Misread — Took half the gap, \\(24 ÷ 2 = 12\\), as the reading itself, but the halfway reading is \\(12\\) above \\(−15\\) m.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-NUMLINE:r7-D",
        "description": "Chose \\(−7\\) m",
        "rootCause": "Number Line Reading Error — Moved \\(8\\) m for the \\(8\\) steps, \\((−15) + 8 = −7\\), but halfway is only \\(4\\) steps, and each step is \\(3\\) m.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step integer problems",
    "question": "Start at \\(−4\\) °C. Multiply \\(−2\\) by \\(3\\), then subtract that result. Final temperature?",
    "options": [
      {
        "text": "\\(−6\\) °C",
        "correct": false,
        "feedback": "Chose \\(−6\\) °C. Stopped after multiplying, \\((−2) × 3 = −6\\), and gave the product as the answer. The product is then subtracted from \\(−4\\): \\((−4) − (−6) = 2\\).",
        "misconceptionId": "G6-OTHER:r8-A"
      },
      {
        "text": "\\(−10\\) °C",
        "correct": false,
        "feedback": "Chose \\(−10\\) °C. Added the product instead of subtracting it, \\((−4) + (−6) = −10\\). Subtracting \\(−6\\) adds \\(6\\): \\((−4) − (−6) = 2\\).",
        "misconceptionId": "G6-OPSWAP:r8-B"
      },
      {
        "text": "\\(2\\) °C",
        "correct": true,
        "feedback": "Correct. First \\((−2) × 3 = −6\\). Then subtracting a negative adds: \\((−4) − (−6) = 2\\)."
      },
      {
        "text": "\\(24\\) °C",
        "correct": false,
        "feedback": "Chose \\(24\\) °C. Multiplied all three numbers, \\((−4) × (−2) × 3 = 24\\), instead of subtracting the product. The product of \\(−2\\) and \\(3\\) is \\(−6\\), and \\((−4) − (−6) = 2\\).",
        "misconceptionId": "G6-OPSWAP:r8-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r8-A",
        "description": "Chose \\(−6\\) °C",
        "rootCause": "Not Yet Grouped (Grade 6) — Stopped after multiplying, \\((−2) × 3 = −6\\), and gave the product as the answer.",
        "remediation": "The product is then subtracted from \\(−4\\): \\((−4) − (−6) = 2\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r8-B",
        "description": "Chose \\(−10\\) °C",
        "rootCause": "Wrong Operation Substituted — Added the product instead of subtracting it, \\((−4) + (−6) = −10\\).",
        "remediation": "Subtracting \\(−6\\) adds \\(6\\): \\((−4) − (−6) = 2\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r8-D",
        "description": "Chose \\(24\\) °C",
        "rootCause": "Wrong Operation Substituted — Multiplied all three numbers, \\((−4) × (−2) × 3 = 24\\), instead of subtracting the product.",
        "remediation": "The product of \\(−2\\) and \\(3\\) is \\(−6\\), and \\((−4) − (−6) = 2\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Where negative numbers come from",
    "question": "A lift button is marked \\(−8\\). Which button is its opposite?",
    "options": [
      {
        "text": "the button marked \\(−8\\)",
        "correct": false,
        "feedback": "Chose the button marked \\(−8\\). Kept the same button, so the sign was not reversed. The opposite of \\(−8\\) is \\(8\\).",
        "misconceptionId": "G6-SIGN:r9-A"
      },
      {
        "text": "the button marked \\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(−8\\) is \\(8\\) floors below ground; its opposite is the same distance on the other side of \\(0\\), \\(8\\)."
      },
      {
        "text": "the button marked \\(−9\\)",
        "correct": false,
        "feedback": "Chose the button marked \\(−9\\). Took the next button further down, one step from \\(−8\\), as if opposite meant the neighbour below. The opposite of \\(−8\\) is \\(8\\).",
        "misconceptionId": "G6-STEPCOUNT:r9-C"
      },
      {
        "text": "the button marked \\(−7\\)",
        "correct": false,
        "feedback": "Chose the button marked \\(−7\\). Took the next button toward the ground floor, one step from \\(−8\\), instead of crossing \\(0\\). The opposite of \\(−8\\) is \\(8\\).",
        "misconceptionId": "G6-STEPCOUNT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking the opposite of a level.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:r9-A",
        "description": "Chose the button marked \\(−8\\)",
        "rootCause": "Sign Error (Negative Numbers) — Kept the same button, so the sign was not reversed.",
        "remediation": "The opposite of \\(−8\\) is \\(8\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r9-C",
        "description": "Chose the button marked \\(−9\\)",
        "rootCause": "Counting Pattern Step Misapplied — Took the next button further down, one step from \\(−8\\), as if opposite meant the neighbour below.",
        "remediation": "The opposite of \\(−8\\) is \\(8\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r9-D",
        "description": "Chose the button marked \\(−7\\)",
        "rootCause": "Counting Pattern Step Misapplied — Took the next button toward the ground floor, one step from \\(−8\\), instead of crossing \\(0\\).",
        "remediation": "The opposite of \\(−8\\) is \\(8\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Adding and subtracting integers",
    "question": "Balance ₹\\(10\\). Subtract \\((−4)\\), subtract \\((−9)\\), then add \\((−30)\\). Final balance?",
    "options": [
      {
        "text": "₹\\(33\\) overdrawn",
        "correct": false,
        "feedback": "Chose ₹\\(33\\) overdrawn. Took \\(4\\) and \\(9\\) away from ₹\\(10\\) where the stem subtracts \\((−4)\\) and \\((−9)\\): \\(10 − 4 − 9 + (−30) = −33\\). Each subtracted negative adds: \\(10 − (−4) = 14\\).",
        "misconceptionId": "G6-SUBNEG:r10-A"
      },
      {
        "text": "₹\\(23\\) in credit",
        "correct": false,
        "feedback": "Chose ₹\\(23\\) in credit. Did the two subtractions and never applied the \\((−30)\\): \\(10 − (−4) − (−9) = 23\\). The last step takes \\(30\\) off: \\(23 + (−30) = −7\\).",
        "misconceptionId": "G6-STEPCOUNT:r10-B"
      },
      {
        "text": "₹\\(7\\) overdrawn",
        "correct": true,
        "feedback": "Correct. \\(10 − (−4) = 14\\); \\(14 − (−9) = 23\\); \\(23 + (−30) = −7\\)."
      },
      {
        "text": "₹\\(7\\) in credit",
        "correct": false,
        "feedback": "Chose ₹\\(7\\) in credit. Worked \\(23 + (−30) = −7\\) and then dropped the minus sign, losing the side of zero. A result of \\(−7\\) is below zero, so ₹\\(7\\) overdrawn.",
        "misconceptionId": "G6-SIGNRULE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a three-step change that subtracts negatives.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SUBNEG:r10-A",
        "description": "Chose ₹\\(33\\) overdrawn",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Took \\(4\\) and \\(9\\) away from ₹\\(10\\) where the stem subtracts \\((−4)\\) and \\((−9)\\): \\(10 − 4 − 9 + (−30) = −33\\).",
        "remediation": "Each subtracted negative adds: \\(10 − (−4) = 14\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r10-B",
        "description": "Chose ₹\\(23\\) in credit",
        "rootCause": "Counting Pattern Step Misapplied — Did the two subtractions and never applied the \\((−30)\\): \\(10 − (−4) − (−9) = 23\\).",
        "remediation": "The last step takes \\(30\\) off: \\(23 + (−30) = −7\\)."
      },
      {
        "misconceptionId": "G6-SIGNRULE:r10-D",
        "description": "Chose ₹\\(7\\) in credit",
        "rootCause": "Sign Rule for Products and Quotients Confused — Worked \\(23 + (−30) = −7\\) and then dropped the minus sign, losing the side of zero.",
        "remediation": "A result of \\(−7\\) is below zero, so ₹\\(7\\) overdrawn."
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
  title: "Integers — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 22-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every integers cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 22 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1320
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
