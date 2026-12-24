// Number Puzzles — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch14-number-puzzles-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch14NumberPuzzlesL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-14-number-puzzles";
const CHAPTER_NAME = "Number Puzzles";
const LEVEL = 2;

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
    "question": "The digit sum of a number is the total of its digits. Gopal's house number is \\(9\\,247\\). What is its digit sum?",
    "options": [
      {
        "text": "digit sum \\(15\\)",
        "correct": false,
        "feedback": "Chose digit sum \\(15\\). Added \\(9 + 2 + 4 = 15\\) and left out the units digit, \\(7\\). All four digits count, so \\(15 + 7 = 22\\).",
        "misconceptionId": "G6-UNITSDIGIT:w1-A"
      },
      {
        "text": "digit sum \\(29\\)",
        "correct": false,
        "feedback": "Chose digit sum \\(29\\). Added the \\(7\\) twice, \\(9 + 2 + 4 + 7 + 7 = 29\\). Each digit is added once, so \\(9 + 2 + 4 + 7 = 22\\).",
        "misconceptionId": "G6-DOUBLE:w1-B"
      },
      {
        "text": "digit sum \\(22\\)",
        "correct": true,
        "feedback": "Correct. Add the four digits: \\(9 + 2 + 4 + 7 = 22\\), so the digit sum is \\(22\\)."
      },
      {
        "text": "digit sum \\(18\\)",
        "correct": false,
        "feedback": "Chose digit sum \\(18\\). Added \\(9 + 2 + 7 = 18\\) and left out the \\(4\\). The \\(4\\) is the tens digit and counts too, so \\(18 + 4 = 22\\).",
        "misconceptionId": "G6-PAIRSUM:w1-D"
      }
    ],
    "retryHint": "Write each digit of the number on its own, then add them one at a time from the left.",
    "backward": "Chapter 1 of this grade covers the digits of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:w1-A",
        "description": "Chose digit sum \\(15\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added \\(9 + 2 + 4 = 15\\) and left out the units digit, \\(7\\).",
        "remediation": "All four digits count, so \\(15 + 7 = 22\\)."
      },
      {
        "misconceptionId": "G6-DOUBLE:w1-B",
        "description": "Chose digit sum \\(29\\)",
        "rootCause": "Number Counted Twice or Left Out — Added the \\(7\\) twice, \\(9 + 2 + 4 + 7 + 7 = 29\\).",
        "remediation": "Each digit is added once, so \\(9 + 2 + 4 + 7 = 22\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:w1-D",
        "description": "Chose digit sum \\(18\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Added \\(9 + 2 + 7 = 18\\) and left out the \\(4\\).",
        "remediation": "The \\(4\\) is the tens digit and counts too, so \\(18 + 4 = 22\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Bela adds two house totals on the sports-day tally. What is the second number? Puzzle: \\(1\\)☐\\(4\\) + ☐\\(47 = 821\\)",
    "options": [
      {
        "text": "\\(647\\)",
        "correct": true,
        "feedback": "Correct. Units: \\(4 + 7 = 11\\), keep \\(1\\). Tens: the box plus \\(4\\) plus the \\(1\\) ten makes \\(12\\), so \\(12 − 4 = 8\\) and \\(8 − 1 = 7\\); keep \\(1\\). Hundreds: the box plus \\(1\\) plus the \\(1\\) ten makes \\(8\\), so \\(8 − 1 = 7\\) and \\(7 − 1 = 6\\), giving \\(647\\)."
      },
      {
        "text": "\\(747\\)",
        "correct": false,
        "feedback": "Chose \\(747\\). Dropped the \\(1\\) hundred carried from the tens column, so \\(1\\) + ☐ = \\(8\\) gave \\(7\\), but \\(1\\) + ☐ + \\(1 = 8\\) gives ☐ = \\(6\\) and the number \\(647\\).",
        "misconceptionId": "G6-FENCEPOST:w2-B"
      },
      {
        "text": "\\(547\\)",
        "correct": false,
        "feedback": "Chose \\(547\\). Took off the carry twice, \\(8 − 1 − 1 − 1 = 5\\), but only one carry reaches the hundreds, so the box is \\(8 − 1 − 1 = 6\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-C"
      },
      {
        "text": "\\(847\\)",
        "correct": false,
        "feedback": "Chose \\(847\\). Copied the hundreds digit \\(8\\) of \\(821\\) into the box, but the hundreds column holds \\(1\\) + the box + \\(1\\), so the box is \\(8 − 1 − 1 = 6\\).",
        "misconceptionId": "G6-FENCEPOST:w2-D"
      }
    ],
    "retryHint": "Work from the units column to the left, and note what each column hands on to the next.",
    "backward": "New in this chapter; no Stage 6 source covers a missing digit in a written sum; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:w2-B",
        "description": "Chose \\(747\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Dropped the \\(1\\) hundred carried from the tens column, so \\(1\\) + ☐ = \\(8\\) gave \\(7\\), but \\(1\\) + ☐ + \\(1 = 8\\) gives ☐ = \\(6\\) and the number \\(647\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w2-C",
        "description": "Chose \\(547\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took off the carry twice, \\(8 − 1 − 1 − 1 = 5\\), but only one carry reaches the hundreds, so the box is \\(8 − 1 − 1 = 6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-FENCEPOST:w2-D",
        "description": "Chose \\(847\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Copied the hundreds digit \\(8\\) of \\(821\\) into the box, but the hundreds column holds \\(1\\) + the box + \\(1\\), so the box is \\(8 − 1 − 1 = 6\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Which of these sums has \\(4\\) as its units digit?",
    "options": [
      {
        "text": "\\(54 + 29\\)",
        "correct": false,
        "feedback": "Chose \\(54 + 29\\). Looked only at the larger number, which ends in \\(4\\), and ignored \\(29\\). Adding the last digits, \\(4 + 9 = 13\\), gives a sum ending in \\(3\\).",
        "misconceptionId": "G6-UNITSDIGIT:w3-A"
      },
      {
        "text": "\\(23 + 18\\)",
        "correct": false,
        "feedback": "Chose \\(23 + 18\\). Multiplied the last digits, \\(3 × 8 = 24\\), instead of adding them. Adding gives \\(3 + 8 = 11\\), so the sum ends in \\(1\\).",
        "misconceptionId": "G6-OPSWAP:w3-B"
      },
      {
        "text": "\\(31 + 17\\)",
        "correct": false,
        "feedback": "Chose \\(31 + 17\\). Added the tens digits, \\(3 + 1 = 4\\), instead of the units digits. The units digits decide the ending: \\(1 + 7 = 8\\), so the sum ends in \\(8\\).",
        "misconceptionId": "G6-UNITSDIGIT:w3-C"
      },
      {
        "text": "\\(28 + 36\\)",
        "correct": true,
        "feedback": "Correct. \\(8 + 6 = 14\\), and \\(14\\) ends in \\(4\\), so \\(28 + 36 = 64\\) ends in \\(4\\)."
      }
    ],
    "retryHint": "Add each pair in full, then check the last digit of each answer.",
    "backward": "Chapter 1 of this grade, place value: the units digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:w3-A",
        "description": "Chose \\(54 + 29\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Looked only at the larger number, which ends in \\(4\\), and ignored \\(29\\).",
        "remediation": "Adding the last digits, \\(4 + 9 = 13\\), gives a sum ending in \\(3\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:w3-B",
        "description": "Chose \\(23 + 18\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the last digits, \\(3 × 8 = 24\\), instead of adding them.",
        "remediation": "Adding gives \\(3 + 8 = 11\\), so the sum ends in \\(1\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:w3-C",
        "description": "Chose \\(31 + 17\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added the tens digits, \\(3 + 1 = 4\\), instead of the units digits.",
        "remediation": "The units digits decide the ending: \\(1 + 7 = 8\\), so the sum ends in \\(8\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "The numbers on the seats in one row are in the list, and each number is one term. How many terms are there? List: \\(12\\), \\(13\\), \\(14\\), \\(15\\), \\(16\\), \\(17\\), \\(18\\)",
    "options": [
      {
        "text": "\\(6\\) terms",
        "correct": false,
        "feedback": "Chose \\(6\\) terms. You subtracted \\(18 − 12 = 6\\), which counts the gaps between the seats, not the seats. Count the seat numbers themselves: \\(12\\), \\(13\\), \\(14\\), \\(15\\), \\(16\\), \\(17\\), \\(18\\) is \\(7\\) terms.",
        "misconceptionId": "G6-FENCEPOST:w4-A"
      },
      {
        "text": "\\(7\\) terms",
        "correct": true,
        "feedback": "Correct. Counting the numbers one at a time gives \\(12\\), \\(13\\), \\(14\\), \\(15\\), \\(16\\), \\(17\\), \\(18\\), which is \\(7\\) terms."
      },
      {
        "text": "\\(30\\) terms",
        "correct": false,
        "feedback": "Chose \\(30\\) terms. You added the first and last numbers, \\(12 + 18 = 30\\), and a sum is not a count. Count the numbers in the list one at a time: \\(7\\) terms.",
        "misconceptionId": "G6-FENCEPOST:w4-C"
      },
      {
        "text": "\\(8\\) terms",
        "correct": false,
        "feedback": "Chose \\(8\\) terms. You added \\(1\\) at each end, \\(6 + 1 + 1 = 8\\), and counted the two end seats twice. Counting one at a time gives \\(7\\) terms.",
        "misconceptionId": "G6-FENCEPOST:w4-D"
      }
    ],
    "retryHint": "Tick each number in the list once as you count, and do not tick any number twice.",
    "backward": "Chapter 1 of this grade, whole numbers in order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:w4-A",
        "description": "Chose \\(6\\) terms",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You subtracted \\(18 − 12 = 6\\), which counts the gaps between the seats, not the seats.",
        "remediation": "Count the seat numbers themselves: \\(12\\), \\(13\\), \\(14\\), \\(15\\), \\(16\\), \\(17\\), \\(18\\) is \\(7\\) terms."
      },
      {
        "misconceptionId": "G6-FENCEPOST:w4-C",
        "description": "Chose \\(30\\) terms",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You added the first and last numbers, \\(12 + 18 = 30\\), and a sum is not a count.",
        "remediation": "Count the numbers in the list one at a time: \\(7\\) terms."
      },
      {
        "misconceptionId": "G6-FENCEPOST:w4-D",
        "description": "Chose \\(8\\) terms",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You added \\(1\\) at each end, \\(6 + 1 + 1 = 8\\), and counted the two end seats twice.",
        "remediation": "Counting one at a time gives \\(7\\) terms."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Yamini sets out \\(50\\) tiles in equal rows, so each row length is a factor of \\(50\\). How many factors does \\(50\\) have?",
    "options": [
      {
        "text": "\\(4\\) factors",
        "correct": false,
        "feedback": "Chose \\(4\\) factors. Left out \\(1\\) and \\(50\\) from the list \\(1\\), \\(2\\), \\(5\\), \\(10\\), \\(25\\), \\(50\\), so \\(6 − 2 = 4\\), but both divide \\(50\\), so there are \\(6\\).",
        "misconceptionId": "G6-DIVCOUNT:w5-A"
      },
      {
        "text": "\\(5\\) factors",
        "correct": false,
        "feedback": "Chose \\(5\\) factors. Left out \\(50\\) itself, counting only \\(1\\), \\(2\\), \\(5\\), \\(10\\) and \\(25\\), but \\(50\\) divides itself, so \\(5 + 1 = 6\\).",
        "misconceptionId": "G6-DIVCOUNT:w5-B"
      },
      {
        "text": "\\(3\\) factors",
        "correct": false,
        "feedback": "Chose \\(3\\) factors. Counted the pairs \\(1 × 50\\), \\(2 × 25\\) and \\(5 × 10\\) as \\(3\\), but each pair holds two factors, so \\(3 × 2 = 6\\).",
        "misconceptionId": "G6-DIVCOUNT:w5-C"
      },
      {
        "text": "\\(6\\) factors",
        "correct": true,
        "feedback": "Correct. The factors in order are \\(1\\), \\(2\\), \\(5\\), \\(10\\), \\(25\\), \\(50\\), which is \\(6\\) factors."
      }
    ],
    "retryHint": "List the numbers that divide \\(50\\) with nothing left over, starting from \\(1\\) and going up.",
    "backward": "Chapter 3 of this grade, listing factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:w5-A",
        "description": "Chose \\(4\\) factors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Left out \\(1\\) and \\(50\\) from the list \\(1\\), \\(2\\), \\(5\\), \\(10\\), \\(25\\), \\(50\\), so \\(6 − 2 = 4\\), but both divide \\(50\\), so there are \\(6\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:w5-B",
        "description": "Chose \\(5\\) factors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Left out \\(50\\) itself, counting only \\(1\\), \\(2\\), \\(5\\), \\(10\\) and \\(25\\), but \\(50\\) divides itself, so \\(5 + 1 = 6\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:w5-C",
        "description": "Chose \\(3\\) factors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Counted the pairs \\(1 × 50\\), \\(2 × 25\\) and \\(5 × 10\\) as \\(3\\), but each pair holds two factors, so \\(3 × 2 = 6\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Sameer adds the book numbers \\(1\\) to \\(11\\) on a library shelf and divides the total by \\(9\\). What does the division leave?",
    "options": [
      {
        "text": "leaves remainder \\(6\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(6\\). Used \\(132\\) as the total and forgot to halve it, so \\(9 × 14 = 126\\) and \\(132 − 126 = 6\\). The real total is \\(66\\).",
        "misconceptionId": "G6-PAIRSUM:w6-A"
      },
      {
        "text": "leaves remainder \\(1\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(1\\). Added only \\(1\\) to \\(10\\), which gives \\(55\\), and left out the \\(11\\). Then \\(9 × 6 = 54\\) and \\(55 − 54 = 1\\), but the total of all eleven numbers is \\(66\\).",
        "misconceptionId": "G6-INCOMPLETE:w6-B"
      },
      {
        "text": "leaves remainder \\(3\\)",
        "correct": true,
        "feedback": "Correct. The numbers \\(1\\) to \\(11\\) add to \\(66\\), because \\(11 × 12 = 132\\) and \\(132 ÷ 2 = 66\\). Then \\(9 × 7 = 63\\) and \\(66 − 63 = 3\\)."
      },
      {
        "text": "leaves remainder \\(2\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(2\\). Divided only the last number, \\(11\\), by \\(9\\), so \\(11 − 9 = 2\\). The whole total must be divided, not one number, and the total is \\(66\\).",
        "misconceptionId": "G6-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Find the total of the numbers first, then see how many nines fit into it and what is left over.",
    "backward": "New in this chapter; no Stage 6 source covers adding the numbers from \\(1\\) to \\(n\\) by doubling the sum and halving; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRSUM:w6-A",
        "description": "Chose leaves remainder \\(6\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Used \\(132\\) as the total and forgot to halve it, so \\(9 × 14 = 126\\) and \\(132 − 126 = 6\\).",
        "remediation": "The real total is \\(66\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-B",
        "description": "Chose leaves remainder \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only \\(1\\) to \\(10\\), which gives \\(55\\), and left out the \\(11\\).",
        "remediation": "Then \\(9 × 6 = 54\\) and \\(55 − 54 = 1\\), but the total of all eleven numbers is \\(66\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-D",
        "description": "Chose leaves remainder \\(2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the last number, \\(11\\), by \\(9\\), so \\(11 − 9 = 2\\).",
        "remediation": "The whole total must be divided, not one number, and the total is \\(66\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Pooja lists the numbers that are \\(2\\) more than a multiple of \\(5\\), and the first four are on her list. What is the sixth number? List: \\(2\\), \\(7\\), \\(12\\), \\(17\\)",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": true,
        "feedback": "Correct. The list goes up by \\(5\\) each time: \\(17 + 5 = 22\\), then \\(22 + 5 = 27\\), so the sixth number is \\(27\\)."
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Stopped at the fifth number on the list. The sixth is \\(5\\) more than the fifth: \\(22 + 5 = 27\\).",
        "misconceptionId": "G6-OTHER:w7-B"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Picked the sixth multiple of \\(5\\) itself. But every number on the list is \\(2\\) more than a multiple of \\(5\\), and \\(30\\) is a multiple of \\(5\\).",
        "misconceptionId": "G6-DIVCOUNT:w7-C"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Counted one number too far and gave the seventh number: \\(27 + 5 = 32\\).",
        "misconceptionId": "G6-COUNT:w7-D"
      }
    ],
    "retryHint": "Write the next numbers one at a time and count them off from the start.",
    "backward": "Chapter 13 of this grade, writing a list in a fixed order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w7-B",
        "description": "Chose \\(22\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Stopped at the fifth number on the list.",
        "remediation": "The sixth is \\(5\\) more than the fifth: \\(22 + 5 = 27\\)."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:w7-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Picked the sixth multiple of \\(5\\) itself.",
        "remediation": "But every number on the list is \\(2\\) more than a multiple of \\(5\\), and \\(30\\) is a multiple of \\(5\\)."
      },
      {
        "misconceptionId": "G6-COUNT:w7-D",
        "description": "Chose \\(32\\)",
        "rootCause": "Counting Off-By-One — Counted one number too far and gave the seventh number: \\(27 + 5 = 32\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Mohan adds the numbers on \\(5\\) cards in a row: \\(8\\), \\(9\\), \\(10\\), \\(11\\) and \\(12\\). What is the total?",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). You multiplied the number of cards by the smallest number, \\(5 × 8 = 40\\). The cards go up to \\(12\\), so the total is more than that: \\(8 + 9 + 10 + 11 + 12 = 50\\).",
        "misconceptionId": "G6-FENCEPOST:w8-A"
      },
      {
        "text": "\\(50\\)",
        "correct": true,
        "feedback": "Correct. Adding in order, \\(8 + 9 = 17\\), \\(17 + 10 = 27\\), \\(27 + 11 = 38\\) and \\(38 + 12 = 50\\)."
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). You multiplied the number of cards by the largest number, \\(5 × 12 = 60\\). The cards start at \\(8\\), so the total is less than that: \\(8 + 9 + 10 + 11 + 12 = 50\\).",
        "misconceptionId": "G6-FENCEPOST:w8-C"
      },
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). You added \\(8 + 9 + 10 + 11 = 38\\) and left out the last card, \\(12\\). All \\(5\\) cards count, so \\(38 + 12 = 50\\).",
        "misconceptionId": "G6-FENCEPOST:w8-D"
      }
    ],
    "retryHint": "Add the cards in order, two numbers at a time, and write down each running total.",
    "backward": "Chapter 1 of this grade, adding whole numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:w8-A",
        "description": "Chose \\(40\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You multiplied the number of cards by the smallest number, \\(5 × 8 = 40\\).",
        "remediation": "The cards go up to \\(12\\), so the total is more than that: \\(8 + 9 + 10 + 11 + 12 = 50\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:w8-C",
        "description": "Chose \\(60\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You multiplied the number of cards by the largest number, \\(5 × 12 = 60\\).",
        "remediation": "The cards start at \\(8\\), so the total is less than that: \\(8 + 9 + 10 + 11 + 12 = 50\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:w8-D",
        "description": "Chose \\(38\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You added \\(8 + 9 + 10 + 11 = 38\\) and left out the last card, \\(12\\).",
        "remediation": "All \\(5\\) cards count, so \\(38 + 12 = 50\\)."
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
    "question": "Asha has the digit cards \\(6\\), \\(2\\), \\(9\\), \\(5\\). She makes a \\(4\\)-digit multiple of \\(5\\), using each card once. What is the largest number she can make?",
    "options": [
      {
        "text": "\\(6\\,295\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,295\\). Moved the \\(5\\) to the end but kept the other cards in the order given, \\(6\\), \\(2\\), \\(9\\). Placing them \\(9\\), \\(6\\), \\(2\\) gives the larger number \\(9\\,625\\).",
        "misconceptionId": "G6-COMPARE:d1-A"
      },
      {
        "text": "\\(9\\,652\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,652\\). Sorted all four cards from the largest, \\(9\\), \\(6\\), \\(5\\), \\(2\\), and ignored the condition. That number ends in \\(2\\), so it is not a multiple of \\(5\\). Ending in \\(5\\) gives \\(9\\,625\\).",
        "misconceptionId": "G6-INCOMPLETE:d1-B"
      },
      {
        "text": "\\(9\\,625\\)",
        "correct": true,
        "feedback": "Correct. A multiple of \\(5\\) here must end in \\(5\\), since there is no \\(0\\) card. Put \\(5\\) last and the other cards from the largest, \\(9\\), \\(6\\), \\(2\\), so the number is \\(9\\,625\\)."
      },
      {
        "text": "\\(9\\,265\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,265\\). Put the \\(5\\) last and the \\(9\\) first, but then wrote the middle cards as \\(2\\), \\(6\\). The larger card \\(6\\) belongs before \\(2\\), so the number is \\(9\\,625\\).",
        "misconceptionId": "G6-COMPARE:d1-D"
      }
    ],
    "backward": "Chapter 3 of this grade covers the divisibility test for \\(5\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d1-A",
        "description": "Chose \\(6\\,295\\)",
        "rootCause": "Values Not Actually Compared — Moved the \\(5\\) to the end but kept the other cards in the order given, \\(6\\), \\(2\\), \\(9\\).",
        "remediation": "Placing them \\(9\\), \\(6\\), \\(2\\) gives the larger number \\(9\\,625\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d1-B",
        "description": "Chose \\(9\\,652\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Sorted all four cards from the largest, \\(9\\), \\(6\\), \\(5\\), \\(2\\), and ignored the condition.",
        "remediation": "That number ends in \\(2\\), so it is not a multiple of \\(5\\). Ending in \\(5\\) gives \\(9\\,625\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d1-D",
        "description": "Chose \\(9\\,265\\)",
        "rootCause": "Values Not Actually Compared — Put the \\(5\\) last and the \\(9\\) first, but then wrote the middle cards as \\(2\\), \\(6\\).",
        "remediation": "The larger card \\(6\\) belongs before \\(2\\), so the number is \\(9\\,625\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Charu's trip log adds the kilometres of two journeys, and two digits have faded. What is the second number? Puzzle: \\(377 + 3\\)☐\\(4\\) = ☐\\(31\\)",
    "options": [
      {
        "text": "\\(364\\)",
        "correct": false,
        "feedback": "Chose \\(364\\). Dropped the \\(1\\) ten from \\(7 + 4 = 11\\), so \\(7\\) + ☐ = \\(13\\) gave ☐ = \\(6\\), but the tens column is \\(7\\) + ☐ + \\(1 = 13\\), so ☐ = \\(5\\).",
        "misconceptionId": "G6-FENCEPOST:d2-A"
      },
      {
        "text": "\\(354\\)",
        "correct": true,
        "feedback": "Correct. Units: \\(7 + 4 = 11\\), write \\(1\\), keep \\(1\\). Tens: \\(7\\) + ☐ + \\(1 = 13\\), so ☐ = \\(13 − 7 − 1 = 5\\), and the number is \\(354\\). Check: \\(377 + 354 = 731\\)."
      },
      {
        "text": "\\(374\\)",
        "correct": false,
        "feedback": "Chose \\(374\\). Added the carry to the wrong side, \\(13 + 1 = 14\\) and \\(14 − 7 = 7\\), but the carry belongs with \\(7\\) + ☐, so ☐ = \\(13 − 7 − 1 = 5\\).",
        "misconceptionId": "G6-FENCEPOST:d2-C"
      },
      {
        "text": "\\(334\\)",
        "correct": false,
        "feedback": "Chose \\(334\\). Copied the tens digit \\(3\\) of \\(731\\) into the box, but the tens column holds \\(7\\) + ☐ + \\(1\\), which is \\(13\\), so ☐ = \\(5\\).",
        "misconceptionId": "G6-UNITSDIGIT:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers reading a carry back out of a written sum; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:d2-A",
        "description": "Chose \\(364\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Dropped the \\(1\\) ten from \\(7 + 4 = 11\\), so \\(7\\) + ☐ = \\(13\\) gave ☐ = \\(6\\), but the tens column is \\(7\\) + ☐ + \\(1 = 13\\), so ☐ = \\(5\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d2-C",
        "description": "Chose \\(374\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the carry to the wrong side, \\(13 + 1 = 14\\) and \\(14 − 7 = 7\\), but the carry belongs with \\(7\\) + ☐, so ☐ = \\(13 − 7 − 1 = 5\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d2-D",
        "description": "Chose \\(334\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Copied the tens digit \\(3\\) of \\(731\\) into the box, but the tens column holds \\(7\\) + ☐ + \\(1\\), which is \\(13\\), so ☐ = \\(5\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Find the units digit of \\(23 × 48 × 19\\).",
    "options": [
      {
        "text": "units digit \\(4\\)",
        "correct": false,
        "feedback": "Chose units digit \\(4\\). Stopped after the first two numbers: \\(3 × 8 = 24\\) has units digit \\(4\\), but \\(19\\) still has to be multiplied in: \\(4 × 9 = 36\\), units digit \\(6\\).",
        "misconceptionId": "G6-UNITSDIGIT:d3-A"
      },
      {
        "text": "units digit \\(8\\)",
        "correct": false,
        "feedback": "Chose units digit \\(8\\). Multiplied the tens digits instead of the units digits, \\(2 × 4 = 8\\) and \\(8 × 1 = 8\\). The units digits decide the answer: \\(3 × 8 = 24\\), then \\(4 × 9 = 36\\), units digit \\(6\\).",
        "misconceptionId": "G6-UNITSDIGIT:d3-B"
      },
      {
        "text": "units digit \\(0\\)",
        "correct": false,
        "feedback": "Chose units digit \\(0\\). Added the units digits, \\(3 + 8 + 9 = 20\\), instead of multiplying them. Multiplying gives \\(3 × 8 = 24\\), then \\(4 × 9 = 36\\).",
        "misconceptionId": "G6-OPSWAP:d3-C"
      },
      {
        "text": "units digit \\(6\\)",
        "correct": true,
        "feedback": "Correct. Only the units digits matter: \\(3 × 8 = 24\\), units digit \\(4\\), then \\(4 × 9 = 36\\), units digit \\(6\\)."
      }
    ],
    "backward": "Chapter 1 of this grade, place value: the units digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d3-A",
        "description": "Chose units digit \\(4\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Stopped after the first two numbers: \\(3 × 8 = 24\\) has units digit \\(4\\), but \\(19\\) still has to be multiplied in: \\(4 × 9 = 36\\), units digit \\(6\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d3-B",
        "description": "Chose units digit \\(8\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Multiplied the tens digits instead of the units digits, \\(2 × 4 = 8\\) and \\(8 × 1 = 8\\).",
        "remediation": "The units digits decide the answer: \\(3 × 8 = 24\\), then \\(4 × 9 = 36\\), units digit \\(6\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d3-C",
        "description": "Chose units digit \\(0\\)",
        "rootCause": "Wrong Operation Substituted — Added the units digits, \\(3 + 8 + 9 = 20\\), instead of multiplying them.",
        "remediation": "Multiplying gives \\(3 × 8 = 24\\), then \\(4 × 9 = 36\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "What is the sum of the whole numbers from \\(16\\) to \\(41\\)?",
    "options": [
      {
        "text": "\\(741\\)",
        "correct": true,
        "feedback": "Correct. The count is \\(41 − 16 + 1 = 26\\) numbers, so \\(26 ÷ 2 = 13\\) pairs. Each pair is \\(16 + 41 = 57\\), and \\(13 × 57 = 741\\)."
      },
      {
        "text": "\\(656\\)",
        "correct": false,
        "feedback": "Chose \\(656\\). You multiplied the first number by the last, \\(16 × 41 = 656\\), and that is not the sum of the numbers between them. Pair them instead: \\(16 + 41 = 57\\), and \\(13\\) pairs give \\(13 × 57 = 741\\).",
        "misconceptionId": "G6-ORDER:d4-B"
      },
      {
        "text": "\\(1\\,482\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,482\\). You counted \\(41 − 16 + 1 = 26\\) numbers and made \\(26\\) pairs of \\(16 + 41 = 57\\), so \\(26 × 57 = 1\\,482\\). A pair uses two numbers, so there are \\(26 ÷ 2 = 13\\) pairs, and \\(13 × 57 = 741\\).",
        "misconceptionId": "G6-FENCEPOST:d4-C"
      },
      {
        "text": "\\(684\\)",
        "correct": false,
        "feedback": "Chose \\(684\\). You counted \\(41 − 16 = 25\\) numbers, made \\(12\\) whole pairs and ignored the leftover number, and \\(12 × 57 = 684\\). The count is \\(41 − 16 + 1 = 26\\), which gives \\(13\\) pairs, and \\(13 × 57 = 741\\).",
        "misconceptionId": "G6-PAIRSUM:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pairing the first with the last; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDER:d4-B",
        "description": "Chose \\(656\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — You multiplied the first number by the last, \\(16 × 41 = 656\\), and that is not the sum of the numbers between them.",
        "remediation": "Pair them instead: \\(16 + 41 = 57\\), and \\(13\\) pairs give \\(13 × 57 = 741\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d4-C",
        "description": "Chose \\(1\\,482\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You counted \\(41 − 16 + 1 = 26\\) numbers and made \\(26\\) pairs of \\(16 + 41 = 57\\), so \\(26 × 57 = 1\\,482\\).",
        "remediation": "A pair uses two numbers, so there are \\(26 ÷ 2 = 13\\) pairs, and \\(13 × 57 = 741\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d4-D",
        "description": "Chose \\(684\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You counted \\(41 − 16 = 25\\) numbers, made \\(12\\) whole pairs and ignored the leftover number, and \\(12 × 57 = 684\\).",
        "remediation": "The count is \\(41 − 16 + 1 = 26\\), which gives \\(13\\) pairs, and \\(13 × 57 = 741\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "How many divisors does \\(72\\) have?",
    "options": [
      {
        "text": "\\(11\\) divisors",
        "correct": false,
        "feedback": "Chose \\(11\\) divisors. Left out \\(72\\) itself from the full list, \\(12 − 1 = 11\\), but \\(72\\) divides itself, so the count is \\(12\\).",
        "misconceptionId": "G6-DIVCOUNT:d5-A"
      },
      {
        "text": "\\(5\\) divisors",
        "correct": false,
        "feedback": "Chose \\(5\\) divisors. Added the exponents of \\(2^{3} × 3^{2}\\), \\(3 + 2 = 5\\), instead of adding \\(1\\) to each exponent and multiplying, \\(4 × 3 = 12\\).",
        "misconceptionId": "G6-OPSWAP:d5-B"
      },
      {
        "text": "\\(12\\) divisors",
        "correct": true,
        "feedback": "Correct. \\(72 = 2^{3} × 3^{2}\\). Adding \\(1\\) to each exponent gives \\(3 + 1 = 4\\) and \\(2 + 1 = 3\\), and \\(4 × 3 = 12\\) divisors. The pairs \\(1 × 72\\), \\(2 × 36\\), \\(3 × 24\\), \\(4 × 18\\), \\(6 × 12\\) and \\(8 × 9\\) agree, since \\(6 × 2 = 12\\)."
      },
      {
        "text": "\\(6\\) divisors",
        "correct": false,
        "feedback": "Chose \\(6\\) divisors. Multiplied the exponents, \\(3 × 2 = 6\\), without adding \\(1\\) to each first, but \\(3 + 1 = 4\\) and \\(2 + 1 = 3\\) give \\(4 × 3 = 12\\).",
        "misconceptionId": "G6-CYCLE:d5-D"
      }
    ],
    "backward": "Chapter 3 of this grade, prime factorisation and powers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:d5-A",
        "description": "Chose \\(11\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Left out \\(72\\) itself from the full list, \\(12 − 1 = 11\\), but \\(72\\) divides itself, so the count is \\(12\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-OPSWAP:d5-B",
        "description": "Chose \\(5\\) divisors",
        "rootCause": "Wrong Operation Substituted — Added the exponents of \\(2^{3} × 3^{2}\\), \\(3 + 2 = 5\\), instead of adding \\(1\\) to each exponent and multiplying, \\(4 × 3 = 12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-CYCLE:d5-D",
        "description": "Chose \\(6\\) divisors",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Multiplied the exponents, \\(3 × 2 = 6\\), without adding \\(1\\) to each first, but \\(3 + 1 = 4\\) and \\(2 + 1 = 3\\) give \\(4 × 3 = 12\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Arjun multiplies \\(54\\) by the smallest whole number that makes a square. How many divisors does the square have?",
    "options": [
      {
        "text": "The square has \\(8\\) divisors.",
        "correct": false,
        "feedback": "Chose The square has \\(8\\) divisors. Counted the divisors of \\(54\\) itself, which are \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(9\\), \\(18\\), \\(27\\), \\(54\\), before multiplying. The question asks about the square \\(324\\), which has \\(15\\).",
        "misconceptionId": "G6-DIVCOUNT:d6-A"
      },
      {
        "text": "The square has \\(14\\) divisors.",
        "correct": false,
        "feedback": "Chose The square has \\(14\\) divisors. Listed the \\(7\\) pairs, \\(7 × 2 = 14\\), and forgot the divisor \\(18\\), because \\(18 × 18 = 324\\) so it pairs with itself. A square has one extra divisor, so the count is \\(15\\).",
        "misconceptionId": "G6-DIVCOUNT:d6-B"
      },
      {
        "text": "The square has \\(12\\) divisors.",
        "correct": false,
        "feedback": "Chose The square has \\(12\\) divisors. Wrote \\(324 = 2 × 2 × 3 × 3 × 3 × 3\\) but counted the 3s as only three of them, so \\(3 × 4 = 12\\). There are four 3s, so the count is \\(3 × 5 = 15\\).",
        "misconceptionId": "G6-COUNT:d6-C"
      },
      {
        "text": "The square has \\(15\\) divisors.",
        "correct": true,
        "feedback": "Correct. \\(54 = 2 × 3 × 3 × 3\\), so the smallest multiplier is \\(2 × 3 = 6\\) and the square is \\(54 × 6 = 324\\). Its divisors in pairs are \\(1\\) and \\(324\\), \\(2\\) and \\(162\\), \\(3\\) and \\(108\\), \\(4\\) and \\(81\\), \\(6\\) and \\(54\\), \\(9\\) and \\(36\\), \\(12\\) and \\(27\\), which is \\(14\\) divisors, plus \\(18\\), which pairs with itself, so \\(15\\)."
      }
    ],
    "backward": "Chapter 3 of this grade, prime factorisation and listing factors in pairs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:d6-A",
        "description": "Chose The square has \\(8\\) divisors.",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Counted the divisors of \\(54\\) itself, which are \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(9\\), \\(18\\), \\(27\\), \\(54\\), before multiplying.",
        "remediation": "The question asks about the square \\(324\\), which has \\(15\\)."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:d6-B",
        "description": "Chose The square has \\(14\\) divisors.",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Listed the \\(7\\) pairs, \\(7 × 2 = 14\\), and forgot the divisor \\(18\\), because \\(18 × 18 = 324\\) so it pairs with itself.",
        "remediation": "A square has one extra divisor, so the count is \\(15\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d6-C",
        "description": "Chose The square has \\(12\\) divisors.",
        "rootCause": "Counting Off-By-One — Wrote \\(324 = 2 × 2 × 3 × 3 × 3 × 3\\) but counted the 3s as only three of them, so \\(3 × 4 = 12\\).",
        "remediation": "There are four 3s, so the count is \\(3 × 5 = 15\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "Chetan's locker code is a \\(2\\)-digit number. It is \\(27\\) more than its reversal, and its digits add to \\(9\\). Which code is it?",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": true,
        "feedback": "Correct. Try the codes whose digits add to \\(9\\) with the tens digit larger. For \\(63\\), the reversal is \\(36\\) and \\(63 − 36 = 27\\). For \\(72\\) the difference is \\(72 − 27 = 45\\). So the code is \\(63\\)."
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Matched only the clue that the digits add to \\(9\\), \\(7 + 2 = 9\\). But \\(72 − 27 = 45\\), not \\(27\\), so the difference clue fails. The code is \\(63\\).",
        "misconceptionId": "G6-INCOMPLETE:d7-B"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Subtracted the other way round: \\(36\\) is \\(27\\) less than its reversal \\(63\\), since \\(63 − 36 = 27\\). The code must be the larger one, so it is \\(63\\).",
        "misconceptionId": "G6-REVERSAL:d7-C"
      },
      {
        "text": "\\(74\\)",
        "correct": false,
        "feedback": "Chose \\(74\\). Matched only the difference clue, \\(74 − 47 = 27\\). But \\(7 + 4 = 11\\), not \\(9\\), so the digit clue fails. The code is \\(63\\).",
        "misconceptionId": "G6-INCOMPLETE:d7-D"
      }
    ],
    "backward": "Chapter 1 of this grade covers the tens and units digits of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d7-B",
        "description": "Chose \\(72\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched only the clue that the digits add to \\(9\\), \\(7 + 2 = 9\\).",
        "remediation": "But \\(72 − 27 = 45\\), not \\(27\\), so the difference clue fails. The code is \\(63\\)."
      },
      {
        "misconceptionId": "G6-REVERSAL:d7-C",
        "description": "Chose \\(36\\)",
        "rootCause": "Number and Its Reversal Mixed Up — Subtracted the other way round: \\(36\\) is \\(27\\) less than its reversal \\(63\\), since \\(63 − 36 = 27\\).",
        "remediation": "The code must be the larger one, so it is \\(63\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d7-D",
        "description": "Chose \\(74\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched only the difference clue, \\(74 − 47 = 27\\).",
        "remediation": "But \\(7 + 4 = 11\\), not \\(9\\), so the digit clue fails. The code is \\(63\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "A packing slip multiplies the pieces in a bundle by \\(8\\) bundles, and two digits have faded. What is the product? Puzzle: ☐\\(60 × 8 = 5\\),☐\\(80\\)",
    "options": [
      {
        "text": "\\(5\\,480\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,480\\). Wrote the carry \\(4\\) from \\(8 × 6 = 48\\) into the product box, but the carry only goes into the next column; the box is the hundreds digit \\(2\\) of \\(5\\,280\\).",
        "misconceptionId": "G6-INCOMPLETE:d8-A"
      },
      {
        "text": "\\(5\\,280\\)",
        "correct": true,
        "feedback": "Correct. Tens: \\(8 × 6 = 48\\), write \\(8\\) and carry \\(4\\). Hundreds: \\(8\\) × ☐ + \\(4\\) ends in \\(2\\) and gives \\(5\\) thousands, so ☐ = \\(6\\), since \\(8 × 6 + 4 = 52\\). The product is \\(660 × 8 = 5\\,280\\)."
      },
      {
        "text": "\\(5\\,180\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,180\\). Found the factor digit \\(1\\) first, since \\(8 × 1 + 4 = 12\\) ends in \\(2\\), and copied it into the product box, but \\(8 × 1 + 4 = 12\\) gives no thousands digit \\(5\\); the factor digit is \\(6\\) and the product box is \\(2\\).",
        "misconceptionId": "G6-UNITSDIGIT:d8-C"
      },
      {
        "text": "\\(5\\,580\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,580\\). Copied the thousands digit \\(5\\) of \\(8 × 6 + 4 = 52\\) into the product box, but the \\(5\\) is already printed as the thousands digit; the box is the hundreds digit \\(2\\).",
        "misconceptionId": "G6-OTHER:d8-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers reading a carry back out of a written product; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d8-A",
        "description": "Chose \\(5\\,480\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the carry \\(4\\) from \\(8 × 6 = 48\\) into the product box, but the carry only goes into the next column; the box is the hundreds digit \\(2\\) of \\(5\\,280\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d8-C",
        "description": "Chose \\(5\\,180\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Found the factor digit \\(1\\) first, since \\(8 × 1 + 4 = 12\\) ends in \\(2\\), and copied it into the product box, but \\(8 × 1 + 4 = 12\\) gives no thousands digit \\(5\\); the factor digit is \\(6\\) and the product box is \\(2\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-OTHER:d8-D",
        "description": "Chose \\(5\\,580\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Copied the thousands digit \\(5\\) of \\(8 × 6 + 4 = 52\\) into the product box, but the \\(5\\) is already printed as the thousands digit; the box is the hundreds digit \\(2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "What is the units digit of \\(8^{1}^{8}\\)?",
    "options": [
      {
        "text": "units digit \\(4\\)",
        "correct": true,
        "feedback": "Correct. The units digits of \\(8^{1}\\), \\(8^{2}\\), \\(8^{3}\\), \\(8^{4}\\) are \\(8\\), \\(4\\), \\(2\\), \\(6\\), and then they repeat. \\(18 ÷ 4\\) leaves remainder \\(2\\), so \\(8^{1}^{8}\\) has the second digit, units digit \\(4\\)."
      },
      {
        "text": "units digit \\(8\\)",
        "correct": false,
        "feedback": "Chose units digit \\(8\\). Gave the units digit of the base, \\(8\\), and ignored the exponent. \\(18 ÷ 4\\) leaves remainder \\(2\\), so the second digit of the cycle, \\(4\\), is needed.",
        "misconceptionId": "G6-CYCLE:d9-B"
      },
      {
        "text": "units digit \\(2\\)",
        "correct": false,
        "feedback": "Chose units digit \\(2\\). Counted the cycle from \\(0\\), so remainder \\(2\\) pointed to the third digit, \\(2\\). The cycle \\(8\\), \\(4\\), \\(2\\), \\(6\\) is counted from \\(1\\), so remainder \\(2\\) is the second digit, \\(4\\).",
        "misconceptionId": "G6-CYCLE:d9-C"
      },
      {
        "text": "units digit \\(6\\)",
        "correct": false,
        "feedback": "Chose units digit \\(6\\). Used only the last digit of the exponent, reading \\(8^{1}^{8}\\) as \\(8^{8}\\). For \\(8 ÷ 4\\) the remainder is \\(0\\), the last digit, \\(6\\), but the whole exponent \\(18\\) leaves remainder \\(2\\).",
        "misconceptionId": "G6-CYCLE:d9-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers units-digit cycles; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:d9-B",
        "description": "Chose units digit \\(8\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Gave the units digit of the base, \\(8\\), and ignored the exponent.",
        "remediation": "\\(18 ÷ 4\\) leaves remainder \\(2\\), so the second digit of the cycle, \\(4\\), is needed."
      },
      {
        "misconceptionId": "G6-CYCLE:d9-C",
        "description": "Chose units digit \\(2\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Counted the cycle from \\(0\\), so remainder \\(2\\) pointed to the third digit, \\(2\\).",
        "remediation": "The cycle \\(8\\), \\(4\\), \\(2\\), \\(6\\) is counted from \\(1\\), so remainder \\(2\\) is the second digit, \\(4\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:d9-D",
        "description": "Chose units digit \\(6\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Used only the last digit of the exponent, reading \\(8^{1}^{8}\\) as \\(8^{8}\\).",
        "remediation": "For \\(8 ÷ 4\\) the remainder is \\(0\\), the last digit, \\(6\\), but the whole exponent \\(18\\) leaves remainder \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Neha puts \\(9\\) and \\(4\\) into the rule, in that order, and then puts the same two numbers in the other order. How much greater is her first answer than her second? Rule: a ◆ \\(b = a × a − b\\)",
    "options": [
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). You took the two values to be equal, as a sum or a product would be if its two numbers were swapped. The rule squares the first number only, so \\(9\\) ◆ \\(4 = 81 − 4 = 77\\) and \\(4\\) ◆ \\(9 = 16 − 9 = 7\\), and \\(77 − 7 = 70\\).",
        "misconceptionId": "G6-SWAP:d10-A"
      },
      {
        "text": "\\(70\\)",
        "correct": true,
        "feedback": "Correct. First \\(9 × 9 = 81\\) and \\(81 − 4 = 77\\). Then \\(4 × 4 = 16\\) and \\(16 − 9 = 7\\). So \\(77 − 7 = 70\\)."
      },
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). You squared the leading number of each order but left out the take-away of b, so you compared \\(9 × 9 = 81\\) with \\(4 × 4 = 16\\) and gave \\(81 − 16 = 65\\). Each value also takes b away, so \\(77 − 7 = 70\\).",
        "misconceptionId": "G6-DEFOP:d10-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). You read \\(a × a\\) as \\(a × b\\), so you worked out \\(9 × 4 − 4 = 32\\) and \\(4 × 9 − 9 = 27\\), and \\(32 − 27 = 5\\). The rule multiplies the first number by itself, so \\(81 − 4 = 77\\) and \\(16 − 9 = 7\\).",
        "misconceptionId": "G6-DEFOP:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers comparing two values of a defined operation; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d10-A",
        "description": "Chose \\(0\\)",
        "rootCause": "Values Swapped (Order Confused) — You took the two values to be equal, as a sum or a product would be if its two numbers were swapped.",
        "remediation": "The rule squares the first number only, so \\(9\\) ◆ \\(4 = 81 − 4 = 77\\) and \\(4\\) ◆ \\(9 = 16 − 9 = 7\\), and \\(77 − 7 = 70\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:d10-C",
        "description": "Chose \\(65\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You squared the leading number of each order but left out the take-away of b, so you compared \\(9 × 9 = 81\\) with \\(4 × 4 = 16\\) and gave \\(81 − 16 = 65\\).",
        "remediation": "Each value also takes b away, so \\(77 − 7 = 70\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:d10-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You read \\(a × a\\) as \\(a × b\\), so you worked out \\(9 × 4 − 4 = 32\\) and \\(4 × 9 − 9 = 27\\), and \\(32 − 27 = 5\\).",
        "remediation": "The rule multiplies the first number by itself, so \\(81 − 4 = 77\\) and \\(16 − 9 = 7\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Qasim packs \\(182\\) red notebooks and \\(130\\) blue notebooks into packets of equal size, with no notebook left over and no packet holding both colours. What is the greatest number of notebooks in a packet?",
    "options": [
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). Stopped one step early, giving the first remainder \\(52\\) and skipping the last nonzero remainder, but \\(130 ÷ 52 = 2\\) remainder \\(26\\) and \\(52 ÷ 26 = 2\\) remainder \\(0\\) show the greatest size is \\(26\\).",
        "misconceptionId": "G6-EUCLID:d11-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Took the quotient of the last division, \\(52 ÷ 26 = 2\\), as the packet size, but a quotient counts packets, and the size is the divisor that leaves remainder \\(0\\), which is \\(26\\).",
        "misconceptionId": "G6-EUCLID:d11-B"
      },
      {
        "text": "\\(130\\)",
        "correct": false,
        "feedback": "Chose \\(130\\). Stopped after the first division and gave the smaller total, but \\(182 ÷ 130\\) leaves remainder \\(52\\), while \\(182 ÷ 26 = 7\\) and \\(130 ÷ 26 = 5\\) come out exactly.",
        "misconceptionId": "G6-EUCLID:d11-C"
      },
      {
        "text": "\\(26\\)",
        "correct": true,
        "feedback": "Correct. \\(182 ÷ 130 = 1\\) remainder \\(52\\), then \\(130 ÷ 52 = 2\\) remainder \\(26\\), then \\(52 ÷ 26 = 2\\) remainder \\(0\\), so the last nonzero remainder, \\(26\\), is the greatest number in a packet."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers repeated division for the HCF; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EUCLID:d11-A",
        "description": "Chose \\(52\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Stopped one step early, giving the first remainder \\(52\\) and skipping the last nonzero remainder, but \\(130 ÷ 52 = 2\\) remainder \\(26\\) and \\(52 ÷ 26 = 2\\) remainder \\(0\\) show the greatest size is \\(26\\).",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      },
      {
        "misconceptionId": "G6-EUCLID:d11-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Took the quotient of the last division, \\(52 ÷ 26 = 2\\), as the packet size, but a quotient counts packets, and the size is the divisor that leaves remainder \\(0\\), which is \\(26\\).",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      },
      {
        "misconceptionId": "G6-EUCLID:d11-C",
        "description": "Chose \\(130\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Stopped after the first division and gave the smaller total, but \\(182 ÷ 130\\) leaves remainder \\(52\\), while \\(182 ÷ 26 = 7\\) and \\(130 ÷ 26 = 5\\) come out exactly.",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "In the puzzle, different letters are different digits and no number starts with \\(0\\). What is CBC? Puzzle: AA + BB = CBC",
    "options": [
      {
        "text": "\\(131\\)",
        "correct": false,
        "feedback": "Chose \\(131\\). Counted the carried \\(1\\) into the tens column twice, so the column was read as \\(11 + 1 + 1 = 13\\) and the middle digit was written as \\(3\\). The \\(1\\) is carried once, so the column makes \\(12\\) and the middle digit is \\(2\\).",
        "misconceptionId": "G6-FENCEPOST:d12-A"
      },
      {
        "text": "\\(111\\)",
        "correct": false,
        "feedback": "Chose \\(111\\). Left the carry out of the tens column, so it was read as \\(A + B = 11\\) and the middle digit was written as \\(1\\). The units column carries \\(1\\), so the tens column makes \\(12\\) and the middle digit is \\(2\\).",
        "misconceptionId": "G6-CARRY:d12-B"
      },
      {
        "text": "\\(121\\)",
        "correct": true,
        "feedback": "Correct. Two two-digit numbers add to at most \\(198\\), so C = \\(1\\). The units column gives a sum ending in \\(1\\), and two digits cannot make \\(1\\), so \\(A + B = 11\\) and \\(1\\) is carried. The tens column is then \\(A + B + 1 = 12\\), so the middle digit is \\(2\\) and \\(B = 2\\), which leaves \\(A = 9\\). Check: \\(99 + 22 = 121\\)."
      },
      {
        "text": "\\(161\\)",
        "correct": false,
        "feedback": "Chose \\(161\\). Took \\(A + B = 11\\) from the units column and then any pair that fits, such as \\(5\\) and \\(6\\), so B looked like \\(6\\). The middle digit must be B itself, and \\(A + B + 1 = 12\\) makes it \\(2\\).",
        "misconceptionId": "G6-PAIRSUM:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers letter puzzles; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:d12-A",
        "description": "Chose \\(131\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Counted the carried \\(1\\) into the tens column twice, so the column was read as \\(11 + 1 + 1 = 13\\) and the middle digit was written as \\(3\\).",
        "remediation": "The \\(1\\) is carried once, so the column makes \\(12\\) and the middle digit is \\(2\\)."
      },
      {
        "misconceptionId": "G6-CARRY:d12-B",
        "description": "Chose \\(111\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Left the carry out of the tens column, so it was read as \\(A + B = 11\\) and the middle digit was written as \\(1\\).",
        "remediation": "The units column carries \\(1\\), so the tens column makes \\(12\\) and the middle digit is \\(2\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d12-D",
        "description": "Chose \\(161\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Took \\(A + B = 11\\) from the units column and then any pair that fits, such as \\(5\\) and \\(6\\), so B looked like \\(6\\).",
        "remediation": "The middle digit must be B itself, and \\(A + B + 1 = 12\\) makes it \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "Esha builds the largest even number from the digits \\(4\\), \\(7\\), \\(2\\), \\(9\\), using each once. Which line contains the first mistake? Line \\(1\\): The number must be even, so the last digit is \\(2\\) or \\(4\\). Line \\(2\\): With last digit \\(4\\), the other digits \\(9\\), \\(7\\), \\(2\\) give \\(9\\,724\\). Line \\(3\\): With last digit \\(2\\), the other digits \\(9\\), \\(7\\), \\(4\\) give \\(9\\,742\\). Line \\(4\\): \\(9\\,724\\) is larger than \\(9\\,742\\), so the answer is \\(9\\,724\\).",
    "options": [
      {
        "text": "Line \\(1\\) (The number must be even, so the last digit is \\(2\\) or \\(4\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The number must be even, so the last digit is \\(2\\) or \\(4\\)). Took the largest even number to be the one ending in the larger even card, \\(4\\), so offering \\(2\\) as well looked wrong. Both \\(4\\) and \\(2\\) are even, and each ending has to be tried. The first wrong line is Line \\(4\\).",
        "misconceptionId": "G6-LINEJUDGE:d13-A"
      },
      {
        "text": "Line \\(2\\) (With last digit \\(4\\), the other digits \\(9\\), \\(7\\), \\(2\\) give \\(9\\,724\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (With last digit \\(4\\), the other digits \\(9\\), \\(7\\), \\(2\\) give \\(9\\,724\\)). Arranged the three remaining cards from the smallest, \\(2\\), \\(7\\), \\(9\\), and expected \\(2\\,794\\), so \\(9\\,724\\) looked wrong. For the largest number the remaining cards go from the largest: \\(9\\), \\(7\\), \\(2\\). Line \\(2\\) is true.",
        "misconceptionId": "G6-LINEJUDGE:d13-B"
      },
      {
        "text": "Line \\(3\\) (With last digit \\(2\\), the other digits \\(9\\), \\(7\\), \\(4\\) give \\(9\\,742\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (With last digit \\(2\\), the other digits \\(9\\), \\(7\\), \\(4\\) give \\(9\\,742\\)). Kept the other cards in the order they were given, \\(4\\), \\(7\\), \\(9\\), and expected \\(4\\,792\\), so \\(9\\,742\\) looked wrong. The cards may be put in any order, and from the largest they read \\(9\\), \\(7\\), \\(4\\). The comparison in Line \\(4\\) is the first wrong line.",
        "misconceptionId": "G6-LINEJUDGE:d13-C"
      },
      {
        "text": "Line \\(4\\) (\\(9\\,724\\) is larger than \\(9\\,742\\), so the answer is \\(9\\,724\\))",
        "correct": true,
        "feedback": "Correct. Lines \\(1\\) to \\(3\\) are true. In Line \\(4\\) the numbers \\(9\\,724\\) and \\(9\\,742\\) agree up to the hundreds, and then the tens digits are \\(2\\) and \\(4\\), so \\(9\\,742\\) is the larger one. The answer is \\(9\\,742\\)."
      }
    ],
    "backward": "Chapter 1 of this grade covers odd and even numbers and comparing numbers by place value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d13-A",
        "description": "Chose Line \\(1\\) (The number must be even, so the last digit is \\(2\\) or \\(4\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Took the largest even number to be the one ending in the larger even card, \\(4\\), so offering \\(2\\) as well looked wrong.",
        "remediation": "Both \\(4\\) and \\(2\\) are even, and each ending has to be tried. The first wrong line is Line \\(4\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d13-B",
        "description": "Chose Line \\(2\\) (With last digit \\(4\\), the other digits \\(9\\), \\(7\\), \\(2\\) give \\(9\\,724\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Arranged the three remaining cards from the smallest, \\(2\\), \\(7\\), \\(9\\), and expected \\(2\\,794\\), so \\(9\\,724\\) looked wrong.",
        "remediation": "For the largest number the remaining cards go from the largest: \\(9\\), \\(7\\), \\(2\\). Line \\(2\\) is true."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d13-C",
        "description": "Chose Line \\(3\\) (With last digit \\(2\\), the other digits \\(9\\), \\(7\\), \\(4\\) give \\(9\\,742\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Kept the other cards in the order they were given, \\(4\\), \\(7\\), \\(9\\), and expected \\(4\\,792\\), so \\(9\\,742\\) looked wrong.",
        "remediation": "The cards may be put in any order, and from the largest they read \\(9\\), \\(7\\), \\(4\\). The comparison in Line \\(4\\) is the first wrong line."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Eshwar finds the missing digits column by column. Each line is one step of his working. Which line contains the first mistake? Puzzle: \\(5\\)☐\\(6\\) + ☐\\(47 = 903\\) Line \\(1\\): \\(6 + 7 = 13\\). Line \\(2\\): \\(10 − 4 = 6\\). Line \\(3\\): \\(9 − 5 − 1 = 3\\). Line \\(4\\): \\(566 + 347 = 913\\).",
    "options": [
      {
        "text": "Line \\(1\\) \\((6 + 7 = 13)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((6 + 7 = 13)\\). Expected the units column to come to the \\(3\\) printed in \\(903\\), so a column total of \\(13\\) looked wrong; \\(13\\) writes \\(3\\) and keeps \\(1\\) ten, so Line \\(1\\) is right and Line \\(2\\) is the false one.",
        "misconceptionId": "G6-LINEJUDGE:d14-A"
      },
      {
        "text": "Line \\(3\\) \\((9 − 5 − 1 = 3)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((9 − 5 − 1 = 3)\\). Thought the tens column hands nothing on, so the hundreds should give \\(9 − 5 = 4\\) and the extra \\(1\\) taken away looked wrong; the tens column comes to \\(10\\), so it does keep \\(1\\) hundred and Line \\(3\\) is right.",
        "misconceptionId": "G6-LINEJUDGE:d14-B"
      },
      {
        "text": "Line \\(2\\) \\((10 − 4 = 6)\\)",
        "correct": true,
        "feedback": "Correct. The units column gives \\(13\\), so \\(1\\) ten is carried, and the tens column needs \\(10 − 4 − 1 = 5\\), not \\(10 − 4 = 6\\), because Line \\(2\\) left out the carry."
      },
      {
        "text": "Line \\(4\\) \\((566 + 347 = 913)\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) \\((566 + 347 = 913)\\). Saw that the total \\(913\\) is not the \\(903\\) the puzzle prints and marked the line where the clash shows; that addition is right, and the tens digit \\(6\\) it uses came from Line \\(2\\).",
        "misconceptionId": "G6-UNITSDIGIT:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers checking a column-by-column working for its first mistake; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d14-A",
        "description": "Chose Line \\(1\\) \\((6 + 7 = 13)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Expected the units column to come to the \\(3\\) printed in \\(903\\), so a column total of \\(13\\) looked wrong; \\(13\\) writes \\(3\\) and keeps \\(1\\) ten, so Line \\(1\\) is right and Line \\(2\\) is the false one.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d14-B",
        "description": "Chose Line \\(3\\) \\((9 − 5 − 1 = 3)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Thought the tens column hands nothing on, so the hundreds should give \\(9 − 5 = 4\\) and the extra \\(1\\) taken away looked wrong; the tens column comes to \\(10\\), so it does keep \\(1\\) hundred and Line \\(3\\) is right.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d14-D",
        "description": "Chose Line \\(4\\) \\((566 + 347 = 913)\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Saw that the total \\(913\\) is not the \\(903\\) the puzzle prints and marked the line where the clash shows; that addition is right, and the tens digit \\(6\\) it uses came from Line \\(2\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Jaya counts her beads in fives and has \\(3\\) left over. Counting in sixes, she has \\(1\\) left over. What is the least number of beads she could have?",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. Leaving \\(3\\) on fives: \\(3\\), \\(8\\), \\(13\\), \\(18\\). Leaving \\(1\\) on sixes: \\(1\\), \\(7\\), \\(13\\), \\(19\\). The first number on both lists is \\(13\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Matched only the sixes: \\(7 ÷ 6\\) leaves \\(1\\), but \\(7 ÷ 5\\) leaves \\(2\\), not \\(3\\).",
        "misconceptionId": "G6-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Took the first number on the list for fives and never tested it with sixes: \\(3 ÷ 6\\) leaves \\(3\\), not \\(1\\).",
        "misconceptionId": "G6-OTHER:d15-C"
      },
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). Listed past the first match. \\(43\\) does leave \\(3\\) on fives \\((40 + 3)\\) and \\(1\\) on sixes \\((42 + 1)\\), but \\(13\\) is smaller.",
        "misconceptionId": "G6-FENCEPOST:d15-D"
      }
    ],
    "backward": "Chapter 13 of this grade, systematic listing in a fixed order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d15-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched only the sixes: \\(7 ÷ 6\\) leaves \\(1\\), but \\(7 ÷ 5\\) leaves \\(2\\), not \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:d15-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the first number on the list for fives and never tested it with sixes: \\(3 ÷ 6\\) leaves \\(3\\), not \\(1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d15-D",
        "description": "Chose \\(43\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Listed past the first match.",
        "remediation": "\\(43\\) does leave \\(3\\) on fives \\((40 + 3)\\) and \\(1\\) on sixes \\((42 + 1)\\), but \\(13\\) is smaller."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "The numbers in the list go up by the same step each time, and each number is one term. How many terms are in the list? List: \\(7\\), \\(11\\), \\(15\\), ..., \\(83\\)",
    "options": [
      {
        "text": "\\(19\\) terms",
        "correct": false,
        "feedback": "Chose \\(19\\) terms. You worked out \\(83 − 7 = 76\\) and \\(76 ÷ 4 = 19\\), which counts the steps between terms, and you did not add the first term. So \\(19 + 1 = 20\\).",
        "misconceptionId": "G6-FENCEPOST:d16-A"
      },
      {
        "text": "\\(20\\) terms",
        "correct": true,
        "feedback": "Correct. The distance is \\(83 − 7 = 76\\) and each step is \\(4\\), so \\(76 ÷ 4 = 19\\) steps. There is one more term than steps: \\(19 + 1 = 20\\)."
      },
      {
        "text": "\\(76\\) terms",
        "correct": false,
        "feedback": "Chose \\(76\\) terms. You subtracted \\(83 − 7 = 76\\) and stopped, but \\(76\\) is a distance and not a count. Each step is \\(4\\), so \\(76 ÷ 4 = 19\\) steps and \\(19 + 1 = 20\\) terms.",
        "misconceptionId": "G6-FENCEPOST:d16-C"
      },
      {
        "text": "\\(21\\) terms",
        "correct": false,
        "feedback": "Chose \\(21\\) terms. You found \\(76 ÷ 4 = 19\\) and added \\(1\\) at each end, \\(19 + 1 + 1 = 21\\), but only one \\(1\\) is needed. There is one more term than steps, so \\(19 + 1 = 20\\).",
        "misconceptionId": "G6-FENCEPOST:d16-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers fence-post term counting; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:d16-A",
        "description": "Chose \\(19\\) terms",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You worked out \\(83 − 7 = 76\\) and \\(76 ÷ 4 = 19\\), which counts the steps between terms, and you did not add the first term.",
        "remediation": "So \\(19 + 1 = 20\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d16-C",
        "description": "Chose \\(76\\) terms",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You subtracted \\(83 − 7 = 76\\) and stopped, but \\(76\\) is a distance and not a count.",
        "remediation": "Each step is \\(4\\), so \\(76 ÷ 4 = 19\\) steps and \\(19 + 1 = 20\\) terms."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d16-D",
        "description": "Chose \\(21\\) terms",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You found \\(76 ÷ 4 = 19\\) and added \\(1\\) at each end, \\(19 + 1 + 1 = 21\\), but only one \\(1\\) is needed.",
        "remediation": "There is one more term than steps, so \\(19 + 1 = 20\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Rohan sets out \\(96\\) tiles in equal rows, with more than one row and more than one tile in a row. How many of the factors of \\(96\\) can be a row length?",
    "options": [
      {
        "text": "\\(12\\) factors",
        "correct": false,
        "feedback": "Chose \\(12\\) factors. Counted every factor of \\(96\\), since \\(96 = 2^{5} × 3\\) gives \\(6 × 2 = 12\\), and left out both conditions, but a row length of \\(1\\) or of \\(96\\) breaks one of them, so \\(12 − 2 = 10\\).",
        "misconceptionId": "G6-CYCLE:d17-A"
      },
      {
        "text": "\\(6\\) factors",
        "correct": false,
        "feedback": "Chose \\(6\\) factors. Counted the factor pairs \\(1 × 96\\), \\(2 × 48\\), \\(3 × 32\\), \\(4 × 24\\), \\(6 × 16\\) and \\(8 × 12\\) as the row lengths, \\(6\\) in all, but each pair holds two different factors, so \\(6 × 2 = 12\\) and \\(12 − 2 = 10\\).",
        "misconceptionId": "G6-DIVCOUNT:d17-B"
      },
      {
        "text": "\\(11\\) factors",
        "correct": false,
        "feedback": "Chose \\(11\\) factors. Left out the row length \\(96\\), which gives one row only, \\(12 − 1 = 11\\), but a row length of \\(1\\) puts one tile in a row, so it goes too and \\(12 − 2 = 10\\).",
        "misconceptionId": "G6-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(10\\) factors",
        "correct": true,
        "feedback": "Correct. \\(96 = 2^{5} × 3\\), so \\(5 + 1 = 6\\) and \\(1 + 1 = 2\\) give \\(6 × 2 = 12\\) factors. A row length of \\(96\\) leaves one row, and a row length of \\(1\\) leaves one tile in a row, so \\(12 − 2 = 10\\) factors are left."
      }
    ],
    "backward": "Chapter 3 of this grade, listing all the factors of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:d17-A",
        "description": "Chose \\(12\\) factors",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Counted every factor of \\(96\\), since \\(96 = 2^{5} × 3\\) gives \\(6 × 2 = 12\\), and left out both conditions, but a row length of \\(1\\) or of \\(96\\) breaks one of them, so \\(12 − 2 = 10\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:d17-B",
        "description": "Chose \\(6\\) factors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Counted the factor pairs \\(1 × 96\\), \\(2 × 48\\), \\(3 × 32\\), \\(4 × 24\\), \\(6 × 16\\) and \\(8 × 12\\) as the row lengths, \\(6\\) in all, but each pair holds two different factors, so \\(6 × 2 = 12\\) and \\(12 − 2 = 10\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d17-C",
        "description": "Chose \\(11\\) factors",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the row length \\(96\\), which gives one row only, \\(12 − 1 = 11\\), but a row length of \\(1\\) puts one tile in a row, so it goes too and \\(12 − 2 = 10\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Yash works out \\(9^{2}^{3} × 12\\). Is the product divisible by \\(10\\), and why?",
    "options": [
      {
        "text": "No, because the product ends in \\(2\\).",
        "correct": false,
        "feedback": "Chose No, because the product ends in \\(2\\). Swapped the odd and the even places in the cycle, so \\(9^{2}^{3}\\) was read as ending in \\(1\\), and \\(1 × 2 = 2\\). An odd exponent gives \\(9\\), since \\(9^{1}\\) ends in \\(9\\), so the product ends in \\(8\\).",
        "misconceptionId": "G6-CYCLE:d18-A"
      },
      {
        "text": "No, because the product ends in \\(8\\).",
        "correct": true,
        "feedback": "Correct. The units digits of powers of \\(9\\) go \\(9\\), \\(1\\), \\(9\\), \\(1\\), and \\(23\\) is odd, so \\(9^{2}^{3}\\) ends in \\(9\\). Then the units digits are multiplied, \\(9 × 2 = 18\\), so the product ends in \\(8\\), and only a number ending in \\(0\\) is divisible by \\(10\\)."
      },
      {
        "text": "No, because the product ends in \\(1\\).",
        "correct": false,
        "feedback": "Chose No, because the product ends in \\(1\\). Added the units digits, \\(9 + 2 = 11\\), and kept the \\(1\\) instead of multiplying them. The units digits must be multiplied, and \\(9 × 2 = 18\\) ends in \\(8\\).",
        "misconceptionId": "G6-OPSWAP:d18-C"
      },
      {
        "text": "Yes, because the product is even.",
        "correct": false,
        "feedback": "Chose Yes, because the product is even. Used the test for \\(2\\) in place of the test for \\(10\\). Every multiple of \\(10\\) is even, but an even number need not be a multiple of \\(10\\), and \\(9 × 2 = 18\\) shows the product ends in \\(8\\).",
        "misconceptionId": "G6-DEFOP:d18-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers units-digit cycles; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:d18-A",
        "description": "Chose No, because the product ends in \\(2\\).",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Swapped the odd and the even places in the cycle, so \\(9^{2}^{3}\\) was read as ending in \\(1\\), and \\(1 × 2 = 2\\).",
        "remediation": "An odd exponent gives \\(9\\), since \\(9^{1}\\) ends in \\(9\\), so the product ends in \\(8\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d18-C",
        "description": "Chose No, because the product ends in \\(1\\).",
        "rootCause": "Wrong Operation Substituted — Added the units digits, \\(9 + 2 = 11\\), and kept the \\(1\\) instead of multiplying them.",
        "remediation": "The units digits must be multiplied, and \\(9 × 2 = 18\\) ends in \\(8\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:d18-D",
        "description": "Chose Yes, because the product is even.",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — Used the test for \\(2\\) in place of the test for \\(10\\).",
        "remediation": "Every multiple of \\(10\\) is even, but an even number need not be a multiple of \\(10\\), and \\(9 × 2 = 18\\) shows the product ends in \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "Gopal's \\(3\\)-digit locker code has digits that add to \\(7\\). Which statement must be true?",
    "options": [
      {
        "text": "At least one digit is odd.",
        "correct": true,
        "feedback": "Correct. Three even digits would add to an even number, but \\(7\\) is odd. So at least one digit is odd. The other statements fail for \\(232\\), \\(520\\) and \\(160\\)."
      },
      {
        "text": "All three digits are different.",
        "correct": false,
        "feedback": "Chose All three digits are different. Tried a code like \\(124\\), where \\(1 + 2 + 4 = 7\\) and the digits differ, and took that one example as enough. But \\(232\\) also has digits adding to \\(7\\) with a digit repeated, so the statement need not be true.",
        "misconceptionId": "G6-COUNTEREX:d19-B"
      },
      {
        "text": "The code is an odd number.",
        "correct": false,
        "feedback": "Chose The code is an odd number. Tried a code like \\(115\\), which is odd, and took that one example as enough. But \\(520\\) has digits adding to \\(7\\) and is even, so the statement need not be true.",
        "misconceptionId": "G6-PARITY:d19-C"
      },
      {
        "text": "The hundreds digit is the greatest digit.",
        "correct": false,
        "feedback": "Chose The hundreds digit is the greatest digit. Tried \\(700\\), where \\(7\\) is the greatest, and took that one example as enough. But \\(160\\) has digits adding to \\(7\\) and its hundreds digit \\(1\\) is not the greatest, so the statement need not be true.",
        "misconceptionId": "G6-EUCLID:d19-D"
      }
    ],
    "backward": "Chapter 1 of this grade covers odd and even numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNTEREX:d19-B",
        "description": "Chose All three digits are different.",
        "rootCause": "Claim Accepted Without Checking It — Tried a code like \\(124\\), where \\(1 + 2 + 4 = 7\\) and the digits differ, and took that one example as enough.",
        "remediation": "But \\(232\\) also has digits adding to \\(7\\) with a digit repeated, so the statement need not be true."
      },
      {
        "misconceptionId": "G6-PARITY:d19-C",
        "description": "Chose The code is an odd number.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Tried a code like \\(115\\), which is odd, and took that one example as enough.",
        "remediation": "But \\(520\\) has digits adding to \\(7\\) and is even, so the statement need not be true."
      },
      {
        "misconceptionId": "G6-EUCLID:d19-D",
        "description": "Chose The hundreds digit is the greatest digit.",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Tried \\(700\\), where \\(7\\) is the greatest, and took that one example as enough.",
        "remediation": "But \\(160\\) has digits adding to \\(7\\) and its hundreds digit \\(1\\) is not the greatest, so the statement need not be true."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "A newspaper puzzle column prints this sum with letters in place of digits. Different letters are different digits and no number starts with \\(0\\). What is the number CA? Puzzle: AB + CA = BBC",
    "options": [
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Wrote the digits of \\(65\\) the other way round, but CA = \\(56\\) means C = \\(5\\) and \\(A = 6\\), so AB = \\(61\\) and \\(61 + 56 = 117\\), which is not \\(115\\), the number BBC needs when C = \\(5\\).",
        "misconceptionId": "G6-REVERSAL:d20-A"
      },
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). Read the number AB = \\(51\\) instead of CA, but the question asks for CA, which is \\(65\\).",
        "misconceptionId": "G6-WRONGQ:d20-B"
      },
      {
        "text": "\\(65\\)",
        "correct": true,
        "feedback": "Correct. The sum has three digits, so \\(B = 1\\). Units: \\(1 + A\\) ends in C, tens: A + C = \\(11\\), so \\(A = 5\\) and C = \\(6\\). Check: \\(51 + 65 = 116\\)."
      },
      {
        "text": "\\(61\\)",
        "correct": false,
        "feedback": "Chose \\(61\\). Gave A the digit \\(1\\) that B already has, so CA = \\(61\\) and AB = \\(11\\), but \\(11 + 61 = 72\\) is not a three-digit number BBC, and different letters are different digits.",
        "misconceptionId": "G6-CRYPTO:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers letter-for-digit puzzles; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REVERSAL:d20-A",
        "description": "Chose \\(56\\)",
        "rootCause": "Number and Its Reversal Mixed Up — Wrote the digits of \\(65\\) the other way round, but CA = \\(56\\) means C = \\(5\\) and \\(A = 6\\), so AB = \\(61\\) and \\(61 + 56 = 117\\), which is not \\(115\\), the number BBC needs when C = \\(5\\).",
        "remediation": "A two-digit number minus its reversal is 9 × the gap between its digits; the larger number has the larger tens digit."
      },
      {
        "misconceptionId": "G6-WRONGQ:d20-B",
        "description": "Chose \\(51\\)",
        "rootCause": "Wrong Value Reported — Read the number AB = \\(51\\) instead of CA, but the question asks for CA, which is \\(65\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-CRYPTO:d20-D",
        "description": "Chose \\(61\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Gave A the digit \\(1\\) that B already has, so CA = \\(61\\) and AB = \\(11\\), but \\(11 + 61 = 72\\) is not a three-digit number BBC, and different letters are different digits.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Lata threads \\(86\\) beads onto each of \\(23\\) strings. What is the remainder when the total number of beads is divided by \\(9\\)?",
    "options": [
      {
        "text": "remainder \\(1\\)",
        "correct": false,
        "feedback": "Chose remainder \\(1\\). Added the two numbers instead of multiplying them, \\(23 + 86 = 109\\), and divided that: \\(9 × 12 = 108\\) and \\(109 − 108 = 1\\). The beads are \\(23 × 86 = 1\\,978\\).",
        "misconceptionId": "G6-OPSWAP:d21-A"
      },
      {
        "text": "remainder \\(4\\)",
        "correct": false,
        "feedback": "Chose remainder \\(4\\). Left out the second part of the multiplication, using \\(23 × 80 = 1\\,840\\), and divided that: \\(9 × 204 = 1\\,836\\) and \\(1\\,840 − 1\\,836 = 4\\). The total is \\(23 × 86 = 1\\,978\\).",
        "misconceptionId": "G6-INCOMPLETE:d21-B"
      },
      {
        "text": "remainder \\(5\\)",
        "correct": false,
        "feedback": "Chose remainder \\(5\\). Divided the beads on one string, \\(86\\), instead of the total: \\(9 × 9 = 81\\) and \\(86 − 81 = 5\\). All \\(23\\) strings are shared out together.",
        "misconceptionId": "G6-WRONGOP:d21-C"
      },
      {
        "text": "remainder \\(7\\)",
        "correct": true,
        "feedback": "Correct. The beads are \\(23 × 86 = 1\\,978\\), and \\(9 × 219 = 1\\,971\\), so \\(1\\,978 − 1\\,971 = 7\\) and the remainder is \\(7\\)."
      }
    ],
    "backward": "Chapter 3 of this grade, multiples of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d21-A",
        "description": "Chose remainder \\(1\\)",
        "rootCause": "Wrong Operation Substituted — Added the two numbers instead of multiplying them, \\(23 + 86 = 109\\), and divided that: \\(9 × 12 = 108\\) and \\(109 − 108 = 1\\).",
        "remediation": "The beads are \\(23 × 86 = 1\\,978\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d21-B",
        "description": "Chose remainder \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the second part of the multiplication, using \\(23 × 80 = 1\\,840\\), and divided that: \\(9 × 204 = 1\\,836\\) and \\(1\\,840 − 1\\,836 = 4\\).",
        "remediation": "The total is \\(23 × 86 = 1\\,978\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d21-C",
        "description": "Chose remainder \\(5\\)",
        "rootCause": "Wrong Operation Substituted — Divided the beads on one string, \\(86\\), instead of the total: \\(9 × 9 = 81\\) and \\(86 − 81 = 5\\).",
        "remediation": "All \\(23\\) strings are shared out together."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Karthik shelves \\(9\\) books whose spine numbers are consecutive whole numbers. The first spine number is \\(21\\). What is the sum of the \\(9\\) spine numbers?",
    "options": [
      {
        "text": "\\(200\\)",
        "correct": false,
        "feedback": "Chose \\(200\\). You found the middle number, \\(25\\), but multiplied it by \\(8\\), \\(25 × 8 = 200\\), which is one number too few. There are \\(9\\) spine numbers, so \\(25 × 9 = 225\\).",
        "misconceptionId": "G6-PAIRSUM:d22-A"
      },
      {
        "text": "\\(189\\)",
        "correct": false,
        "feedback": "Chose \\(189\\). You multiplied the number of books by the first spine number, \\(9 × 21 = 189\\), as if every book were numbered \\(21\\). The numbers rise to \\(29\\), so the middle is \\(25\\) and \\(9 × 25 = 225\\).",
        "misconceptionId": "G6-PAIRSUM:d22-B"
      },
      {
        "text": "\\(225\\)",
        "correct": true,
        "feedback": "Correct. The \\(9\\) numbers run from \\(21\\) to \\(21 + 8 = 29\\). The middle number is the mean of the ends, \\(21 + 29 = 50\\) and \\(50 ÷ 2 = 25\\), so the sum is \\(9 × 25 = 225\\)."
      },
      {
        "text": "\\(261\\)",
        "correct": false,
        "feedback": "Chose \\(261\\). You multiplied the number of books by the last spine number, \\(9 × 29 = 261\\), as if every book were numbered \\(29\\). The numbers start at \\(21\\), so the middle is \\(25\\) and \\(9 × 25 = 225\\).",
        "misconceptionId": "G6-PAIRSUM:d22-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a mean times a count for consecutive numbers; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRSUM:d22-A",
        "description": "Chose \\(200\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You found the middle number, \\(25\\), but multiplied it by \\(8\\), \\(25 × 8 = 200\\), which is one number too few.",
        "remediation": "There are \\(9\\) spine numbers, so \\(25 × 9 = 225\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d22-B",
        "description": "Chose \\(189\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You multiplied the number of books by the first spine number, \\(9 × 21 = 189\\), as if every book were numbered \\(21\\).",
        "remediation": "The numbers rise to \\(29\\), so the middle is \\(25\\) and \\(9 × 25 = 225\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d22-D",
        "description": "Chose \\(261\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You multiplied the number of books by the last spine number, \\(9 × 29 = 261\\), as if every book were numbered \\(29\\).",
        "remediation": "The numbers start at \\(21\\), so the middle is \\(25\\) and \\(9 × 25 = 225\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "A whole number is divisible by \\(15\\). Which statement must be true?",
    "options": [
      {
        "text": "It is divisible by both \\(3\\) and \\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(15 = 3 × 5\\), so any number divisible by \\(15\\) has \\(3\\) and \\(5\\) as factors: \\(15 ÷ 3 = 5\\) and \\(15 ÷ 5 = 3\\)."
      },
      {
        "text": "It is odd",
        "correct": false,
        "feedback": "Chose It is odd. Assumed the number is odd because \\(15\\) is odd, but \\(30\\) is divisible by \\(15\\) and \\(30\\) is even.",
        "misconceptionId": "G6-DIVTEST:d23-B"
      },
      {
        "text": "It is divisible by \\(45\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(45\\). Multiplied \\(15 × 3 = 45\\) and assumed \\(45\\) must divide the number, but \\(30\\) is divisible by \\(15\\) and \\(45\\) does not divide \\(30\\).",
        "misconceptionId": "G6-DIVTEST:d23-C"
      },
      {
        "text": "It is divisible by \\(30\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(30\\). Doubled \\(15\\) to get \\(15 × 2 = 30\\) and assumed \\(30\\) must divide the number, but \\(15\\) is divisible by \\(15\\) and \\(30\\) does not divide \\(15\\).",
        "misconceptionId": "G6-DIVTEST:d23-D"
      }
    ],
    "backward": "Chapter 3 of this grade, factors and divisibility.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVTEST:d23-B",
        "description": "Chose It is odd",
        "rootCause": "Divisibility Test Misapplied — Assumed the number is odd because \\(15\\) is odd, but \\(30\\) is divisible by \\(15\\) and \\(30\\) is even.",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G6-DIVTEST:d23-C",
        "description": "Chose It is divisible by \\(45\\)",
        "rootCause": "Divisibility Test Misapplied — Multiplied \\(15 × 3 = 45\\) and assumed \\(45\\) must divide the number, but \\(30\\) is divisible by \\(15\\) and \\(45\\) does not divide \\(30\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G6-DIVTEST:d23-D",
        "description": "Chose It is divisible by \\(30\\)",
        "rootCause": "Divisibility Test Misapplied — Doubled \\(15\\) to get \\(15 × 2 = 30\\) and assumed \\(30\\) must divide the number, but \\(15\\) is divisible by \\(15\\) and \\(30\\) does not divide \\(15\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "For which b is \\(5\\) ★ \\(b = 400\\)? Rule: a ★ \\(b = a × b + a\\)",
    "options": [
      {
        "text": "\\(395\\)",
        "correct": false,
        "feedback": "Chose \\(395\\). Took away the \\(5\\) but stopped there, so \\(400 − 5 = 395\\) is only the middle value. Dividing by \\(5\\) gives \\(395 ÷ 5 = 79\\).",
        "misconceptionId": "G6-PAIRSUM:d24-A"
      },
      {
        "text": "\\(79\\)",
        "correct": true,
        "feedback": "Correct. Work back: \\(400\\) is \\(a × b + a\\) with \\(a = 5\\), so take away the \\(5\\) first, \\(400 − 5 = 395\\), and then \\(395 ÷ 5 = 79\\). Check: \\(5 × 79 = 395\\) and \\(395 + 5 = 400\\)."
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). Divided \\(400\\) by \\(5\\) and forgot the + a part of the rule, \\(400 ÷ 5 = 80\\). The rule adds one more \\(5\\), so \\(b = 79\\).",
        "misconceptionId": "G6-DEFOP:d24-C"
      },
      {
        "text": "\\(81\\)",
        "correct": false,
        "feedback": "Chose \\(81\\). Added the \\(5\\) instead of taking it away, \\(400 + 5 = 405\\), and divided, \\(405 ÷ 5 = 81\\). The rule already added \\(5\\), so it must be taken away.",
        "misconceptionId": "G6-OPSWAP:d24-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers working back through a defined operation; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRSUM:d24-A",
        "description": "Chose \\(395\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Took away the \\(5\\) but stopped there, so \\(400 − 5 = 395\\) is only the middle value.",
        "remediation": "Dividing by \\(5\\) gives \\(395 ÷ 5 = 79\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:d24-C",
        "description": "Chose \\(80\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — Divided \\(400\\) by \\(5\\) and forgot the + a part of the rule, \\(400 ÷ 5 = 80\\).",
        "remediation": "The rule adds one more \\(5\\), so \\(b = 79\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d24-D",
        "description": "Chose \\(81\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(5\\) instead of taking it away, \\(400 + 5 = 405\\), and divided, \\(405 ÷ 5 = 81\\).",
        "remediation": "The rule already added \\(5\\), so it must be taken away."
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
    "question": "Gopal makes the smallest \\(4\\)-digit multiple of \\(5\\) from the cards \\(3\\), \\(0\\), \\(8\\), \\(5\\), using each once. Which line contains the first mistake? Line \\(1\\): A multiple of \\(5\\) ends in \\(0\\) or \\(5\\). Line \\(2\\): The smallest card is \\(0\\), so it goes first. Line \\(3\\): Ending in \\(5\\), the other cards in order are \\(0\\), \\(3\\), \\(8\\), giving \\(0\\), \\(3\\), \\(8\\), \\(5\\). Line \\(4\\): Dropping the \\(0\\), the number is \\(385\\).",
    "options": [
      {
        "text": "Line \\(1\\) (A multiple of \\(5\\) ends in \\(0\\) or \\(5\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (A multiple of \\(5\\) ends in \\(0\\) or \\(5\\)). Read the smallest number as the one ending in the smallest card, so only \\(0\\) seemed allowed at the end and the \\(5\\) looked wrong. A multiple of \\(5\\) may end in \\(0\\) or in \\(5\\), and both endings have to be tried. Line \\(1\\) is true.",
        "misconceptionId": "G6-LINEJUDGE:r1-A"
      },
      {
        "text": "Line \\(2\\) (The smallest card is \\(0\\), so it goes first)",
        "correct": true,
        "feedback": "Correct. A \\(4\\)-digit number cannot start with \\(0\\), so the smallest card cannot go first. The thousands digit must be \\(3\\), and the smallest number is \\(3\\,085\\). Line \\(1\\) is true, and Line \\(2\\) is the first mistake."
      },
      {
        "text": "Line \\(3\\) (Ending in \\(5\\), the other cards in order are \\(0\\), \\(3\\), \\(8\\), giving \\(0\\), \\(3\\), \\(8\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Ending in \\(5\\), the other cards in order are \\(0\\), \\(3\\), \\(8\\), giving \\(0\\), \\(3\\), \\(8\\), \\(5\\)). Judged the line in which the fault first becomes visible, because this is where a number is written with \\(0\\) at the front. The decision to put \\(0\\) first was taken in Line \\(2\\), so Line \\(2\\) is the first mistake.",
        "misconceptionId": "G6-LINEJUDGE:r1-C"
      },
      {
        "text": "Line \\(4\\) (Dropping the \\(0\\), the number is \\(385\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Dropping the \\(0\\), the number is \\(385\\)). Counted the digits of \\(385\\), found three where four are needed, and blamed the line that shows it. Dropping the \\(0\\) was forced by Line \\(2\\), which put the \\(0\\) in the thousands place.",
        "misconceptionId": "G6-LINEJUDGE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in worked digit working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:r1-A",
        "description": "Chose Line \\(1\\) (A multiple of \\(5\\) ends in \\(0\\) or \\(5\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Read the smallest number as the one ending in the smallest card, so only \\(0\\) seemed allowed at the end and the \\(5\\) looked wrong.",
        "remediation": "A multiple of \\(5\\) may end in \\(0\\) or in \\(5\\), and both endings have to be tried. Line \\(1\\) is true."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r1-C",
        "description": "Chose Line \\(3\\) (Ending in \\(5\\), the other cards in order are \\(0\\), \\(3\\), \\(8\\), giving \\(0\\), \\(3\\), \\(8\\), \\(5\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Judged the line in which the fault first becomes visible, because this is where a number is written with \\(0\\) at the front.",
        "remediation": "The decision to put \\(0\\) first was taken in Line \\(2\\), so Line \\(2\\) is the first mistake."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r1-D",
        "description": "Chose Line \\(4\\) (Dropping the \\(0\\), the number is \\(385\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Counted the digits of \\(385\\), found three where four are needed, and blamed the line that shows it.",
        "remediation": "Dropping the \\(0\\) was forced by Line \\(2\\), which put the \\(0\\) in the thousands place."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Girish checks a worked multiplication, one step to a line. Which line contains the first mistake? Puzzle: \\(2\\)☐\\(7 × 4 = 1\\),☐\\(48\\) Line \\(1\\): Units: \\(4 × 7 = 28\\). Line \\(2\\): Tens: \\(4 × 8 + 2 = 34\\). Line \\(3\\): Hundreds: \\(4 × 2 + 2 = 10\\). Line \\(4\\): \\(287 × 4 = 1\\,048\\).",
    "options": [
      {
        "text": "Line \\(1\\) (Units: \\(4 × 7 = 28\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Units: \\(4 × 7 = 28\\)). Expected this column to come to the \\(8\\) printed at the end of the product, so a total of \\(28\\) looked wrong; \\(28\\) writes \\(8\\) in the units place and keeps \\(2\\) tens, so Line \\(1\\) is right.",
        "misconceptionId": "G6-LINEJUDGE:r2-A"
      },
      {
        "text": "Line \\(2\\) (Tens: \\(4 × 8 + 2 = 34\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Tens: \\(4 × 8 + 2 = 34\\)). Took the \\(8\\) written down in Line \\(1\\) as the carry, so \\(4 × 8 + 8 = 40\\) was expected and the \\(34\\) looked wrong; the units column keeps \\(2\\) tens, not \\(8\\), so Line \\(2\\) is right.",
        "misconceptionId": "G6-LINEJUDGE:r2-B"
      },
      {
        "text": "Line \\(4\\) \\((287 × 4 = 1\\,048)\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) \\((287 × 4 = 1\\,048)\\). Multiplied again, found \\(1\\,148\\) and marked the line where the clash shows; that line only repeats the \\(0\\) hundreds that Line \\(3\\) gave, so Line \\(3\\) is the first wrong step.",
        "misconceptionId": "G6-STEP:r2-C"
      },
      {
        "text": "Line \\(3\\) (Hundreds: \\(4 × 2 + 2 = 10\\))",
        "correct": true,
        "feedback": "Correct. The tens column comes to \\(34\\), so it keeps \\(3\\) hundreds, and the hundreds column is \\(4 × 2 + 3 = 11\\), not \\(4 × 2 + 2 = 10\\). Line \\(3\\) carries \\(2\\) instead of \\(3\\), so it is the first wrong step."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a worked missing-digit puzzle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:r2-A",
        "description": "Chose Line \\(1\\) (Units: \\(4 × 7 = 28\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Expected this column to come to the \\(8\\) printed at the end of the product, so a total of \\(28\\) looked wrong; \\(28\\) writes \\(8\\) in the units place and keeps \\(2\\) tens, so Line \\(1\\) is right.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r2-B",
        "description": "Chose Line \\(2\\) (Tens: \\(4 × 8 + 2 = 34\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Took the \\(8\\) written down in Line \\(1\\) as the carry, so \\(4 × 8 + 8 = 40\\) was expected and the \\(34\\) looked wrong; the units column keeps \\(2\\) tens, not \\(8\\), so Line \\(2\\) is right.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-STEP:r2-C",
        "description": "Chose Line \\(4\\) \\((287 × 4 = 1\\,048)\\)",
        "rootCause": "Error Location Misidentified — Multiplied again, found \\(1\\,148\\) and marked the line where the clash shows; that line only repeats the \\(0\\) hundreds that Line \\(3\\) gave, so Line \\(3\\) is the first wrong step.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Manoj lines up runners in rows. In rows of \\(4\\) there is \\(1\\) runner left over. In rows of \\(7\\) there are \\(3\\) runners left over. He has fewer than \\(100\\) runners. What is the greatest number he could have?",
    "options": [
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Found a number that fits both conditions and stopped without looking for a greater one. \\(45\\) does leave \\(1\\) in rows of \\(4\\) \\((4 × 11 = 44)\\) and \\(3\\) in rows of \\(7\\) \\((7 × 6 = 42)\\), but the numbers that fit go up by \\(28\\), and \\(45 + 28 = 73\\) is still fewer than \\(100\\).",
        "misconceptionId": "G6-INCOMPLETE:r3-A"
      },
      {
        "text": "\\(87\\)",
        "correct": false,
        "feedback": "Chose \\(87\\). Read the \\(1\\) left over in rows of \\(4\\) as \\(1\\) short of a full row, so looked for a number leaving \\(3\\), since \\(4 × 21 = 84\\) and \\(87 − 84 = 3\\). A leftover is counted up from the last full row, so the number must leave \\(1\\), and \\(4 × 18 = 72\\) with \\(73 − 72 = 1\\).",
        "misconceptionId": "G6-REMAINDER:r3-B"
      },
      {
        "text": "\\(73\\)",
        "correct": true,
        "feedback": "Correct. Rows of \\(4\\) leave \\(1\\), since \\(4 × 18 = 72\\) and \\(73 − 72 = 1\\). Rows of \\(7\\) leave \\(3\\), since \\(7 × 10 = 70\\) and \\(73 − 70 = 3\\). The numbers that fit both are \\(17\\), \\(45\\) and \\(73\\), so \\(73\\) is the greatest one fewer than \\(100\\)."
      },
      {
        "text": "\\(99\\)",
        "correct": false,
        "feedback": "Chose \\(99\\). Swapped the two leftovers, looking for \\(3\\) left over in rows of \\(4\\) and \\(1\\) left over in rows of \\(7\\), since \\(4 × 24 = 96\\) with \\(99 − 96 = 3\\), and then \\(7 × 14 = 98\\) with \\(99 − 98 = 1\\). The rows of \\(4\\) must leave \\(1\\) and the rows of \\(7\\) must leave \\(3\\).",
        "misconceptionId": "G6-SWAP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number from two remainders by listing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r3-A",
        "description": "Chose \\(45\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found a number that fits both conditions and stopped without looking for a greater one.",
        "remediation": "\\(45\\) does leave \\(1\\) in rows of \\(4\\) \\((4 × 11 = 44)\\) and \\(3\\) in rows of \\(7\\) \\((7 × 6 = 42)\\), but the numbers that fit go up by \\(28\\), and \\(45 + 28 = 73\\) is still fewer than \\(100\\)."
      },
      {
        "misconceptionId": "G6-REMAINDER:r3-B",
        "description": "Chose \\(87\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Read the \\(1\\) left over in rows of \\(4\\) as \\(1\\) short of a full row, so looked for a number leaving \\(3\\), since \\(4 × 21 = 84\\) and \\(87 − 84 = 3\\).",
        "remediation": "A leftover is counted up from the last full row, so the number must leave \\(1\\), and \\(4 × 18 = 72\\) with \\(73 − 72 = 1\\)."
      },
      {
        "misconceptionId": "G6-SWAP:r3-D",
        "description": "Chose \\(99\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two leftovers, looking for \\(3\\) left over in rows of \\(4\\) and \\(1\\) left over in rows of \\(7\\), since \\(4 × 24 = 96\\) with \\(99 − 96 = 3\\), and then \\(7 × 14 = 98\\) with \\(99 − 98 = 1\\).",
        "remediation": "The rows of \\(4\\) must leave \\(1\\) and the rows of \\(7\\) must leave \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Leela numbers \\(8\\) stairs with consecutive whole numbers. The lowest stair is numbered \\(31\\). What is the total of the \\(8\\) numbers?",
    "options": [
      {
        "text": "\\(276\\)",
        "correct": true,
        "feedback": "Correct. The \\(8\\) numbers run from \\(31\\) to \\(31 + 7 = 38\\). Pair the lowest with the highest: \\(31 + 38 = 69\\), and \\(8 ÷ 2 = 4\\) pairs, so \\(4 × 69 = 276\\)."
      },
      {
        "text": "\\(272\\)",
        "correct": false,
        "feedback": "Chose \\(272\\). You halved \\(31 + 38 = 69\\) to get \\(34\\), dropping the leftover \\(1\\), and then \\(34 × 8 = 272\\). With \\(8\\) numbers no number sits in the middle, so pair the two ends instead: \\(4 × 69 = 276\\).",
        "misconceptionId": "G6-REMAINDER:r4-B"
      },
      {
        "text": "\\(238\\)",
        "correct": false,
        "feedback": "Chose \\(238\\). You added the numbers from \\(31\\) to \\(37\\) and left the highest stair out, \\(7 × 34 = 238\\). All \\(8\\) numbers count, and \\(238 + 38 = 276\\).",
        "misconceptionId": "G6-PAIRSUM:r4-C"
      },
      {
        "text": "\\(280\\)",
        "correct": false,
        "feedback": "Chose \\(280\\). You took the highest stair as \\(31 + 8 = 39\\), using \\(8\\) steps where \\(8\\) stairs have only \\(7\\), and then \\(4\\) pairs of \\(31 + 39 = 70\\) gave \\(4 × 70 = 280\\). The highest is \\(31 + 7 = 38\\), so \\(4 × 69 = 276\\).",
        "misconceptionId": "G6-FENCEPOST:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding \\(9\\) consecutive spine numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REMAINDER:r4-B",
        "description": "Chose \\(272\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — You halved \\(31 + 38 = 69\\) to get \\(34\\), dropping the leftover \\(1\\), and then \\(34 × 8 = 272\\).",
        "remediation": "With \\(8\\) numbers no number sits in the middle, so pair the two ends instead: \\(4 × 69 = 276\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:r4-C",
        "description": "Chose \\(238\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You added the numbers from \\(31\\) to \\(37\\) and left the highest stair out, \\(7 × 34 = 238\\).",
        "remediation": "All \\(8\\) numbers count, and \\(238 + 38 = 276\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:r4-D",
        "description": "Chose \\(280\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You took the highest stair as \\(31 + 8 = 39\\), using \\(8\\) steps where \\(8\\) stairs have only \\(7\\), and then \\(4\\) pairs of \\(31 + 39 = 70\\) gave \\(4 × 70 = 280\\).",
        "remediation": "The highest is \\(31 + 7 = 38\\), so \\(4 × 69 = 276\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Yamini has a whole number that both \\(4\\) and \\(6\\) divide exactly. Which statement about her number must be true?",
    "options": [
      {
        "text": "It is divisible by \\(24\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(24\\). Multiplied the two divisors, \\(4 × 6 = 24\\), and took the product as a divisor of her number, but \\(4\\) and \\(6\\) both divide \\(12\\), and \\(24\\) does not divide \\(12\\).",
        "misconceptionId": "G6-DIVCOUNT:r5-A"
      },
      {
        "text": "It is divisible by \\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(4 = 2 × 2\\) and \\(6 = 2 × 3\\), so her number holds two 2s and one \\(3\\), and \\(2 × 2 × 3 = 12\\) divides it."
      },
      {
        "text": "It has exactly \\(6\\) divisors",
        "correct": false,
        "feedback": "Chose It has exactly \\(6\\) divisors. Took the smallest such number, \\(12\\), and counted its divisors \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\) and \\(12\\), but \\(4\\) and \\(6\\) both divide \\(24\\), which has \\(8\\) divisors.",
        "misconceptionId": "G6-DIVCOUNT:r5-C"
      },
      {
        "text": "It is divisible by \\(8\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(8\\). Doubled the \\(4\\) because \\(6\\) is even as well, \\(4 × 2 = 8\\), but \\(4\\) and \\(6\\) both divide \\(12\\), and \\(8\\) does not divide \\(12\\).",
        "misconceptionId": "G6-PARITY:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding what must be true about a number from what divides it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:r5-A",
        "description": "Chose It is divisible by \\(24\\)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Multiplied the two divisors, \\(4 × 6 = 24\\), and took the product as a divisor of her number, but \\(4\\) and \\(6\\) both divide \\(12\\), and \\(24\\) does not divide \\(12\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:r5-C",
        "description": "Chose It has exactly \\(6\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Took the smallest such number, \\(12\\), and counted its divisors \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\) and \\(12\\), but \\(4\\) and \\(6\\) both divide \\(24\\), which has \\(8\\) divisors.",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-PARITY:r5-D",
        "description": "Chose It is divisible by \\(8\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Doubled the \\(4\\) because \\(6\\) is even as well, \\(4 × 2 = 8\\), but \\(4\\) and \\(6\\) both divide \\(12\\), and \\(8\\) does not divide \\(12\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Each ☐ in the puzzle is a missing digit. What number does ☐\\(7\\) stand for? Puzzle: ☐\\(7 + 4\\)☐ = \\(122\\)",
    "options": [
      {
        "text": "\\(77\\)",
        "correct": true,
        "feedback": "Correct. The units column adds \\(7\\) to the second box and must end in \\(2\\), so that box is \\(5\\), since \\(7 + 5 = 12\\), and \\(1\\) is carried. The tens column is then the first box plus \\(4\\) plus \\(1\\), and it must make \\(12\\), so the first box is \\(7\\). Check: \\(77 + 45 = 122\\)."
      },
      {
        "text": "\\(75\\)",
        "correct": false,
        "feedback": "Chose \\(75\\). Found the two missing digits, \\(7\\) for the tens box and \\(5\\) for the units box, and wrote them side by side instead of reading ☐\\(7\\) off the puzzle. The number wanted is \\(77\\).",
        "misconceptionId": "G6-WRONGOP:r6-B"
      },
      {
        "text": "\\(87\\)",
        "correct": false,
        "feedback": "Chose \\(87\\). Left the carry out of the tens column, so it was read as the box plus \\(4\\) making \\(12\\) and the box became \\(8\\). The units column gives \\(7 + 5 = 12\\), which carries \\(1\\), so the box is \\(7\\).",
        "misconceptionId": "G6-CARRY:r6-C"
      },
      {
        "text": "\\(82\\)",
        "correct": false,
        "feedback": "Chose \\(82\\). Took away only the printed part of the second number, \\(122 − 40 = 82\\), and ignored its units digit. The whole second number is \\(45\\), and \\(122 − 45 = 77\\).",
        "misconceptionId": "G6-UNITSDIGIT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a puzzle solved column by column with a carry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r6-B",
        "description": "Chose \\(75\\)",
        "rootCause": "Wrong Operation Substituted — Found the two missing digits, \\(7\\) for the tens box and \\(5\\) for the units box, and wrote them side by side instead of reading ☐\\(7\\) off the puzzle.",
        "remediation": "The number wanted is \\(77\\)."
      },
      {
        "misconceptionId": "G6-CARRY:r6-C",
        "description": "Chose \\(87\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Left the carry out of the tens column, so it was read as the box plus \\(4\\) making \\(12\\) and the box became \\(8\\).",
        "remediation": "The units column gives \\(7 + 5 = 12\\), which carries \\(1\\), so the box is \\(7\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r6-D",
        "description": "Chose \\(82\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Took away only the printed part of the second number, \\(122 − 40 = 82\\), and ignored its units digit.",
        "remediation": "The whole second number is \\(45\\), and \\(122 − 45 = 77\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "A \\(3\\)-digit palindrome has digits that add to \\(12\\). Which statement is not true for every such palindrome?",
    "options": [
      {
        "text": "The middle digit is even.",
        "correct": false,
        "feedback": "Chose The middle digit is even. Looked at \\(525\\) and read its middle digit as \\(5\\), the first digit, so it seemed odd. The middle digit of \\(525\\) is \\(2\\). Since \\(12\\) minus twice the outer digit is even, the statement is true.",
        "misconceptionId": "G6-PARITY:r7-A"
      },
      {
        "text": "The hundreds digit is at most \\(6\\).",
        "correct": false,
        "feedback": "Chose The hundreds digit is at most \\(6\\). Wondered whether a hundreds digit of \\(7\\) could work. It cannot, because \\(7 + 7 = 14\\) is already more than \\(12\\). So the statement is true, and the largest hundreds digit is \\(6\\).",
        "misconceptionId": "G6-COUNTEREX:r7-B"
      },
      {
        "text": "The number is a multiple of \\(3\\).",
        "correct": false,
        "feedback": "Chose The number is a multiple of \\(3\\). Mixed up the test for \\(3\\) with the test for \\(9\\) and doubted it, since \\(12\\) is not a multiple of \\(9\\). But \\(12\\) is a multiple of \\(3\\), so every such number is a multiple of \\(3\\). The statement is true.",
        "misconceptionId": "G6-LINEJUDGE:r7-C"
      },
      {
        "text": "The number is even.",
        "correct": true,
        "feedback": "Correct. The palindrome \\(363\\) has digits adding to \\(3 + 6 + 3 = 12\\) and it is odd, so the statement is not true for every such palindrome. The other three statements hold for \\(282\\), \\(363\\), \\(444\\), \\(525\\) and \\(606\\)."
      }
    ],
    "backward": "Chapter 3 of this grade covers the divisibility test for \\(3\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARITY:r7-A",
        "description": "Chose The middle digit is even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Looked at \\(525\\) and read its middle digit as \\(5\\), the first digit, so it seemed odd.",
        "remediation": "The middle digit of \\(525\\) is \\(2\\). Since \\(12\\) minus twice the outer digit is even, the statement is true."
      },
      {
        "misconceptionId": "G6-COUNTEREX:r7-B",
        "description": "Chose The hundreds digit is at most \\(6\\).",
        "rootCause": "Claim Accepted Without Checking It — Wondered whether a hundreds digit of \\(7\\) could work.",
        "remediation": "It cannot, because \\(7 + 7 = 14\\) is already more than \\(12\\). So the statement is true, and the largest hundreds digit is \\(6\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r7-C",
        "description": "Chose The number is a multiple of \\(3\\).",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Mixed up the test for \\(3\\) with the test for \\(9\\) and doubted it, since \\(12\\) is not a multiple of \\(9\\).",
        "remediation": "But \\(12\\) is a multiple of \\(3\\), so every such number is a multiple of \\(3\\). The statement is true."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "A school store card gives the pencils in a packet times the packets ordered, with two digits of the first number missing. What is the first number? Puzzle: \\(3\\)☐☐ × \\(7 = 2\\,296\\)",
    "options": [
      {
        "text": "\\(326\\)",
        "correct": false,
        "feedback": "Chose \\(326\\). Took the units digit \\(6\\) of the product as the units box, but \\(7 × 6 = 42\\) ends in \\(2\\), while \\(7 × 8 = 56\\) ends in \\(6\\), so the units digit is \\(8\\).",
        "misconceptionId": "G6-UNITSDIGIT:r8-A"
      },
      {
        "text": "\\(338\\)",
        "correct": false,
        "feedback": "Chose \\(338\\). Divided \\(2\\,296\\) by \\(7\\) and took \\(7\\) into \\(19\\) as \\(3\\), but \\(7 × 3 = 21\\) is more than \\(19\\), so the tens digit is \\(2\\), with \\(5\\) left over.",
        "misconceptionId": "G6-UNITSDIGIT:r8-B"
      },
      {
        "text": "\\(328\\)",
        "correct": true,
        "feedback": "Correct. Units: \\(7\\) × ☐ ends in \\(6\\), so the box is \\(8\\), and \\(7 × 8 = 56\\) writes \\(6\\) and carries \\(5\\). Tens: \\(7\\) × ☐ + \\(5\\) ends in \\(9\\), so the box is \\(2\\), since \\(7 × 2 + 5 = 19\\). Hundreds: \\(7 × 3 + 1 = 22\\). Check: \\(328 × 7 = 2\\,296\\)."
      },
      {
        "text": "\\(378\\)",
        "correct": false,
        "feedback": "Chose \\(378\\). Added the \\(5\\) carried from \\(7 × 8 = 56\\) to the tens digit itself, \\(2 + 5 = 7\\), but the carry is added inside the tens column, \\(7 × 2 + 5 = 19\\), so the tens digit stays \\(2\\).",
        "misconceptionId": "G6-UNITSDIGIT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding missing digits in a multiplication.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:r8-A",
        "description": "Chose \\(326\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Took the units digit \\(6\\) of the product as the units box, but \\(7 × 6 = 42\\) ends in \\(2\\), while \\(7 × 8 = 56\\) ends in \\(6\\), so the units digit is \\(8\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r8-B",
        "description": "Chose \\(338\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Divided \\(2\\,296\\) by \\(7\\) and took \\(7\\) into \\(19\\) as \\(3\\), but \\(7 × 3 = 21\\) is more than \\(19\\), so the tens digit is \\(2\\), with \\(5\\) left over.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r8-D",
        "description": "Chose \\(378\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added the \\(5\\) carried from \\(7 × 8 = 56\\) to the tens digit itself, \\(2 + 5 = 7\\), but the carry is added inside the tens column, \\(7 × 2 + 5 = 19\\), so the tens digit stays \\(2\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Nandini picks two numbers from the list. Which pair has a product with units digit \\(2\\)? List: \\(13\\), \\(18\\), \\(19\\), \\(27\\)",
    "options": [
      {
        "text": "\\(13\\) and \\(19\\)",
        "correct": false,
        "feedback": "Chose \\(13\\) and \\(19\\). Added the units digits, \\(3 + 9 = 12\\), instead of multiplying them. Multiplying gives \\(3 × 9 = 27\\), so the product ends in \\(7\\).",
        "misconceptionId": "G6-OPSWAP:r9-A"
      },
      {
        "text": "\\(13\\) and \\(27\\)",
        "correct": false,
        "feedback": "Chose \\(13\\) and \\(27\\). Multiplied the tens digits, \\(1 × 2 = 2\\), instead of the units digits. The units digits give \\(3 × 7 = 21\\), so the product ends in \\(1\\).",
        "misconceptionId": "G6-UNITSDIGIT:r9-B"
      },
      {
        "text": "\\(13\\) and \\(18\\)",
        "correct": false,
        "feedback": "Chose \\(13\\) and \\(18\\). Multiplied the units digits, \\(3 × 8 = 24\\), and read the tens digit \\(2\\) instead of the units digit \\(4\\).",
        "misconceptionId": "G6-UNITSDIGIT:r9-C"
      },
      {
        "text": "\\(18\\) and \\(19\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 9 = 72\\), so the product of \\(18\\) and \\(19\\) ends in \\(2\\). Indeed \\(18 × 19 = 342\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the units digit of a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r9-A",
        "description": "Chose \\(13\\) and \\(19\\)",
        "rootCause": "Wrong Operation Substituted — Added the units digits, \\(3 + 9 = 12\\), instead of multiplying them.",
        "remediation": "Multiplying gives \\(3 × 9 = 27\\), so the product ends in \\(7\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r9-B",
        "description": "Chose \\(13\\) and \\(27\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Multiplied the tens digits, \\(1 × 2 = 2\\), instead of the units digits.",
        "remediation": "The units digits give \\(3 × 7 = 21\\), so the product ends in \\(1\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r9-C",
        "description": "Chose \\(13\\) and \\(18\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Multiplied the units digits, \\(3 × 8 = 24\\), and read the tens digit \\(2\\) instead of the units digit \\(4\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Imran's machine follows the rule, taking the left input first. What is its output for the inputs in the table? Rule: a ⊕ \\(b = a × b + b\\) Table: Inputs — left \\(7\\), right \\(4\\)",
    "options": [
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). You put the right input in place of a and the left input in place of b, so you worked out \\(4 × 7 = 28\\) and \\(28 + 7 = 35\\). The left input, \\(7\\), goes in place of a: \\(7 × 4 = 28\\) and \\(28 + 4 = 32\\).",
        "misconceptionId": "G6-DEFOP:r10-A"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). You added where the rule multiplies, \\(7 + 4 = 11\\) and \\(11 + 4 = 15\\). The rule says \\(a × b\\), so \\(7 × 4 = 28\\) and \\(28 + 4 = 32\\).",
        "misconceptionId": "G6-DEFOP:r10-B"
      },
      {
        "text": "\\(32\\)",
        "correct": true,
        "feedback": "Correct. Put \\(7\\) in place of a and \\(4\\) in place of b: \\(7 × 4 = 28\\), then \\(28 + 4 = 32\\)."
      },
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). You used the left input in both places of the product, \\(7 × 7 = 49\\) and \\(49 + 4 = 53\\). The product is \\(a × b\\), which is \\(7 × 4 = 28\\), and \\(28 + 4 = 32\\).",
        "misconceptionId": "G6-DEFOP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for evaluating \\(6\\) ★ \\(5\\) under a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DEFOP:r10-A",
        "description": "Chose \\(35\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You put the right input in place of a and the left input in place of b, so you worked out \\(4 × 7 = 28\\) and \\(28 + 7 = 35\\).",
        "remediation": "The left input, \\(7\\), goes in place of a: \\(7 × 4 = 28\\) and \\(28 + 4 = 32\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:r10-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You added where the rule multiplies, \\(7 + 4 = 11\\) and \\(11 + 4 = 15\\).",
        "remediation": "The rule says \\(a × b\\), so \\(7 × 4 = 28\\) and \\(28 + 4 = 32\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:r10-D",
        "description": "Chose \\(53\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You used the left input in both places of the product, \\(7 × 7 = 49\\) and \\(49 + 4 = 53\\).",
        "remediation": "The product is \\(a × b\\), which is \\(7 × 4 = 28\\), and \\(28 + 4 = 32\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Saanvi finds that \\(180\\) has exactly \\(9\\) divisors less than \\(15\\). How many divisors of \\(180\\) are greater than \\(15\\)?",
    "options": [
      {
        "text": "\\(9\\) divisors",
        "correct": false,
        "feedback": "Chose \\(9\\) divisors. Paired each of the \\(9\\) smaller divisors with the divisor it multiplies with to give \\(180\\) and counted all \\(9\\) partners, but one partner is \\(15\\) itself, which is not greater than \\(15\\), so \\(9 − 1 = 8\\).",
        "misconceptionId": "G6-DIVCOUNT:r11-A"
      },
      {
        "text": "\\(8\\) divisors",
        "correct": true,
        "feedback": "Correct. Each divisor less than \\(15\\) pairs with one that multiplies with it to give \\(180\\), so the \\(9\\) of them give \\(9\\) larger partners. One of those partners is \\(15\\), because \\(12 × 15 = 180\\), and \\(15\\) is not greater than \\(15\\), so \\(9 − 1 = 8\\) divisors are greater than \\(15\\)."
      },
      {
        "text": "\\(18\\) divisors",
        "correct": false,
        "feedback": "Chose \\(18\\) divisors. Counted every divisor of \\(180\\), since \\(180 = 2^{2} × 3^{2} × 5\\) gives \\(3 × 3 × 2 = 18\\), and left out the words greater than \\(15\\).",
        "misconceptionId": "G6-CYCLE:r11-C"
      },
      {
        "text": "\\(17\\) divisors",
        "correct": false,
        "feedback": "Chose \\(17\\) divisors. Took the divisor \\(15\\) off the full count, \\(18 − 1 = 17\\), but the \\(9\\) divisors less than \\(15\\) are not greater than \\(15\\) either, so \\(18 − 9 − 1 = 8\\).",
        "misconceptionId": "G6-DIVCOUNT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the factors of a number that meet a condition.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:r11-A",
        "description": "Chose \\(9\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Paired each of the \\(9\\) smaller divisors with the divisor it multiplies with to give \\(180\\) and counted all \\(9\\) partners, but one partner is \\(15\\) itself, which is not greater than \\(15\\), so \\(9 − 1 = 8\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-CYCLE:r11-C",
        "description": "Chose \\(18\\) divisors",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Counted every divisor of \\(180\\), since \\(180 = 2^{2} × 3^{2} × 5\\) gives \\(3 × 3 × 2 = 18\\), and left out the words greater than \\(15\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:r11-D",
        "description": "Chose \\(17\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Took the divisor \\(15\\) off the full count, \\(18 − 1 = 17\\), but the \\(9\\) divisors less than \\(15\\) are not greater than \\(15\\) either, so \\(18 − 9 − 1 = 8\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Arjun multiplies the three numbers in the list. Is the product divisible by \\(5\\), and why? List: \\(12\\), \\(23\\), \\(34\\)",
    "options": [
      {
        "text": "No, because the product ends in \\(4\\).",
        "correct": true,
        "feedback": "Correct. Only the units digits decide the last digit: \\(2 × 3 = 6\\) and then \\(6 × 4 = 24\\), so the product ends in \\(4\\), and a number ending in \\(4\\) is not divisible by \\(5\\)."
      },
      {
        "text": "No, because the product ends in \\(6\\).",
        "correct": false,
        "feedback": "Chose No, because the product ends in \\(6\\). Multiplied the units digits of the first two numbers, \\(2 × 3 = 6\\), and stopped there, leaving the third number out. Its units digit counts too, and \\(6 × 4 = 24\\).",
        "misconceptionId": "G6-UNITSDIGIT:r12-B"
      },
      {
        "text": "No, because the product ends in \\(9\\).",
        "correct": false,
        "feedback": "Chose No, because the product ends in \\(9\\). Added the three units digits, \\(2 + 3 + 4 = 9\\), instead of multiplying them. They must be multiplied, and \\(2 × 3 = 6\\) then \\(6 × 4 = 24\\), so the product ends in \\(4\\).",
        "misconceptionId": "G6-OPSWAP:r12-C"
      },
      {
        "text": "Yes, because two of the numbers are even.",
        "correct": false,
        "feedback": "Chose Yes, because two of the numbers are even. Treated two even numbers as giving a multiple of \\(5\\), but being even says nothing about \\(5\\). The units digits give \\(2 × 3 = 6\\) and \\(6 × 4 = 24\\), so the product ends in \\(4\\).",
        "misconceptionId": "G6-COUNTEREX:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the units digit of a product and divisibility by \\(5\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:r12-B",
        "description": "Chose No, because the product ends in \\(6\\).",
        "rootCause": "Units Digit Found From the Wrong Digits — Multiplied the units digits of the first two numbers, \\(2 × 3 = 6\\), and stopped there, leaving the third number out.",
        "remediation": "Its units digit counts too, and \\(6 × 4 = 24\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r12-C",
        "description": "Chose No, because the product ends in \\(9\\).",
        "rootCause": "Wrong Operation Substituted — Added the three units digits, \\(2 + 3 + 4 = 9\\), instead of multiplying them.",
        "remediation": "They must be multiplied, and \\(2 × 3 = 6\\) then \\(6 × 4 = 24\\), so the product ends in \\(4\\)."
      },
      {
        "misconceptionId": "G6-COUNTEREX:r12-D",
        "description": "Chose Yes, because two of the numbers are even.",
        "rootCause": "Claim Accepted Without Checking It — Treated two even numbers as giving a multiple of \\(5\\), but being even says nothing about \\(5\\).",
        "remediation": "The units digits give \\(2 × 3 = 6\\) and \\(6 × 4 = 24\\), so the product ends in \\(4\\)."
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
  title: "Number Puzzles — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Digits and building numbers, units digits and remainders, factors, divisors and Euclid, missing digits and cryptarithms, sums, sequences and defined operations, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Read each question slowly: it tells you what a box or a letter may be and what a puzzle must satisfy. Take your time.</p>",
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
