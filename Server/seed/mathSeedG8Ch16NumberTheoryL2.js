// Number Theory — Grade 8, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-squares-cubes-general-form-level-2.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch16NumberTheoryL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-16-number-theory";
const CHAPTER_NAME = "Number Theory";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Square numbers",
  "C2": "Square roots",
  "C3": "Cubes and cube roots",
  "C4": "Numbers in general form",
  "C5": "Divisibility by reasoning",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Add together the first \\(24\\) odd numbers.",
    "options": [
      {
        "text": "\\(47\\)",
        "correct": false,
        "feedback": "Chose \\(47\\). Found the 24th odd number, \\(2 × 24 − 1 = 47\\), instead of adding all \\(24\\). The sum is \\(24 × 24 = 576\\).",
        "misconceptionId": "G8-SIGNRULE:w1-A"
      },
      {
        "text": "\\(575\\)",
        "correct": false,
        "feedback": "Chose \\(575\\). Worked out \\(24 × 24 = 576\\) and then took \\(1\\) off to get \\(575\\). Nothing is taken off: the sum is \\(24 × 24 = 576\\).",
        "misconceptionId": "G8-OTHER:w1-B"
      },
      {
        "text": "\\(576\\)",
        "correct": true,
        "feedback": "Correct. The sum of the first \\(24\\) odd numbers is \\(24 × 24 = 576\\)."
      },
      {
        "text": "\\(600\\)",
        "correct": false,
        "feedback": "Chose \\(600\\). Multiplied \\(24\\) by the next number, \\(24 × 25 = 600\\). The sum of the first \\(24\\) odd numbers is \\(24 × 24 = 576\\).",
        "misconceptionId": "G8-SIGNRULE:w1-D"
      }
    ],
    "retryHint": "Write the first few odd numbers, add the first two, then three, then four, and look at the totals.",
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGNRULE:w1-A",
        "description": "Chose \\(47\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Found the 24th odd number, \\(2 × 24 − 1 = 47\\), instead of adding all \\(24\\).",
        "remediation": "The sum is \\(24 × 24 = 576\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w1-B",
        "description": "Chose \\(575\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Worked out \\(24 × 24 = 576\\) and then took \\(1\\) off to get \\(575\\).",
        "remediation": "Nothing is taken off: the sum is \\(24 × 24 = 576\\)."
      },
      {
        "misconceptionId": "G8-SIGNRULE:w1-D",
        "description": "Chose \\(600\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied \\(24\\) by the next number, \\(24 × 25 = 600\\).",
        "remediation": "The sum of the first \\(24\\) odd numbers is \\(24 × 24 = 576\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Find the seat code \\(100a + 10b + c\\) when \\(a = 4\\), \\(b = 8\\), \\(c = 3\\).",
    "options": [
      {
        "text": "\\(483\\)",
        "correct": true,
        "feedback": "Correct. \\(100a + 10b + c = 100 × 4 + 10 × 8 + 3 = 400 + 80 + 3 = 483\\)."
      },
      {
        "text": "\\(438\\)",
        "correct": false,
        "feedback": "Chose \\(438\\). Swapped b and c, putting c in the tens place and b in the units place. The \\(b = 8\\) belongs in the tens: \\(100 × 4 + 10 × 8 + 3 = 483\\).",
        "misconceptionId": "G8-DIGITORDER:w2-B"
      },
      {
        "text": "\\(384\\)",
        "correct": false,
        "feedback": "Chose \\(384\\). Wrote the digits in reverse order, with c first and a last. The hundreds digit is \\(a = 4\\): \\(100 × 4 + 10 × 8 + 3 = 483\\).",
        "misconceptionId": "G8-OTHER:w2-C"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Added the three digits, \\(4 + 8 + 3 = 15\\), instead of giving each digit its place value. \\(100 × 4 + 10 × 8 + 3 = 483\\).",
        "misconceptionId": "G8-PLACEVALUE:w2-D"
      }
    ],
    "retryHint": "Give each digit its own place, hundreds first, then tens, then units.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIGITORDER:w2-B",
        "description": "Chose \\(438\\)",
        "rootCause": "Digits Arranged in the Wrong Order — Swapped b and c, putting c in the tens place and b in the units place.",
        "remediation": "The \\(b = 8\\) belongs in the tens: \\(100 × 4 + 10 × 8 + 3 = 483\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w2-C",
        "description": "Chose \\(384\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Wrote the digits in reverse order, with c first and a last.",
        "remediation": "The hundreds digit is \\(a = 4\\): \\(100 × 4 + 10 × 8 + 3 = 483\\)."
      },
      {
        "misconceptionId": "G8-PLACEVALUE:w2-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Place Value Confused (Digit Value) — Added the three digits, \\(4 + 8 + 3 = 15\\), instead of giving each digit its place value.",
        "remediation": "\\(100 × 4 + 10 × 8 + 3 = 483\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Subtract successive odd numbers from \\(64\\) until you reach \\(0\\). How many subtractions?",
    "options": [
      {
        "text": "\\(7\\) subtractions",
        "correct": false,
        "feedback": "Chose \\(7\\) subtractions. Stopped one subtraction early: after \\(7\\) subtractions \\(64 − 49 = 15\\) is still left, and one more subtraction is needed.",
        "misconceptionId": "G8-OTHER:w3-A"
      },
      {
        "text": "\\(15\\) subtractions",
        "correct": false,
        "feedback": "Chose \\(15\\) subtractions. Gave the last odd number used, \\(15\\), instead of the number of subtractions. After \\(7\\) subtractions \\(64 − 49 = 15\\) remains, and the 8th takes it to \\(0\\).",
        "misconceptionId": "G8-SIGNRULE:w3-B"
      },
      {
        "text": "\\(9\\) subtractions",
        "correct": false,
        "feedback": "Chose \\(9\\) subtractions. Counted the final \\(0\\) as a subtraction, but \\(8\\) subtractions already reach \\(0\\).",
        "misconceptionId": "G8-COUNT:w3-C"
      },
      {
        "text": "\\(8\\) subtractions",
        "correct": true,
        "feedback": "Correct. Odd numbers are subtracted one at a time, and \\(8 × 8 = 64\\), so \\(8\\) subtractions reach \\(0\\)."
      }
    ],
    "retryHint": "Take away \\(1\\), then \\(3\\), then \\(5\\) and keep a tally of the subtractions until nothing is left.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w3-A",
        "description": "Chose \\(7\\) subtractions",
        "rootCause": "Not Yet Grouped (Grade 8) — Stopped one subtraction early: after \\(7\\) subtractions \\(64 − 49 = 15\\) is still left, and one more subtraction is needed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-SIGNRULE:w3-B",
        "description": "Chose \\(15\\) subtractions",
        "rootCause": "Sign Rule for Products and Quotients Confused — Gave the last odd number used, \\(15\\), instead of the number of subtractions.",
        "remediation": "After \\(7\\) subtractions \\(64 − 49 = 15\\) remains, and the 8th takes it to \\(0\\)."
      },
      {
        "misconceptionId": "G8-COUNT:w3-C",
        "description": "Chose \\(9\\) subtractions",
        "rootCause": "Counting Off-By-One — Counted the final \\(0\\) as a subtraction, but \\(8\\) subtractions already reach \\(0\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Find the sum of the digits of \\(7\\,243\\).",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Left out the digit \\(4\\) when adding, \\(7 + 2 + 3 = 12\\), so one digit was missing from the sum.",
        "misconceptionId": "G8-INCOMPLETE:w4-A"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(7 + 2 + 4 + 3 = 16\\), using all four digits."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Left out the digit \\(7\\) when adding, \\(2 + 4 + 3 = 9\\), so the first digit was missing from the sum.",
        "misconceptionId": "G8-INCOMPLETE:w4-C"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Left out the digit \\(3\\) when adding, \\(7 + 2 + 4 = 13\\), so the last digit was missing from the sum.",
        "misconceptionId": "G8-DIVRULE:w4-D"
      }
    ],
    "retryHint": "Tick off each digit of the numeral as you add it, so that none is missed.",
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w4-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the digit \\(4\\) when adding, \\(7 + 2 + 3 = 12\\), so one digit was missing from the sum.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w4-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the digit \\(7\\) when adding, \\(2 + 4 + 3 = 9\\), so the first digit was missing from the sum.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-DIVRULE:w4-D",
        "description": "Chose \\(13\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Left out the digit \\(3\\) when adding, \\(7 + 2 + 4 = 13\\), so the last digit was missing from the sum.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Which of these sums of consecutive odd numbers is a perfect cube?",
    "options": [
      {
        "text": "\\(1 + 3 + 5\\)",
        "correct": false,
        "feedback": "Chose \\(1 + 3 + 5\\). Added \\(1 + 3 + 5 = 9\\), which is \\(3 × 3\\), a square. A cube is three equal factors, and \\(2 × 2 × 2 = 8\\) and \\(3 × 3 × 3 = 27\\) do not give \\(9\\).",
        "misconceptionId": "G8-ROOT:w5-A"
      },
      {
        "text": "\\(5 + 7 + 9\\)",
        "correct": false,
        "feedback": "Chose \\(5 + 7 + 9\\). Added \\(5 + 7 + 9 = 21\\), which lies between \\(2 × 2 × 2 = 8\\) and \\(3 × 3 × 3 = 27\\), so it is not a cube.",
        "misconceptionId": "G8-ROOT:w5-B"
      },
      {
        "text": "\\(9 + 11 + 13\\)",
        "correct": false,
        "feedback": "Chose \\(9 + 11 + 13\\). Added \\(9 + 11 + 13 = 33\\), which lies between \\(3 × 3 × 3 = 27\\) and \\(4 × 4 × 4 = 64\\), so it is not a cube.",
        "misconceptionId": "G8-ROOT:w5-C"
      },
      {
        "text": "\\(7 + 9 + 11\\)",
        "correct": true,
        "feedback": "Correct. \\(7 + 9 + 11 = 27\\), and \\(3 × 3 × 3 = 27\\)."
      }
    ],
    "retryHint": "Add up the numbers in each choice, then ask whether the total is a number multiplied by itself three times.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:w5-A",
        "description": "Chose \\(1 + 3 + 5\\)",
        "rootCause": "Square and Cube Roots Confused — Added \\(1 + 3 + 5 = 9\\), which is \\(3 × 3\\), a square.",
        "remediation": "A cube is three equal factors, and \\(2 × 2 × 2 = 8\\) and \\(3 × 3 × 3 = 27\\) do not give \\(9\\)."
      },
      {
        "misconceptionId": "G8-ROOT:w5-B",
        "description": "Chose \\(5 + 7 + 9\\)",
        "rootCause": "Square and Cube Roots Confused — Added \\(5 + 7 + 9 = 21\\), which lies between \\(2 × 2 × 2 = 8\\) and \\(3 × 3 × 3 = 27\\), so it is not a cube.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:w5-C",
        "description": "Chose \\(9 + 11 + 13\\)",
        "rootCause": "Square and Cube Roots Confused — Added \\(9 + 11 + 13 = 33\\), which lies between \\(3 × 3 × 3 = 27\\) and \\(4 × 4 × 4 = 64\\), so it is not a cube.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find the smallest number divisible by \\(41\\) whose square exceeds \\(900\\).",
    "options": [
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Found the smallest number whose square passes \\(900\\) and ignored divisibility by \\(41\\). \\(31 × 31 = 961\\), but \\(31\\) is not a multiple of \\(41\\).",
        "misconceptionId": "G8-ROOT:w6-A"
      },
      {
        "text": "\\(82\\)",
        "correct": false,
        "feedback": "Chose \\(82\\). Skipped the first multiple and doubled it, but \\(41 × 41 = 1\\,681\\) already exceeds \\(900\\), so \\(41\\) is smaller.",
        "misconceptionId": "G8-COMPARE:w6-B"
      },
      {
        "text": "\\(41\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(41\\) are \\(41\\), \\(82\\) and so on. \\(41 × 41 = 1\\,681\\), which exceeds \\(900\\), so the first multiple already works."
      },
      {
        "text": "\\(1\\,681\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,681\\). Squared \\(41\\) and gave the square instead of the number. \\(41 × 41 = 1\\,681\\), but the question asks for the number, \\(41\\).",
        "misconceptionId": "G8-ROOT:w6-D"
      }
    ],
    "retryHint": "List the multiples of \\(41\\) in order, square the first one and compare it with \\(900\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:w6-A",
        "description": "Chose \\(31\\)",
        "rootCause": "Square and Cube Roots Confused — Found the smallest number whose square passes \\(900\\) and ignored divisibility by \\(41\\).",
        "remediation": "\\(31 × 31 = 961\\), but \\(31\\) is not a multiple of \\(41\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:w6-B",
        "description": "Chose \\(82\\)",
        "rootCause": "Values Not Actually Compared — Skipped the first multiple and doubled it, but \\(41 × 41 = 1\\,681\\) already exceeds \\(900\\), so \\(41\\) is smaller.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G8-ROOT:w6-D",
        "description": "Chose \\(1\\,681\\)",
        "rootCause": "Square and Cube Roots Confused — Squared \\(41\\) and gave the square instead of the number.",
        "remediation": "\\(41 × 41 = 1\\,681\\), but the question asks for the number, \\(41\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "How many digits has the square root of a \\(3\\)-digit perfect square?",
    "options": [
      {
        "text": "\\(2\\) digits",
        "correct": true,
        "feedback": "Correct. \\(10 × 10 = 100\\) is the smallest \\(3\\)-digit square and \\(31 × 31 = 961\\) is the largest, so the root has \\(2\\) digits."
      },
      {
        "text": "\\(1\\) digit",
        "correct": false,
        "feedback": "Chose \\(1\\) digit. Halved \\(3\\) digits and rounded down to \\(1\\), but the largest \\(1\\)-digit root gives \\(9 × 9 = 81\\), which has only \\(2\\) digits.",
        "misconceptionId": "G8-ROOT:w7-B"
      },
      {
        "text": "\\(3\\) digits",
        "correct": false,
        "feedback": "Chose \\(3\\) digits. Copied the digit count of the square, but a \\(3\\)-digit root such as \\(100\\) gives \\(100 × 100 = 10\\,000\\), which has \\(5\\) digits.",
        "misconceptionId": "G8-ROOT:w7-C"
      },
      {
        "text": "\\(4\\) digits",
        "correct": false,
        "feedback": "Chose \\(4\\) digits. Added one digit to the \\(3\\) digits of the square, but even \\(100 × 100 = 10\\,000\\) has \\(5\\) digits, so a \\(4\\)-digit root is far too large.",
        "misconceptionId": "G8-ROOT:w7-D"
      }
    ],
    "retryHint": "Square the smallest and the largest numbers you can think of and count the digits of each result.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:w7-B",
        "description": "Chose \\(1\\) digit",
        "rootCause": "Square and Cube Roots Confused — Halved \\(3\\) digits and rounded down to \\(1\\), but the largest \\(1\\)-digit root gives \\(9 × 9 = 81\\), which has only \\(2\\) digits.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:w7-C",
        "description": "Chose \\(3\\) digits",
        "rootCause": "Square and Cube Roots Confused — Copied the digit count of the square, but a \\(3\\)-digit root such as \\(100\\) gives \\(100 × 100 = 10\\,000\\), which has \\(5\\) digits.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:w7-D",
        "description": "Chose \\(4\\) digits",
        "rootCause": "Square and Cube Roots Confused — Added one digit to the \\(3\\) digits of the square, but even \\(100 × 100 = 10\\,000\\) has \\(5\\) digits, so a \\(4\\)-digit root is far too large.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "A hall has \\(8\\,417\\) chairs in rows of \\(9\\). How many chairs are left over?",
    "options": [
      {
        "text": "\\(20\\) chairs",
        "correct": false,
        "feedback": "Chose \\(20\\) chairs. Added the digits, \\(8 + 4 + 1 + 7 = 20\\), and gave the digit sum as the number left over; \\(20 = 9 + 9 + 2\\), so \\(2\\) chairs are left.",
        "misconceptionId": "G8-DIVRULE:w8-A"
      },
      {
        "text": "\\(2\\) chairs",
        "correct": true,
        "feedback": "Correct. The digit sum is \\(8 + 4 + 1 + 7 = 20\\), and \\(20 = 9 + 9 + 2\\), so \\(2\\) chairs are left over; check \\(9 × 935 = 8\\,415\\) and \\(8\\,415 + 2 = 8\\,417\\)."
      },
      {
        "text": "\\(7\\) chairs",
        "correct": false,
        "feedback": "Chose \\(7\\) chairs. Took the last digit \\(7\\) as the number left over; \\(9 × 935 = 8\\,415\\) and \\(8\\,417 − 8\\,415 = 2\\), so \\(2\\) chairs are left.",
        "misconceptionId": "G8-DIVRULE:w8-C"
      },
      {
        "text": "\\(8\\) chairs",
        "correct": false,
        "feedback": "Chose \\(8\\) chairs. Divided only the last two digits, \\(17 = 9 + 8\\), and counted what was left from \\(17\\); all the digits are needed, and the whole number leaves \\(2\\).",
        "misconceptionId": "G8-DIVRULE:w8-D"
      }
    ],
    "retryHint": "Count how many full rows of \\(9\\) you can make from a smaller number of chairs, then see what is left.",
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:w8-A",
        "description": "Chose \\(20\\) chairs",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits, \\(8 + 4 + 1 + 7 = 20\\), and gave the digit sum as the number left over; \\(20 = 9 + 9 + 2\\), so \\(2\\) chairs are left.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:w8-C",
        "description": "Chose \\(7\\) chairs",
        "rootCause": "Divisibility Test Chosen Wrongly — Took the last digit \\(7\\) as the number left over; \\(9 × 935 = 8\\,415\\) and \\(8\\,417 − 8\\,415 = 2\\), so \\(2\\) chairs are left.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:w8-D",
        "description": "Chose \\(8\\) chairs",
        "rootCause": "Divisibility Test Chosen Wrongly — Divided only the last two digits, \\(17 = 9 + 8\\), and counted what was left from \\(17\\); all the digits are needed, and the whole number leaves \\(2\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Which of these numbers cannot be a perfect square?",
    "options": [
      {
        "text": "\\(2\\,809\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,809\\). Added the digits, \\(2 + 8 + 0 + 9 = 19\\), and rejected it because \\(19\\) is not a square. The digit sum of a square need not be a square: \\(53 × 53 = 2\\,809\\).",
        "misconceptionId": "G8-DIVRULE:d1-A"
      },
      {
        "text": "\\(2\\,025\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,025\\). Rejected it because it is odd, believing that squares are always even. Odd numbers have squares that are odd: \\(45 × 45 = 2\\,025\\).",
        "misconceptionId": "G8-ROOT:d1-B"
      },
      {
        "text": "\\(4\\,572\\)",
        "correct": true,
        "feedback": "Correct. The last digit is \\(2\\), and squares end only in \\(0\\), \\(1\\), \\(4\\), \\(5\\), \\(6\\) or \\(9\\), so \\(4\\,572\\) cannot be a perfect square. Indeed \\(67 × 67 = 4\\,489\\) and \\(68 × 68 = 4\\,624\\)."
      },
      {
        "text": "\\(1\\,764\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,764\\). Looked at the last digit of the root, \\(2\\), instead of the last digit of the number, \\(4\\). A square can end in \\(4\\), and \\(42 × 42 = 1\\,764\\).",
        "misconceptionId": "G8-DIVRULE:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d1-A",
        "description": "Chose \\(2\\,809\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits, \\(2 + 8 + 0 + 9 = 19\\), and rejected it because \\(19\\) is not a square.",
        "remediation": "The digit sum of a square need not be a square: \\(53 × 53 = 2\\,809\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d1-B",
        "description": "Chose \\(2\\,025\\)",
        "rootCause": "Square and Cube Roots Confused — Rejected it because it is odd, believing that squares are always even.",
        "remediation": "Odd numbers have squares that are odd: \\(45 × 45 = 2\\,025\\)."
      },
      {
        "misconceptionId": "G8-DIVRULE:d1-D",
        "description": "Chose \\(1\\,764\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked at the last digit of the root, \\(2\\), instead of the last digit of the number, \\(4\\).",
        "remediation": "A square can end in \\(4\\), and \\(42 × 42 = 1\\,764\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "The difference of \\(9\\)☐ and its reverse is \\(27\\). Find the missing digit.",
    "options": [
      {
        "text": "the digit \\(3\\)",
        "correct": false,
        "feedback": "Chose the digit \\(3\\). Divided \\(27\\) by \\(9\\) to get \\(a − b = 3\\) and wrote that as the missing digit. But \\(3\\) is the gap between the digits, not the digit itself: \\(9 − 3 = 6\\) is the units digit.",
        "misconceptionId": "G8-RULE:d2-A"
      },
      {
        "text": "the digit \\(6\\)",
        "correct": true,
        "feedback": "Correct. The tens digit is \\(a = 9\\) and the units digit b is missing, and the difference is \\(9(a − b) = 27\\), so \\(a − b = 27 ÷ 9 = 3\\) and \\(b = 9 − 3 = 6\\); check \\(96 − 69 = 27\\)."
      },
      {
        "text": "the digit \\(7\\)",
        "correct": false,
        "feedback": "Chose the digit \\(7\\). Took the units digit of \\(27\\) as the missing digit, treating \\(27\\) as the number instead of the difference. Dividing by \\(9\\) instead: \\(27 ÷ 9 = 3\\), and \\(9 − 3 = 6\\).",
        "misconceptionId": "G8-WRONGOP:d2-C"
      },
      {
        "text": "the digit \\(9\\)",
        "correct": false,
        "feedback": "Chose the digit \\(9\\). Read the \\(9\\) in \\(9(a − b)\\) as the answer. That \\(9\\) is a multiplier: \\(27 ÷ 9 = 3\\), so the gap is \\(3\\) and \\(9 − 3 = 6\\).",
        "misconceptionId": "G8-RULE:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RULE:d2-A",
        "description": "Chose the digit \\(3\\)",
        "rootCause": "Sequence Rule Misread — Divided \\(27\\) by \\(9\\) to get \\(a − b = 3\\) and wrote that as the missing digit.",
        "remediation": "But \\(3\\) is the gap between the digits, not the digit itself: \\(9 − 3 = 6\\) is the units digit."
      },
      {
        "misconceptionId": "G8-WRONGOP:d2-C",
        "description": "Chose the digit \\(7\\)",
        "rootCause": "Wrong Operation Substituted — Took the units digit of \\(27\\) as the missing digit, treating \\(27\\) as the number instead of the difference.",
        "remediation": "Dividing by \\(9\\) instead: \\(27 ÷ 9 = 3\\), and \\(9 − 3 = 6\\)."
      },
      {
        "misconceptionId": "G8-RULE:d2-D",
        "description": "Chose the digit \\(9\\)",
        "rootCause": "Sequence Rule Misread — Read the \\(9\\) in \\(9(a − b)\\) as the answer.",
        "remediation": "That \\(9\\) is a multiplier: \\(27 ÷ 9 = 3\\), so the gap is \\(3\\) and \\(9 − 3 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Find the square root of \\(5.76\\).",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Found \\(\\sqrt{576} = 24\\) and left out the decimal point, so the answer is \\(100\\) times too big. The point comes back as \\(2.4\\).",
        "misconceptionId": "G8-DECIMAL:d3-A"
      },
      {
        "text": "\\(2.9\\)",
        "correct": false,
        "feedback": "Chose \\(2.9\\). Rounded \\(5.76\\) to \\(5.8\\) and halved it to get \\(2.9\\), but halving is not rooting. The check is \\(2.4 × 2.4 = 5.76\\).",
        "misconceptionId": "G8-ROOT:d3-B"
      },
      {
        "text": "\\(0.24\\)",
        "correct": false,
        "feedback": "Chose \\(0.24\\). Kept both decimal places of \\(5.76\\) in the root, but the root needs only half as many places, so \\(2.4\\) and not \\(0.24\\).",
        "misconceptionId": "G8-ROOT:d3-C"
      },
      {
        "text": "\\(2.4\\)",
        "correct": true,
        "feedback": "Correct. \\(5.76\\) has \\(2\\) decimal places, so the root has \\(1\\). \\(24 × 24 = 576\\), so \\(2.4 × 2.4 = 5.76\\) and \\(\\sqrt{5.76} = 2.4\\)."
      }
    ],
    "backward": "7Ni.06 covers squares as the inverse of their roots, from Stage 7; placing the decimal point in the root is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DECIMAL:d3-A",
        "description": "Chose \\(24\\)",
        "rootCause": "Decimal Point Shift — Found \\(\\sqrt{576} = 24\\) and left out the decimal point, so the answer is \\(100\\) times too big.",
        "remediation": "The point comes back as \\(2.4\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d3-B",
        "description": "Chose \\(2.9\\)",
        "rootCause": "Square and Cube Roots Confused — Rounded \\(5.76\\) to \\(5.8\\) and halved it to get \\(2.9\\), but halving is not rooting.",
        "remediation": "The check is \\(2.4 × 2.4 = 5.76\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d3-C",
        "description": "Chose \\(0.24\\)",
        "rootCause": "Square and Cube Roots Confused — Kept both decimal places of \\(5.76\\) in the root, but the root needs only half as many places, so \\(2.4\\) and not \\(0.24\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which of these numbers is divisible by both \\(4\\) and \\(11\\)?",
    "options": [
      {
        "text": "\\(6\\,028\\)",
        "correct": true,
        "feedback": "Correct. The last two digits give \\(28 = 4 × 7\\), and the alternate digits give \\(8 + 0 = 8\\) and \\(2 + 6 = 8\\), so \\(8 − 8 = 0\\) and \\(11\\) divides it; indeed \\(6\\,028 = 4 × 1\\,507\\) and \\(6\\,028 = 11 × 548\\)."
      },
      {
        "text": "\\(5\\,492\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,492\\). Tested \\(4\\) on the last two digits, \\(92 = 4 × 23\\), and never tested \\(11\\); the alternate digits give \\(2 + 4 = 6\\) and \\(9 + 5 = 14\\), and \\(14 − 6 = 8\\), which is not a multiple of \\(11\\).",
        "misconceptionId": "G8-DIVRULE:d4-B"
      },
      {
        "text": "\\(3\\,938\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,938\\). Tested \\(11\\) only: the alternate digits give \\(8 + 9 = 17\\) and \\(3 + 3 = 6\\), and \\(17 − 6 = 11\\); but the last two digits \\(38\\) are not a multiple of \\(4\\) because \\(4 × 9 = 36\\).",
        "misconceptionId": "G8-DIVRULE:d4-C"
      },
      {
        "text": "\\(4\\,160\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,160\\). Added all the digits for \\(11\\), \\(4 + 1 + 6 + 0 = 11\\), and read a multiple of \\(11\\); the alternate digits give \\(0 + 1 = 1\\) and \\(6 + 4 = 10\\), and \\(10 − 1 = 9\\), so \\(11\\) does not divide it.",
        "misconceptionId": "G8-DIVRULE:d4-D"
      }
    ],
    "backward": "7Ni.05 for applying a test to a number above \\(100\\); the test for \\(11\\) is extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d4-B",
        "description": "Chose \\(5\\,492\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Tested \\(4\\) on the last two digits, \\(92 = 4 × 23\\), and never tested \\(11\\); the alternate digits give \\(2 + 4 = 6\\) and \\(9 + 5 = 14\\), and \\(14 − 6 = 8\\), which is not a multiple of \\(11\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d4-C",
        "description": "Chose \\(3\\,938\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Tested \\(11\\) only: the alternate digits give \\(8 + 9 = 17\\) and \\(3 + 3 = 6\\), and \\(17 − 6 = 11\\); but the last two digits \\(38\\) are not a multiple of \\(4\\) because \\(4 × 9 = 36\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d4-D",
        "description": "Chose \\(4\\,160\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added all the digits for \\(11\\), \\(4 + 1 + 6 + 0 = 11\\), and read a multiple of \\(11\\); the alternate digits give \\(0 + 1 = 1\\) and \\(6 + 4 = 10\\), and \\(10 − 1 = 9\\), so \\(11\\) does not divide it.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Find \\(\\sqrt[3]{32\\,768}\\) using the last digit and the groups of three.",
    "options": [
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). Copied the last digit \\(8\\) of \\(32\\,768\\) as the last digit of the root. But \\(8 × 8 × 8 = 512\\) ends in \\(2\\), so the root ends in \\(2\\).",
        "misconceptionId": "G8-DIVRULE:d5-A"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Took \\(4 × 4 × 4 = 64\\), the cube above \\(32\\), to set the tens digit. The tens digit comes from the largest cube not above \\(32\\), which is \\(3 × 3 × 3 = 27\\).",
        "misconceptionId": "G8-ROOT:d5-B"
      },
      {
        "text": "\\(32\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 2 × 2 = 8\\), so the root ends in \\(2\\). The groups are \\(32\\) and \\(768\\), and \\(3 × 3 × 3 = 27\\) is the largest cube not above \\(32\\), so the tens digit is \\(3\\). So \\(\\sqrt[3]{32\\,768} = 32\\)."
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Halved the last digit \\(8\\) to get \\(4\\) for the root's last digit. Halving does not undo a cube, and \\(4 × 4 × 4 = 64\\) ends in \\(4\\), not \\(8\\).",
        "misconceptionId": "G8-DIVRULE:d5-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d5-A",
        "description": "Chose \\(38\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Copied the last digit \\(8\\) of \\(32\\,768\\) as the last digit of the root.",
        "remediation": "But \\(8 × 8 × 8 = 512\\) ends in \\(2\\), so the root ends in \\(2\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d5-B",
        "description": "Chose \\(42\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(4 × 4 × 4 = 64\\), the cube above \\(32\\), to set the tens digit.",
        "remediation": "The tens digit comes from the largest cube not above \\(32\\), which is \\(3 × 3 × 3 = 27\\)."
      },
      {
        "misconceptionId": "G8-DIVRULE:d5-D",
        "description": "Chose \\(34\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Halved the last digit \\(8\\) to get \\(4\\) for the root's last digit.",
        "remediation": "Halving does not undo a cube, and \\(4 × 4 × 4 = 64\\) ends in \\(4\\), not \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A number has square root \\(35\\). By which of these is it divisible?",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Doubled \\(35\\) to \\(70\\) instead of squaring it, and \\(14\\) divides \\(70\\), but the number is \\(35 × 35 = 1\\,225\\), which is odd, so \\(14\\) cannot divide it.",
        "misconceptionId": "G8-OPSWAP:d6-A"
      },
      {
        "text": "\\(343\\)",
        "correct": false,
        "feedback": "Chose \\(343\\). Cubed \\(35\\) instead of squaring it: \\(35 × 35 × 35 = 42\\,875 = 5 × 5 × 5 × 7 × 7 × 7\\), which \\(343\\) divides. But the number is \\(35 × 35 = 1\\,225\\), with only two 7s.",
        "misconceptionId": "G8-OPSWAP:d6-B"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Tripled \\(35\\) to \\(105\\) instead of squaring it, and \\(21 × 5 = 105\\), but the number is \\(1\\,225\\) and \\(21 × 58 = 1\\,218\\), so \\(21\\) does not divide it.",
        "misconceptionId": "G8-OPSWAP:d6-C"
      },
      {
        "text": "\\(245\\)",
        "correct": true,
        "feedback": "Correct. The number is \\(35 × 35 = 1\\,225 = 5 × 5 × 7 × 7\\). Since \\(245 = 5 × 7 × 7\\), it divides the number: \\(1\\,225 ÷ 245 = 5\\)."
      }
    ],
    "backward": "8Ni.06 covers squaring \\(35\\), and 8Ni.03 covers the prime factors \\(5\\) and \\(7\\); deciding which numbers divide a square from its factor structure is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d6-A",
        "description": "Chose \\(14\\)",
        "rootCause": "Wrong Operation Substituted — Doubled \\(35\\) to \\(70\\) instead of squaring it, and \\(14\\) divides \\(70\\), but the number is \\(35 × 35 = 1\\,225\\), which is odd, so \\(14\\) cannot divide it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-OPSWAP:d6-B",
        "description": "Chose \\(343\\)",
        "rootCause": "Wrong Operation Substituted — Cubed \\(35\\) instead of squaring it: \\(35 × 35 × 35 = 42\\,875 = 5 × 5 × 5 × 7 × 7 × 7\\), which \\(343\\) divides.",
        "remediation": "But the number is \\(35 × 35 = 1\\,225\\), with only two 7s."
      },
      {
        "misconceptionId": "G8-OPSWAP:d6-C",
        "description": "Chose \\(21\\)",
        "rootCause": "Wrong Operation Substituted — Tripled \\(35\\) to \\(105\\) instead of squaring it, and \\(21 × 5 = 105\\), but the number is \\(1\\,225\\) and \\(21 × 58 = 1\\,218\\), so \\(21\\) does not divide it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Which set of numbers makes a Pythagorean triplet, with \\(a^{2} + b^{2} = c^{2}\\)?",
    "options": [
      {
        "text": "\\(12\\), \\(35\\), \\(37\\)",
        "correct": true,
        "feedback": "Correct. \\(12 × 12 = 144\\) and \\(35 × 35 = 1\\,225\\), and \\(144 + 1\\,225 = 1\\,369\\). Also \\(37 × 37 = 1\\,369\\), so \\(a^{2} + b^{2} = c^{2}\\) holds."
      },
      {
        "text": "\\(17\\), \\(20\\), \\(37\\)",
        "correct": false,
        "feedback": "Chose \\(17\\), \\(20\\), \\(37\\). Added the two smaller numbers, \\(17 + 20 = 37\\), and accepted the set. But \\(17 × 17 = 289\\) and \\(20 × 20 = 400\\), and \\(289 + 400 = 689\\), which is not \\(37 × 37 = 1\\,369\\).",
        "misconceptionId": "G8-COMPARE:d7-B"
      },
      {
        "text": "\\(36\\), \\(37\\), \\(38\\)",
        "correct": false,
        "feedback": "Chose \\(36\\), \\(37\\), \\(38\\). Took three consecutive numbers as a triplet. But \\(36 × 36 = 1\\,296\\) and \\(37 × 37 = 1\\,369\\), and \\(1\\,296 + 1\\,369 = 2\\,665\\), which is not \\(38 × 38 = 1\\,444\\).",
        "misconceptionId": "G8-OTHER:d7-C"
      },
      {
        "text": "\\(6\\), \\(35\\), \\(37\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), \\(35\\), \\(37\\). Used \\(m = 6\\) as the first number instead of \\(2m = 12\\). Then \\(6 × 6 = 36\\) and \\(36 + 1\\,225 = 1\\,261\\), which is not \\(37 × 37 = 1\\,369\\).",
        "misconceptionId": "G8-WRONGOP:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:d7-B",
        "description": "Chose \\(17\\), \\(20\\), \\(37\\)",
        "rootCause": "Values Not Actually Compared — Added the two smaller numbers, \\(17 + 20 = 37\\), and accepted the set.",
        "remediation": "But \\(17 × 17 = 289\\) and \\(20 × 20 = 400\\), and \\(289 + 400 = 689\\), which is not \\(37 × 37 = 1\\,369\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d7-C",
        "description": "Chose \\(36\\), \\(37\\), \\(38\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took three consecutive numbers as a triplet.",
        "remediation": "But \\(36 × 36 = 1\\,296\\) and \\(37 × 37 = 1\\,369\\), and \\(1\\,296 + 1\\,369 = 2\\,665\\), which is not \\(38 × 38 = 1\\,444\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d7-D",
        "description": "Chose \\(6\\), \\(35\\), \\(37\\)",
        "rootCause": "Wrong Operation Substituted — Used \\(m = 6\\) as the first number instead of \\(2m = 12\\).",
        "remediation": "Then \\(6 × 6 = 36\\) and \\(36 + 1\\,225 = 1\\,261\\), which is not \\(37 × 37 = 1\\,369\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Number ab (tens a, units b) is \\(54\\) more than its reverse. Find \\(a − b\\).",
    "options": [
      {
        "text": "\\(a − b = 9\\)",
        "correct": false,
        "feedback": "Chose \\(a − b = 9\\). Read the \\(9\\) in \\(9(a − b)\\) as the answer. That \\(9\\) is a multiplier: \\(9 × (a − b) = 54\\) gives \\(a − b = 54 ÷ 9 = 6\\).",
        "misconceptionId": "G8-OTHER:d8-A"
      },
      {
        "text": "\\(a − b = 6\\)",
        "correct": true,
        "feedback": "Correct. The number minus its reverse is \\(10a + b − 10b − a = 9a − 9b = 9(a − b)\\), so \\(9(a − b) = 54\\) and \\(a − b = 54 ÷ 9 = 6\\)."
      },
      {
        "text": "\\(a − b = 1\\)",
        "correct": false,
        "feedback": "Chose \\(a − b = 1\\). Used the digits of \\(54\\) as a and b, so \\(5 − 4 = 1\\). But \\(54\\) is the difference of the two numbers, not the number itself: \\(54 ÷ 9 = 6\\).",
        "misconceptionId": "G8-WRONGQ:d8-C"
      },
      {
        "text": "\\(a − b = 4\\)",
        "correct": false,
        "feedback": "Chose \\(a − b = 4\\). Divided \\(54\\) by \\(11\\) and kept the whole part, \\(54 ÷ 11 = 4\\) remainder \\(10\\), treating the difference as \\(11(a − b)\\). The difference is \\(9(a − b)\\), so \\(54 ÷ 9 = 6\\).",
        "misconceptionId": "G8-REMAINDER:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d8-A",
        "description": "Chose \\(a − b = 9\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Read the \\(9\\) in \\(9(a − b)\\) as the answer.",
        "remediation": "That \\(9\\) is a multiplier: \\(9 × (a − b) = 54\\) gives \\(a − b = 54 ÷ 9 = 6\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d8-C",
        "description": "Chose \\(a − b = 1\\)",
        "rootCause": "Wrong Value Reported — Used the digits of \\(54\\) as a and b, so \\(5 − 4 = 1\\).",
        "remediation": "But \\(54\\) is the difference of the two numbers, not the number itself: \\(54 ÷ 9 = 6\\)."
      },
      {
        "misconceptionId": "G8-REMAINDER:d8-D",
        "description": "Chose \\(a − b = 4\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Divided \\(54\\) by \\(11\\) and kept the whole part, \\(54 ÷ 11 = 4\\) remainder \\(10\\), treating the difference as \\(11(a − b)\\).",
        "remediation": "The difference is \\(9(a − b)\\), so \\(54 ÷ 9 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Pair the digits of \\(54\\,756\\) from the right. What is the root's first digit?",
    "options": [
      {
        "text": "first digit \\(2\\)",
        "correct": true,
        "feedback": "Correct. Pairing from the right gives \\(5\\) | \\(47\\) | \\(56\\). The largest square not above \\(5\\) is \\(2 × 2 = 4\\), because \\(3 × 3 = 9\\) is too big, so the first digit is \\(2\\)."
      },
      {
        "text": "first digit \\(5\\)",
        "correct": false,
        "feedback": "Chose first digit \\(5\\). Copied the first digit of \\(54\\,756\\), but the root's digit comes from the largest square not above the first pair, which is \\(2 × 2 = 4\\).",
        "misconceptionId": "G8-ROOT:d9-B"
      },
      {
        "text": "first digit \\(7\\)",
        "correct": false,
        "feedback": "Chose first digit \\(7\\). Paired from the left as \\(54\\) | \\(75\\) | \\(6\\) and took \\(7 × 7 = 49\\) below \\(54\\), but pairing must start at the right.",
        "misconceptionId": "G8-PAIRS:d9-C"
      },
      {
        "text": "first digit \\(3\\)",
        "correct": false,
        "feedback": "Chose first digit \\(3\\). Rounded the root of \\(5\\) up to \\(3\\), but \\(3 × 3 = 9\\) is more than \\(5\\), so the digit is the largest whole number whose square fits: \\(2\\).",
        "misconceptionId": "G8-ROOT:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d9-B",
        "description": "Chose first digit \\(5\\)",
        "rootCause": "Square and Cube Roots Confused — Copied the first digit of \\(54\\,756\\), but the root's digit comes from the largest square not above the first pair, which is \\(2 × 2 = 4\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-PAIRS:d9-C",
        "description": "Chose first digit \\(7\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Paired from the left as \\(54\\) | \\(75\\) | \\(6\\) and took \\(7 × 7 = 49\\) below \\(54\\), but pairing must start at the right.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G8-ROOT:d9-D",
        "description": "Chose first digit \\(3\\)",
        "rootCause": "Square and Cube Roots Confused — Rounded the root of \\(5\\) up to \\(3\\), but \\(3 × 3 = 9\\) is more than \\(5\\), so the digit is the largest whole number whose square fits: \\(2\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which digit replaces ☐ so that \\(3\\,4\\)☐\\(6\\) is divisible by \\(11\\)?",
    "options": [
      {
        "text": "the digit \\(9\\)",
        "correct": false,
        "feedback": "Chose the digit \\(9\\). Added all the digits, \\(3 + 4 + 6 + 9 = 22\\), a multiple of \\(11\\); but \\(11\\) needs the alternate digits, and \\(3\\,496\\) gives \\(6 + 4 = 10\\) against \\(9 + 3 = 12\\), a difference of \\(2\\).",
        "misconceptionId": "G8-DIVRULE:d10-A"
      },
      {
        "text": "the digit \\(7\\)",
        "correct": true,
        "feedback": "Correct. The alternate digits \\(6 + 4 = 10\\) and ☐ + \\(3\\) must match, so ☐ = \\(10 − 3 = 7\\); check \\(3\\,476 = 11 × 316\\)."
      },
      {
        "text": "the digit \\(1\\)",
        "correct": false,
        "feedback": "Chose the digit \\(1\\). Matched the first two digits with the last two, \\(3 + 4 = 7\\) and \\(1 + 6 = 7\\), but adjacent pairs are not what \\(11\\) compares; \\(3\\,416\\) gives \\(6 + 4 = 10\\) against \\(1 + 3 = 4\\), a difference of \\(6\\).",
        "misconceptionId": "G8-PAIRS:d10-C"
      },
      {
        "text": "the digit \\(5\\)",
        "correct": false,
        "feedback": "Chose the digit \\(5\\). Made the digit sum a multiple of \\(9\\), \\(3 + 4 + 5 + 6 = 18\\), which is the test for \\(9\\); for \\(11\\), \\(3\\,456\\) gives \\(6 + 4 = 10\\) against \\(5 + 3 = 8\\), a difference of \\(2\\).",
        "misconceptionId": "G8-DIVRULE:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d10-A",
        "description": "Chose the digit \\(9\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added all the digits, \\(3 + 4 + 6 + 9 = 22\\), a multiple of \\(11\\); but \\(11\\) needs the alternate digits, and \\(3\\,496\\) gives \\(6 + 4 = 10\\) against \\(9 + 3 = 12\\), a difference of \\(2\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-PAIRS:d10-C",
        "description": "Chose the digit \\(1\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Matched the first two digits with the last two, \\(3 + 4 = 7\\) and \\(1 + 6 = 7\\), but adjacent pairs are not what \\(11\\) compares; \\(3\\,416\\) gives \\(6 + 4 = 10\\) against \\(1 + 3 = 4\\), a difference of \\(6\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G8-DIVRULE:d10-D",
        "description": "Chose the digit \\(5\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Made the digit sum a multiple of \\(9\\), \\(3 + 4 + 5 + 6 = 18\\), which is the test for \\(9\\); for \\(11\\), \\(3\\,456\\) gives \\(6 + 4 = 10\\) against \\(5 + 3 = 8\\), a difference of \\(2\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Find the smallest number to multiply \\(540\\) by to make a perfect cube.",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Multiplied \\(3 × 5 = 15\\), making each odd power even, which gives a square: \\(540 × 15 = 8\\,100 = 90 × 90\\). A cube needs each prime in a multiple of three.",
        "misconceptionId": "G8-INDEX:d11-A"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Multiplied \\(5 × 5 = 25\\), completing the 5s but leaving the 2s alone. Then \\(540 × 25 = 13\\,500\\) still has only two 2s, so it is not a cube.",
        "misconceptionId": "G8-ROOT:d11-B"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Multiplied \\(2 × 5 = 10\\), adding one of each short prime. The \\(5\\) is two short, so \\(540 × 10 = 5\\,400\\) has only two 5s.",
        "misconceptionId": "G8-PRIME:d11-C"
      },
      {
        "text": "\\(50\\)",
        "correct": true,
        "feedback": "Correct. \\(540 = 2 × 2 × 3 × 3 × 3 × 5\\). The 2s need one more and the \\(5\\) needs two more, so \\(2 × 5 × 5 = 50\\), and \\(540 × 50 = 27\\,000\\)."
      }
    ],
    "backward": "8Ni.03, prime factorisation; making a perfect cube is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INDEX:d11-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied \\(3 × 5 = 15\\), making each odd power even, which gives a square: \\(540 × 15 = 8\\,100 = 90 × 90\\).",
        "remediation": "A cube needs each prime in a multiple of three."
      },
      {
        "misconceptionId": "G8-ROOT:d11-B",
        "description": "Chose \\(25\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(5 × 5 = 25\\), completing the 5s but leaving the 2s alone.",
        "remediation": "Then \\(540 × 25 = 13\\,500\\) still has only two 2s, so it is not a cube."
      },
      {
        "misconceptionId": "G8-PRIME:d11-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied \\(2 × 5 = 10\\), adding one of each short prime.",
        "remediation": "The \\(5\\) is two short, so \\(540 × 10 = 5\\,400\\) has only two 5s."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "How many numbers between \\(100\\) and \\(5\\,000\\) are both squares and cubes?",
    "options": [
      {
        "text": "\\(3\\) numbers",
        "correct": false,
        "feedback": "Chose \\(3\\) numbers. Listed the sixth powers \\(64\\), \\(729\\) and \\(4\\,096\\) and kept \\(64\\), which is below \\(100\\). Only \\(729\\) and \\(4\\,096\\) lie between \\(100\\) and \\(5\\,000\\).",
        "misconceptionId": "G8-INDEX:d12-A"
      },
      {
        "text": "\\(13\\) numbers",
        "correct": false,
        "feedback": "Chose \\(13\\) numbers. Counted the cubes only: from \\(5 × 5 × 5 = 125\\) up to \\(17 × 17 × 17 = 4\\,913\\) there are \\(13\\) cubes, but most of them are not squares.",
        "misconceptionId": "G8-ROOT:d12-B"
      },
      {
        "text": "\\(2\\) numbers",
        "correct": true,
        "feedback": "Correct. A number that is both is a sixth power: \\(3 × 3 × 3 × 3 × 3 × 3 = 729\\) and \\(4 × 4 × 4 × 4 × 4 × 4 = 4\\,096\\). The one before is \\(2\\) with index \\(6 = 64\\), below \\(100\\), and the one after is \\(5\\) with index \\(6 = 15\\,625\\), above \\(5\\,000\\). So \\(2\\) numbers."
      },
      {
        "text": "\\(60\\) numbers",
        "correct": false,
        "feedback": "Chose \\(60\\) numbers. Counted the squares only: from \\(11 × 11 = 121\\) up to \\(70 × 70 = 4\\,900\\) there are \\(60\\) squares, but most of them are not cubes.",
        "misconceptionId": "G8-ROOT:d12-D"
      }
    ],
    "backward": "8Ni.06 and 8Ni.07 cover squares and cubes of numbers; numbers that are both are extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INDEX:d12-A",
        "description": "Chose \\(3\\) numbers",
        "rootCause": "Power Worked as Base Times Index — Listed the sixth powers \\(64\\), \\(729\\) and \\(4\\,096\\) and kept \\(64\\), which is below \\(100\\).",
        "remediation": "Only \\(729\\) and \\(4\\,096\\) lie between \\(100\\) and \\(5\\,000\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d12-B",
        "description": "Chose \\(13\\) numbers",
        "rootCause": "Square and Cube Roots Confused — Counted the cubes only: from \\(5 × 5 × 5 = 125\\) up to \\(17 × 17 × 17 = 4\\,913\\) there are \\(13\\) cubes, but most of them are not squares.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:d12-D",
        "description": "Chose \\(60\\) numbers",
        "rootCause": "Square and Cube Roots Confused — Counted the squares only: from \\(11 × 11 = 121\\) up to \\(70 × 70 = 4\\,900\\) there are \\(60\\) squares, but most of them are not cubes.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Here is working to make \\(504\\) a square. Which line contains the first mistake? Line \\(1\\): \\(504 = 2 × 2 × 2 × 3 × 3 × 7\\) Line \\(2\\): \\(504 = 2^{2} × 3^{2} × 7\\) Line \\(3\\): Only \\(7\\) has an odd power. Line \\(4\\): So the smallest multiplier is \\(7\\).",
    "options": [
      {
        "text": "Line \\(1\\) \\((504 = 2 × 2 × 2 × 3 × 3 × 7)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((504 = 2 × 2 × 2 × 3 × 3 × 7)\\). Doubted the factorisation, but \\(2 × 2 × 2 × 3 × 3 × 7 = 504\\) is correct.",
        "misconceptionId": "G8-FACTORISE:d13-A"
      },
      {
        "text": "Line \\(4\\) (So the smallest multiplier is \\(7\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the smallest multiplier is \\(7\\)). Saw that \\(7\\) is not the right multiplier, since \\(14\\) is, and blamed the last line. Line \\(4\\) follows from Line \\(3\\); the first wrong step is Line \\(2\\).",
        "misconceptionId": "G8-STEP:d13-B"
      },
      {
        "text": "Line \\(3\\) (Only \\(7\\) has an odd power)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Only \\(7\\) has an odd power). Blamed the odd-power check, but it follows from Line \\(2\\) as written: in \\(2^{2} × 3^{2} × 7\\) only \\(7\\) is odd. The first slip came earlier, when \\(2 × 2 × 2\\) was written as \\(2^{2}\\).",
        "misconceptionId": "G8-INDEX:d13-C"
      },
      {
        "text": "Line \\(2\\) \\((504 = 2^{2} × 3^{2} × 7)\\)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) is the first wrong line: \\(2 × 2 × 2\\) is \\(2^{3}\\), not \\(2^{2}\\), and \\(2^{2} × 3^{2} × 7 = 252\\), not \\(504\\). The right multiplier is \\(2 × 7 = 14\\), since \\(504 × 14 = 7\\,056\\) and \\(84 × 84 = 7\\,056\\)."
      }
    ],
    "backward": "Prime factors, from Stage 8, 8Ni.03; evaluating \\(2^{2} × 3^{2} × 7\\) takes indices before multiplication, from Stage 8, 8Ni.01; making a perfect square from the factors is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORISE:d13-A",
        "description": "Chose Line \\(1\\) \\((504 = 2 × 2 × 2 × 3 × 3 × 7)\\)",
        "rootCause": "Factorisation Not Finished — Doubted the factorisation, but \\(2 × 2 × 2 × 3 × 3 × 7 = 504\\) is correct.",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G8-STEP:d13-B",
        "description": "Chose Line \\(4\\) (So the smallest multiplier is \\(7\\))",
        "rootCause": "Error Location Misidentified — Saw that \\(7\\) is not the right multiplier, since \\(14\\) is, and blamed the last line.",
        "remediation": "Line \\(4\\) follows from Line \\(3\\); the first wrong step is Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-INDEX:d13-C",
        "description": "Chose Line \\(3\\) (Only \\(7\\) has an odd power)",
        "rootCause": "Power Worked as Base Times Index — Blamed the odd-power check, but it follows from Line \\(2\\) as written: in \\(2^{2} × 3^{2} × 7\\) only \\(7\\) is odd.",
        "remediation": "The first slip came earlier, when \\(2 × 2 × 2\\) was written as \\(2^{2}\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Number ab (tens a, units b) plus its reverse is \\(121\\). Find \\(a + b\\).",
    "options": [
      {
        "text": "\\(a + b = 4\\)",
        "correct": false,
        "feedback": "Chose \\(a + b = 4\\). Added the digits of \\(121\\), \\(1 + 2 + 1 = 4\\), and called that \\(a + b\\). The sum is \\(11(a + b)\\), so \\(a + b = 121 ÷ 11 = 11\\).",
        "misconceptionId": "G8-DIVRULE:d14-A"
      },
      {
        "text": "\\(a + b = 13\\)",
        "correct": false,
        "feedback": "Chose \\(a + b = 13\\). Divided \\(121\\) by \\(9\\) and kept the whole part, \\(121 ÷ 9 = 13\\) remainder \\(4\\), treating the sum as \\(9(a + b)\\). The sum is \\(11(a + b)\\), so \\(121 ÷ 11 = 11\\).",
        "misconceptionId": "G8-REMAINDER:d14-B"
      },
      {
        "text": "\\(a + b = 11\\)",
        "correct": true,
        "feedback": "Correct. A number plus its reverse is \\(10a + b + 10b + a = 11(a + b)\\), so \\(11(a + b) = 121\\) and \\(a + b = 121 ÷ 11 = 11\\); check \\(29 + 92 = 121\\)."
      },
      {
        "text": "\\(a + b = 12\\)",
        "correct": false,
        "feedback": "Chose \\(a + b = 12\\). Divided \\(121\\) by \\(10\\) and kept the whole part, \\(121 ÷ 10 = 12\\) remainder \\(1\\), treating the sum as \\(10(a + b)\\). The sum is \\(11(a + b)\\), so \\(121 ÷ 11 = 11\\).",
        "misconceptionId": "G8-REMAINDER:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d14-A",
        "description": "Chose \\(a + b = 4\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits of \\(121\\), \\(1 + 2 + 1 = 4\\), and called that \\(a + b\\).",
        "remediation": "The sum is \\(11(a + b)\\), so \\(a + b = 121 ÷ 11 = 11\\)."
      },
      {
        "misconceptionId": "G8-REMAINDER:d14-B",
        "description": "Chose \\(a + b = 13\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Divided \\(121\\) by \\(9\\) and kept the whole part, \\(121 ÷ 9 = 13\\) remainder \\(4\\), treating the sum as \\(9(a + b)\\).",
        "remediation": "The sum is \\(11(a + b)\\), so \\(121 ÷ 11 = 11\\)."
      },
      {
        "misconceptionId": "G8-REMAINDER:d14-D",
        "description": "Chose \\(a + b = 12\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Divided \\(121\\) by \\(10\\) and kept the whole part, \\(121 ÷ 10 = 12\\) remainder \\(1\\), treating the sum as \\(10(a + b)\\).",
        "remediation": "The sum is \\(11(a + b)\\), so \\(121 ÷ 11 = 11\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Subtract \\(1\\), \\(3\\), \\(5\\), ... from \\(361\\) until \\(0\\). What is the last number subtracted?",
    "options": [
      {
        "text": "\\(37\\)",
        "correct": true,
        "feedback": "Correct. \\(19 × 19 = 361\\), so \\(19\\) odd numbers are subtracted, and the 19th odd number is \\(2 × 19 − 1 = 37\\)."
      },
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). Doubled the count to get \\(2 × 19 = 38\\), but odd numbers go \\(1\\), \\(3\\), \\(5\\), so the 19th odd number is \\(1\\) less than \\(38\\).",
        "misconceptionId": "G8-SIGNRULE:d15-B"
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Added \\(1\\) to \\(2 × 19\\) to reach \\(39\\), which would overshoot. After \\(18\\) subtractions \\(361 − 324 = 37\\) is left, so the last number subtracted is \\(37\\).",
        "misconceptionId": "G8-OTHER:d15-C"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Gave the number of subtractions, \\(\\sqrt{361} = 19\\), but the question asks for the last number subtracted, which is the 19th odd number.",
        "misconceptionId": "G8-SIGNRULE:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGNRULE:d15-B",
        "description": "Chose \\(38\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Doubled the count to get \\(2 × 19 = 38\\), but odd numbers go \\(1\\), \\(3\\), \\(5\\), so the 19th odd number is \\(1\\) less than \\(38\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G8-OTHER:d15-C",
        "description": "Chose \\(39\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added \\(1\\) to \\(2 × 19\\) to reach \\(39\\), which would overshoot.",
        "remediation": "After \\(18\\) subtractions \\(361 − 324 = 37\\) is left, so the last number subtracted is \\(37\\)."
      },
      {
        "misconceptionId": "G8-SIGNRULE:d15-D",
        "description": "Chose \\(19\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Gave the number of subtractions, \\(\\sqrt{361} = 19\\), but the question asks for the last number subtracted, which is the 19th odd number.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which line contains the first mistake? Line \\(1\\): \\(12 = 3 × 4\\), so test \\(3\\) and \\(4\\). Line \\(2\\): \\(5 + 2 + 2 + 6 = 15\\), a multiple of \\(3\\), so \\(3\\) divides \\(5\\,226\\). Line \\(3\\): The last digit \\(6\\) is even, so \\(4\\) divides \\(5\\,226\\). Line \\(4\\): \\(3\\) and \\(4\\) both divide \\(5\\,226\\), so \\(12\\) divides \\(5\\,226\\).",
    "options": [
      {
        "text": "Line \\(1\\) (\\(12 = 3 × 4\\), so test \\(3\\) and \\(4\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(12 = 3 × 4\\), so test \\(3\\) and \\(4\\)). Rejected the plan and wanted \\(2\\) and \\(6\\) instead; but \\(3 × 4 = 12\\) is true and \\(3\\) and \\(4\\) share no factor, so Line \\(1\\) is a sound plan.",
        "misconceptionId": "G8-FACTORS:d16-A"
      },
      {
        "text": "Line \\(3\\) (The last digit \\(6\\) is even, so \\(4\\) divides \\(5\\,226\\))",
        "correct": true,
        "feedback": "Correct. The test for \\(4\\) needs the last two digits, and \\(26 = 4 × 6 + 2\\), so \\(4\\) does not divide \\(5\\,226\\); an even last digit only shows that \\(2\\) divides it."
      },
      {
        "text": "Line \\(2\\) (\\(5 + 2 + 2 + 6 = 15\\), a multiple of \\(3\\), so \\(3\\) divides \\(5\\,226\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (\\(5 + 2 + 2 + 6 = 15\\), a multiple of \\(3\\), so \\(3\\) divides \\(5\\,226\\)). Questioned the digit sum because \\(15\\) is not a multiple of \\(9\\); but the test here is for \\(3\\), and \\(15 = 3 × 5\\), so Line \\(2\\) is correct.",
        "misconceptionId": "G8-DIVRULE:d16-C"
      },
      {
        "text": "Line \\(4\\) (\\(3\\) and \\(4\\) both divide \\(5\\,226\\), so \\(12\\) divides \\(5\\,226\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(3\\) and \\(4\\) both divide \\(5\\,226\\), so \\(12\\) divides \\(5\\,226\\)). Followed the argument to its false conclusion, since \\(5\\,226 = 12 × 435 + 6\\); but Line \\(4\\) is correct given Line \\(3\\), and the first wrong step is earlier.",
        "misconceptionId": "G8-STEP:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORS:d16-A",
        "description": "Chose Line \\(1\\) (\\(12 = 3 × 4\\), so test \\(3\\) and \\(4\\))",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Rejected the plan and wanted \\(2\\) and \\(6\\) instead; but \\(3 × 4 = 12\\) is true and \\(3\\) and \\(4\\) share no factor, so Line \\(1\\) is a sound plan.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G8-DIVRULE:d16-C",
        "description": "Chose Line \\(2\\) (\\(5 + 2 + 2 + 6 = 15\\), a multiple of \\(3\\), so \\(3\\) divides \\(5\\,226\\))",
        "rootCause": "Divisibility Test Chosen Wrongly — Questioned the digit sum because \\(15\\) is not a multiple of \\(9\\); but the test here is for \\(3\\), and \\(15 = 3 × 5\\), so Line \\(2\\) is correct.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-STEP:d16-D",
        "description": "Chose Line \\(4\\) (\\(3\\) and \\(4\\) both divide \\(5\\,226\\), so \\(12\\) divides \\(5\\,226\\))",
        "rootCause": "Error Location Misidentified — Followed the argument to its false conclusion, since \\(5\\,226 = 12 × 435 + 6\\); but Line \\(4\\) is correct given Line \\(3\\), and the first wrong step is earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "A learner finds \\(\\sqrt[3]{74\\,088}\\). Line \\(1\\): \\(74\\,088\\) ends in \\(8\\), and \\(2 × 2 × 2 = 8\\), so the root ends in \\(2\\). Line \\(2\\): The groups are \\(74\\) and \\(088\\), and \\(4 × 4 × 4 = 64\\) and \\(5 × 5 × 5 = 125\\) are the cubes around \\(74\\). Line \\(3\\): So the tens digit is \\(5\\). Line \\(4\\): So \\(\\sqrt[3]{74\\,088} = 52\\). Which line contains the first mistake?",
    "options": [
      {
        "text": "Line \\(1\\) (\\(74\\,088\\) ends in \\(8\\), and \\(2 × 2 × 2 = 8\\), so the root ends in \\(2\\).)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(74\\,088\\) ends in \\(8\\), and \\(2 × 2 × 2 = 8\\), so the root ends in \\(2\\).). Checked \\(2 × 2 × 2 = 8\\), so a root ending in \\(2\\) does give a cube ending in \\(8\\), and Line \\(1\\) is right. The mistake comes later.",
        "misconceptionId": "G8-ROOT:d17-A"
      },
      {
        "text": "Line \\(2\\) (The groups are \\(74\\) and \\(088\\), and \\(4 × 4 × 4 = 64\\) and \\(5 × 5 × 5 = 125\\) are the cubes around \\(74\\).)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (The groups are \\(74\\) and \\(088\\), and \\(4 × 4 × 4 = 64\\) and \\(5 × 5 × 5 = 125\\) are the cubes around \\(74\\).). Checked \\(4 × 4 × 4 = 64\\) and \\(5 × 5 × 5 = 125\\), and \\(74\\) does lie between them, so Line \\(2\\) is right. The mistake comes later.",
        "misconceptionId": "G8-ORDER:d17-B"
      },
      {
        "text": "Line \\(4\\) (So \\(\\sqrt[3]{74\\,088} = 52\\).)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So \\(\\sqrt[3]{74\\,088} = 52\\).). Followed the working to its end and blamed the answer. But Line \\(4\\) follows correctly from Line \\(3\\), which gave tens digit \\(5\\) and last digit \\(2\\), so the first mistake is the line before it.",
        "misconceptionId": "G8-STEP:d17-C"
      },
      {
        "text": "Line \\(3\\) (So the tens digit is \\(5\\).)",
        "correct": true,
        "feedback": "Correct. \\(74\\) is above \\(4 × 4 × 4 = 64\\) but below \\(5 × 5 × 5 = 125\\), so the tens digit is \\(4\\), the root of the smaller cube, not \\(5\\). The root is \\(42\\), as \\(42 × 42 × 42 = 74\\,088\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d17-A",
        "description": "Chose Line \\(1\\) (\\(74\\,088\\) ends in \\(8\\), and \\(2 × 2 × 2 = 8\\), so the root ends in \\(2\\).)",
        "rootCause": "Square and Cube Roots Confused — Checked \\(2 × 2 × 2 = 8\\), so a root ending in \\(2\\) does give a cube ending in \\(8\\), and Line \\(1\\) is right.",
        "remediation": "The mistake comes later."
      },
      {
        "misconceptionId": "G8-ORDER:d17-B",
        "description": "Chose Line \\(2\\) (The groups are \\(74\\) and \\(088\\), and \\(4 × 4 × 4 = 64\\) and \\(5 × 5 × 5 = 125\\) are the cubes around \\(74\\).)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Checked \\(4 × 4 × 4 = 64\\) and \\(5 × 5 × 5 = 125\\), and \\(74\\) does lie between them, so Line \\(2\\) is right.",
        "remediation": "The mistake comes later."
      },
      {
        "misconceptionId": "G8-STEP:d17-C",
        "description": "Chose Line \\(4\\) (So \\(\\sqrt[3]{74\\,088} = 52\\).)",
        "rootCause": "Error Location Misidentified — Followed the working to its end and blamed the answer.",
        "remediation": "But Line \\(4\\) follows correctly from Line \\(3\\), which gave tens digit \\(5\\) and last digit \\(2\\), so the first mistake is the line before it."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Every cube divisible by \\(5\\) is divisible by \\(10\\). Which number disproves this?",
    "options": [
      {
        "text": "\\(175\\)",
        "correct": false,
        "feedback": "Chose \\(175\\). Picked a number divisible by \\(5\\) but not by \\(10\\), but \\(175 = 5 × 5 × 7\\) is not a cube, so it does not test the claim.",
        "misconceptionId": "G8-ROOT:d18-A"
      },
      {
        "text": "\\(125\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 5 × 5 = 125\\) is a cube, and \\(125 ÷ 5 = 25\\), so it is divisible by \\(5\\). But \\(125\\) is not divisible by \\(10\\), so it breaks the claim."
      },
      {
        "text": "\\(1\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,000\\). Picked a cube divisible by \\(5\\), but it is also divisible by \\(10\\), so it fits the claim: \\(10 × 10 × 10 = 1\\,000\\) and \\(1\\,000 ÷ 10 = 100\\).",
        "misconceptionId": "G8-ROOT:d18-C"
      },
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\). Picked a cube, but \\(216 = 6 × 6 × 6\\) is not divisible by \\(5\\), so it fails the claim's own condition and cannot disprove it.",
        "misconceptionId": "G8-ROOT:d18-D"
      }
    ],
    "backward": "8Ni.07 covers cubes of numbers; testing a claim with a counterexample is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d18-A",
        "description": "Chose \\(175\\)",
        "rootCause": "Square and Cube Roots Confused — Picked a number divisible by \\(5\\) but not by \\(10\\), but \\(175 = 5 × 5 × 7\\) is not a cube, so it does not test the claim.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:d18-C",
        "description": "Chose \\(1\\,000\\)",
        "rootCause": "Square and Cube Roots Confused — Picked a cube divisible by \\(5\\), but it is also divisible by \\(10\\), so it fits the claim: \\(10 × 10 × 10 = 1\\,000\\) and \\(1\\,000 ÷ 10 = 100\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:d18-D",
        "description": "Chose \\(216\\)",
        "rootCause": "Square and Cube Roots Confused — Picked a cube, but \\(216 = 6 × 6 × 6\\) is not divisible by \\(5\\), so it fails the claim's own condition and cannot disprove it.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Find the smallest number to divide \\(1\\,650\\) by to leave a perfect square.",
    "options": [
      {
        "text": "\\(66\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 3 × 5 × 5 × 11 = 1\\,650\\). The two 5s form a pair; \\(2\\), \\(3\\) and \\(11\\) are single. Divide by \\(2 × 3 × 11 = 66\\), and \\(1\\,650 ÷ 66 = 25 = 5 × 5\\)."
      },
      {
        "text": "\\(330\\)",
        "correct": false,
        "feedback": "Chose \\(330\\). Divided by every prime, \\(2 × 3 × 5 × 11 = 330\\), including the paired 5s. Then \\(1\\,650 ÷ 330 = 5\\), which is not a square. Only \\(2\\), \\(3\\) and \\(11\\) are single, so \\(66\\) is the divisor.",
        "misconceptionId": "G8-PRIME:d19-B"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Divided out the pair of 5s, \\(5 × 5 = 25\\), the part that is already square. Then \\(1\\,650 ÷ 25 = 66\\), which is not a square. The single primes must go instead: \\(66\\).",
        "misconceptionId": "G8-ROOT:d19-C"
      },
      {
        "text": "\\(1\\,650\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,650\\). Divided the number by itself, \\(1\\,650 ÷ 1\\,650 = 1\\). That leaves a square, \\(1 × 1 = 1\\), but \\(66\\) is a smaller divisor that leaves \\(25\\).",
        "misconceptionId": "G8-ROOT:d19-D"
      }
    ],
    "backward": "Prime factors, from Stage 8, 8Ni.03; making a perfect square from them is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:d19-B",
        "description": "Chose \\(330\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Divided by every prime, \\(2 × 3 × 5 × 11 = 330\\), including the paired 5s.",
        "remediation": "Then \\(1\\,650 ÷ 330 = 5\\), which is not a square. Only \\(2\\), \\(3\\) and \\(11\\) are single, so \\(66\\) is the divisor."
      },
      {
        "misconceptionId": "G8-ROOT:d19-C",
        "description": "Chose \\(25\\)",
        "rootCause": "Square and Cube Roots Confused — Divided out the pair of 5s, \\(5 × 5 = 25\\), the part that is already square.",
        "remediation": "Then \\(1\\,650 ÷ 25 = 66\\), which is not a square. The single primes must go instead: \\(66\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d19-D",
        "description": "Chose \\(1\\,650\\)",
        "rootCause": "Square and Cube Roots Confused — Divided the number by itself, \\(1\\,650 ÷ 1\\,650 = 1\\).",
        "remediation": "That leaves a square, \\(1 × 1 = 1\\), but \\(66\\) is a smaller divisor that leaves \\(25\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Which is always true of a number made by writing a three-digit number twice?",
    "options": [
      {
        "text": "It is divisible by \\(100\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(100\\). Wrote the repeated number as \\(100\\) × abc, which moves the first copy only two places. Moving it three places and adding the second copy gives \\(1\\,000\\) × abc + abc = \\(1\\,001\\) × abc.",
        "misconceptionId": "G8-INCOMPLETE:d20-A"
      },
      {
        "text": "It is divisible by \\(1\\,000\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(1\\,000\\). Wrote the repeated number as \\(1\\,000\\) × abc, which leaves out the second copy of abc. Adding that copy gives \\(1\\,000\\) × abc + abc = \\(1\\,001\\) × abc.",
        "misconceptionId": "G8-INCOMPLETE:d20-B"
      },
      {
        "text": "It is divisible by \\(1\\,001\\)",
        "correct": true,
        "feedback": "Correct. Writing abc twice gives \\(1\\,000\\) × abc + abc = \\(1\\,001\\) × abc, so the number is always divisible by \\(1\\,001\\); and \\(7 × 11 × 13 = 1\\,001\\) also makes it divisible by \\(7\\), \\(11\\) and \\(13\\)."
      },
      {
        "text": "It is a perfect square",
        "correct": false,
        "feedback": "Chose It is a perfect square. Multiplied abc by itself, abc × abc, instead of writing it twice. The repeated number is \\(1\\,001\\) × abc, and \\(1\\,001 = 7 × 11 × 13\\) has no pairs of equal factors, so no square is forced.",
        "misconceptionId": "G8-DOUBLE:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d20-A",
        "description": "Chose It is divisible by \\(100\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the repeated number as \\(100\\) × abc, which moves the first copy only two places.",
        "remediation": "Moving it three places and adding the second copy gives \\(1\\,000\\) × abc + abc = \\(1\\,001\\) × abc."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d20-B",
        "description": "Chose It is divisible by \\(1\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the repeated number as \\(1\\,000\\) × abc, which leaves out the second copy of abc.",
        "remediation": "Adding that copy gives \\(1\\,000\\) × abc + abc = \\(1\\,001\\) × abc."
      },
      {
        "misconceptionId": "G8-DOUBLE:d20-D",
        "description": "Chose It is a perfect square",
        "rootCause": "Number Counted Twice or Left Out — Multiplied abc by itself, abc × abc, instead of writing it twice.",
        "remediation": "The repeated number is \\(1\\,001\\) × abc, and \\(1\\,001 = 7 × 11 × 13\\) has no pairs of equal factors, so no square is forced."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Find \\(\\sqrt{8\\,281}\\) by prime factorisation.",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Added the two primes, \\(7 + 13 = 20\\), instead of multiplying the ones kept. The right working is \\(7 × 13 = 91\\).",
        "misconceptionId": "G8-PRIME:d21-A"
      },
      {
        "text": "\\(637\\)",
        "correct": false,
        "feedback": "Chose \\(637\\). Multiplied \\(7 × 7 × 13 = 637\\), keeping both 7s and one \\(13\\), but each pair gives one factor, so \\(7 × 13 = 91\\).",
        "misconceptionId": "G8-FACTORS:d21-B"
      },
      {
        "text": "\\(169\\)",
        "correct": false,
        "feedback": "Chose \\(169\\). Took only the pair of 13s, \\(13 × 13 = 169\\), and left out the pair of 7s. Both pairs give a factor: \\(7 × 13 = 91\\).",
        "misconceptionId": "G8-PAIRS:d21-C"
      },
      {
        "text": "\\(91\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\,281 ÷ 7 = 1\\,183\\), \\(1\\,183 ÷ 7 = 169\\) and \\(169 = 13 × 13\\), so \\(8\\,281 = 7 × 7 × 13 × 13\\). Keep one of each pair: \\(7 × 13 = 91\\), so \\(\\sqrt{8\\,281} = 91\\)."
      }
    ],
    "backward": "8Ni.06 covers squares and square roots of numbers, from Stage 8; taking the root through prime factors is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:d21-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Added the two primes, \\(7 + 13 = 20\\), instead of multiplying the ones kept.",
        "remediation": "The right working is \\(7 × 13 = 91\\)."
      },
      {
        "misconceptionId": "G8-FACTORS:d21-B",
        "description": "Chose \\(637\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied \\(7 × 7 × 13 = 637\\), keeping both 7s and one \\(13\\), but each pair gives one factor, so \\(7 × 13 = 91\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G8-PAIRS:d21-C",
        "description": "Chose \\(169\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Took only the pair of 13s, \\(13 × 13 = 169\\), and left out the pair of 7s.",
        "remediation": "Both pairs give a factor: \\(7 × 13 = 91\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which statement about the number formed by writing \\(263\\) twice is true?",
    "options": [
      {
        "text": "It is divisible by \\(7\\) and \\(13\\) but not by \\(11\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(7\\) and \\(13\\) but not by \\(11\\). Used \\(7 × 13 = 91\\) as if it were \\(1\\,001\\); but \\(91 × 11 = 1\\,001\\), so \\(11\\) divides it as well.",
        "misconceptionId": "G8-WRONGOP:d22-A"
      },
      {
        "text": "It is divisible by \\(11\\) but not by \\(7\\) or \\(13\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(11\\) but not by \\(7\\) or \\(13\\). Used only the alternating digit test, which works because the digits repeat; writing \\(263\\) twice multiplies \\(263\\) by \\(1\\,001\\), and \\(1\\,001 = 7 × 11 × 13\\), so \\(7\\) and \\(13\\) divide it too.",
        "misconceptionId": "G8-DIVRULE:d22-B"
      },
      {
        "text": "It is divisible by \\(7\\), \\(11\\) and \\(13\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(263\\) twice gives \\(263 × 1\\,001\\), and \\(1\\,001 = 7 × 11 × 13\\), so \\(7\\), \\(11\\) and \\(13\\) all divide it."
      },
      {
        "text": "It is divisible by \\(7\\) and \\(11\\) but not by \\(13\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(7\\) and \\(11\\) but not by \\(13\\). Used \\(7 × 11 = 77\\) as if it were \\(1\\,001\\); but \\(77 × 13 = 1\\,001\\), so \\(13\\) divides it as well.",
        "misconceptionId": "G8-WRONGOP:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d22-A",
        "description": "Chose It is divisible by \\(7\\) and \\(13\\) but not by \\(11\\)",
        "rootCause": "Wrong Operation Substituted — Used \\(7 × 13 = 91\\) as if it were \\(1\\,001\\); but \\(91 × 11 = 1\\,001\\), so \\(11\\) divides it as well.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-DIVRULE:d22-B",
        "description": "Chose It is divisible by \\(11\\) but not by \\(7\\) or \\(13\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Used only the alternating digit test, which works because the digits repeat; writing \\(263\\) twice multiplies \\(263\\) by \\(1\\,001\\), and \\(1\\,001 = 7 × 11 × 13\\), so \\(7\\) and \\(13\\) divide it too.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-WRONGOP:d22-D",
        "description": "Chose It is divisible by \\(7\\) and \\(11\\) but not by \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Used \\(7 × 11 = 77\\) as if it were \\(1\\,001\\); but \\(77 × 13 = 1\\,001\\), so \\(13\\) divides it as well.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Find the smallest number to divide \\(1\\,674\\) by to leave a perfect cube.",
    "options": [
      {
        "text": "\\(62\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\,674 = 2 × 3 × 3 × 3 × 31\\). The 3s already form a cube, so divide out the lone \\(2\\) and the \\(31\\): \\(2 × 31 = 62\\), and \\(1\\,674 ÷ 62 = 27\\)."
      },
      {
        "text": "\\(186\\)",
        "correct": false,
        "feedback": "Chose \\(186\\). Divided by \\(2 × 3 × 31 = 186\\), removing every prime with an odd power, which leaves a square: \\(1\\,674 ÷ 186 = 9 = 3 × 3\\). A cube needs groups of three, and the 3s already make one.",
        "misconceptionId": "G8-PRIME:d23-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Divided \\(1\\,674 ÷ 2 = 837\\), removing only the prime \\(2\\). Then \\(837 = 3 × 3 × 3 × 31\\) still holds the \\(31\\), so it is not a cube.",
        "misconceptionId": "G8-PRIME:d23-C"
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Divided \\(1\\,674 ÷ 31 = 54\\), removing only the prime \\(31\\). Then \\(54 = 2 × 3 × 3 × 3\\) still has a lone \\(2\\), so it is not a cube.",
        "misconceptionId": "G8-PRIME:d23-D"
      }
    ],
    "backward": "8Ni.03, prime factorisation; leaving a perfect cube is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:d23-B",
        "description": "Chose \\(186\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Divided by \\(2 × 3 × 31 = 186\\), removing every prime with an odd power, which leaves a square: \\(1\\,674 ÷ 186 = 9 = 3 × 3\\).",
        "remediation": "A cube needs groups of three, and the 3s already make one."
      },
      {
        "misconceptionId": "G8-PRIME:d23-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Divided \\(1\\,674 ÷ 2 = 837\\), removing only the prime \\(2\\).",
        "remediation": "Then \\(837 = 3 × 3 × 3 × 31\\) still holds the \\(31\\), so it is not a cube."
      },
      {
        "misconceptionId": "G8-PRIME:d23-D",
        "description": "Chose \\(31\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Divided \\(1\\,674 ÷ 31 = 54\\), removing only the prime \\(31\\).",
        "remediation": "Then \\(54 = 2 × 3 × 3 × 3\\) still has a lone \\(2\\), so it is not a cube."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find the square root of the smallest perfect square divisible by \\(5\\) and \\(19\\).",
    "options": [
      {
        "text": "\\(475\\)",
        "correct": false,
        "feedback": "Chose \\(475\\). Squared only the \\(5\\) and built \\(5 × 5 × 19 = 475\\), a number divisible by both, but it is not the root of a perfect square divisible by both. Its factor \\(19\\) appears once.",
        "misconceptionId": "G8-ROOT:d24-A"
      },
      {
        "text": "\\(95\\)",
        "correct": true,
        "feedback": "Correct. A square needs every prime twice, so the smallest is \\(5 × 5 × 19 × 19 = 9\\,025 = 95 × 95\\). The square root is \\(5 × 19 = 95\\)."
      },
      {
        "text": "\\(9\\,025\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,025\\). Gave the square itself instead of its square root. \\(95 × 95 = 9\\,025\\), so the root is \\(95\\).",
        "misconceptionId": "G8-ROOT:d24-C"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Found a square for one prime only: \\(19 × 19 = 361\\) is divisible by \\(19\\), but \\(361\\) is not a multiple of \\(5\\) \\((5 × 72 = 360)\\).",
        "misconceptionId": "G8-PRIME:d24-D"
      }
    ],
    "backward": "8Ni.06 covers squares and square roots and 8Ni.03 covers prime factors; making a square is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d24-A",
        "description": "Chose \\(475\\)",
        "rootCause": "Square and Cube Roots Confused — Squared only the \\(5\\) and built \\(5 × 5 × 19 = 475\\), a number divisible by both, but it is not the root of a perfect square divisible by both.",
        "remediation": "Its factor \\(19\\) appears once."
      },
      {
        "misconceptionId": "G8-ROOT:d24-C",
        "description": "Chose \\(9\\,025\\)",
        "rootCause": "Square and Cube Roots Confused — Gave the square itself instead of its square root.",
        "remediation": "\\(95 × 95 = 9\\,025\\), so the root is \\(95\\)."
      },
      {
        "misconceptionId": "G8-PRIME:d24-D",
        "description": "Chose \\(19\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Found a square for one prime only: \\(19 × 19 = 361\\) is divisible by \\(19\\), but \\(361\\) is not a multiple of \\(5\\) \\((5 × 72 = 360)\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "What is the smallest divisor of \\(84 × 90\\) that leaves a perfect square?",
    "options": [
      {
        "text": "\\(105\\)",
        "correct": false,
        "feedback": "Chose \\(105\\). Left out the \\(2\\) because \\(2 × 2 × 2\\) holds a pair of 2s, but one \\(2\\) is still single. Then \\(7\\,560 ÷ 105 = 72\\), which is not a square, since \\(8 × 8 = 64\\) and \\(9 × 9 = 81\\).",
        "misconceptionId": "G8-PAIRS:r1-A"
      },
      {
        "text": "\\(210\\)",
        "correct": true,
        "feedback": "Correct. \\(84 × 90 = 7\\,560 = 2 × 2 × 2 × 3 × 3 × 3 × 5 × 7\\). A pair of 2s and a pair of 3s leave a single \\(2\\), \\(3\\), \\(5\\) and \\(7\\). Divide by \\(2 × 3 × 5 × 7 = 210\\), and \\(7\\,560 ÷ 210 = 36 = 6 × 6\\)."
      },
      {
        "text": "\\(630\\)",
        "correct": false,
        "feedback": "Chose \\(630\\). Divided by \\(2 × 3 × 3 × 5 × 7 = 630\\), taking a pair of 3s as well as the singles. Then \\(7\\,560 ÷ 630 = 12\\), which is not a square, since \\(3 × 3 = 9\\) and \\(4 × 4 = 16\\).",
        "misconceptionId": "G8-PAIRS:r1-C"
      },
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). Left out the \\(3\\) because \\(3 × 3 × 3\\) holds a pair of 3s, but one \\(3\\) is still single. Then \\(7\\,560 ÷ 70 = 108\\), which is not a square, since \\(10 × 10 = 100\\) and \\(11 × 11 = 121\\).",
        "misconceptionId": "G8-PAIRS:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the smallest divisor of \\(1\\,650\\) that leaves a perfect square by removing its single primes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:r1-A",
        "description": "Chose \\(105\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Left out the \\(2\\) because \\(2 × 2 × 2\\) holds a pair of 2s, but one \\(2\\) is still single.",
        "remediation": "Then \\(7\\,560 ÷ 105 = 72\\), which is not a square, since \\(8 × 8 = 64\\) and \\(9 × 9 = 81\\)."
      },
      {
        "misconceptionId": "G8-PAIRS:r1-C",
        "description": "Chose \\(630\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Divided by \\(2 × 3 × 3 × 5 × 7 = 630\\), taking a pair of 3s as well as the singles.",
        "remediation": "Then \\(7\\,560 ÷ 630 = 12\\), which is not a square, since \\(3 × 3 = 9\\) and \\(4 × 4 = 16\\)."
      },
      {
        "misconceptionId": "G8-PAIRS:r1-D",
        "description": "Chose \\(70\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Left out the \\(3\\) because \\(3 × 3 × 3\\) holds a pair of 3s, but one \\(3\\) is still single.",
        "remediation": "Then \\(7\\,560 ÷ 70 = 108\\), which is not a square, since \\(10 × 10 = 100\\) and \\(11 × 11 = 121\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Which statement is true of \\(1\\,212\\), \\(3\\,434\\) and \\(7\\,878\\)?",
    "options": [
      {
        "text": "All three are divisible by \\(7\\)",
        "correct": false,
        "feedback": "Chose All three are divisible by \\(7\\). Carried the \\(7\\) over from \\(1\\,001 = 7 × 11 × 13\\) without testing it on these numerals. Dividing the first one shows it fails: \\(1\\,212 ÷ 7 = 173\\) remainder \\(1\\).",
        "misconceptionId": "G8-CARRY:r2-A"
      },
      {
        "text": "All three are divisible by \\(1\\,001\\)",
        "correct": false,
        "feedback": "Chose All three are divisible by \\(1\\,001\\). Applied the rule for a three-digit block written twice, but these repeat only two digits. Taking \\(1\\,001\\) from the first leaves \\(1\\,212 − 1\\,001 = 211\\), so \\(1\\,001\\) does not divide it.",
        "misconceptionId": "G8-RULE:r2-B"
      },
      {
        "text": "All three are divisible by \\(100\\)",
        "correct": false,
        "feedback": "Chose All three are divisible by \\(100\\). Wrote each as \\(100\\) times its first two digits, leaving out the second copy. For \\(1\\,212\\) that gives \\(1\\,212 ÷ 100 = 12\\) remainder \\(12\\), and the extra \\(12\\) shows the true form is \\(100 × 12 + 12 = 101 × 12\\).",
        "misconceptionId": "G8-INCOMPLETE:r2-C"
      },
      {
        "text": "All three are divisible by \\(101\\)",
        "correct": true,
        "feedback": "Correct. Each is a two-digit number written twice: \\(1\\,212 = 101 × 12\\), \\(3\\,434 = 101 × 34\\) and \\(7\\,878 = 101 × 78\\), so all three are divisible by \\(101\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for showing that a number made by writing a three-digit block twice is divisible by \\(1\\,001\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CARRY:r2-A",
        "description": "Chose All three are divisible by \\(7\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Carried the \\(7\\) over from \\(1\\,001 = 7 × 11 × 13\\) without testing it on these numerals.",
        "remediation": "Dividing the first one shows it fails: \\(1\\,212 ÷ 7 = 173\\) remainder \\(1\\)."
      },
      {
        "misconceptionId": "G8-RULE:r2-B",
        "description": "Chose All three are divisible by \\(1\\,001\\)",
        "rootCause": "Sequence Rule Misread — Applied the rule for a three-digit block written twice, but these repeat only two digits.",
        "remediation": "Taking \\(1\\,001\\) from the first leaves \\(1\\,212 − 1\\,001 = 211\\), so \\(1\\,001\\) does not divide it."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r2-C",
        "description": "Chose All three are divisible by \\(100\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote each as \\(100\\) times its first two digits, leaving out the second copy.",
        "remediation": "For \\(1\\,212\\) that gives \\(1\\,212 ÷ 100 = 12\\) remainder \\(12\\), and the extra \\(12\\) shows the true form is \\(100 × 12 + 12 = 101 × 12\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "\\(7\\,225\\) tiles cover a square floor. Use prime factors to find tiles per side.",
    "options": [
      {
        "text": "\\(314\\)",
        "correct": false,
        "feedback": "Chose \\(314\\). Added the squares of the primes, \\(25 + 289 = 314\\), instead of multiplying one prime from each pair. \\(5 × 5 × 17 × 17 = 7\\,225\\), so the side is \\(5 × 17 = 85\\).",
        "misconceptionId": "G8-PRIME:r3-A"
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). Added all four prime factors, \\(5 + 5 + 17 + 17 = 44\\), but a side multiplies one prime from each pair. The right working is \\(5 × 17 = 85\\).",
        "misconceptionId": "G8-PRIME:r3-B"
      },
      {
        "text": "\\(85\\)",
        "correct": true,
        "feedback": "Correct. \\(7\\,225 ÷ 5 = 1\\,445\\), \\(1\\,445 ÷ 5 = 289\\) and \\(289 = 17 × 17\\), so \\(7\\,225 = 5 × 5 × 17 × 17\\). Keep one of each pair: \\(5 × 17 = 85\\) tiles per side."
      },
      {
        "text": "\\(1\\,445\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,445\\). Divided once, \\(7\\,225 ÷ 5 = 1\\,445\\), and stopped there, but \\(1\\,445\\) is not the side. Keep dividing to \\(5 × 5 × 17 × 17\\), then \\(5 × 17 = 85\\).",
        "misconceptionId": "G8-MULTISTEP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the square root of a \\(4\\)-digit perfect square by repeated division by primes and keeping one prime from each equal pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:r3-A",
        "description": "Chose \\(314\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Added the squares of the primes, \\(25 + 289 = 314\\), instead of multiplying one prime from each pair.",
        "remediation": "\\(5 × 5 × 17 × 17 = 7\\,225\\), so the side is \\(5 × 17 = 85\\)."
      },
      {
        "misconceptionId": "G8-PRIME:r3-B",
        "description": "Chose \\(44\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Added all four prime factors, \\(5 + 5 + 17 + 17 = 44\\), but a side multiplies one prime from each pair.",
        "remediation": "The right working is \\(5 × 17 = 85\\)."
      },
      {
        "misconceptionId": "G8-MULTISTEP:r3-D",
        "description": "Chose \\(1\\,445\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Divided once, \\(7\\,225 ÷ 5 = 1\\,445\\), and stopped there, but \\(1\\,445\\) is not the side.",
        "remediation": "Keep dividing to \\(5 × 5 × 17 × 17\\), then \\(5 × 17 = 85\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "A plate number is formed by writing \\(482\\) twice. Which statement is true?",
    "options": [
      {
        "text": "It is divisible by \\(143\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(482\\) twice gives \\(482 × 1\\,001\\), and \\(1\\,001 = 7 × 11 × 13\\), so \\(11 × 13 = 143\\) divides it; check \\(7 × 143 = 1\\,001\\)."
      },
      {
        "text": "It is divisible by \\(101\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(101\\). Mixed this up with a two-digit number written twice, which gives that number × \\(101\\); here the multiplier is \\(1\\,001\\), and \\(101\\) is a prime that divides neither \\(1\\,001 = 7 × 11 × 13\\) nor \\(482 = 2 × 241\\), so \\(101\\) does not divide it.",
        "misconceptionId": "G8-PRIME:r4-B"
      },
      {
        "text": "It is divisible by \\(1\\,000\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(1\\,000\\). Read writing \\(482\\) twice as shifting \\(482\\) three places and forgot to add the copy; the number is \\(482 × 1\\,001\\), which ends in \\(482\\), and a multiple of \\(1\\,000\\) ends in \\(000\\).",
        "misconceptionId": "G8-DIVTEST:r4-C"
      },
      {
        "text": "It is divisible by \\(4\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(4\\). Treated writing \\(482\\) twice as doubling an even number, so expected a second factor \\(2\\); but \\(482 = 2 × 241\\) and \\(1\\,001\\) is odd, so \\(482 × 1\\,001\\) has one factor \\(2\\) only and \\(4\\) does not divide it.",
        "misconceptionId": "G8-SIGNRULE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding divisors of a number made by writing a three-digit number twice, using \\(1\\,001 = 7 × 11 × 13\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:r4-B",
        "description": "Chose It is divisible by \\(101\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Mixed this up with a two-digit number written twice, which gives that number × \\(101\\); here the multiplier is \\(1\\,001\\), and \\(101\\) is a prime that divides neither \\(1\\,001 = 7 × 11 × 13\\) nor \\(482 = 2 × 241\\), so \\(101\\) does not divide it.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G8-DIVTEST:r4-C",
        "description": "Chose It is divisible by \\(1\\,000\\)",
        "rootCause": "Divisibility Test Misapplied — Read writing \\(482\\) twice as shifting \\(482\\) three places and forgot to add the copy; the number is \\(482 × 1\\,001\\), which ends in \\(482\\), and a multiple of \\(1\\,000\\) ends in \\(000\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G8-SIGNRULE:r4-D",
        "description": "Chose It is divisible by \\(4\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Treated writing \\(482\\) twice as doubling an even number, so expected a second factor \\(2\\); but \\(482 = 2 × 241\\) and \\(1\\,001\\) is odd, so \\(482 × 1\\,001\\) has one factor \\(2\\) only and \\(4\\) does not divide it.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Which is the smallest divisor of \\(736\\) that leaves a perfect cube?",
    "options": [
      {
        "text": "\\(46\\)",
        "correct": false,
        "feedback": "Chose \\(46\\). Divided \\(736 ÷ 46 = 16\\), removing one \\(2\\) and the \\(23\\). Then \\(16 = 2 × 2 × 2 × 2\\) has four 2s, one too many for a cube.",
        "misconceptionId": "G8-ROOT:r5-A"
      },
      {
        "text": "\\(92\\)",
        "correct": true,
        "feedback": "Correct. \\(736 = 2 × 2 × 2 × 2 × 2 × 23\\). Keep three 2s as the cube and divide out the other \\(2 × 2\\) and the \\(23\\): \\(2 × 2 × 23 = 92\\), and \\(736 ÷ 92 = 8\\)."
      },
      {
        "text": "\\(1\\,058\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,058\\). Multiplied \\(2 × 23 × 23 = 1\\,058\\), finding the smallest multiplier that makes a cube. The question asks for the smallest divisor, so the factors must be removed, not added.",
        "misconceptionId": "G8-ROOT:r5-C"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Divided \\(736 ÷ 23 = 32\\), removing only the lone prime \\(23\\). Then \\(32\\) has five 2s, which is not a multiple of three, so it is not a cube.",
        "misconceptionId": "G8-PRIME:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing out the primes that are not part of a whole cube so that a perfect cube is left.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r5-A",
        "description": "Chose \\(46\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(736 ÷ 46 = 16\\), removing one \\(2\\) and the \\(23\\).",
        "remediation": "Then \\(16 = 2 × 2 × 2 × 2\\) has four 2s, one too many for a cube."
      },
      {
        "misconceptionId": "G8-ROOT:r5-C",
        "description": "Chose \\(1\\,058\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(2 × 23 × 23 = 1\\,058\\), finding the smallest multiplier that makes a cube.",
        "remediation": "The question asks for the smallest divisor, so the factors must be removed, not added."
      },
      {
        "misconceptionId": "G8-PRIME:r5-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Divided \\(736 ÷ 23 = 32\\), removing only the lone prime \\(23\\).",
        "remediation": "Then \\(32\\) has five 2s, which is not a multiple of three, so it is not a cube."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find the smallest number whose square is divisible by \\(845\\).",
    "options": [
      {
        "text": "\\(65\\)",
        "correct": true,
        "feedback": "Correct. \\(845 = 5 × 13 × 13\\). The \\(13\\) is already squared, but the \\(5\\) appears once, so the number needs a \\(5\\) as well as a \\(13\\): \\(5 × 13 = 65\\), and \\(65 × 65 = 4\\,225 = 845 × 5\\)."
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Squared only the prime that already appears twice: \\(13 × 13 = 169\\), which is smaller than \\(845\\), so it cannot be a multiple of \\(845\\).",
        "misconceptionId": "G8-PRIME:r6-B"
      },
      {
        "text": "\\(845\\)",
        "correct": false,
        "feedback": "Chose \\(845\\). Took the divisor itself as the number. \\(845\\) works, but a smaller number does too: \\(65 × 65 = 4\\,225 = 845 × 5\\).",
        "misconceptionId": "G8-FACTFAMILY:r6-C"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Added the two primes, \\(5 + 13 = 18\\), but \\(18 × 18 = 324\\), which is smaller than \\(845\\), so it cannot be a multiple of \\(845\\).",
        "misconceptionId": "G8-PRIME:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the smallest perfect square divisible by two primes by taking each prime twice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:r6-B",
        "description": "Chose \\(13\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Squared only the prime that already appears twice: \\(13 × 13 = 169\\), which is smaller than \\(845\\), so it cannot be a multiple of \\(845\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G8-FACTFAMILY:r6-C",
        "description": "Chose \\(845\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — Took the divisor itself as the number.",
        "remediation": "\\(845\\) works, but a smaller number does too: \\(65 × 65 = 4\\,225 = 845 × 5\\)."
      },
      {
        "misconceptionId": "G8-PRIME:r6-D",
        "description": "Chose \\(18\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Added the two primes, \\(5 + 13 = 18\\), but \\(18 × 18 = 324\\), which is smaller than \\(845\\), so it cannot be a multiple of \\(845\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "A Pythagorean triplet has largest number \\(85\\) and another number \\(13\\). Find the third.",
    "options": [
      {
        "text": "\\(7\\,056\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,056\\). Subtracted the squares, \\(7\\,225 − 169 = 7\\,056\\), and stopped before taking the square root. The third number is the root, \\(84\\), since \\(84 × 84 = 7\\,056\\).",
        "misconceptionId": "G8-ROOT:r7-A"
      },
      {
        "text": "\\(7\\,394\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,394\\). Added the squares, \\(169 + 7\\,225 = 7\\,394\\), as though \\(13\\) and \\(85\\) were both short numbers. The largest number is c, so subtract: \\(7\\,225 − 169 = 7\\,056\\) and the third number is \\(84\\).",
        "misconceptionId": "G8-ROOT:r7-B"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Subtracted the two numbers, \\(85 − 13 = 72\\), instead of subtracting their squares. Then \\(13 × 13 + 72 × 72 = 169 + 5\\,184 = 5\\,353\\), which is not \\(85 × 85 = 7\\,225\\).",
        "misconceptionId": "G8-ROOT:r7-C"
      },
      {
        "text": "\\(84\\)",
        "correct": true,
        "feedback": "Correct. The largest number is c, so \\(a^{2} + b^{2} = c^{2}\\) gives \\(b × b = 85 × 85 − 13 × 13 = 7\\,225 − 169 = 7\\,056\\). Then \\(84 × 84 = 7\\,056\\), so the third number is \\(84\\). Check: \\(169 + 7\\,056 = 7\\,225\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using \\(a^{2} + b^{2} = c^{2}\\) to recognise a Pythagorean triplet and find a missing member.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r7-A",
        "description": "Chose \\(7\\,056\\)",
        "rootCause": "Square and Cube Roots Confused — Subtracted the squares, \\(7\\,225 − 169 = 7\\,056\\), and stopped before taking the square root.",
        "remediation": "The third number is the root, \\(84\\), since \\(84 × 84 = 7\\,056\\)."
      },
      {
        "misconceptionId": "G8-ROOT:r7-B",
        "description": "Chose \\(7\\,394\\)",
        "rootCause": "Square and Cube Roots Confused — Added the squares, \\(169 + 7\\,225 = 7\\,394\\), as though \\(13\\) and \\(85\\) were both short numbers.",
        "remediation": "The largest number is c, so subtract: \\(7\\,225 − 169 = 7\\,056\\) and the third number is \\(84\\)."
      },
      {
        "misconceptionId": "G8-ROOT:r7-C",
        "description": "Chose \\(72\\)",
        "rootCause": "Square and Cube Roots Confused — Subtracted the two numbers, \\(85 − 13 = 72\\), instead of subtracting their squares.",
        "remediation": "Then \\(13 × 13 + 72 × 72 = 169 + 5\\,184 = 5\\,353\\), which is not \\(85 × 85 = 7\\,225\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Swapping a two-digit number's digits lowers it by \\(63\\). How far apart are the digits?",
    "options": [
      {
        "text": "\\(9\\) apart",
        "correct": false,
        "feedback": "Chose \\(9\\) apart. Read the \\(9\\) in \\(9(a − b)\\) as the gap between the digits. That \\(9\\) is a multiplier: \\(9 × (a − b) = 63\\) gives \\(a − b = 63 ÷ 9 = 7\\).",
        "misconceptionId": "G8-RULE:r8-A"
      },
      {
        "text": "\\(3\\) apart",
        "correct": false,
        "feedback": "Chose \\(3\\) apart. Took the units digit of \\(63\\) as the gap, treating the drop of \\(63\\) as if it were the digits themselves. The drop is \\(9\\) times the gap, so \\(63 ÷ 9 = 7\\).",
        "misconceptionId": "G8-RULE:r8-B"
      },
      {
        "text": "\\(7\\) apart",
        "correct": true,
        "feedback": "Correct. Swapping the digits lowers the number by \\(9(a − b)\\), so \\(9(a − b) = 63\\) and \\(a − b = 63 ÷ 9 = 7\\); for example \\(92 − 29 = 63\\) has digits \\(9\\) and \\(2\\), which differ by \\(7\\)."
      },
      {
        "text": "\\(6\\) apart",
        "correct": false,
        "feedback": "Chose \\(6\\) apart. Took the tens digit of \\(63\\) as the gap, again reading the drop as the digits. The gap is the drop shared out by \\(9\\): \\(63 ÷ 9 = 7\\).",
        "misconceptionId": "G8-RULE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding \\(a − b\\) from the amount a two-digit number exceeds its reverse, using \\(9(a − b)\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RULE:r8-A",
        "description": "Chose \\(9\\) apart",
        "rootCause": "Sequence Rule Misread — Read the \\(9\\) in \\(9(a − b)\\) as the gap between the digits.",
        "remediation": "That \\(9\\) is a multiplier: \\(9 × (a − b) = 63\\) gives \\(a − b = 63 ÷ 9 = 7\\)."
      },
      {
        "misconceptionId": "G8-RULE:r8-B",
        "description": "Chose \\(3\\) apart",
        "rootCause": "Sequence Rule Misread — Took the units digit of \\(63\\) as the gap, treating the drop of \\(63\\) as if it were the digits themselves.",
        "remediation": "The drop is \\(9\\) times the gap, so \\(63 ÷ 9 = 7\\)."
      },
      {
        "misconceptionId": "G8-RULE:r8-D",
        "description": "Chose \\(6\\) apart",
        "rootCause": "Sequence Rule Misread — Took the tens digit of \\(63\\) as the gap, again reading the drop as the digits.",
        "remediation": "The gap is the drop shared out by \\(9\\): \\(63 ÷ 9 = 7\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Ria paired \\(17\\,689\\) as \\(17\\) | \\(68\\) | \\(9\\). Paired correctly, what is the root's first digit?",
    "options": [
      {
        "text": "first digit \\(4\\)",
        "correct": false,
        "feedback": "Chose first digit \\(4\\). Kept Ria's pairs \\(17\\) | \\(68\\) | \\(9\\) and took \\(4 × 4 = 16\\) below \\(17\\), but pairs are made from the right, so the first pair is just \\(1\\).",
        "misconceptionId": "G8-PAIRS:r9-A"
      },
      {
        "text": "first digit \\(8\\)",
        "correct": false,
        "feedback": "Chose first digit \\(8\\). Took the middle pair \\(76\\) and used \\(8 × 8 = 64\\) below it, but the first digit comes from the first pair, \\(1\\).",
        "misconceptionId": "G8-PAIRS:r9-B"
      },
      {
        "text": "first digit \\(9\\)",
        "correct": false,
        "feedback": "Chose first digit \\(9\\). Took the last pair \\(89\\) and used \\(9 × 9 = 81\\) below it, but the first digit comes from the first pair, \\(1\\).",
        "misconceptionId": "G8-PAIRS:r9-C"
      },
      {
        "text": "first digit \\(1\\)",
        "correct": true,
        "feedback": "Correct. From the right the pairs are \\(1\\) | \\(76\\) | \\(89\\), so the first pair is \\(1\\) and the largest square not above \\(1\\) is \\(1 × 1 = 1\\). The first digit is \\(1\\), as in \\(133 × 133 = 17\\,689\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for pairing the digits of a number from the right and picking the largest square not above the first pair to get the root's first digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:r9-A",
        "description": "Chose first digit \\(4\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Kept Ria's pairs \\(17\\) | \\(68\\) | \\(9\\) and took \\(4 × 4 = 16\\) below \\(17\\), but pairs are made from the right, so the first pair is just \\(1\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G8-PAIRS:r9-B",
        "description": "Chose first digit \\(8\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Took the middle pair \\(76\\) and used \\(8 × 8 = 64\\) below it, but the first digit comes from the first pair, \\(1\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G8-PAIRS:r9-C",
        "description": "Chose first digit \\(9\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Took the last pair \\(89\\) and used \\(9 × 9 = 81\\) below it, but the first digit comes from the first pair, \\(1\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "A locker number \\(32\\,72\\)☐ is a multiple of \\(11\\). Which digit is ☐?",
    "options": [
      {
        "text": "the digit \\(2\\)",
        "correct": false,
        "feedback": "Chose the digit \\(2\\). Copied the tens digit into the box, as if the last two digits had to make \\(22\\); the test uses alternate digits of the whole number, and with \\(2\\) these give \\(2 + 7 + 3 = 12\\) against \\(2 + 2 = 4\\), a difference of \\(8\\).",
        "misconceptionId": "G8-DIVRULE:r10-A"
      },
      {
        "text": "the digit \\(6\\)",
        "correct": false,
        "feedback": "Chose the digit \\(6\\). Put the box in the wrong group: \\(2 + 2 + 6 = 10\\) matched \\(7 + 3 = 10\\), but the box is a units digit and sits with the \\(7\\) and the \\(3\\), so \\(6 + 7 + 3 = 16\\) is compared with \\(4\\), a difference of \\(12\\).",
        "misconceptionId": "G8-COMPARE:r10-B"
      },
      {
        "text": "the digit \\(5\\)",
        "correct": true,
        "feedback": "Correct. The units, hundreds and ten-thousands digits give ☐ + \\(7 + 3\\) and the other two give \\(2 + 2 = 4\\); to match, ☐ + \\(10\\) must reach \\(4 + 11 = 15\\), so ☐ = \\(15 − 10 = 5\\); check \\(32\\,725 = 11 × 2\\,975\\)."
      },
      {
        "text": "the digit \\(8\\)",
        "correct": false,
        "feedback": "Chose the digit \\(8\\). Made the total of every digit a multiple of \\(11\\), \\(3 + 2 + 7 + 2 + 8 = 22\\), which ignores that \\(11\\) alternates; with \\(8\\) the alternate sums are \\(18\\) and \\(4\\), which are \\(14\\) apart.",
        "misconceptionId": "G8-DIVRULE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing digit that makes the alternating digit sum a multiple of \\(11\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:r10-A",
        "description": "Chose the digit \\(2\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Copied the tens digit into the box, as if the last two digits had to make \\(22\\); the test uses alternate digits of the whole number, and with \\(2\\) these give \\(2 + 7 + 3 = 12\\) against \\(2 + 2 = 4\\), a difference of \\(8\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-COMPARE:r10-B",
        "description": "Chose the digit \\(6\\)",
        "rootCause": "Values Not Actually Compared — Put the box in the wrong group: \\(2 + 2 + 6 = 10\\) matched \\(7 + 3 = 10\\), but the box is a units digit and sits with the \\(7\\) and the \\(3\\), so \\(6 + 7 + 3 = 16\\) is compared with \\(4\\), a difference of \\(12\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G8-DIVRULE:r10-D",
        "description": "Chose the digit \\(8\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Made the total of every digit a multiple of \\(11\\), \\(3 + 2 + 7 + 2 + 8 = 22\\), which ignores that \\(11\\) alternates; with \\(8\\) the alternate sums are \\(18\\) and \\(4\\), which are \\(14\\) apart.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "By which smallest whole number must \\(34 × 17\\) be multiplied to give a perfect cube?",
    "options": [
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Multiplied \\(2 × 17 = 34\\), one more of each prime, and never allowed for the second \\(17\\). Then \\(34 × 17 × 34 = 19\\,652\\) has only two 2s, so it is not a cube.",
        "misconceptionId": "G8-PRIME:r11-A"
      },
      {
        "text": "\\(68\\)",
        "correct": true,
        "feedback": "Correct. \\(34 × 17 = 2 × 17 × 17\\). The \\(2\\) needs two more and the \\(17\\) needs one more, so \\(2 × 2 × 17 = 68\\), and \\(34 × 17 × 68 = 39\\,304 = 34 × 34 × 34\\)."
      },
      {
        "text": "\\(151\\)",
        "correct": false,
        "feedback": "Chose \\(151\\). Subtracted \\(729 − 578 = 151\\), the gap up to the next cube \\(9 × 9 × 9\\), and used it as the multiplier. A multiplier is needed, not a number to add, and \\(578 × 151\\) is not a cube.",
        "misconceptionId": "G8-ROOT:r11-C"
      },
      {
        "text": "\\(578\\)",
        "correct": false,
        "feedback": "Chose \\(578\\). Multiplied \\(34 × 17 = 578\\) and gave the number itself as the multiplier, which squares it. The result has two 2s and four 17s, not groups of three.",
        "misconceptionId": "G8-ROOT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the smallest multiplier that completes each prime to three copies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:r11-A",
        "description": "Chose \\(34\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied \\(2 × 17 = 34\\), one more of each prime, and never allowed for the second \\(17\\).",
        "remediation": "Then \\(34 × 17 × 34 = 19\\,652\\) has only two 2s, so it is not a cube."
      },
      {
        "misconceptionId": "G8-ROOT:r11-C",
        "description": "Chose \\(151\\)",
        "rootCause": "Square and Cube Roots Confused — Subtracted \\(729 − 578 = 151\\), the gap up to the next cube \\(9 × 9 × 9\\), and used it as the multiplier.",
        "remediation": "A multiplier is needed, not a number to add, and \\(578 × 151\\) is not a cube."
      },
      {
        "misconceptionId": "G8-ROOT:r11-D",
        "description": "Chose \\(578\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(34 × 17 = 578\\) and gave the number itself as the multiplier, which squares it.",
        "remediation": "The result has two 2s and four 17s, not groups of three."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "How many numbers from \\(2\\) to \\(50\\,000\\) are both squares and cubes?",
    "options": [
      {
        "text": "\\(5\\) numbers",
        "correct": true,
        "feedback": "Correct. A number that is both is a sixth power: \\(2\\) with index \\(6 = 64\\), \\(3\\) with index \\(6 = 729\\), \\(4\\) with index \\(6 = 4\\,096\\), \\(5\\) with index \\(6 = 15\\,625\\) and \\(6\\) with index \\(6 = 46\\,656\\). The next one is above \\(50\\,000\\). So \\(5\\) numbers."
      },
      {
        "text": "\\(35\\) numbers",
        "correct": false,
        "feedback": "Chose \\(35\\) numbers. Counted the cubes only: from \\(2 × 2 × 2 = 8\\) up to \\(36 × 36 × 36 = 46\\,656\\) there are \\(35\\) cubes, but most of them are not squares.",
        "misconceptionId": "G8-ROOT:r12-B"
      },
      {
        "text": "\\(4\\) numbers",
        "correct": false,
        "feedback": "Chose \\(4\\) numbers. Stopped the list at \\(4\\) with index \\(6 = 4\\,096\\) and missed the larger sixth powers \\(15\\,625\\) and \\(46\\,656\\), which are still below \\(50\\,000\\).",
        "misconceptionId": "G8-INDEX:r12-C"
      },
      {
        "text": "\\(6\\) numbers",
        "correct": false,
        "feedback": "Chose \\(6\\) numbers. Counted \\(1\\) as well, since \\(1\\) with index \\(6 = 1\\), but the range starts at \\(2\\), so \\(1\\) is not included.",
        "misconceptionId": "G8-INDEX:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the numbers in a range that are both squares and cubes, as sixth powers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r12-B",
        "description": "Chose \\(35\\) numbers",
        "rootCause": "Square and Cube Roots Confused — Counted the cubes only: from \\(2 × 2 × 2 = 8\\) up to \\(36 × 36 × 36 = 46\\,656\\) there are \\(35\\) cubes, but most of them are not squares.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-INDEX:r12-C",
        "description": "Chose \\(4\\) numbers",
        "rootCause": "Power Worked as Base Times Index — Stopped the list at \\(4\\) with index \\(6 = 4\\,096\\) and missed the larger sixth powers \\(15\\,625\\) and \\(46\\,656\\), which are still below \\(50\\,000\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G8-INDEX:r12-D",
        "description": "Chose \\(6\\) numbers",
        "rootCause": "Power Worked as Base Times Index — Counted \\(1\\) as well, since \\(1\\) with index \\(6 = 1\\), but the range starts at \\(2\\), so \\(1\\) is not included.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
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
  title: "Number Theory — Advanced Core",
  subtitle: "Grade 8 · Level 2 · Advanced Core",
  description: "Square numbers, square roots, cubes and cube roots, numbers in general form, divisibility by reasoning, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
