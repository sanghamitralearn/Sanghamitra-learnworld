// Number Puzzles — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch14-number-puzzles-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch14NumberPuzzlesL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-14-number-puzzles";
const CHAPTER_NAME = "Number Puzzles";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Digits and building numbers",
  "C2": "Units digits and remainders",
  "C3": "Factors, divisors and Euclid",
  "C4": "Missing digits and cryptarithms",
  "C5": "Sums, sequences and defined operations",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "Asha's house number is \\(6\\,305\\). What is the value of the digit \\(3\\) in it?",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Counted places from the right but skipped the units place, so the \\(3\\) was read as tens. The units digit is \\(5\\) and the tens digit is \\(0\\), so the \\(3\\) is in the hundreds place and \\(3 × 100 = 300\\).",
        "misconceptionId": "G6-PALIN:w1-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Gave the digit itself and ignored its place, but a digit in the hundreds place stands for hundreds. So the value is \\(3 × 100 = 300\\).",
        "misconceptionId": "G6-INCOMPLETE:w1-B"
      },
      {
        "text": "\\(300\\)",
        "correct": true,
        "feedback": "Correct. From the right the places are units \\(5\\), tens \\(0\\), hundreds \\(3\\) and thousands \\(6\\), so the \\(3\\) stands for \\(3 × 100 = 300\\)."
      },
      {
        "text": "\\(305\\)",
        "correct": false,
        "feedback": "Chose \\(305\\). Read the \\(3\\) together with the digits after it, \\(3\\), \\(0\\), \\(5\\), as if the \\(3\\) stood for the whole number \\(305\\). Only the \\(3\\) is asked about: in the hundreds place it is \\(3 × 100 = 300\\).",
        "misconceptionId": "G6-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "Write the digits of the number in a row and name the place under each one, starting from the units on the right.",
    "backward": "Chapter 1 of this grade covers place value of digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PALIN:w1-A",
        "description": "Chose \\(30\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Counted places from the right but skipped the units place, so the \\(3\\) was read as tens.",
        "remediation": "The units digit is \\(5\\) and the tens digit is \\(0\\), so the \\(3\\) is in the hundreds place and \\(3 × 100 = 300\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w1-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the digit itself and ignored its place, but a digit in the hundreds place stands for hundreds.",
        "remediation": "So the value is \\(3 × 100 = 300\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w1-D",
        "description": "Chose \\(305\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the \\(3\\) together with the digits after it, \\(3\\), \\(0\\), \\(5\\), as if the \\(3\\) stood for the whole number \\(305\\).",
        "remediation": "Only the \\(3\\) is asked about: in the hundreds place it is \\(3 × 100 = 300\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Fatima adds \\(18\\) and \\(25\\) on the hall register. Which total does she write? Puzzle: \\(18 + 25\\) = ☐☐",
    "options": [
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Added the units \\(8 + 5 = 13\\) but wrote the \\(3\\) and left out the \\(1\\) ten, so the tens became \\(1 + 2 = 3\\); with the \\(1\\) ten included the tens are \\(1 + 2 + 1 = 4\\).",
        "misconceptionId": "G6-FENCEPOST:w2-A"
      },
      {
        "text": "\\(43\\)",
        "correct": true,
        "feedback": "Correct. Units: \\(8 + 5 = 13\\), so write \\(3\\) and keep \\(1\\) ten. Tens: \\(1 + 2 + 1 = 4\\). The total is \\(43\\)."
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Added both columns correctly but wrote the two digits in the wrong order; the tens digit \\(4\\) comes first, so the total is \\(43\\).",
        "misconceptionId": "G6-UNITSDIGIT:w2-C"
      },
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). Added the tens \\(1 + 2 + 1 = 4\\) and then added the extra ten again, \\(4 + 1 = 5\\); the extra ten is counted only once, so the tens digit is \\(4\\).",
        "misconceptionId": "G6-UNITSDIGIT:w2-D"
      }
    ],
    "retryHint": "Add the units first, then the tens, and write each column's total down before the next.",
    "backward": "Chapter 1 of this grade, place value: ten units make one ten.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:w2-A",
        "description": "Chose \\(33\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the units \\(8 + 5 = 13\\) but wrote the \\(3\\) and left out the \\(1\\) ten, so the tens became \\(1 + 2 = 3\\); with the \\(1\\) ten included the tens are \\(1 + 2 + 1 = 4\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:w2-C",
        "description": "Chose \\(34\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added both columns correctly but wrote the two digits in the wrong order; the tens digit \\(4\\) comes first, so the total is \\(43\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:w2-D",
        "description": "Chose \\(53\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added the tens \\(1 + 2 + 1 = 4\\) and then added the extra ten again, \\(4 + 1 = 5\\); the extra ten is counted only once, so the tens digit is \\(4\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Lata strings \\(38\\) beads into groups of \\(5\\). How many beads are left over after the last full group?",
    "options": [
      {
        "text": "\\(3\\) beads",
        "correct": true,
        "feedback": "Correct. \\(5 × 7 = 35\\) and \\(38 − 35 = 3\\), so \\(3\\) beads are left over after the last full group."
      },
      {
        "text": "\\(7\\) beads",
        "correct": false,
        "feedback": "Chose \\(7\\) beads. Counted the full groups instead of the beads left over: \\(5 × 7 = 35\\) beads are used, so \\(7\\) is the number of groups, and \\(38 − 35 = 3\\) beads remain.",
        "misconceptionId": "G6-COUNT:w3-B"
      },
      {
        "text": "\\(5\\) beads",
        "correct": false,
        "feedback": "Chose \\(5\\) beads. Gave the size of one group as the answer, but a full group is not left over: \\(38 − 35 = 3\\) beads remain.",
        "misconceptionId": "G6-REPEAT:w3-C"
      },
      {
        "text": "\\(2\\) beads",
        "correct": false,
        "feedback": "Chose \\(2\\) beads. Worked out how many beads would fill one more group of \\(5\\) \\((40 − 38 = 2)\\) instead of how many are left: \\(38 − 35 = 3\\) beads.",
        "misconceptionId": "G6-FENCEPOST:w3-D"
      }
    ],
    "retryHint": "Make groups of \\(5\\) one at a time and count the beads you have not used.",
    "backward": "Chapter 3 of this grade, multiples of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:w3-B",
        "description": "Chose \\(7\\) beads",
        "rootCause": "Counting Off-By-One — Counted the full groups instead of the beads left over: \\(5 × 7 = 35\\) beads are used, so \\(7\\) is the number of groups, and \\(38 − 35 = 3\\) beads remain.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-REPEAT:w3-C",
        "description": "Chose \\(5\\) beads",
        "rootCause": "Repeating Pattern Position Miscounted — Gave the size of one group as the answer, but a full group is not left over: \\(38 − 35 = 3\\) beads remain.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:w3-D",
        "description": "Chose \\(2\\) beads",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Worked out how many beads would fill one more group of \\(5\\) \\((40 − 38 = 2)\\) instead of how many are left: \\(38 − 35 = 3\\) beads.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Pranav adds \\(2 + 9\\), then \\(3 + 8\\), then \\(4 + 7\\). What is the total of his three answers?",
    "options": [
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). You added only two of the three answers, \\(11 + 11 = 22\\), and left the third sum out. The third sum is \\(4 + 7 = 11\\), so \\(22 + 11 = 33\\).",
        "misconceptionId": "G6-FENCEPOST:w4-A"
      },
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). You added \\(2 + 9 + 3 + 8 + 4 = 26\\) and left out the \\(7\\) of the last sum. Every number counts, so add the three answers: \\(11 + 11 + 11 = 33\\).",
        "misconceptionId": "G6-PAIRSUM:w4-B"
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). You added a fourth answer of \\(11\\) that Pranav never worked out, so \\(33 + 11 = 44\\). There are only three sums, and \\(11 + 11 + 11 = 33\\).",
        "misconceptionId": "G6-FENCEPOST:w4-C"
      },
      {
        "text": "\\(33\\)",
        "correct": true,
        "feedback": "Correct. The three sums are \\(2 + 9 = 11\\), \\(3 + 8 = 11\\) and \\(4 + 7 = 11\\), so \\(11 + 11 + 11 = 33\\)."
      }
    ],
    "retryHint": "Work out each sum on its own and write the three answers down, then add those answers.",
    "backward": "Chapter 1 of this grade, adding whole numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:w4-A",
        "description": "Chose \\(22\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You added only two of the three answers, \\(11 + 11 = 22\\), and left the third sum out.",
        "remediation": "The third sum is \\(4 + 7 = 11\\), so \\(22 + 11 = 33\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:w4-B",
        "description": "Chose \\(26\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You added \\(2 + 9 + 3 + 8 + 4 = 26\\) and left out the \\(7\\) of the last sum.",
        "remediation": "Every number counts, so add the three answers: \\(11 + 11 + 11 = 33\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:w4-C",
        "description": "Chose \\(44\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You added a fourth answer of \\(11\\) that Pranav never worked out, so \\(33 + 11 = 44\\).",
        "remediation": "There are only three sums, and \\(11 + 11 + 11 = 33\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Which pair of whole numbers multiplies to give \\(45\\)?",
    "options": [
      {
        "text": "\\(6\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(8\\). Multiplied \\(6 × 8 = 48\\), a nearby fact, but the product has to be \\(45\\), and \\(48\\) is \\(3\\) more.",
        "misconceptionId": "G6-OTHER:w5-A"
      },
      {
        "text": "\\(5\\) and \\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 9 = 45\\), so the pair \\(5\\) and \\(9\\) gives \\(45\\)."
      },
      {
        "text": "\\(4\\) and \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(11\\). Multiplied \\(4 × 11 = 44\\), which is \\(1\\) short of \\(45\\), so this pair does not give \\(45\\).",
        "misconceptionId": "G6-PAIRSUM:w5-C"
      },
      {
        "text": "\\(3\\) and \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) and \\(12\\). Multiplied \\(3 × 12 = 36\\), which is \\(9\\) short of \\(45\\), so this pair does not give \\(45\\).",
        "misconceptionId": "G6-PAIRSUM:w5-D"
      }
    ],
    "retryHint": "Multiply the two numbers in each pair and compare the product with \\(45\\).",
    "backward": "Chapter 3 of this grade, factors and multiples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w5-A",
        "description": "Chose \\(6\\) and \\(8\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(6 × 8 = 48\\), a nearby fact, but the product has to be \\(45\\), and \\(48\\) is \\(3\\) more.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PAIRSUM:w5-C",
        "description": "Chose \\(4\\) and \\(11\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Multiplied \\(4 × 11 = 44\\), which is \\(1\\) short of \\(45\\), so this pair does not give \\(45\\).",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G6-PAIRSUM:w5-D",
        "description": "Chose \\(3\\) and \\(12\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Multiplied \\(3 × 12 = 36\\), which is \\(9\\) short of \\(45\\), so this pair does not give \\(45\\).",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "What is \\(1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10\\)?",
    "options": [
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Added only the numbers \\(1\\) to \\(9\\) and left out the last number, \\(10\\). The full total is \\(45 + 10 = 55\\).",
        "misconceptionId": "G6-PAIRSUM:w6-A"
      },
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). Added the last number, \\(10\\), twice by mistake, so the running total went one step too far. The total is \\(55\\), and \\(55 + 10 = 65\\).",
        "misconceptionId": "G6-STEPCOUNT:w6-B"
      },
      {
        "text": "\\(55\\)",
        "correct": true,
        "feedback": "Correct. Add in order with a running total: \\(1 + 2 = 3\\), \\(3 + 3 = 6\\), \\(6 + 4 = 10\\), \\(10 + 5 = 15\\), \\(15 + 6 = 21\\), \\(21 + 7 = 28\\), \\(28 + 8 = 36\\), \\(36 + 9 = 45\\), \\(45 + 10 = 55\\)."
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Multiplied the count of numbers by the last number, \\(10 × 10 = 100\\), which is not the total of the numbers. Adding them in order gives \\(55\\).",
        "misconceptionId": "G6-PAIRSUM:w6-D"
      }
    ],
    "retryHint": "Add the numbers in order, keeping a running total after each one, and check that you used all ten numbers.",
    "backward": "Chapter 1 of this grade, adding whole numbers by place value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRSUM:w6-A",
        "description": "Chose \\(45\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Added only the numbers \\(1\\) to \\(9\\) and left out the last number, \\(10\\).",
        "remediation": "The full total is \\(45 + 10 = 55\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:w6-B",
        "description": "Chose \\(65\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the last number, \\(10\\), twice by mistake, so the running total went one step too far.",
        "remediation": "The total is \\(55\\), and \\(55 + 10 = 65\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:w6-D",
        "description": "Chose \\(100\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Multiplied the count of numbers by the last number, \\(10 × 10 = 100\\), which is not the total of the numbers.",
        "remediation": "Adding them in order gives \\(55\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "Bhavna reads each bus number from right to left as well as from left to right. Which number reads the same both ways?",
    "options": [
      {
        "text": "\\(3\\,535\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,535\\). Saw the digits \\(3\\), \\(5\\), \\(3\\), \\(5\\) repeating and took a repeating pattern for a mirror. Read from the right it is \\(5\\,353\\), which is a different number.",
        "misconceptionId": "G6-PALIN:w7-A"
      },
      {
        "text": "\\(3\\,355\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,355\\). Paired equal digits side by side, \\(33\\) and \\(55\\), instead of matching the two ends. Read from the right it is \\(5\\,533\\), which is a different number.",
        "misconceptionId": "G6-WRONGOP:w7-B"
      },
      {
        "text": "\\(5\\,353\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,353\\). Saw alternating digits and took them for a mirror. Read from the right it is \\(3\\,535\\), which is a different number.",
        "misconceptionId": "G6-PALIN:w7-C"
      },
      {
        "text": "\\(3\\,553\\)",
        "correct": true,
        "feedback": "Correct. Read from the right, \\(3\\,553\\) is still \\(3\\,553\\): the outer digits are both \\(3\\) and the inner digits are both \\(5\\)."
      }
    ],
    "retryHint": "Write the number, then write its digits again from the right end underneath it and compare the two rows place by place.",
    "backward": "Chapter 1 of this grade covers the digits of a number and their places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PALIN:w7-A",
        "description": "Chose \\(3\\,535\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Saw the digits \\(3\\), \\(5\\), \\(3\\), \\(5\\) repeating and took a repeating pattern for a mirror.",
        "remediation": "Read from the right it is \\(5\\,353\\), which is a different number."
      },
      {
        "misconceptionId": "G6-WRONGOP:w7-B",
        "description": "Chose \\(3\\,355\\)",
        "rootCause": "Wrong Operation Substituted — Paired equal digits side by side, \\(33\\) and \\(55\\), instead of matching the two ends.",
        "remediation": "Read from the right it is \\(5\\,533\\), which is a different number."
      },
      {
        "misconceptionId": "G6-PALIN:w7-C",
        "description": "Chose \\(5\\,353\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Saw alternating digits and took them for a mirror.",
        "remediation": "Read from the right it is \\(3\\,535\\), which is a different number."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "One two-digit number is missing from Girish's printing order sheet. Which number makes the product true? Puzzle: \\(7\\) × ☐☐ = \\(273\\)",
    "options": [
      {
        "text": "\\(39\\)",
        "correct": true,
        "feedback": "Correct. The number times \\(7\\) is \\(273\\), so \\(273 ÷ 7 = 39\\). Check: \\(7 × 39 = 273\\)."
      },
      {
        "text": "\\(280\\)",
        "correct": false,
        "feedback": "Chose \\(280\\). Added \\(273 + 7 = 280\\) instead of dividing, but the number is multiplied by \\(7\\), so it is \\(273 ÷ 7 = 39\\).",
        "misconceptionId": "G6-OPSWAP:w8-B"
      },
      {
        "text": "\\(266\\)",
        "correct": false,
        "feedback": "Chose \\(266\\). Subtracted \\(273 − 7 = 266\\) instead of dividing, but the number is multiplied by \\(7\\), so it is \\(273 ÷ 7 = 39\\).",
        "misconceptionId": "G6-OPSWAP:w8-C"
      },
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). Multiplied \\(7 × 38 = 266\\) as the nearest product below \\(273\\) and stopped, but \\(7 × 39 = 273\\) is exact, so the number is \\(39\\).",
        "misconceptionId": "G6-OTHER:w8-D"
      }
    ],
    "retryHint": "Think of what number, multiplied by \\(7\\), gives \\(273\\), and test a guess by multiplying it back.",
    "backward": "Chapter 3 of this grade, factors and multiples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w8-B",
        "description": "Chose \\(280\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(273 + 7 = 280\\) instead of dividing, but the number is multiplied by \\(7\\), so it is \\(273 ÷ 7 = 39\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:w8-C",
        "description": "Chose \\(266\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(273 − 7 = 266\\) instead of dividing, but the number is multiplied by \\(7\\), so it is \\(273 ÷ 7 = 39\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:w8-D",
        "description": "Chose \\(38\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(7 × 38 = 266\\) as the nearest product below \\(273\\) and stopped, but \\(7 × 39 = 273\\) is exact, so the number is \\(39\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "The digit sum of a number is the total of its digits. What is the digit sum of \\(6\\,384\\)?",
    "options": [
      {
        "text": "digit sum \\(17\\)",
        "correct": false,
        "feedback": "Chose digit sum \\(17\\). Added \\(6 + 3 + 8 = 17\\) and left out the last digit, \\(4\\). All four digits count, so \\(17 + 4 = 21\\).",
        "misconceptionId": "G6-UNITSDIGIT:d1-A"
      },
      {
        "text": "digit sum \\(21\\)",
        "correct": true,
        "feedback": "Correct. Add all four digits: \\(6 + 3 + 8 + 4 = 21\\), so the digit sum is \\(21\\)."
      },
      {
        "text": "digit sum \\(27\\)",
        "correct": false,
        "feedback": "Chose digit sum \\(27\\). Added the \\(6\\) twice, \\(6 + 6 + 3 + 8 + 4 = 27\\). Each digit is added once, so \\(6 + 3 + 8 + 4 = 21\\).",
        "misconceptionId": "G6-DOUBLE:d1-C"
      },
      {
        "text": "digit sum \\(18\\)",
        "correct": false,
        "feedback": "Chose digit sum \\(18\\). Added \\(6 + 8 + 4 = 18\\) and left out the \\(3\\). The \\(3\\) is the hundreds digit and counts too, so \\(18 + 3 = 21\\).",
        "misconceptionId": "G6-PAIRSUM:d1-D"
      }
    ],
    "backward": "Chapter 1 of this grade covers the digits of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d1-A",
        "description": "Chose digit sum \\(17\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added \\(6 + 3 + 8 = 17\\) and left out the last digit, \\(4\\).",
        "remediation": "All four digits count, so \\(17 + 4 = 21\\)."
      },
      {
        "misconceptionId": "G6-DOUBLE:d1-C",
        "description": "Chose digit sum \\(27\\)",
        "rootCause": "Number Counted Twice or Left Out — Added the \\(6\\) twice, \\(6 + 6 + 3 + 8 + 4 = 27\\).",
        "remediation": "Each digit is added once, so \\(6 + 3 + 8 + 4 = 21\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d1-D",
        "description": "Chose digit sum \\(18\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Added \\(6 + 8 + 4 = 18\\) and left out the \\(3\\).",
        "remediation": "The \\(3\\) is the hundreds digit and counts too, so \\(18 + 3 = 21\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Charu's hall register adds the chairs counted in two rooms, with one digit faded in each number. What digit goes in the tens place? Puzzle: \\(6\\)☐\\(9\\) + ☐\\(73 = 832\\)",
    "options": [
      {
        "text": "☐ = \\(6\\) in the tens place",
        "correct": false,
        "feedback": "Chose ☐ = \\(6\\) in the tens place. Subtracted \\(13 − 7 = 6\\) for the tens box, but the \\(1\\) ten from \\(9 + 3 = 12\\) must be added in the tens column, so it is \\(13 − 7 − 1 = 5\\).",
        "misconceptionId": "G6-PLACEVALUE:d2-A"
      },
      {
        "text": "☐ = \\(3\\) in the tens place",
        "correct": false,
        "feedback": "Chose ☐ = \\(3\\) in the tens place. Copied the tens digit \\(3\\) of \\(832\\) into the box, but the tens column holds the box + \\(7 + 1\\) and the sum \\(13\\) writes \\(3\\), so the box is \\(13 − 7 − 1 = 5\\).",
        "misconceptionId": "G6-UNITSDIGIT:d2-B"
      },
      {
        "text": "☐ = \\(7\\) in the tens place",
        "correct": false,
        "feedback": "Chose ☐ = \\(7\\) in the tens place. Subtracted \\(13 − 7 = 6\\) and then added the \\(1\\) ten, \\(6 + 1 = 7\\), but the box plus \\(7\\) plus the \\(1\\) ten makes \\(13\\), so the \\(1\\) ten is taken away, \\(13 − 7 − 1 = 5\\).",
        "misconceptionId": "G6-FENCEPOST:d2-C"
      },
      {
        "text": "☐ = \\(5\\) in the tens place",
        "correct": true,
        "feedback": "Correct. Units: \\(9 + 3 = 12\\), so write \\(2\\) and keep \\(1\\) ten. Tens: the box plus \\(7\\) plus the \\(1\\) ten makes \\(13\\), so \\(13 − 7 = 6\\) and \\(6 − 1 = 5\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a missing digit in a written sum; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:d2-A",
        "description": "Chose ☐ = \\(6\\) in the tens place",
        "rootCause": "Place Value Confused (Digit Value) — Subtracted \\(13 − 7 = 6\\) for the tens box, but the \\(1\\) ten from \\(9 + 3 = 12\\) must be added in the tens column, so it is \\(13 − 7 − 1 = 5\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d2-B",
        "description": "Chose ☐ = \\(3\\) in the tens place",
        "rootCause": "Units Digit Found From the Wrong Digits — Copied the tens digit \\(3\\) of \\(832\\) into the box, but the tens column holds the box + \\(7 + 1\\) and the sum \\(13\\) writes \\(3\\), so the box is \\(13 − 7 − 1 = 5\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d2-C",
        "description": "Chose ☐ = \\(7\\) in the tens place",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Subtracted \\(13 − 7 = 6\\) and then added the \\(1\\) ten, \\(6 + 1 = 7\\), but the box plus \\(7\\) plus the \\(1\\) ten makes \\(13\\), so the \\(1\\) ten is taken away, \\(13 − 7 − 1 = 5\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Find the units digit of \\(2\\,874 + 1\\,358 + 46\\).",
    "options": [
      {
        "text": "units digit \\(4\\)",
        "correct": false,
        "feedback": "Chose units digit \\(4\\). Took the units digit of the largest number, \\(2\\,874\\), and ignored the other two numbers. Every number adds into the units place: \\(4 + 8 + 6 = 18\\), units digit \\(8\\).",
        "misconceptionId": "G6-UNITSDIGIT:d3-A"
      },
      {
        "text": "units digit \\(1\\)",
        "correct": false,
        "feedback": "Chose units digit \\(1\\). Added the units digits, \\(4 + 8 + 6 = 18\\), and then read the \\(1\\) (the tens digit) instead of the units digit \\(8\\).",
        "misconceptionId": "G6-UNITSDIGIT:d3-B"
      },
      {
        "text": "units digit \\(8\\)",
        "correct": true,
        "feedback": "Correct. Only the units digits matter: \\(4 + 8 + 6 = 18\\), and \\(18\\) has units digit \\(8\\)."
      },
      {
        "text": "units digit \\(2\\)",
        "correct": false,
        "feedback": "Chose units digit \\(2\\). Added only the first two units digits, \\(4 + 8 = 12\\), and left out \\(46\\); adding its \\(6\\) gives \\(12 + 6 = 18\\), units digit \\(8\\).",
        "misconceptionId": "G6-UNITSDIGIT:d3-D"
      }
    ],
    "backward": "Chapter 1 of this grade, place value: the units digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d3-A",
        "description": "Chose units digit \\(4\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Took the units digit of the largest number, \\(2\\,874\\), and ignored the other two numbers.",
        "remediation": "Every number adds into the units place: \\(4 + 8 + 6 = 18\\), units digit \\(8\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d3-B",
        "description": "Chose units digit \\(1\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added the units digits, \\(4 + 8 + 6 = 18\\), and then read the \\(1\\) (the tens digit) instead of the units digit \\(8\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d3-D",
        "description": "Chose units digit \\(2\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added only the first two units digits, \\(4 + 8 = 12\\), and left out \\(46\\); adding its \\(6\\) gives \\(12 + 6 = 18\\), units digit \\(8\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Each number in the list is one term. How many terms are in the list? List: \\(9\\), \\(10\\), \\(11\\), ..., \\(34\\)",
    "options": [
      {
        "text": "\\(26\\) terms",
        "correct": true,
        "feedback": "Correct. The gaps between the numbers are \\(34 − 9 = 25\\), and there is one more term than gaps, so \\(25 + 1 = 26\\)."
      },
      {
        "text": "\\(43\\) terms",
        "correct": false,
        "feedback": "Chose \\(43\\) terms. You added the first and last numbers, \\(9 + 34 = 43\\), and a sum of two numbers is not a count of anything in the list. The gaps are \\(34 − 9 = 25\\), and \\(25 + 1 = 26\\).",
        "misconceptionId": "G6-PAIRSUM:d4-B"
      },
      {
        "text": "\\(25\\) terms",
        "correct": false,
        "feedback": "Chose \\(25\\) terms. You subtracted \\(34 − 9 = 25\\) and stopped there. That counts the gaps between the numbers, and both \\(9\\) and \\(34\\) are terms, so \\(25 + 1 = 26\\).",
        "misconceptionId": "G6-FENCEPOST:d4-C"
      },
      {
        "text": "\\(27\\) terms",
        "correct": false,
        "feedback": "Chose \\(27\\) terms. You added \\(1\\) at each end, \\(25 + 1 + 1 = 27\\), but only one \\(1\\) is needed because there is one more term than gaps. So \\(25 + 1 = 26\\).",
        "misconceptionId": "G6-FENCEPOST:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers fence-post term counting; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRSUM:d4-B",
        "description": "Chose \\(43\\) terms",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You added the first and last numbers, \\(9 + 34 = 43\\), and a sum of two numbers is not a count of anything in the list.",
        "remediation": "The gaps are \\(34 − 9 = 25\\), and \\(25 + 1 = 26\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d4-C",
        "description": "Chose \\(25\\) terms",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You subtracted \\(34 − 9 = 25\\) and stopped there.",
        "remediation": "That counts the gaps between the numbers, and both \\(9\\) and \\(34\\) are terms, so \\(25 + 1 = 26\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d4-D",
        "description": "Chose \\(27\\) terms",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You added \\(1\\) at each end, \\(25 + 1 + 1 = 27\\), but only one \\(1\\) is needed because there is one more term than gaps.",
        "remediation": "So \\(25 + 1 = 26\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Find all the factors of \\(40\\). How many factors does \\(40\\) have?",
    "options": [
      {
        "text": "\\(4\\) factors",
        "correct": false,
        "feedback": "Chose \\(4\\) factors. Counted the pairs \\(1 × 40\\), \\(2 × 20\\), \\(4 × 10\\) and \\(5 × 8\\) as \\(4\\), but each pair holds two factors, so \\(4 × 2 = 8\\).",
        "misconceptionId": "G6-DIVCOUNT:d5-A"
      },
      {
        "text": "\\(6\\) factors",
        "correct": false,
        "feedback": "Chose \\(6\\) factors. Left out \\(1\\) and \\(40\\) from the list \\(1\\), \\(2\\), \\(4\\), \\(5\\), \\(8\\), \\(10\\), \\(20\\), \\(40\\), so \\(8 − 2 = 6\\), but \\(1\\) and the number itself are always factors, so there are \\(8\\).",
        "misconceptionId": "G6-DIVCOUNT:d5-B"
      },
      {
        "text": "\\(7\\) factors",
        "correct": false,
        "feedback": "Chose \\(7\\) factors. Left out \\(40\\) itself, counting only \\(1\\), \\(2\\), \\(4\\), \\(5\\), \\(8\\), \\(10\\), \\(20\\), but \\(40\\) divides itself, so \\(7 + 1 = 8\\).",
        "misconceptionId": "G6-DIVCOUNT:d5-C"
      },
      {
        "text": "\\(8\\) factors",
        "correct": true,
        "feedback": "Correct. In order the factors are \\(1\\), \\(2\\), \\(4\\), \\(5\\), \\(8\\), \\(10\\), \\(20\\), \\(40\\), which is \\(8\\) factors."
      }
    ],
    "backward": "Chapter 3 of this grade, listing the factors of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:d5-A",
        "description": "Chose \\(4\\) factors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Counted the pairs \\(1 × 40\\), \\(2 × 20\\), \\(4 × 10\\) and \\(5 × 8\\) as \\(4\\), but each pair holds two factors, so \\(4 × 2 = 8\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:d5-B",
        "description": "Chose \\(6\\) factors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Left out \\(1\\) and \\(40\\) from the list \\(1\\), \\(2\\), \\(4\\), \\(5\\), \\(8\\), \\(10\\), \\(20\\), \\(40\\), so \\(8 − 2 = 6\\), but \\(1\\) and the number itself are always factors, so there are \\(8\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:d5-C",
        "description": "Chose \\(7\\) factors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Left out \\(40\\) itself, counting only \\(1\\), \\(2\\), \\(4\\), \\(5\\), \\(8\\), \\(10\\), \\(20\\), but \\(40\\) divides itself, so \\(7 + 1 = 8\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Radha multiplies \\(26 × 15\\). Is the product divisible by \\(5\\), and why?",
    "options": [
      {
        "text": "No, because the product ends in \\(1\\).",
        "correct": false,
        "feedback": "Chose No, because the product ends in \\(1\\). Added the two units digits, \\(6 + 5 = 11\\), and kept the \\(1\\), but the units digits must be multiplied, and \\(6 × 5 = 30\\) ends in \\(0\\).",
        "misconceptionId": "G6-UNITSDIGIT:d6-A"
      },
      {
        "text": "Yes, because the product ends in \\(0\\).",
        "correct": true,
        "feedback": "Correct. Only the units digits matter for the last digit: \\(6 × 5 = 30\\), so the product ends in \\(0\\), and a number ending in \\(0\\) is divisible by \\(5\\). Check: \\(26 × 15 = 390\\) and \\(390 ÷ 5 = 78\\)."
      },
      {
        "text": "No, because the product ends in \\(6\\).",
        "correct": false,
        "feedback": "Chose No, because the product ends in \\(6\\). Used only the units digit of \\(26\\), which is \\(6\\), and ignored the \\(15\\). The units digits must be multiplied, \\(6 × 5 = 30\\), which ends in \\(0\\).",
        "misconceptionId": "G6-UNITSDIGIT:d6-C"
      },
      {
        "text": "Yes, because the product ends in \\(5\\).",
        "correct": false,
        "feedback": "Chose Yes, because the product ends in \\(5\\). Used only the units digit of \\(15\\), which is \\(5\\), and ignored the \\(26\\). The verdict is right but the reason is not, since \\(6 × 5 = 30\\) ends in \\(0\\).",
        "misconceptionId": "G6-UNITSDIGIT:d6-D"
      }
    ],
    "backward": "Chapter 3 of this grade, divisibility by \\(5\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d6-A",
        "description": "Chose No, because the product ends in \\(1\\).",
        "rootCause": "Units Digit Found From the Wrong Digits — Added the two units digits, \\(6 + 5 = 11\\), and kept the \\(1\\), but the units digits must be multiplied, and \\(6 × 5 = 30\\) ends in \\(0\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d6-C",
        "description": "Chose No, because the product ends in \\(6\\).",
        "rootCause": "Units Digit Found From the Wrong Digits — Used only the units digit of \\(26\\), which is \\(6\\), and ignored the \\(15\\).",
        "remediation": "The units digits must be multiplied, \\(6 × 5 = 30\\), which ends in \\(0\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d6-D",
        "description": "Chose Yes, because the product ends in \\(5\\).",
        "rootCause": "Units Digit Found From the Wrong Digits — Used only the units digit of \\(15\\), which is \\(5\\), and ignored the \\(26\\).",
        "remediation": "The verdict is right but the reason is not, since \\(6 × 5 = 30\\) ends in \\(0\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "Chetan makes a \\(4\\)-digit even locker code from \\(4\\), \\(0\\), \\(7\\), \\(2\\), using each digit once. What is the smallest code?",
    "options": [
      {
        "text": "\\(2\\,074\\)",
        "correct": true,
        "feedback": "Correct. The thousands digit cannot be \\(0\\), so use \\(2\\). The last digit must be even and \\(7\\) is odd, so \\(4\\) goes last and \\(0\\) and \\(7\\) fill the middle in order. The code is \\(2\\,074\\)."
      },
      {
        "text": "\\(2\\,470\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,470\\). Put the \\(0\\) last because it is the smallest even digit and sorted the rest, \\(2\\), \\(4\\), \\(7\\). But \\(2\\,074\\) is smaller, since a \\(0\\) in the hundreds place beats a \\(4\\) there.",
        "misconceptionId": "G6-PARITY:d7-B"
      },
      {
        "text": "\\(2\\,047\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,047\\). Sorted the digits from the smallest, \\(0\\), \\(2\\), \\(4\\), \\(7\\), and moved the \\(0\\) out of the thousands place, which gives \\(2\\,047\\). That code ends in \\(7\\), so it is odd. An even code needs \\(0\\), \\(2\\) or \\(4\\) last.",
        "misconceptionId": "G6-PLACEVALUE:d7-C"
      },
      {
        "text": "\\(4\\,072\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,072\\). Kept the digits in the order given, \\(4\\), \\(0\\), \\(7\\), \\(2\\), which ends in the even digit \\(2\\). But the order was never sorted, and \\(2\\,074\\) is smaller than \\(4\\,072\\).",
        "misconceptionId": "G6-UNITSDIGIT:d7-D"
      }
    ],
    "backward": "Chapter 1 of this grade covers odd and even numbers and place value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARITY:d7-B",
        "description": "Chose \\(2\\,470\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Put the \\(0\\) last because it is the smallest even digit and sorted the rest, \\(2\\), \\(4\\), \\(7\\).",
        "remediation": "But \\(2\\,074\\) is smaller, since a \\(0\\) in the hundreds place beats a \\(4\\) there."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:d7-C",
        "description": "Chose \\(2\\,047\\)",
        "rootCause": "Place Value Confused (Digit Value) — Sorted the digits from the smallest, \\(0\\), \\(2\\), \\(4\\), \\(7\\), and moved the \\(0\\) out of the thousands place, which gives \\(2\\,047\\).",
        "remediation": "That code ends in \\(7\\), so it is odd. An even code needs \\(0\\), \\(2\\) or \\(4\\) last."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d7-D",
        "description": "Chose \\(4\\,072\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Kept the digits in the order given, \\(4\\), \\(0\\), \\(7\\), \\(2\\), which ends in the even digit \\(2\\).",
        "remediation": "But the order was never sorted, and \\(2\\,074\\) is smaller than \\(4\\,072\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "On a water meter card one digit of the earlier reading is rubbed off. What digit goes in the tens place? Puzzle: \\(653 − 2\\)☐\\(8 = 365\\)",
    "options": [
      {
        "text": "☐ = \\(9\\) in the tens place",
        "correct": false,
        "feedback": "Chose ☐ = \\(9\\) in the tens place. Took \\(15 − 6 = 9\\) without lowering the \\(5\\) after the borrow in the units column, but the tens digit is then \\(4\\), so the box is \\(14 − 6 = 8\\).",
        "misconceptionId": "G6-UNITSDIGIT:d8-A"
      },
      {
        "text": "☐ = \\(1\\) in the tens place",
        "correct": false,
        "feedback": "Chose ☐ = \\(1\\) in the tens place. Added \\(653 + 365 = 1\\,018\\) and read its tens digit, but this is a subtraction, so the box comes from \\(653 − 365 = 288\\).",
        "misconceptionId": "G6-UNITSDIGIT:d8-B"
      },
      {
        "text": "☐ = \\(8\\) in the tens place",
        "correct": true,
        "feedback": "Correct. The missing number is \\(653 − 365 = 288\\), so the box is \\(8\\). Check: \\(653 − 288 = 365\\)."
      },
      {
        "text": "☐ = \\(6\\) in the tens place",
        "correct": false,
        "feedback": "Chose ☐ = \\(6\\) in the tens place. Copied the tens digit \\(6\\) of \\(365\\) into the box, but the box is a digit of \\(2\\)☐\\(8\\) and \\(653 − 365 = 288\\) gives \\(8\\).",
        "misconceptionId": "G6-UNITSDIGIT:d8-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a missing digit in a written difference; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d8-A",
        "description": "Chose ☐ = \\(9\\) in the tens place",
        "rootCause": "Units Digit Found From the Wrong Digits — Took \\(15 − 6 = 9\\) without lowering the \\(5\\) after the borrow in the units column, but the tens digit is then \\(4\\), so the box is \\(14 − 6 = 8\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d8-B",
        "description": "Chose ☐ = \\(1\\) in the tens place",
        "rootCause": "Units Digit Found From the Wrong Digits — Added \\(653 + 365 = 1\\,018\\) and read its tens digit, but this is a subtraction, so the box comes from \\(653 − 365 = 288\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d8-D",
        "description": "Chose ☐ = \\(6\\) in the tens place",
        "rootCause": "Units Digit Found From the Wrong Digits — Copied the tens digit \\(6\\) of \\(365\\) into the box, but the box is a digit of \\(2\\)☐\\(8\\) and \\(653 − 365 = 288\\) gives \\(8\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Find the units digit of \\(36 × 47\\).",
    "options": [
      {
        "text": "units digit \\(3\\)",
        "correct": false,
        "feedback": "Chose units digit \\(3\\). Added the units digits, \\(6 + 7 = 13\\), and kept the \\(3\\) instead of multiplying them: \\(6 × 7 = 42\\), units digit \\(2\\).",
        "misconceptionId": "G6-OPSWAP:d9-A"
      },
      {
        "text": "units digit \\(4\\)",
        "correct": false,
        "feedback": "Chose units digit \\(4\\). Multiplied the units digit of \\(36\\) by the tens digit of \\(47\\), \\(6 × 4 = 24\\), taking a digit from the wrong place. Only the units digits matter: \\(6 × 7 = 42\\), units digit \\(2\\).",
        "misconceptionId": "G6-UNITSDIGIT:d9-B"
      },
      {
        "text": "units digit \\(2\\)",
        "correct": true,
        "feedback": "Correct. Only the units digits matter: \\(6 × 7 = 42\\), and \\(42\\) has units digit \\(2\\)."
      },
      {
        "text": "units digit \\(6\\)",
        "correct": false,
        "feedback": "Chose units digit \\(6\\). Used the units digit of \\(36\\) only and ignored \\(47\\). Both numbers matter: \\(6 × 7 = 42\\), units digit \\(2\\).",
        "misconceptionId": "G6-UNITSDIGIT:d9-D"
      }
    ],
    "backward": "Chapter 1 of this grade, place value: the units digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d9-A",
        "description": "Chose units digit \\(3\\)",
        "rootCause": "Wrong Operation Substituted — Added the units digits, \\(6 + 7 = 13\\), and kept the \\(3\\) instead of multiplying them: \\(6 × 7 = 42\\), units digit \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d9-B",
        "description": "Chose units digit \\(4\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Multiplied the units digit of \\(36\\) by the tens digit of \\(47\\), \\(6 × 4 = 24\\), taking a digit from the wrong place.",
        "remediation": "Only the units digits matter: \\(6 × 7 = 42\\), units digit \\(2\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d9-D",
        "description": "Chose units digit \\(6\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Used the units digit of \\(36\\) only and ignored \\(47\\).",
        "remediation": "Both numbers matter: \\(6 × 7 = 42\\), units digit \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "What is \\(6\\) ★ \\(5\\)? Rule: a ★ \\(b = a × b + a\\)",
    "options": [
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). You put \\(5\\) in place of a and \\(6\\) in place of b, so you worked out \\(5 × 6 = 30\\) and \\(30 + 5 = 35\\). The first number, \\(6\\), goes in place of a: \\(6 × 5 = 30\\) and \\(30 + 6 = 36\\).",
        "misconceptionId": "G6-DEFOP:d10-A"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). You multiplied \\(6 × 5 = 30\\) and stopped, leaving out the last part of the rule. The rule also adds a, so \\(30 + 6 = 36\\).",
        "misconceptionId": "G6-DEFOP:d10-B"
      },
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). You added before multiplying, \\(5 + 6 = 11\\), and then \\(6 × 11 = 66\\). The rule multiplies \\(a × b\\) first and then adds a: \\(6 × 5 = 30\\) and \\(30 + 6 = 36\\).",
        "misconceptionId": "G6-DEFOP:d10-C"
      },
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. Put \\(6\\) in place of a and \\(5\\) in place of b: \\(6 × 5 = 30\\), then \\(30 + 6 = 36\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers evaluating a defined operation; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DEFOP:d10-A",
        "description": "Chose \\(35\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You put \\(5\\) in place of a and \\(6\\) in place of b, so you worked out \\(5 × 6 = 30\\) and \\(30 + 5 = 35\\).",
        "remediation": "The first number, \\(6\\), goes in place of a: \\(6 × 5 = 30\\) and \\(30 + 6 = 36\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:d10-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You multiplied \\(6 × 5 = 30\\) and stopped, leaving out the last part of the rule.",
        "remediation": "The rule also adds a, so \\(30 + 6 = 36\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:d10-C",
        "description": "Chose \\(66\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You added before multiplying, \\(5 + 6 = 11\\), and then \\(6 × 11 = 66\\).",
        "remediation": "The rule multiplies \\(a × b\\) first and then adds a: \\(6 × 5 = 30\\) and \\(30 + 6 = 36\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Qasim needs a number divisible by both \\(5\\) and \\(9\\). Which of these numbers works?",
    "options": [
      {
        "text": "\\(2\\,415\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,415\\). Added the digits, \\(2 + 4 + 1 + 5 = 12\\), and took that as a pass for \\(9\\), but \\(12\\) is not a multiple of \\(9\\), so \\(9\\) does not divide \\(2\\,415\\).",
        "misconceptionId": "G6-FENCEPOST:d11-A"
      },
      {
        "text": "\\(2\\,385\\)",
        "correct": true,
        "feedback": "Correct. The last digit is \\(5\\), so \\(5\\) divides it, and \\(2 + 3 + 8 + 5 = 18\\), a multiple of \\(9\\), so \\(9\\) divides it."
      },
      {
        "text": "\\(2\\,358\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,358\\). Added the digits, \\(2 + 3 + 5 + 8 = 18\\), which passes the test for \\(9\\), but the last digit is \\(8\\), so \\(5\\) does not divide \\(2\\,358\\).",
        "misconceptionId": "G6-UNITSDIGIT:d11-C"
      },
      {
        "text": "\\(2\\,380\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,380\\). Checked the last digit \\(0\\), which passes the test for \\(5\\), but \\(2 + 3 + 8 + 0 = 13\\) is not a multiple of \\(9\\), so \\(9\\) does not divide \\(2\\,380\\).",
        "misconceptionId": "G6-UNITSDIGIT:d11-D"
      }
    ],
    "backward": "Chapter 3 of this grade, the divisibility tests for \\(5\\) and \\(9\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:d11-A",
        "description": "Chose \\(2\\,415\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the digits, \\(2 + 4 + 1 + 5 = 12\\), and took that as a pass for \\(9\\), but \\(12\\) is not a multiple of \\(9\\), so \\(9\\) does not divide \\(2\\,415\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d11-C",
        "description": "Chose \\(2\\,358\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added the digits, \\(2 + 3 + 5 + 8 = 18\\), which passes the test for \\(9\\), but the last digit is \\(8\\), so \\(5\\) does not divide \\(2\\,358\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d11-D",
        "description": "Chose \\(2\\,380\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Checked the last digit \\(0\\), which passes the test for \\(5\\), but \\(2 + 3 + 8 + 0 = 13\\) is not a multiple of \\(9\\), so \\(9\\) does not divide \\(2\\,380\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "What is the remainder when \\(1 + 2 + 3 + 4 + 5 + 6 + 7 + 8\\) is divided by \\(5\\)?",
    "options": [
      {
        "text": "leaves remainder \\(1\\)",
        "correct": true,
        "feedback": "Correct. The numbers \\(1\\) to \\(8\\) add to \\(36\\), because four pairs of \\(9\\) give \\(4 × 9 = 36\\). Then \\(5 × 7 = 35\\) and \\(36 − 35 = 1\\)."
      },
      {
        "text": "leaves remainder \\(3\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(3\\). Added only \\(1\\) to \\(7\\), which gives \\(28\\), and left out the \\(8\\). Then \\(5 × 5 = 25\\) and \\(28 − 25 = 3\\), but the total of all eight numbers is \\(36\\).",
        "misconceptionId": "G6-INCOMPLETE:d12-B"
      },
      {
        "text": "leaves remainder \\(2\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(2\\). Multiplied \\(8 × 9 = 72\\) and forgot to halve it, so the total was twice too big. Then \\(5 × 14 = 70\\) and \\(72 − 70 = 2\\), but the real total is \\(36\\).",
        "misconceptionId": "G6-PAIRSUM:d12-C"
      },
      {
        "text": "leaves remainder \\(4\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(4\\). Divided the total \\(36\\) by \\(8\\), the count of numbers, instead of by \\(5\\), since \\(8 × 4 = 32\\) and \\(36 − 32 = 4\\). The question divides by \\(5\\).",
        "misconceptionId": "G6-WRONGOP:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pairing the first with the last; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d12-B",
        "description": "Chose leaves remainder \\(3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only \\(1\\) to \\(7\\), which gives \\(28\\), and left out the \\(8\\).",
        "remediation": "Then \\(5 × 5 = 25\\) and \\(28 − 25 = 3\\), but the total of all eight numbers is \\(36\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d12-C",
        "description": "Chose leaves remainder \\(2\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Multiplied \\(8 × 9 = 72\\) and forgot to halve it, so the total was twice too big.",
        "remediation": "Then \\(5 × 14 = 70\\) and \\(72 − 70 = 2\\), but the real total is \\(36\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d12-D",
        "description": "Chose leaves remainder \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Divided the total \\(36\\) by \\(8\\), the count of numbers, instead of by \\(5\\), since \\(8 × 4 = 32\\) and \\(36 − 32 = 4\\).",
        "remediation": "The question divides by \\(5\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "The hundreds digit of a ticket serial is twice its units digit. The units digit is \\(4\\). What is the hundreds digit?",
    "options": [
      {
        "text": "hundreds digit \\(2\\)",
        "correct": false,
        "feedback": "Chose hundreds digit \\(2\\). Halved the units digit, \\(4 ÷ 2 = 2\\), instead of doubling it. Twice the units digit is \\(4 × 2 = 8\\).",
        "misconceptionId": "G6-OPSWAP:d13-A"
      },
      {
        "text": "hundreds digit \\(6\\)",
        "correct": false,
        "feedback": "Chose hundreds digit \\(6\\). Read twice as two more, so \\(4 + 2 = 6\\). Twice the units digit means \\(4 × 2 = 8\\).",
        "misconceptionId": "G6-DOUBLE:d13-B"
      },
      {
        "text": "hundreds digit \\(4\\)",
        "correct": false,
        "feedback": "Chose hundreds digit \\(4\\). Gave the units digit, which the stem already states, instead of doubling it. Twice \\(4\\) is \\(4 × 2 = 8\\).",
        "misconceptionId": "G6-OPSWAP:d13-C"
      },
      {
        "text": "hundreds digit \\(8\\)",
        "correct": true,
        "feedback": "Correct. Twice the units digit is \\(4 × 2 = 8\\), so the hundreds digit is \\(8\\)."
      }
    ],
    "backward": "Chapter 1 of this grade covers the place names of the digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d13-A",
        "description": "Chose hundreds digit \\(2\\)",
        "rootCause": "Wrong Operation Substituted — Halved the units digit, \\(4 ÷ 2 = 2\\), instead of doubling it.",
        "remediation": "Twice the units digit is \\(4 × 2 = 8\\)."
      },
      {
        "misconceptionId": "G6-DOUBLE:d13-B",
        "description": "Chose hundreds digit \\(6\\)",
        "rootCause": "Number Counted Twice or Left Out — Read twice as two more, so \\(4 + 2 = 6\\).",
        "remediation": "Twice the units digit means \\(4 × 2 = 8\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d13-C",
        "description": "Chose hundreds digit \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Gave the units digit, which the stem already states, instead of doubling it.",
        "remediation": "Twice \\(4\\) is \\(4 × 2 = 8\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "One digit is missing where Aditya's packing slip multiplies the items in a crate by \\(3\\). What is the first number? Puzzle: \\(4\\)☐\\(7 × 3 = 1\\,461\\)",
    "options": [
      {
        "text": "\\(427\\)",
        "correct": false,
        "feedback": "Chose \\(427\\). Dropped the carry from \\(7 × 3 = 21\\), so the tens column was \\(3\\) × ☐ = \\(6\\) and ☐ = \\(2\\), but the \\(2\\) tens carried make it \\(3\\) × ☐ + \\(2 = 26\\), so ☐ = \\(8\\).",
        "misconceptionId": "G6-CARRY:d14-A"
      },
      {
        "text": "\\(487\\)",
        "correct": true,
        "feedback": "Correct. The first number is \\(1\\,461 ÷ 3 = 487\\). Check: \\(487 × 3 = 1\\,461\\)."
      },
      {
        "text": "\\(457\\)",
        "correct": false,
        "feedback": "Chose \\(457\\). Used \\(1\\) as the carry from \\(7 × 3 = 21\\) instead of \\(2\\), so \\(3\\) × ☐ + \\(1 = 16\\) gave ☐ = \\(5\\), but the carry is \\(2\\) and \\(3\\) × ☐ + \\(2 = 26\\) gives ☐ = \\(8\\).",
        "misconceptionId": "G6-FENCEPOST:d14-C"
      },
      {
        "text": "\\(477\\)",
        "correct": false,
        "feedback": "Chose \\(477\\). Matched the units digit \\(1\\) of \\(1\\,461\\) to the tens column, so \\(3\\) × ☐ ends in \\(1\\) gave ☐ = \\(7\\), but the tens digit of the product is \\(6\\) and \\(3 × 8 + 2 = 26\\).",
        "misconceptionId": "G6-UNITSDIGIT:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a missing digit in a written product; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:d14-A",
        "description": "Chose \\(427\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Dropped the carry from \\(7 × 3 = 21\\), so the tens column was \\(3\\) × ☐ = \\(6\\) and ☐ = \\(2\\), but the \\(2\\) tens carried make it \\(3\\) × ☐ + \\(2 = 26\\), so ☐ = \\(8\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d14-C",
        "description": "Chose \\(457\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Used \\(1\\) as the carry from \\(7 × 3 = 21\\) instead of \\(2\\), so \\(3\\) × ☐ + \\(1 = 16\\) gave ☐ = \\(5\\), but the carry is \\(2\\) and \\(3\\) × ☐ + \\(2 = 26\\) gives ☐ = \\(8\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d14-D",
        "description": "Chose \\(477\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Matched the units digit \\(1\\) of \\(1\\,461\\) to the tens column, so \\(3\\) × ☐ ends in \\(1\\) gave ☐ = \\(7\\), but the tens digit of the product is \\(6\\) and \\(3 × 8 + 2 = 26\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Find the remainder when \\(2\\,365\\) is divided by \\(7\\).",
    "options": [
      {
        "text": "remainder \\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 337 = 2\\,359\\) and \\(2\\,365 − 2\\,359 = 6\\), so the remainder is \\(6\\)."
      },
      {
        "text": "remainder \\(1\\)",
        "correct": false,
        "feedback": "Chose remainder \\(1\\). Found the gap up to the next multiple of \\(7\\) \\((2\\,366 − 2\\,365 = 1)\\) instead of the gap down from the last one: \\(2\\,365 − 2\\,359 = 6\\).",
        "misconceptionId": "G6-WRONGOP:d15-B"
      },
      {
        "text": "remainder \\(5\\)",
        "correct": false,
        "feedback": "Chose remainder \\(5\\). Read the units digit of \\(2\\,365\\) as the remainder. The remainder comes from the division: \\(7 × 337 = 2\\,359\\) and \\(2\\,365 − 2\\,359 = 6\\).",
        "misconceptionId": "G6-UNITSDIGIT:d15-C"
      },
      {
        "text": "remainder \\(2\\)",
        "correct": false,
        "feedback": "Chose remainder \\(2\\). Added the digits, \\(2 + 3 + 6 + 5 = 16\\), and divided that digit sum instead, since \\(16 ÷ 7\\) leaves \\(2\\). A digit sum tests \\(3\\) and \\(9\\), never \\(7\\), so divide the number itself: \\(7 × 337 = 2\\,359\\) and \\(2\\,365 − 2\\,359 = 6\\).",
        "misconceptionId": "G6-DIVRULE:d15-D"
      }
    ],
    "backward": "Chapter 3 of this grade, multiples of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d15-B",
        "description": "Chose remainder \\(1\\)",
        "rootCause": "Wrong Operation Substituted — Found the gap up to the next multiple of \\(7\\) \\((2\\,366 − 2\\,365 = 1)\\) instead of the gap down from the last one: \\(2\\,365 − 2\\,359 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d15-C",
        "description": "Chose remainder \\(5\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Read the units digit of \\(2\\,365\\) as the remainder.",
        "remediation": "The remainder comes from the division: \\(7 × 337 = 2\\,359\\) and \\(2\\,365 − 2\\,359 = 6\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:d15-D",
        "description": "Chose remainder \\(2\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits, \\(2 + 3 + 6 + 5 = 16\\), and divided that digit sum instead, since \\(16 ÷ 7\\) leaves \\(2\\).",
        "remediation": "A digit sum tests \\(3\\) and \\(9\\), never \\(7\\), so divide the number itself: \\(7 × 337 = 2\\,359\\) and \\(2\\,365 − 2\\,359 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "What is the sum of the whole numbers from \\(1\\) to \\(16\\)?",
    "options": [
      {
        "text": "\\(272\\)",
        "correct": false,
        "feedback": "Chose \\(272\\). You made \\(16\\) pairs, each worth \\(1 + 16 = 17\\), and \\(16 × 17 = 272\\). A pair uses two numbers, so there are only \\(16 ÷ 2 = 8\\) pairs, and \\(8 × 17 = 136\\).",
        "misconceptionId": "G6-FENCEPOST:d16-A"
      },
      {
        "text": "\\(128\\)",
        "correct": false,
        "feedback": "Chose \\(128\\). You made the \\(8\\) pairs but gave each pair the value \\(16\\), the last number, so \\(8 × 16 = 128\\). Each pair is the first plus the last, \\(1 + 16 = 17\\), and \\(8 × 17 = 136\\).",
        "misconceptionId": "G6-PAIRSUM:d16-B"
      },
      {
        "text": "\\(136\\)",
        "correct": true,
        "feedback": "Correct. Pair the first with the last: \\(1 + 16 = 17\\), \\(2 + 15 = 17\\), and so on. There are \\(16 ÷ 2 = 8\\) pairs, so \\(8 × 17 = 136\\)."
      },
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). You added the whole numbers from \\(1\\) to \\(15\\), which gives \\(7\\) pairs of \\(16\\) and a middle \\(8\\), so \\(7 × 16 = 112\\) and \\(112 + 8 = 120\\). The \\(16\\) was left out, and \\(120 + 16 = 136\\).",
        "misconceptionId": "G6-PAIRSUM:d16-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pairing the first with the last; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:d16-A",
        "description": "Chose \\(272\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You made \\(16\\) pairs, each worth \\(1 + 16 = 17\\), and \\(16 × 17 = 272\\).",
        "remediation": "A pair uses two numbers, so there are only \\(16 ÷ 2 = 8\\) pairs, and \\(8 × 17 = 136\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d16-B",
        "description": "Chose \\(128\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You made the \\(8\\) pairs but gave each pair the value \\(16\\), the last number, so \\(8 × 16 = 128\\).",
        "remediation": "Each pair is the first plus the last, \\(1 + 16 = 17\\), and \\(8 × 17 = 136\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d16-D",
        "description": "Chose \\(120\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You added the whole numbers from \\(1\\) to \\(15\\), which gives \\(7\\) pairs of \\(16\\) and a middle \\(8\\), so \\(7 × 16 = 112\\) and \\(112 + 8 = 120\\).",
        "remediation": "The \\(16\\) was left out, and \\(120 + 16 = 136\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "How many divisors does \\(2^{2} × 7\\) have?",
    "options": [
      {
        "text": "\\(4\\) divisors",
        "correct": false,
        "feedback": "Chose \\(4\\) divisors. Left out \\(1\\) and the number itself, counting only \\(2\\), \\(4\\), \\(7\\) and \\(14\\), but \\(1\\) and \\(28\\) are divisors too, so \\(4 + 2 = 6\\).",
        "misconceptionId": "G6-DIVCOUNT:d17-A"
      },
      {
        "text": "\\(3\\) divisors",
        "correct": false,
        "feedback": "Chose \\(3\\) divisors. Added the exponents \\(2\\) and \\(1\\) to get \\(3\\), but the count comes from adding \\(1\\) to each exponent, \\(2 + 1 = 3\\) and \\(1 + 1 = 2\\), and multiplying, \\(3 × 2 = 6\\).",
        "misconceptionId": "G6-CYCLE:d17-B"
      },
      {
        "text": "\\(5\\) divisors",
        "correct": false,
        "feedback": "Chose \\(5\\) divisors. Counted \\(1\\), \\(2\\), \\(4\\), \\(7\\) and \\(14\\) and left out the number \\(28\\) itself, but \\(28\\) divides itself, so \\(5 + 1 = 6\\).",
        "misconceptionId": "G6-DIVCOUNT:d17-C"
      },
      {
        "text": "\\(6\\) divisors",
        "correct": true,
        "feedback": "Correct. The divisors pair up as \\(1 × 28\\), \\(2 × 14\\) and \\(4 × 7\\), which is \\(3\\) pairs, so \\(3 × 2 = 6\\) divisors. Adding \\(1\\) to each exponent also gives \\(2 + 1 = 3\\) and \\(1 + 1 = 2\\), and \\(3 × 2 = 6\\)."
      }
    ],
    "backward": "Chapter 3 of this grade, listing the factors of a number in pairs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:d17-A",
        "description": "Chose \\(4\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Left out \\(1\\) and the number itself, counting only \\(2\\), \\(4\\), \\(7\\) and \\(14\\), but \\(1\\) and \\(28\\) are divisors too, so \\(4 + 2 = 6\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-CYCLE:d17-B",
        "description": "Chose \\(3\\) divisors",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Added the exponents \\(2\\) and \\(1\\) to get \\(3\\), but the count comes from adding \\(1\\) to each exponent, \\(2 + 1 = 3\\) and \\(1 + 1 = 2\\), and multiplying, \\(3 × 2 = 6\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:d17-C",
        "description": "Chose \\(5\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Counted \\(1\\), \\(2\\), \\(4\\), \\(7\\) and \\(14\\) and left out the number \\(28\\) itself, but \\(28\\) divides itself, so \\(5 + 1 = 6\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "What is the least whole number that has exactly \\(6\\) divisors?",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Squared the \\(2\\) but multiplied by \\(5\\) instead of \\(3\\), so \\(2 × 2 × 5 = 20\\). It has \\(6\\) divisors, but \\(12\\) is smaller.",
        "misconceptionId": "G6-WRONGOP:d18-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Put the square on the \\(3\\) instead of the \\(2\\), so \\(2 × 3 × 3 = 18\\). It has \\(6\\) divisors, but \\(12\\) is smaller and also has \\(6\\) divisors.",
        "misconceptionId": "G6-WRONGOP:d18-B"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. A number with \\(6\\) divisors is a prime squared times another prime, or one prime to the fifth power. Trying \\(2 × 2 × 3\\) gives \\(12\\), and its divisors are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(12\\), which is \\(6\\) divisors. No smaller number has \\(6\\)."
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Used one prime to the fifth power, \\(2 × 2 × 2 × 2 × 2 = 32\\). It has \\(6\\) divisors, but a much smaller number, \\(12\\), also has \\(6\\).",
        "misconceptionId": "G6-CYCLE:d18-D"
      }
    ],
    "backward": "Chapter 3 of this grade, factors and prime factorisation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d18-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Wrong Operation Substituted — Squared the \\(2\\) but multiplied by \\(5\\) instead of \\(3\\), so \\(2 × 2 × 5 = 20\\).",
        "remediation": "It has \\(6\\) divisors, but \\(12\\) is smaller."
      },
      {
        "misconceptionId": "G6-WRONGOP:d18-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Operation Substituted — Put the square on the \\(3\\) instead of the \\(2\\), so \\(2 × 3 × 3 = 18\\).",
        "remediation": "It has \\(6\\) divisors, but \\(12\\) is smaller and also has \\(6\\) divisors."
      },
      {
        "misconceptionId": "G6-CYCLE:d18-D",
        "description": "Chose \\(32\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Used one prime to the fifth power, \\(2 × 2 × 2 × 2 × 2 = 32\\).",
        "remediation": "It has \\(6\\) divisors, but a much smaller number, \\(12\\), also has \\(6\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "A palindrome reads the same forwards and backwards. What is the smallest palindrome greater than \\(587\\)?",
    "options": [
      {
        "text": "\\(585\\)",
        "correct": false,
        "feedback": "Chose \\(585\\). Mirrored the first digits \\(5\\) and \\(8\\) to get \\(585\\) and never checked it against \\(587\\). It is smaller than \\(587\\), so it is not after it. The next palindrome is \\(595\\).",
        "misconceptionId": "G6-PALIN:d19-A"
      },
      {
        "text": "\\(595\\)",
        "correct": true,
        "feedback": "Correct. A palindrome between \\(587\\) and \\(600\\) starts and ends with \\(5\\). Trying \\(585\\) and then \\(595\\), \\(585\\) is less than \\(587\\), so the next palindrome is \\(595\\)."
      },
      {
        "text": "\\(686\\)",
        "correct": false,
        "feedback": "Chose \\(686\\). Raised the hundreds digit to \\(6\\) and mirrored it, which jumps over \\(595\\). Since \\(587 &lt; 595 &lt; 686\\), the smallest palindrome after \\(587\\) is \\(595\\).",
        "misconceptionId": "G6-PALIN:d19-C"
      },
      {
        "text": "\\(588\\)",
        "correct": false,
        "feedback": "Chose \\(588\\). Saw two equal digits and took \\(588\\) for a palindrome, but read from the right it is \\(885\\). The first and last digits, \\(5\\) and \\(8\\), are different.",
        "misconceptionId": "G6-PALIN:d19-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers palindromes found by trial; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PALIN:d19-A",
        "description": "Chose \\(585\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Mirrored the first digits \\(5\\) and \\(8\\) to get \\(585\\) and never checked it against \\(587\\).",
        "remediation": "It is smaller than \\(587\\), so it is not after it. The next palindrome is \\(595\\)."
      },
      {
        "misconceptionId": "G6-PALIN:d19-C",
        "description": "Chose \\(686\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Raised the hundreds digit to \\(6\\) and mirrored it, which jumps over \\(595\\).",
        "remediation": "Since \\(587 &lt; 595 &lt; 686\\), the smallest palindrome after \\(587\\) is \\(595\\)."
      },
      {
        "misconceptionId": "G6-PALIN:d19-D",
        "description": "Chose \\(588\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Saw two equal digits and took \\(588\\) for a palindrome, but read from the right it is \\(885\\).",
        "remediation": "The first and last digits, \\(5\\) and \\(8\\), are different."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "In the puzzle column Zoya reads, one letter stands for a digit throughout. What digit is A? Puzzle: AA + AA = \\(88\\)",
    "options": [
      {
        "text": "\\(A = 4\\)",
        "correct": true,
        "feedback": "Correct. AA is \\(11 × A\\), so \\(22 × A = 88\\) and \\(A = 4\\). Check: \\(44 + 44 = 88\\)."
      },
      {
        "text": "\\(A = 9\\)",
        "correct": false,
        "feedback": "Chose \\(A = 9\\). Used only the units column, where \\(A + A\\) ends in \\(8\\) for \\(A = 9\\), but \\(99 + 99 = 198\\) is not \\(88\\); the tens column also has to work.",
        "misconceptionId": "G6-UNITSDIGIT:d20-B"
      },
      {
        "text": "\\(A = 2\\)",
        "correct": false,
        "feedback": "Chose \\(A = 2\\). Counted four single letters, \\(4 × A = 8\\) so \\(A = 2\\), but each AA has two digits, so for \\(A = 2\\) the sum is \\(22 + 22 = 44\\), not \\(88\\).",
        "misconceptionId": "G6-COUNT:d20-C"
      },
      {
        "text": "\\(A = 8\\)",
        "correct": false,
        "feedback": "Chose \\(A = 8\\). Copied the digit \\(8\\) of \\(88\\) into A, but \\(88 + 88 = 176\\) is not \\(88\\), so A is \\(88 ÷ 22 = 4\\).",
        "misconceptionId": "G6-OTHER:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers letter-for-digit puzzles; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d20-B",
        "description": "Chose \\(A = 9\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Used only the units column, where \\(A + A\\) ends in \\(8\\) for \\(A = 9\\), but \\(99 + 99 = 198\\) is not \\(88\\); the tens column also has to work.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-COUNT:d20-C",
        "description": "Chose \\(A = 2\\)",
        "rootCause": "Counting Off-By-One — Counted four single letters, \\(4 × A = 8\\) so \\(A = 2\\), but each AA has two digits, so for \\(A = 2\\) the sum is \\(22 + 22 = 44\\), not \\(88\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-OTHER:d20-D",
        "description": "Chose \\(A = 8\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Copied the digit \\(8\\) of \\(88\\) into A, but \\(88 + 88 = 176\\) is not \\(88\\), so A is \\(88 ÷ 22 = 4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Which statement about units digits must be true?",
    "options": [
      {
        "text": "Two numbers ending in \\(5\\) have a product ending in \\(0\\)",
        "correct": false,
        "feedback": "Chose Two numbers ending in \\(5\\) have a product ending in \\(0\\). Multiplied \\(5 × 2 = 10\\) in mind instead of \\(5 × 5\\). But \\(5 × 5 = 25\\), so the product ends in \\(5\\), and \\(15 × 25 = 375\\) breaks the statement.",
        "misconceptionId": "G6-WRONGOP:d21-A"
      },
      {
        "text": "A number ending in \\(2\\) plus a number ending in \\(5\\) gives a sum ending in \\(0\\)",
        "correct": false,
        "feedback": "Chose A number ending in \\(2\\) plus a number ending in \\(5\\) gives a sum ending in \\(0\\). Multiplied the units digits, \\(2 × 5 = 10\\), instead of adding them. But \\(2 + 5 = 7\\), so the sum ends in \\(7\\), and \\(12 + 15 = 27\\) breaks the statement.",
        "misconceptionId": "G6-OPSWAP:d21-B"
      },
      {
        "text": "A number ending in \\(3\\) plus a number ending in \\(9\\) gives a sum ending in \\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(3 + 9 = 12\\), so every such sum ends in \\(2\\), whichever numbers are chosen: \\(13 + 29 = 42\\) and \\(23 + 49 = 72\\)."
      },
      {
        "text": "Two numbers ending in \\(9\\) have a product ending in \\(9\\)",
        "correct": false,
        "feedback": "Chose Two numbers ending in \\(9\\) have a product ending in \\(9\\). Kept the units digit of the numbers themselves instead of multiplying the digits. But \\(9 × 9 = 81\\), so the product ends in \\(1\\), and \\(19 × 29 = 551\\) breaks the statement.",
        "misconceptionId": "G6-OPSWAP:d21-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers claims about units digits; TWM.\\(04\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d21-A",
        "description": "Chose Two numbers ending in \\(5\\) have a product ending in \\(0\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(5 × 2 = 10\\) in mind instead of \\(5 × 5\\).",
        "remediation": "But \\(5 × 5 = 25\\), so the product ends in \\(5\\), and \\(15 × 25 = 375\\) breaks the statement."
      },
      {
        "misconceptionId": "G6-OPSWAP:d21-B",
        "description": "Chose A number ending in \\(2\\) plus a number ending in \\(5\\) gives a sum ending in \\(0\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the units digits, \\(2 × 5 = 10\\), instead of adding them.",
        "remediation": "But \\(2 + 5 = 7\\), so the sum ends in \\(7\\), and \\(12 + 15 = 27\\) breaks the statement."
      },
      {
        "misconceptionId": "G6-OPSWAP:d21-D",
        "description": "Chose Two numbers ending in \\(9\\) have a product ending in \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Kept the units digit of the numbers themselves instead of multiplying the digits.",
        "remediation": "But \\(9 × 9 = 81\\), so the product ends in \\(1\\), and \\(19 × 29 = 551\\) breaks the statement."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "What is the sum of the first \\(8\\) odd numbers?",
    "options": [
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). You multiplied the count by one more than the count, \\(8 × 9 = 72\\). Small cases show the pattern is different: \\(1 + 3 = 4\\) and \\(4 = 2 × 2\\), so the first \\(8\\) odd numbers add to \\(8 × 8 = 64\\).",
        "misconceptionId": "G6-FENCEPOST:d22-A"
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). You stopped at the 7th odd number, \\(13\\), and so added only seven numbers, \\(7 × 7 = 49\\). The 8th odd number is \\(15\\), and \\(49 + 15 = 64\\).",
        "misconceptionId": "G6-INCOMPLETE:d22-B"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). You gave the 8th odd number, \\(15\\), as the total. The list \\(1\\), \\(3\\), \\(5\\), \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(15\\) has to be added, and the total follows the pattern \\(8 × 8 = 64\\).",
        "misconceptionId": "G6-PARITY:d22-C"
      },
      {
        "text": "\\(64\\)",
        "correct": true,
        "feedback": "Correct. Small cases show the pattern: \\(1 = 1 × 1\\), \\(1 + 3 = 4 = 2 × 2\\), \\(1 + 3 + 5 = 9 = 3 × 3\\). So the first \\(8\\) odd numbers add to \\(8 × 8 = 64\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the sum of the first odd numbers; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:d22-A",
        "description": "Chose \\(72\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You multiplied the count by one more than the count, \\(8 × 9 = 72\\).",
        "remediation": "Small cases show the pattern is different: \\(1 + 3 = 4\\) and \\(4 = 2 × 2\\), so the first \\(8\\) odd numbers add to \\(8 × 8 = 64\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d22-B",
        "description": "Chose \\(49\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — You stopped at the 7th odd number, \\(13\\), and so added only seven numbers, \\(7 × 7 = 49\\).",
        "remediation": "The 8th odd number is \\(15\\), and \\(49 + 15 = 64\\)."
      },
      {
        "misconceptionId": "G6-PARITY:d22-C",
        "description": "Chose \\(15\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — You gave the 8th odd number, \\(15\\), as the total.",
        "remediation": "The list \\(1\\), \\(3\\), \\(5\\), \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(15\\) has to be added, and the total follows the pattern \\(8 × 8 = 64\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Use repeated division to find the HCF of \\(105\\) and \\(45\\).",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. \\(105 ÷ 45 = 2\\) remainder \\(15\\), then \\(45 ÷ 15 = 3\\) remainder \\(0\\), so the last nonzero remainder, \\(15\\), is the HCF."
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Stopped one step early, giving the number the first division used, \\(45\\), and skipped the last nonzero remainder, but \\(45 ÷ 15 = 3\\) remainder \\(0\\) shows that \\(15\\) is the HCF.",
        "misconceptionId": "G6-EUCLID:d23-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Took the quotient of the last division, \\(45 ÷ 15 = 3\\), as the HCF, but the HCF is the divisor that leaves remainder \\(0\\), which is \\(15\\).",
        "misconceptionId": "G6-EUCLID:d23-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Found a common factor, since \\(5\\) divides both \\(105\\) and \\(45\\), and stopped, but a common factor need not be the greatest, and \\(45 ÷ 15 = 3\\) remainder \\(0\\) shows \\(15\\) is.",
        "misconceptionId": "G6-EUCLID:d23-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers repeated division for the HCF; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EUCLID:d23-B",
        "description": "Chose \\(45\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Stopped one step early, giving the number the first division used, \\(45\\), and skipped the last nonzero remainder, but \\(45 ÷ 15 = 3\\) remainder \\(0\\) shows that \\(15\\) is the HCF.",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      },
      {
        "misconceptionId": "G6-EUCLID:d23-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Took the quotient of the last division, \\(45 ÷ 15 = 3\\), as the HCF, but the HCF is the divisor that leaves remainder \\(0\\), which is \\(15\\).",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      },
      {
        "misconceptionId": "G6-EUCLID:d23-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Found a common factor, since \\(5\\) divides both \\(105\\) and \\(45\\), and stopped, but a common factor need not be the greatest, and \\(45 ÷ 15 = 3\\) remainder \\(0\\) shows \\(15\\) is.",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Zainab squares \\(14\\) and counts the divisors of the square. How many divisors does it have?",
    "options": [
      {
        "text": "\\(196\\) has \\(8\\) divisors.",
        "correct": false,
        "feedback": "Chose \\(196\\) has \\(8\\) divisors. Listed the divisor pairs \\(1 × 196\\), \\(2 × 98\\), \\(4 × 49\\) and \\(7 × 28\\), so \\(4 × 2 = 8\\), and left out \\(14\\), which pairs with itself. Counting \\(14\\) as well gives \\(9\\).",
        "misconceptionId": "G6-DIVCOUNT:d24-A"
      },
      {
        "text": "\\(196\\) has \\(9\\) divisors.",
        "correct": true,
        "feedback": "Correct. \\(14 = 2 × 7\\), so the square is \\(196 = 2 × 2 × 7 × 7\\). One more than each exponent gives \\(3 × 3 = 9\\), and the divisors are \\(1\\), \\(2\\), \\(4\\), \\(7\\), \\(14\\), \\(28\\), \\(49\\), \\(98\\), \\(196\\)."
      },
      {
        "text": "\\(196\\) has \\(6\\) divisors.",
        "correct": false,
        "feedback": "Chose \\(196\\) has \\(6\\) divisors. Added one to the exponent of the \\(2\\) but not to the exponent of the \\(7\\), so \\(3 × 2 = 6\\). One more than each exponent is needed, and \\(3 × 3 = 9\\).",
        "misconceptionId": "G6-CYCLE:d24-C"
      },
      {
        "text": "\\(196\\) has \\(10\\) divisors.",
        "correct": false,
        "feedback": "Chose \\(196\\) has \\(10\\) divisors. Counted \\(14\\) twice, once for each half of the pair \\(14 × 14\\), so the four pairs gave \\(4 × 2 = 8\\) and \\(8 + 2 = 10\\). A divisor that pairs with itself is written once, so the count is \\(9\\).",
        "misconceptionId": "G6-PAIRSUM:d24-D"
      }
    ],
    "backward": "Chapter 3 of this grade, prime factorisation and listing factors in pairs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:d24-A",
        "description": "Chose \\(196\\) has \\(8\\) divisors.",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Listed the divisor pairs \\(1 × 196\\), \\(2 × 98\\), \\(4 × 49\\) and \\(7 × 28\\), so \\(4 × 2 = 8\\), and left out \\(14\\), which pairs with itself.",
        "remediation": "Counting \\(14\\) as well gives \\(9\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:d24-C",
        "description": "Chose \\(196\\) has \\(6\\) divisors.",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Added one to the exponent of the \\(2\\) but not to the exponent of the \\(7\\), so \\(3 × 2 = 6\\).",
        "remediation": "One more than each exponent is needed, and \\(3 × 3 = 9\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d24-D",
        "description": "Chose \\(196\\) has \\(10\\) divisors.",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Counted \\(14\\) twice, once for each half of the pair \\(14 × 14\\), so the four pairs gave \\(4 × 2 = 8\\) and \\(8 + 2 = 10\\).",
        "remediation": "A divisor that pairs with itself is written once, so the count is \\(9\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "A palindrome reads the same forwards and backwards. What is the greatest palindrome less than \\(640\\)?",
    "options": [
      {
        "text": "\\(646\\)",
        "correct": false,
        "feedback": "Chose \\(646\\). Mirrored the first digits \\(6\\) and \\(4\\) to get \\(646\\), which is greater than \\(640\\), not less. The greatest palindrome less than \\(640\\) is \\(636\\).",
        "misconceptionId": "G6-PALIN:r1-A"
      },
      {
        "text": "\\(630\\)",
        "correct": false,
        "feedback": "Chose \\(630\\). Subtracted \\(10\\) from \\(640\\) without checking that the number reads the same backwards. Read from the right, \\(630\\) gives \\(36\\), so it is not a palindrome.",
        "misconceptionId": "G6-PALIN:r1-B"
      },
      {
        "text": "\\(626\\)",
        "correct": false,
        "feedback": "Chose \\(626\\). Lowered the middle digit by \\(2\\) instead of \\(1\\), which jumps over \\(636\\). Since \\(626 &lt; 636 &lt; 640\\), the greatest palindrome less than \\(640\\) is \\(636\\).",
        "misconceptionId": "G6-WRONGOP:r1-C"
      },
      {
        "text": "\\(636\\)",
        "correct": true,
        "feedback": "Correct. Mirroring \\(64\\) gives \\(646\\), which is too big, so lower the middle digit by one to get \\(636\\). It is less than \\(640\\) and no palindrome lies between \\(636\\) and \\(640\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a palindrome by trial.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PALIN:r1-A",
        "description": "Chose \\(646\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Mirrored the first digits \\(6\\) and \\(4\\) to get \\(646\\), which is greater than \\(640\\), not less.",
        "remediation": "The greatest palindrome less than \\(640\\) is \\(636\\)."
      },
      {
        "misconceptionId": "G6-PALIN:r1-B",
        "description": "Chose \\(630\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Subtracted \\(10\\) from \\(640\\) without checking that the number reads the same backwards.",
        "remediation": "Read from the right, \\(630\\) gives \\(36\\), so it is not a palindrome."
      },
      {
        "misconceptionId": "G6-WRONGOP:r1-C",
        "description": "Chose \\(626\\)",
        "rootCause": "Wrong Operation Substituted — Lowered the middle digit by \\(2\\) instead of \\(1\\), which jumps over \\(636\\).",
        "remediation": "Since \\(626 &lt; 636 &lt; 640\\), the greatest palindrome less than \\(640\\) is \\(636\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Aditya solves a puzzle in which one letter stands for one digit throughout. What digit is A? Puzzle: AA − \\(A = 60\\)",
    "options": [
      {
        "text": "\\(A = 0\\)",
        "correct": false,
        "feedback": "Chose \\(A = 0\\). Read the units digit \\(0\\) of \\(60\\) as A, because the units column gives \\(A − A = 0\\), but that \\(0\\) is the units digit of the answer, and \\(00\\) is not a two-digit number.",
        "misconceptionId": "G6-UNITSDIGIT:r2-A"
      },
      {
        "text": "\\(A = 6\\)",
        "correct": true,
        "feedback": "Correct. The units column gives \\(A − A = 0\\), so nothing is borrowed and the tens column keeps A tens, which must be the \\(6\\) tens of \\(60\\). Check: \\(66 − 6 = 60\\)."
      },
      {
        "text": "\\(A = 7\\)",
        "correct": false,
        "feedback": "Chose \\(A = 7\\). Borrowed a ten the units column does not need, so the tens read \\(A − 1 = 6\\) and \\(A = 7\\), but the units give \\(A − A = 0\\) with nothing borrowed, and \\(77 − 7 = 70\\).",
        "misconceptionId": "G6-BORROW:r2-C"
      },
      {
        "text": "\\(A = 5\\)",
        "correct": false,
        "feedback": "Chose \\(A = 5\\). Passed a ten up to the tens column instead of leaving it there, so \\(A + 1 = 6\\) and \\(A = 5\\), but the units column hands nothing on, and \\(55 − 5 = 50\\).",
        "misconceptionId": "G6-FENCEPOST:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a letter-for-digit puzzle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:r2-A",
        "description": "Chose \\(A = 0\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Read the units digit \\(0\\) of \\(60\\) as A, because the units column gives \\(A − A = 0\\), but that \\(0\\) is the units digit of the answer, and \\(00\\) is not a two-digit number.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-BORROW:r2-C",
        "description": "Chose \\(A = 7\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed a ten the units column does not need, so the tens read \\(A − 1 = 6\\) and \\(A = 7\\), but the units give \\(A − A = 0\\) with nothing borrowed, and \\(77 − 7 = 70\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G6-FENCEPOST:r2-D",
        "description": "Chose \\(A = 5\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Passed a ten up to the tens column instead of leaving it there, so \\(A + 1 = 6\\) and \\(A = 5\\), but the units column hands nothing on, and \\(55 − 5 = 50\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Nandini claims that two numbers with the same units digit always have a product with that same units digit. Which pair shows her claim is false?",
    "options": [
      {
        "text": "\\(13\\) and \\(33\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 3 = 9\\), so \\(13 × 33 = 429\\) ends in \\(9\\), not in \\(3\\). The other pairs end in \\(5\\), \\(6\\) and \\(1\\), as claimed."
      },
      {
        "text": "\\(16\\) and \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(16\\) and \\(36\\). Added the units digits, \\(6 + 6 = 12\\), instead of multiplying them. But \\(16 × 36 = 576\\) ends in \\(6\\), the same as both numbers, so this pair fits the claim.",
        "misconceptionId": "G6-OPSWAP:r3-B"
      },
      {
        "text": "\\(15\\) and \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(15\\) and \\(25\\). Believed that multiplying by a number ending in \\(5\\) always gives an answer ending in \\(0\\), as \\(4 × 5 = 20\\) and \\(6 × 5 = 30\\) do, so this pair looked like a counterexample. That holds only for an even number: \\(5 × 5 = 25\\), so \\(15 × 25 = 375\\) ends in \\(5\\), the same as both numbers, and this pair fits the claim.",
        "misconceptionId": "G6-PAIRSUM:r3-C"
      },
      {
        "text": "\\(21\\) and \\(41\\)",
        "correct": false,
        "feedback": "Chose \\(21\\) and \\(41\\). Multiplied \\(21 × 41 = 861\\) and read its tens digit, \\(6\\), instead of its units digit, \\(1\\). The product ends in \\(1\\), the same as both numbers, so this pair fits the claim.",
        "misconceptionId": "G6-UNITSDIGIT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a statement about units digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r3-B",
        "description": "Chose \\(16\\) and \\(36\\)",
        "rootCause": "Wrong Operation Substituted — Added the units digits, \\(6 + 6 = 12\\), instead of multiplying them.",
        "remediation": "But \\(16 × 36 = 576\\) ends in \\(6\\), the same as both numbers, so this pair fits the claim."
      },
      {
        "misconceptionId": "G6-PAIRSUM:r3-C",
        "description": "Chose \\(15\\) and \\(25\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Believed that multiplying by a number ending in \\(5\\) always gives an answer ending in \\(0\\), as \\(4 × 5 = 20\\) and \\(6 × 5 = 30\\) do, so this pair looked like a counterexample.",
        "remediation": "That holds only for an even number: \\(5 × 5 = 25\\), so \\(15 × 25 = 375\\) ends in \\(5\\), the same as both numbers, and this pair fits the claim."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r3-D",
        "description": "Chose \\(21\\) and \\(41\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Multiplied \\(21 × 41 = 861\\) and read its tens digit, \\(6\\), instead of its units digit, \\(1\\).",
        "remediation": "The product ends in \\(1\\), the same as both numbers, so this pair fits the claim."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Jyoti adds all the numbers in the list. What is her total? List: \\(1\\), \\(3\\), \\(5\\), ..., \\(23\\)",
    "options": [
      {
        "text": "\\(529\\)",
        "correct": false,
        "feedback": "Chose \\(529\\). You squared the last number in the list, \\(23 × 23 = 529\\). The pattern squares how many odd numbers there are, not the last one, and the list holds \\(12\\) of them, so \\(12 × 12 = 144\\).",
        "misconceptionId": "G6-PARITY:r4-A"
      },
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). You added the first \\(12\\) whole numbers instead of the first \\(12\\) odd numbers, \\(1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 + 11 + 12 = 78\\). The list skips the even numbers, and \\(12\\) odd numbers add to \\(12 × 12 = 144\\).",
        "misconceptionId": "G6-FENCEPOST:r4-B"
      },
      {
        "text": "\\(144\\)",
        "correct": true,
        "feedback": "Correct. The list holds the first \\(12\\) odd numbers. The first odd numbers add to the count times itself, as \\(1 + 3 = 4 = 2 × 2\\) and \\(1 + 3 + 5 = 9 = 3 × 3\\) show, so the total is \\(12 × 12 = 144\\)."
      },
      {
        "text": "\\(121\\)",
        "correct": false,
        "feedback": "Chose \\(121\\). You counted the terms as \\(23 − 1 = 22\\) and \\(22 ÷ 2 = 11\\), leaving the first term out, and then \\(11 × 11 = 121\\). There is one more term than steps, so \\(11 + 1 = 12\\) and \\(12 × 12 = 144\\).",
        "misconceptionId": "G6-FENCEPOST:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the sum of the first \\(8\\) odd numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARITY:r4-A",
        "description": "Chose \\(529\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — You squared the last number in the list, \\(23 × 23 = 529\\).",
        "remediation": "The pattern squares how many odd numbers there are, not the last one, and the list holds \\(12\\) of them, so \\(12 × 12 = 144\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:r4-B",
        "description": "Chose \\(78\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You added the first \\(12\\) whole numbers instead of the first \\(12\\) odd numbers, \\(1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 + 11 + 12 = 78\\).",
        "remediation": "The list skips the even numbers, and \\(12\\) odd numbers add to \\(12 × 12 = 144\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:r4-D",
        "description": "Chose \\(121\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You counted the terms as \\(23 − 1 = 22\\) and \\(22 ÷ 2 = 11\\), leaving the first term out, and then \\(11 × 11 = 121\\).",
        "remediation": "There is one more term than steps, so \\(11 + 1 = 12\\) and \\(12 × 12 = 144\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Uma cuts two ropes, \\(196\\) cm and \\(84\\) cm long, into equal pieces with none left over. How many centimetres long is the longest possible piece?",
    "options": [
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Stopped after the first division and gave the shorter rope, but the remainder \\(28\\) still has to be tested, and \\(84 ÷ 28 = 3\\) remainder \\(0\\) shows the HCF is \\(28\\).",
        "misconceptionId": "G6-EUCLID:r5-A"
      },
      {
        "text": "\\(28\\)",
        "correct": true,
        "feedback": "Correct. \\(196 ÷ 84 = 2\\) remainder \\(28\\), then \\(84 ÷ 28 = 3\\) remainder \\(0\\), so the longest piece is \\(28\\) cm."
      },
      {
        "text": "\\(112\\)",
        "correct": false,
        "feedback": "Chose \\(112\\). Subtracted the lengths, \\(196 − 84 = 112\\), and took the difference as the piece, but a piece of \\(112\\) cm is longer than the \\(84\\) cm rope, so no piece can be that long.",
        "misconceptionId": "G6-EUCLID:r5-C"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Counted the pieces the longer rope gives, \\(196 ÷ 28 = 7\\), instead of the length of a piece, which is \\(28\\) cm.",
        "misconceptionId": "G6-COUNT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an HCF by repeated division.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EUCLID:r5-A",
        "description": "Chose \\(84\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Stopped after the first division and gave the shorter rope, but the remainder \\(28\\) still has to be tested, and \\(84 ÷ 28 = 3\\) remainder \\(0\\) shows the HCF is \\(28\\).",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      },
      {
        "misconceptionId": "G6-EUCLID:r5-C",
        "description": "Chose \\(112\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Subtracted the lengths, \\(196 − 84 = 112\\), and took the difference as the piece, but a piece of \\(112\\) cm is longer than the \\(84\\) cm rope, so no piece can be that long.",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      },
      {
        "misconceptionId": "G6-COUNT:r5-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Counting Off-By-One — Counted the pieces the longer rope gives, \\(196 ÷ 28 = 7\\), instead of the length of a piece, which is \\(28\\) cm.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Radha counts the divisors of each number in the list. Which number has exactly \\(9\\) divisors? List: \\(112\\), \\(216\\), \\(256\\), \\(432\\)",
    "options": [
      {
        "text": "\\(112\\)",
        "correct": false,
        "feedback": "Chose \\(112\\). Listed \\(1\\), \\(2\\), \\(4\\), \\(7\\), \\(8\\), \\(14\\), \\(16\\), \\(28\\) and \\(56\\) and stopped before \\(112\\) itself, making \\(9\\). A number is one of its own divisors, so \\(112\\) has \\(10\\).",
        "misconceptionId": "G6-DIVCOUNT:r6-A"
      },
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\). Multiplied the exponents of \\(216 = 2 × 2 × 2 × 3 × 3 × 3\\), so \\(3 × 3 = 9\\). The count comes from one more than each exponent, and \\(4 × 4 = 16\\).",
        "misconceptionId": "G6-CYCLE:r6-B"
      },
      {
        "text": "\\(432\\)",
        "correct": false,
        "feedback": "Chose \\(432\\). Added one to each exponent of \\(432 = 2 × 2 × 2 × 2 × 3 × 3 × 3\\) and then added the two results, \\(5 + 4 = 9\\). They must be multiplied, so \\(432\\) has \\(5 × 4 = 20\\) divisors.",
        "misconceptionId": "G6-CYCLE:r6-C"
      },
      {
        "text": "\\(256\\)",
        "correct": true,
        "feedback": "Correct. \\(256 = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2\\), so one more than the exponent \\(8\\) gives \\(9\\), and the divisors are \\(1\\), \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\), \\(64\\), \\(128\\), \\(256\\). It is the square \\(16 × 16\\), and the others give \\(10\\), \\(16\\) and \\(20\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the divisors of a square from its prime factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:r6-A",
        "description": "Chose \\(112\\)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Listed \\(1\\), \\(2\\), \\(4\\), \\(7\\), \\(8\\), \\(14\\), \\(16\\), \\(28\\) and \\(56\\) and stopped before \\(112\\) itself, making \\(9\\).",
        "remediation": "A number is one of its own divisors, so \\(112\\) has \\(10\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:r6-B",
        "description": "Chose \\(216\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Multiplied the exponents of \\(216 = 2 × 2 × 2 × 3 × 3 × 3\\), so \\(3 × 3 = 9\\).",
        "remediation": "The count comes from one more than each exponent, and \\(4 × 4 = 16\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:r6-C",
        "description": "Chose \\(432\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Added one to each exponent of \\(432 = 2 × 2 × 2 × 2 × 3 × 3 × 3\\) and then added the two results, \\(5 + 4 = 9\\).",
        "remediation": "They must be multiplied, so \\(432\\) has \\(5 × 4 = 20\\) divisors."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "Asha's bus number has four digits that add to \\(20\\). The table gives three of them. What is the tens digit? Table: Place — thousands \\(9\\), hundreds \\(4\\), units \\(2\\)",
    "options": [
      {
        "text": "tens digit \\(7\\)",
        "correct": false,
        "feedback": "Chose tens digit \\(7\\). Added only the thousands and hundreds digits, \\(9 + 4 = 13\\), and took \\(20 − 13 = 7\\), leaving the units digit \\(2\\) out of the total. All three given digits count: \\(9 + 4 + 2 = 15\\), so the tens digit is \\(20 − 15 = 5\\).",
        "misconceptionId": "G6-UNITSDIGIT:r7-A"
      },
      {
        "text": "tens digit \\(0\\)",
        "correct": false,
        "feedback": "Chose tens digit \\(0\\). Took the last digit of the total \\(20\\) as the missing digit instead of working it out. The three given digits add to \\(9 + 4 + 2 = 15\\), so the tens digit is \\(20 − 15 = 5\\).",
        "misconceptionId": "G6-UNITSDIGIT:r7-B"
      },
      {
        "text": "tens digit \\(5\\)",
        "correct": true,
        "feedback": "Correct. The three digits in the table add to \\(9 + 4 + 2 = 15\\), and all four digits add to \\(20\\), so the tens digit is \\(20 − 15 = 5\\)."
      },
      {
        "text": "tens digit \\(6\\)",
        "correct": false,
        "feedback": "Chose tens digit \\(6\\). Added the two smaller digits in the table, \\(4 + 2 = 6\\), and gave that total instead of using the digit sum \\(20\\). Since \\(9 + 4 + 2 = 15\\), the tens digit is \\(20 − 15 = 5\\).",
        "misconceptionId": "G6-DIVRULE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an unknown digit from a clue.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:r7-A",
        "description": "Chose tens digit \\(7\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added only the thousands and hundreds digits, \\(9 + 4 = 13\\), and took \\(20 − 13 = 7\\), leaving the units digit \\(2\\) out of the total.",
        "remediation": "All three given digits count: \\(9 + 4 + 2 = 15\\), so the tens digit is \\(20 − 15 = 5\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r7-B",
        "description": "Chose tens digit \\(0\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Took the last digit of the total \\(20\\) as the missing digit instead of working it out.",
        "remediation": "The three given digits add to \\(9 + 4 + 2 = 15\\), so the tens digit is \\(20 − 15 = 5\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:r7-D",
        "description": "Chose tens digit \\(6\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the two smaller digits in the table, \\(4 + 2 = 6\\), and gave that total instead of using the digit sum \\(20\\).",
        "remediation": "Since \\(9 + 4 + 2 = 15\\), the tens digit is \\(20 − 15 = 5\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "One digit of the first number is missing. What digit goes in the hundreds place of the first number? Puzzle: ☐\\(38 × 7 = 3\\,766\\)",
    "options": [
      {
        "text": "☐ = \\(5\\) in the hundreds place",
        "correct": true,
        "feedback": "Correct. The first number is \\(3\\,766 ÷ 7 = 538\\), so the box is \\(5\\). Column by column: \\(7 × 8 = 56\\), then \\(7 × 3 + 5 = 26\\), then \\(7 × 5 + 2 = 37\\). Check: \\(538 × 7 = 3\\,766\\)."
      },
      {
        "text": "☐ = \\(3\\) in the hundreds place",
        "correct": false,
        "feedback": "Chose ☐ = \\(3\\) in the hundreds place. Copied the leading digit \\(3\\) of the product into the box, but \\(338 × 7 = 2\\,366\\), not \\(3\\,766\\), so the box is the leading digit of \\(3\\,766 ÷ 7 = 538\\), which is \\(5\\).",
        "misconceptionId": "G6-PLACEVALUE:r8-B"
      },
      {
        "text": "☐ = \\(6\\) in the hundreds place",
        "correct": false,
        "feedback": "Chose ☐ = \\(6\\) in the hundreds place. Took \\(7\\) into \\(37\\) as \\(6\\) while dividing, but \\(7 × 6 = 42\\) is more than \\(37\\), so the digit is \\(5\\), since \\(7 × 5 = 35\\) leaves \\(2\\).",
        "misconceptionId": "G6-TABLES:r8-C"
      },
      {
        "text": "☐ = \\(9\\) in the hundreds place",
        "correct": false,
        "feedback": "Chose ☐ = \\(9\\) in the hundreds place. Matched \\(7\\) × ☐ to end in \\(3\\), the leading digit of the product, which gives \\(9\\), but that digit comes from the hundreds column \\(7\\) × ☐ + \\(2 = 37\\), so the box is \\(5\\).",
        "misconceptionId": "G6-PLACEVALUE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing digit in a multiplication.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PLACEVALUE:r8-B",
        "description": "Chose ☐ = \\(3\\) in the hundreds place",
        "rootCause": "Place Value Confused (Digit Value) — Copied the leading digit \\(3\\) of the product into the box, but \\(338 × 7 = 2\\,366\\), not \\(3\\,766\\), so the box is the leading digit of \\(3\\,766 ÷ 7 = 538\\), which is \\(5\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G6-TABLES:r8-C",
        "description": "Chose ☐ = \\(6\\) in the hundreds place",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Took \\(7\\) into \\(37\\) as \\(6\\) while dividing, but \\(7 × 6 = 42\\) is more than \\(37\\), so the digit is \\(5\\), since \\(7 × 5 = 35\\) leaves \\(2\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      },
      {
        "misconceptionId": "G6-PLACEVALUE:r8-D",
        "description": "Chose ☐ = \\(9\\) in the hundreds place",
        "rootCause": "Place Value Confused (Digit Value) — Matched \\(7\\) × ☐ to end in \\(3\\), the leading digit of the product, which gives \\(9\\), but that digit comes from the hundreds column \\(7\\) × ☐ + \\(2 = 37\\), so the box is \\(5\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Ishaan lays \\(1\\,247\\) tiles in rows of \\(9\\). The last row is not full. How many tiles are in the last row?",
    "options": [
      {
        "text": "\\(2\\) tiles",
        "correct": false,
        "feedback": "Chose \\(2\\) tiles. Divided by \\(3\\) instead of \\(9\\), since three rows of \\(3\\) make one row of \\(9\\). That gives \\(3 × 415 = 1\\,245\\) and \\(1\\,247 − 1\\,245 = 2\\). A row holds \\(9\\), so \\(9 × 138 = 1\\,242\\) and \\(1\\,247 − 1\\,242 = 5\\).",
        "misconceptionId": "G6-WRONGOP:r9-A"
      },
      {
        "text": "\\(4\\) tiles",
        "correct": false,
        "feedback": "Chose \\(4\\) tiles. Added the digits, \\(1 + 2 + 4 + 7 = 14\\), and read the units digit of that total. The digit sum must itself be divided by \\(9\\), and \\(14 − 9 = 5\\), so \\(5\\) tiles are left for the last row.",
        "misconceptionId": "G6-UNITSDIGIT:r9-B"
      },
      {
        "text": "\\(5\\) tiles",
        "correct": true,
        "feedback": "Correct. \\(9 × 138 = 1\\,242\\) and \\(1\\,247 − 1\\,242 = 5\\), so \\(138\\) rows are full and the last row holds \\(5\\) tiles."
      },
      {
        "text": "\\(7\\) tiles",
        "correct": false,
        "feedback": "Chose \\(7\\) tiles. Read the units digit of \\(1\\,247\\) as the number left over. The leftover comes from the division: \\(9 × 138 = 1\\,242\\) and \\(1\\,247 − 1\\,242 = 5\\).",
        "misconceptionId": "G6-UNITSDIGIT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a remainder after division.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r9-A",
        "description": "Chose \\(2\\) tiles",
        "rootCause": "Wrong Operation Substituted — Divided by \\(3\\) instead of \\(9\\), since three rows of \\(3\\) make one row of \\(9\\).",
        "remediation": "That gives \\(3 × 415 = 1\\,245\\) and \\(1\\,247 − 1\\,245 = 2\\). A row holds \\(9\\), so \\(9 × 138 = 1\\,242\\) and \\(1\\,247 − 1\\,242 = 5\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r9-B",
        "description": "Chose \\(4\\) tiles",
        "rootCause": "Units Digit Found From the Wrong Digits — Added the digits, \\(1 + 2 + 4 + 7 = 14\\), and read the units digit of that total.",
        "remediation": "The digit sum must itself be divided by \\(9\\), and \\(14 − 9 = 5\\), so \\(5\\) tiles are left for the last row."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r9-D",
        "description": "Chose \\(7\\) tiles",
        "rootCause": "Units Digit Found From the Wrong Digits — Read the units digit of \\(1\\,247\\) as the number left over.",
        "remediation": "The leftover comes from the division: \\(9 × 138 = 1\\,242\\) and \\(1\\,247 − 1\\,242 = 5\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "A countdown timer displays each whole number from \\(20\\) down to \\(1\\), one after another. What is the sum of all the numbers it displays?",
    "options": [
      {
        "text": "\\(420\\)",
        "correct": false,
        "feedback": "Chose \\(420\\). You made \\(20\\) pairs, each worth \\(20 + 1 = 21\\), and \\(20 × 21 = 420\\). A pair uses two numbers, so there are \\(20 ÷ 2 = 10\\) pairs, and \\(10 × 21 = 210\\).",
        "misconceptionId": "G6-FENCEPOST:r10-A"
      },
      {
        "text": "\\(210\\)",
        "correct": true,
        "feedback": "Correct. The numbers pair up from the two ends: \\(20 + 1 = 21\\), \\(19 + 2 = 21\\), and so on. There are \\(20 ÷ 2 = 10\\) pairs, so \\(10 × 21 = 210\\)."
      },
      {
        "text": "\\(105\\)",
        "correct": false,
        "feedback": "Chose \\(105\\). You found \\(20 × 21 = 420\\) and halved it twice, \\(420 ÷ 2 = 210\\) and \\(210 ÷ 2 = 105\\). The \\(420\\) counted every pair twice over, so halve it once: \\(210\\).",
        "misconceptionId": "G6-DOUBLE:r10-C"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). You added the first and last numbers, \\(20 + 1 = 21\\), and stopped after one pair. There are \\(20 ÷ 2 = 10\\) such pairs, and \\(10 × 21 = 210\\).",
        "misconceptionId": "G6-FENCEPOST:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding the whole numbers from \\(1\\) to \\(16\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:r10-A",
        "description": "Chose \\(420\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You made \\(20\\) pairs, each worth \\(20 + 1 = 21\\), and \\(20 × 21 = 420\\).",
        "remediation": "A pair uses two numbers, so there are \\(20 ÷ 2 = 10\\) pairs, and \\(10 × 21 = 210\\)."
      },
      {
        "misconceptionId": "G6-DOUBLE:r10-C",
        "description": "Chose \\(105\\)",
        "rootCause": "Number Counted Twice or Left Out — You found \\(20 × 21 = 420\\) and halved it twice, \\(420 ÷ 2 = 210\\) and \\(210 ÷ 2 = 105\\).",
        "remediation": "The \\(420\\) counted every pair twice over, so halve it once: \\(210\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:r10-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You added the first and last numbers, \\(20 + 1 = 21\\), and stopped after one pair.",
        "remediation": "There are \\(20 ÷ 2 = 10\\) such pairs, and \\(10 × 21 = 210\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Varun writes a number as a product of prime powers. The table gives each prime, then its exponent. How many divisors does the number have? Table: Exponent — \\(2\\) \\(5\\), \\(3\\) \\(2\\)",
    "options": [
      {
        "text": "\\(16\\) divisors",
        "correct": false,
        "feedback": "Chose \\(16\\) divisors. Left out \\(1\\) and the number itself from the full list, \\(18 − 2 = 16\\), but both divide the number, so the count is \\(18\\).",
        "misconceptionId": "G6-DIVCOUNT:r11-A"
      },
      {
        "text": "\\(10\\) divisors",
        "correct": false,
        "feedback": "Chose \\(10\\) divisors. Multiplied the exponents, \\(5 × 2 = 10\\), without adding \\(1\\) to each first, but \\(5 + 1 = 6\\) and \\(2 + 1 = 3\\) give \\(6 × 3 = 18\\).",
        "misconceptionId": "G6-CYCLE:r11-B"
      },
      {
        "text": "\\(2\\) divisors",
        "correct": false,
        "feedback": "Chose \\(2\\) divisors. Counted the primes in the table, \\(2\\) and \\(3\\), instead of the divisors, but adding \\(1\\) to each exponent gives \\(6\\) and \\(3\\), and \\(6 × 3 = 18\\).",
        "misconceptionId": "G6-CYCLE:r11-C"
      },
      {
        "text": "\\(18\\) divisors",
        "correct": true,
        "feedback": "Correct. Adding \\(1\\) to each exponent gives \\(5 + 1 = 6\\) and \\(2 + 1 = 3\\), and \\(6 × 3 = 18\\) divisors, for the number \\(2^{5} × 3^{2} = 288\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the divisors of a number from its prime factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:r11-A",
        "description": "Chose \\(16\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Left out \\(1\\) and the number itself from the full list, \\(18 − 2 = 16\\), but both divide the number, so the count is \\(18\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-CYCLE:r11-B",
        "description": "Chose \\(10\\) divisors",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Multiplied the exponents, \\(5 × 2 = 10\\), without adding \\(1\\) to each first, but \\(5 + 1 = 6\\) and \\(2 + 1 = 3\\) give \\(6 × 3 = 18\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-CYCLE:r11-C",
        "description": "Chose \\(2\\) divisors",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Counted the primes in the table, \\(2\\) and \\(3\\), instead of the divisors, but adding \\(1\\) to each exponent gives \\(6\\) and \\(3\\), and \\(6 × 3 = 18\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Vimala numbers a notice board with the least odd number that has exactly \\(10\\) divisors. Which number is it?",
    "options": [
      {
        "text": "\\(405\\)",
        "correct": true,
        "feedback": "Correct. Since \\(10 = 5 × 2\\), the number is a prime to the fourth power times another prime, because \\(4 + 1 = 5\\) and \\(1 + 1 = 2\\). An odd number has no factor of \\(2\\), so the smallest primes to use are \\(3\\) and \\(5\\), and \\(3 × 3 × 3 × 3 × 5 = 405\\), whose divisors are \\(1\\), \\(3\\), \\(5\\), \\(9\\), \\(15\\), \\(27\\), \\(45\\), \\(81\\), \\(135\\), \\(405\\)."
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Gave the least number with \\(10\\) divisors, \\(2 × 2 × 2 × 2 × 3 = 48\\), and did not check that it must be odd. An odd number has no factor of \\(2\\), so the least odd one is \\(405\\).",
        "misconceptionId": "G6-DIVCOUNT:r12-B"
      },
      {
        "text": "\\(81\\)",
        "correct": false,
        "feedback": "Chose \\(81\\). Stopped at the prime to the fourth power, \\(3 × 3 × 3 × 3 = 81\\), which has only the \\(5\\) divisors \\(1\\), \\(3\\), \\(9\\), \\(27\\), \\(81\\). A second prime is needed to turn \\(5\\) into \\(5 × 2 = 10\\), which gives \\(405\\).",
        "misconceptionId": "G6-CYCLE:r12-C"
      },
      {
        "text": "\\(441\\)",
        "correct": false,
        "feedback": "Chose \\(441\\). Counted \\(21\\) twice, once for each half of the pair \\(21 × 21\\), so the pairs \\(1 × 441\\), \\(3 × 147\\), \\(7 × 63\\), \\(9 × 49\\) and \\(21 × 21\\) gave \\(10\\). A divisor that pairs with itself is written once, so \\(441\\) has \\(9\\) divisors.",
        "misconceptionId": "G6-PAIRSUM:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the least number with a stated count of divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:r12-B",
        "description": "Chose \\(48\\)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Gave the least number with \\(10\\) divisors, \\(2 × 2 × 2 × 2 × 3 = 48\\), and did not check that it must be odd.",
        "remediation": "An odd number has no factor of \\(2\\), so the least odd one is \\(405\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:r12-C",
        "description": "Chose \\(81\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Stopped at the prime to the fourth power, \\(3 × 3 × 3 × 3 = 81\\), which has only the \\(5\\) divisors \\(1\\), \\(3\\), \\(9\\), \\(27\\), \\(81\\).",
        "remediation": "A second prime is needed to turn \\(5\\) into \\(5 × 2 = 10\\), which gives \\(405\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:r12-D",
        "description": "Chose \\(441\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Counted \\(21\\) twice, once for each half of the pair \\(21 × 21\\), so the pairs \\(1 × 441\\), \\(3 × 147\\), \\(7 × 63\\), \\(9 × 49\\) and \\(21 × 21\\) gave \\(10\\).",
        "remediation": "A divisor that pairs with itself is written once, so \\(441\\) has \\(9\\) divisors."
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
  title: "Number Puzzles — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Digits and building numbers, units digits and remainders, factors, divisors and Euclid, missing digits and cryptarithms, sums, sequences and defined operations, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: digits and building numbers, units digits and remainders, factors and divisors, missing digits and letter puzzles, sums, sequences and defined operations, and problems that need two of these at once. Write your working on paper before you choose. Some questions show what they are about on their own line, for example \"Puzzle: 3☐7 + ☐45 = 872\", \"List: 12, 15, 21\" or \"Rule: a ★ b = a × b + a\". A box (☐) stands for one missing digit; two boxes in one puzzle may hold the same digit or different digits, and the question tells you which place to find. In a puzzle with letters, each letter stands for one digit, different letters stand for different digits, and no number begins with 0. A power such as 7⁴ means 7 × 7 × 7 × 7. Numbers from 1,000 are written with a comma. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Read each question slowly: it tells you what a box or a letter may be and what a puzzle must satisfy. Take your time.</p>",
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
