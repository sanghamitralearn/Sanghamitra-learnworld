// Number Puzzles — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch14-number-puzzles-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch14NumberPuzzlesL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-14-number-puzzles";
const CHAPTER_NAME = "Number Puzzles";
const LEVEL = 3;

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
    "question": "Dev has the digit cards \\(8\\), \\(3\\), \\(6\\), \\(1\\). He makes a \\(4\\)-digit even number, using each card once. What is the largest number he can make?",
    "options": [
      {
        "text": "\\(8\\,631\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,631\\). Sorted all four cards from the largest, \\(8\\), \\(6\\), \\(3\\), \\(1\\), and ignored the condition. That number ends in \\(1\\), so it is odd. Ending in \\(6\\) gives \\(8\\,316\\).",
        "misconceptionId": "G6-INCOMPLETE:w1-A"
      },
      {
        "text": "\\(6\\,318\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,318\\). Put the larger even card, \\(8\\), last, which leaves only \\(6\\) for the thousands place. Putting \\(6\\) last and \\(8\\) first gives the larger number \\(8\\,316\\).",
        "misconceptionId": "G6-COMPARE:w1-B"
      },
      {
        "text": "\\(8\\,316\\)",
        "correct": true,
        "feedback": "Correct. The last digit must be even, \\(6\\) or \\(8\\). With \\(6\\) last, the other cards from the largest, \\(8\\), \\(3\\), \\(1\\), give \\(8\\,316\\). With \\(8\\) last, the number is \\(6\\,318\\), which is smaller."
      },
      {
        "text": "\\(8\\,136\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,136\\). Put the \\(6\\) last and the \\(8\\) first, but then wrote the middle cards as \\(1\\), \\(3\\). The larger card \\(3\\) belongs before \\(1\\), so the number is \\(8\\,316\\).",
        "misconceptionId": "G6-COMPARE:w1-D"
      }
    ],
    "retryHint": "Decide which cards may go last for the number to be even, then place the other cards from the largest.",
    "backward": "Chapter 1 of this grade covers odd and even numbers and place value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w1-A",
        "description": "Chose \\(8\\,631\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Sorted all four cards from the largest, \\(8\\), \\(6\\), \\(3\\), \\(1\\), and ignored the condition.",
        "remediation": "That number ends in \\(1\\), so it is odd. Ending in \\(6\\) gives \\(8\\,316\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:w1-B",
        "description": "Chose \\(6\\,318\\)",
        "rootCause": "Values Not Actually Compared — Put the larger even card, \\(8\\), last, which leaves only \\(6\\) for the thousands place.",
        "remediation": "Putting \\(6\\) last and \\(8\\) first gives the larger number \\(8\\,316\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:w1-D",
        "description": "Chose \\(8\\,136\\)",
        "rootCause": "Values Not Actually Compared — Put the \\(6\\) last and the \\(8\\) first, but then wrote the middle cards as \\(1\\), \\(3\\).",
        "remediation": "The larger card \\(3\\) belongs before \\(1\\), so the number is \\(8\\,316\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Two digits are missing from a sum on the maths club board. What is the first number? Puzzle: \\(1\\)☐\\(0 + 452\\) = ☐\\(42\\)",
    "options": [
      {
        "text": "\\(140\\)",
        "correct": false,
        "feedback": "Chose \\(140\\). Copied the tens digit \\(4\\) of \\(142\\) into the box, but the tens column holds the box + \\(5\\), which is \\(14\\), so the box is \\(9\\).",
        "misconceptionId": "G6-UNITSDIGIT:w2-A"
      },
      {
        "text": "\\(110\\)",
        "correct": false,
        "feedback": "Chose \\(110\\). Subtracted the smaller from the larger, \\(5 − 4 = 1\\), but the tens column adds up to \\(14\\), so the box is \\(14 − 5 = 9\\).",
        "misconceptionId": "G6-COMPARE:w2-B"
      },
      {
        "text": "\\(180\\)",
        "correct": false,
        "feedback": "Chose \\(180\\). Took off a carry that does not exist, \\(14 − 5 − 1 = 8\\), but the units column \\(0 + 2 = 2\\) carries nothing, so the box is \\(14 − 5 = 9\\).",
        "misconceptionId": "G6-CARRY:w2-C"
      },
      {
        "text": "\\(190\\)",
        "correct": true,
        "feedback": "Correct. Units: \\(0 + 2 = 2\\). Tens: ☐ + \\(5 = 14\\), so ☐ = \\(9\\) and the number is \\(190\\). Check: \\(190 + 452 = 642\\)."
      }
    ],
    "retryHint": "Start at the units column and decide what each column hands to the next one on its left.",
    "backward": "New in this chapter; no Stage 6 source covers a missing digit in a written sum; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:w2-A",
        "description": "Chose \\(140\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Copied the tens digit \\(4\\) of \\(142\\) into the box, but the tens column holds the box + \\(5\\), which is \\(14\\), so the box is \\(9\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-COMPARE:w2-B",
        "description": "Chose \\(110\\)",
        "rootCause": "Values Not Actually Compared — Subtracted the smaller from the larger, \\(5 − 4 = 1\\), but the tens column adds up to \\(14\\), so the box is \\(14 − 5 = 9\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-CARRY:w2-C",
        "description": "Chose \\(180\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Took off a carry that does not exist, \\(14 − 5 − 1 = 8\\), but the units column \\(0 + 2 = 2\\) carries nothing, so the box is \\(14 − 5 = 9\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Which of these products has \\(6\\) as its units digit?",
    "options": [
      {
        "text": "\\(12 × 23 × 31\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 3 = 6\\) and \\(6 × 1 = 6\\), so the product ends in \\(6\\). Indeed \\(12 × 23 × 31 = 8\\,556\\)."
      },
      {
        "text": "\\(14 × 15 × 17\\)",
        "correct": false,
        "feedback": "Chose \\(14 × 15 × 17\\). Added the last digits, \\(4 + 5 + 7 = 16\\), instead of multiplying them. Multiplying gives \\(4 × 5 = 20\\), then \\(0 × 7 = 0\\), so the product ends in \\(0\\).",
        "misconceptionId": "G6-OPSWAP:w3-B"
      },
      {
        "text": "\\(17 × 19 × 11\\)",
        "correct": false,
        "feedback": "Chose \\(17 × 19 × 11\\). Worked out \\(7 × 9 = 63\\) and read the tens digit \\(6\\) instead of the units digit \\(3\\). Then \\(3 × 1 = 3\\), so the product ends in \\(3\\).",
        "misconceptionId": "G6-UNITSDIGIT:w3-C"
      },
      {
        "text": "\\(13 × 12 × 17\\)",
        "correct": false,
        "feedback": "Chose \\(13 × 12 × 17\\). Stopped after the first two numbers: \\(3 × 2 = 6\\), but \\(17\\) still has to be multiplied in: \\(6 × 7 = 42\\), so the product ends in \\(2\\).",
        "misconceptionId": "G6-UNITSDIGIT:w3-D"
      }
    ],
    "retryHint": "Work out each product one factor at a time, then check the last digit of each answer.",
    "backward": "Chapter 1 of this grade, place value: the units digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w3-B",
        "description": "Chose \\(14 × 15 × 17\\)",
        "rootCause": "Wrong Operation Substituted — Added the last digits, \\(4 + 5 + 7 = 16\\), instead of multiplying them.",
        "remediation": "Multiplying gives \\(4 × 5 = 20\\), then \\(0 × 7 = 0\\), so the product ends in \\(0\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:w3-C",
        "description": "Chose \\(17 × 19 × 11\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Worked out \\(7 × 9 = 63\\) and read the tens digit \\(6\\) instead of the units digit \\(3\\).",
        "remediation": "Then \\(3 × 1 = 3\\), so the product ends in \\(3\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:w3-D",
        "description": "Chose \\(13 × 12 × 17\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Stopped after the first two numbers: \\(3 × 2 = 6\\), but \\(17\\) still has to be multiplied in: \\(6 × 7 = 42\\), so the product ends in \\(2\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Harsha counts the seats in a hall with \\(10\\) rows. Row \\(1\\) has \\(6\\) seats, and each row has \\(1\\) seat more than the row before, up to \\(15\\) seats in row \\(10\\). How many seats are in the hall?",
    "options": [
      {
        "text": "\\(210\\)",
        "correct": false,
        "feedback": "Chose \\(210\\). You made \\(10\\) pairs of rows, each worth \\(6 + 15 = 21\\), and \\(10 × 21 = 210\\). A pair uses two rows, so there are \\(10 ÷ 2 = 5\\) pairs, and \\(5 × 21 = 105\\).",
        "misconceptionId": "G6-FENCEPOST:w4-A"
      },
      {
        "text": "\\(105\\)",
        "correct": true,
        "feedback": "Correct. Row \\(1\\) and row \\(10\\) have \\(6 + 15 = 21\\) seats together, and so do row \\(2\\) and row \\(9\\), \\(7 + 14 = 21\\). There are \\(10 ÷ 2 = 5\\) such pairs, so \\(5 × 21 = 105\\)."
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). You multiplied the seats in the first row by the seats in the last row, \\(6 × 15 = 90\\). That is not a count of seats in all the rows. Five pairs of \\(21\\) give \\(5 × 21 = 105\\).",
        "misconceptionId": "G6-PAIRSUM:w4-C"
      },
      {
        "text": "\\(150\\)",
        "correct": false,
        "feedback": "Chose \\(150\\). You multiplied the number of rows by the seats in the last row, \\(10 × 15 = 150\\), as if every row were as big as row \\(10\\). The early rows are smaller, so the total is \\(5 × 21 = 105\\).",
        "misconceptionId": "G6-PAIRSUM:w4-D"
      }
    ],
    "retryHint": "Write the number of seats in each of the \\(10\\) rows, then add them in an order that gives friendly totals.",
    "backward": "New in this chapter; no Stage 6 source covers pairing the first with the last; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:w4-A",
        "description": "Chose \\(210\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You made \\(10\\) pairs of rows, each worth \\(6 + 15 = 21\\), and \\(10 × 21 = 210\\).",
        "remediation": "A pair uses two rows, so there are \\(10 ÷ 2 = 5\\) pairs, and \\(5 × 21 = 105\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:w4-C",
        "description": "Chose \\(90\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You multiplied the seats in the first row by the seats in the last row, \\(6 × 15 = 90\\).",
        "remediation": "That is not a count of seats in all the rows. Five pairs of \\(21\\) give \\(5 × 21 = 105\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:w4-D",
        "description": "Chose \\(150\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You multiplied the number of rows by the seats in the last row, \\(10 × 15 = 150\\), as if every row were as big as row \\(10\\).",
        "remediation": "The early rows are smaller, so the total is \\(5 × 21 = 105\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Wasim stacks \\(320\\) crates in equal stacks, so each stack size divides \\(320\\). How many divisors does \\(320\\) have?",
    "options": [
      {
        "text": "\\(12\\) divisors",
        "correct": false,
        "feedback": "Chose \\(12\\) divisors. Left out \\(1\\) and \\(320\\) from the full list, \\(14 − 2 = 12\\), but both divide \\(320\\), so the count is \\(14\\).",
        "misconceptionId": "G6-DIVCOUNT:w5-A"
      },
      {
        "text": "\\(7\\) divisors",
        "correct": false,
        "feedback": "Chose \\(7\\) divisors. Added the exponents of \\(2^{6} × 5\\), \\(6 + 1 = 7\\), instead of adding \\(1\\) to each exponent and multiplying, \\(7 × 2 = 14\\).",
        "misconceptionId": "G6-OPSWAP:w5-B"
      },
      {
        "text": "\\(14\\) divisors",
        "correct": true,
        "feedback": "Correct. \\(320 = 2^{6} × 5\\). Adding \\(1\\) to each exponent gives \\(6 + 1 = 7\\) and \\(1 + 1 = 2\\), and \\(7 × 2 = 14\\) divisors."
      },
      {
        "text": "\\(6\\) divisors",
        "correct": false,
        "feedback": "Chose \\(6\\) divisors. Multiplied the exponents, \\(6 × 1 = 6\\), without adding \\(1\\) to each first, but \\(6 + 1 = 7\\) and \\(1 + 1 = 2\\) give \\(7 × 2 = 14\\).",
        "misconceptionId": "G6-CYCLE:w5-D"
      }
    ],
    "retryHint": "Write \\(320\\) as a product of prime powers before you count anything.",
    "backward": "New in this chapter; no Stage 6 source covers counting divisors from the prime factorisation; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:w5-A",
        "description": "Chose \\(12\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Left out \\(1\\) and \\(320\\) from the full list, \\(14 − 2 = 12\\), but both divide \\(320\\), so the count is \\(14\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-OPSWAP:w5-B",
        "description": "Chose \\(7\\) divisors",
        "rootCause": "Wrong Operation Substituted — Added the exponents of \\(2^{6} × 5\\), \\(6 + 1 = 7\\), instead of adding \\(1\\) to each exponent and multiplying, \\(7 × 2 = 14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-CYCLE:w5-D",
        "description": "Chose \\(6\\) divisors",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Multiplied the exponents, \\(6 × 1 = 6\\), without adding \\(1\\) to each first, but \\(6 + 1 = 7\\) and \\(1 + 1 = 2\\) give \\(7 × 2 = 14\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Sameer multiplies \\(40\\) by the smallest whole number that makes a square. How many divisors of the square are multiples of \\(5\\)?",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Listed the \\(7\\) pairs of divisors and doubled them, \\(7 × 2 = 14\\), forgetting that \\(20\\) pairs with itself. That is one short of all \\(15\\) divisors, and it does not count only the multiples of \\(5\\).",
        "misconceptionId": "G6-DIVCOUNT:w6-A"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Counted all the divisors of \\(400\\), which are \\(5 × 3 = 15\\), instead of only the multiples of \\(5\\). The ones with no factor of \\(5\\) must be left out.",
        "misconceptionId": "G6-DIVCOUNT:w6-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Counted the even divisors, \\(4 × 3 = 12\\), instead of the multiples of \\(5\\). The question is about the 5s, not the 2s.",
        "misconceptionId": "G6-DIVCOUNT:w6-C"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(40 = 2 × 2 × 2 × 5\\), so the smallest multiplier is \\(2 × 5 = 10\\) and the square is \\(400 = 2 × 2 × 2 × 2 × 5 × 5\\). A divisor that is a multiple of \\(5\\) uses one or two 5s and any of the five powers of \\(2\\), \\(1\\), \\(2\\), \\(4\\), \\(8\\), \\(16\\), so \\(5 × 2 = 10\\)."
      }
    ],
    "retryHint": "Write \\(40\\) as a product of primes first, then see which prime must be doubled up to make a square.",
    "backward": "Chapter 3 of this grade, prime factorisation and listing factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:w6-A",
        "description": "Chose \\(14\\)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Listed the \\(7\\) pairs of divisors and doubled them, \\(7 × 2 = 14\\), forgetting that \\(20\\) pairs with itself.",
        "remediation": "That is one short of all \\(15\\) divisors, and it does not count only the multiples of \\(5\\)."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:w6-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Counted all the divisors of \\(400\\), which are \\(5 × 3 = 15\\), instead of only the multiples of \\(5\\).",
        "remediation": "The ones with no factor of \\(5\\) must be left out."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:w6-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Counted the even divisors, \\(4 × 3 = 12\\), instead of the multiples of \\(5\\).",
        "remediation": "The question is about the 5s, not the 2s."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Saanvi cuts ropes of \\(245\\) cm and \\(175\\) cm into equal pieces with none left over. What is the greatest possible length of a piece in centimetres?",
    "options": [
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. \\(245 ÷ 175 = 1\\) remainder \\(70\\), then \\(175 ÷ 70 = 2\\) remainder \\(35\\), then \\(70 ÷ 35 = 2\\) remainder \\(0\\), so the greatest piece is \\(35\\) cm."
      },
      {
        "text": "\\(175\\)",
        "correct": false,
        "feedback": "Chose \\(175\\). Stopped after the first division and gave the shorter rope, but \\(245 ÷ 175\\) leaves remainder \\(70\\), so pieces of \\(175\\) cm do not fit \\(245\\) cm exactly.",
        "misconceptionId": "G6-EUCLID:w7-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Took the quotient of the last division, \\(70 ÷ 35 = 2\\), as the length, but the length is the divisor that leaves remainder \\(0\\), which is \\(35\\).",
        "misconceptionId": "G6-EUCLID:w7-C"
      },
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). Stopped one step early, giving the first remainder \\(70\\) and skipping the last nonzero remainder, but \\(175 ÷ 70 = 2\\) remainder \\(35\\) and \\(70 ÷ 35 = 2\\) remainder \\(0\\) show the answer is \\(35\\).",
        "misconceptionId": "G6-EUCLID:w7-D"
      }
    ],
    "retryHint": "Divide the longer length by the shorter one, then decide what to divide next.",
    "backward": "New in this chapter; no Stage 6 source covers repeated division for the HCF; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EUCLID:w7-B",
        "description": "Chose \\(175\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Stopped after the first division and gave the shorter rope, but \\(245 ÷ 175\\) leaves remainder \\(70\\), so pieces of \\(175\\) cm do not fit \\(245\\) cm exactly.",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      },
      {
        "misconceptionId": "G6-EUCLID:w7-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Took the quotient of the last division, \\(70 ÷ 35 = 2\\), as the length, but the length is the divisor that leaves remainder \\(0\\), which is \\(35\\).",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      },
      {
        "misconceptionId": "G6-EUCLID:w7-D",
        "description": "Chose \\(70\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Stopped one step early, giving the first remainder \\(70\\) and skipping the last nonzero remainder, but \\(175 ÷ 70 = 2\\) remainder \\(35\\) and \\(70 ÷ 35 = 2\\) remainder \\(0\\) show the answer is \\(35\\).",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Arjun adds \\(4^{3}^{7}\\) and \\(9^{2}^{6}\\) to make a quiz code. Is the code divisible by \\(5\\), and why?",
    "options": [
      {
        "text": "No, because the code ends in \\(3\\).",
        "correct": false,
        "feedback": "Chose No, because the code ends in \\(3\\). Added only the bases, \\(4 + 9 = 13\\), and ignored both exponents. The exponents decide the last digits, and the code ends in \\(5\\).",
        "misconceptionId": "G6-CYCLE:w8-A"
      },
      {
        "text": "Yes, because the code ends in \\(5\\).",
        "correct": true,
        "feedback": "Correct. Powers of \\(4\\) end in \\(4\\), \\(6\\), \\(4\\), \\(6\\), and \\(37\\) is odd, so \\(4^{3}^{7}\\) ends in \\(4\\). Powers of \\(9\\) end in \\(9\\), \\(1\\), \\(9\\), \\(1\\), and \\(26\\) is even, so \\(9^{2}^{6}\\) ends in \\(1\\). Then \\(4 + 1 = 5\\), so the code ends in \\(5\\) and is divisible by \\(5\\)."
      },
      {
        "text": "No, because the code ends in \\(7\\).",
        "correct": false,
        "feedback": "Chose No, because the code ends in \\(7\\). Read \\(4^{3}^{7}\\) as ending in \\(6\\) by swapping the odd and even exponents, and \\(9^{2}^{6}\\) as ending in \\(1\\), so \\(6 + 1 = 7\\). An odd exponent gives \\(4\\), so the sum is \\(4 + 1 = 5\\).",
        "misconceptionId": "G6-CYCLE:w8-C"
      },
      {
        "text": "No, because the code ends in \\(4\\).",
        "correct": false,
        "feedback": "Chose No, because the code ends in \\(4\\). Took \\(9^{2}^{6}\\) to end in \\(0\\), as if an even power ended in \\(0\\), so \\(4 + 0 = 4\\). Powers of \\(9\\) end in \\(9\\) or \\(1\\), so \\(9^{2}^{6}\\) ends in \\(1\\).",
        "misconceptionId": "G6-CYCLE:w8-D"
      }
    ],
    "retryHint": "List the last digits of the first few powers of each number and look for how they repeat before you use the exponent.",
    "backward": "New in this chapter; no Stage 6 source covers units-digit cycles; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:w8-A",
        "description": "Chose No, because the code ends in \\(3\\).",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Added only the bases, \\(4 + 9 = 13\\), and ignored both exponents.",
        "remediation": "The exponents decide the last digits, and the code ends in \\(5\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:w8-C",
        "description": "Chose No, because the code ends in \\(7\\).",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Read \\(4^{3}^{7}\\) as ending in \\(6\\) by swapping the odd and even exponents, and \\(9^{2}^{6}\\) as ending in \\(1\\), so \\(6 + 1 = 7\\).",
        "remediation": "An odd exponent gives \\(4\\), so the sum is \\(4 + 1 = 5\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:w8-D",
        "description": "Chose No, because the code ends in \\(4\\).",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Took \\(9^{2}^{6}\\) to end in \\(0\\), as if an even power ended in \\(0\\), so \\(4 + 0 = 4\\).",
        "remediation": "Powers of \\(9\\) end in \\(9\\) or \\(1\\), so \\(9^{2}^{6}\\) ends in \\(1\\)."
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
    "question": "Farhan's house number has \\(4\\) digits. Its thousands digit is \\(6\\), its hundreds digit is \\(3\\), and its tens digit is twice its units digit. It is a multiple of \\(9\\). What is the greatest possible number?",
    "options": [
      {
        "text": "\\(6\\,336\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,336\\). Turned the relation round, so the units digit is twice the tens digit. The digit sum \\(6 + 3 + 3 + 6 = 18\\) fits a multiple of \\(9\\), but the tens digit must be twice the units digit, which gives \\(6\\,363\\).",
        "misconceptionId": "G6-UNITSDIGIT:d1-A"
      },
      {
        "text": "\\(6\\,363\\)",
        "correct": true,
        "feedback": "Correct. Try each units digit with its tens digit. Units \\(0\\) gives \\(6 + 3 + 0 + 0 = 9\\). Units \\(1\\), \\(2\\) and \\(4\\) give \\(6 + 3 + 2 + 1 = 12\\), \\(6 + 3 + 4 + 2 = 15\\) and \\(6 + 3 + 8 + 4 = 21\\), which are not multiples of \\(9\\). Units \\(3\\) gives \\(6 + 3 + 6 + 3 = 18\\). So the numbers are \\(6\\,300\\) and \\(6\\,363\\), and the greater is \\(6\\,363\\)."
      },
      {
        "text": "\\(6\\,300\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,300\\). Found the first case, units digit \\(0\\), with digit sum \\(6 + 3 + 0 + 0 = 9\\), and stopped. Units digit \\(3\\) also works, \\(6 + 3 + 6 + 3 = 18\\), and gives the greater number \\(6\\,363\\).",
        "misconceptionId": "G6-UNITSDIGIT:d1-C"
      },
      {
        "text": "\\(6\\,342\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,342\\). Used tens digit \\(4\\) and units digit \\(2\\), which keeps the tens digit twice the units digit. But \\(6 + 3 + 4 + 2 = 15\\), which is not a multiple of \\(9\\), so \\(6\\,342\\) fails.",
        "misconceptionId": "G6-UNITSDIGIT:d1-D"
      }
    ],
    "backward": "Chapter 3 of this grade covers the divisibility test for \\(9\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d1-A",
        "description": "Chose \\(6\\,336\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Turned the relation round, so the units digit is twice the tens digit.",
        "remediation": "The digit sum \\(6 + 3 + 3 + 6 = 18\\) fits a multiple of \\(9\\), but the tens digit must be twice the units digit, which gives \\(6\\,363\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d1-C",
        "description": "Chose \\(6\\,300\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Found the first case, units digit \\(0\\), with digit sum \\(6 + 3 + 0 + 0 = 9\\), and stopped.",
        "remediation": "Units digit \\(3\\) also works, \\(6 + 3 + 6 + 3 = 18\\), and gives the greater number \\(6\\,363\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d1-D",
        "description": "Chose \\(6\\,342\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Used tens digit \\(4\\) and units digit \\(2\\), which keeps the tens digit twice the units digit.",
        "remediation": "But \\(6 + 3 + 4 + 2 = 15\\), which is not a multiple of \\(9\\), so \\(6\\,342\\) fails."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Zoya adds the counting numbers from \\(1\\) to \\(8\\) and gets the two-digit number CD. Different letters are different digits and no number starts with \\(0\\). What is the least possible digit for A? Puzzle: AB − BA = CD",
    "options": [
      {
        "text": "\\(A = 5\\)",
        "correct": true,
        "feedback": "Correct. Pairing first with last, \\(1 + 8 = 9\\) four times gives \\(36\\), so CD = \\(36\\). AB − BA is \\(9\\) times the gap between A and B, so the gap is \\(36 ÷ 9 = 4\\). \\(B = 0\\) is not allowed, and \\(A = 5\\), \\(B = 1\\) works \\((51 − 15 = 36)\\)."
      },
      {
        "text": "\\(A = 4\\)",
        "correct": false,
        "feedback": "Chose \\(A = 4\\). Allowed a leading zero, so \\(B = 0\\) and \\(A = 4\\) with BA written \\(04\\), but no number starts with \\(0\\), so B cannot be \\(0\\) and A starts at \\(5\\).",
        "misconceptionId": "G6-CRYPTO:d2-B"
      },
      {
        "text": "\\(A = 1\\)",
        "correct": false,
        "feedback": "Chose \\(A = 1\\). Gave the least value of B, which is \\(1\\), instead of the least value of A, so \\(A = 1\\), but \\(A − B = 4\\) means A is at least \\(5\\).",
        "misconceptionId": "G6-COMPARE:d2-C"
      },
      {
        "text": "\\(A = 6\\)",
        "correct": false,
        "feedback": "Chose \\(A = 6\\). Added \\(1\\) to \\(9\\) as if the numbers ran \\(1\\) to \\(9\\), so CD = \\(45\\) and \\(A − B = 5\\), which gives \\(A = 6\\); but the numbers stop at \\(8\\), so CD = \\(36\\) and \\(A − B = 4\\).",
        "misconceptionId": "G6-PAIRSUM:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers adding consecutive numbers by pairing; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CRYPTO:d2-B",
        "description": "Chose \\(A = 4\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Allowed a leading zero, so \\(B = 0\\) and \\(A = 4\\) with BA written \\(04\\), but no number starts with \\(0\\), so B cannot be \\(0\\) and A starts at \\(5\\).",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G6-COMPARE:d2-C",
        "description": "Chose \\(A = 1\\)",
        "rootCause": "Values Not Actually Compared — Gave the least value of B, which is \\(1\\), instead of the least value of A, so \\(A = 1\\), but \\(A − B = 4\\) means A is at least \\(5\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d2-D",
        "description": "Chose \\(A = 6\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Added \\(1\\) to \\(9\\) as if the numbers ran \\(1\\) to \\(9\\), so CD = \\(45\\) and \\(A − B = 5\\), which gives \\(A = 6\\); but the numbers stop at \\(8\\), so CD = \\(36\\) and \\(A − B = 4\\).",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Nandini raises \\(7\\) to an exponent that is the least whole number leaving remainder \\(3\\) on division by \\(5\\) and remainder \\(2\\) on division by \\(4\\). What is the units digit of her answer? Table: Base \\(7\\) — \\(7^{1}\\) \\(7\\), \\(7^{2}\\) \\(49\\), \\(7^{3}\\) \\(343\\)",
    "options": [
      {
        "text": "units digit \\(3\\)",
        "correct": false,
        "feedback": "Chose units digit \\(3\\). Took the first number that leaves remainder \\(3\\) on division by \\(5\\), which is \\(3\\), and used it as the exponent without testing the division by \\(4\\), and \\(3 ÷ 4\\) leaves \\(3\\), not \\(2\\). The least number that fits both is \\(18\\).",
        "misconceptionId": "G6-CYCLE:d3-A"
      },
      {
        "text": "units digit \\(7\\)",
        "correct": false,
        "feedback": "Chose units digit \\(7\\). Found the exponent \\(18\\) but then gave the units digit of the base, \\(7\\), instead of using the cycle. The exponent decides the digit: \\(18 ÷ 4\\) leaves remainder \\(2\\), so the second digit, \\(9\\), is needed.",
        "misconceptionId": "G6-CYCLE:d3-B"
      },
      {
        "text": "units digit \\(1\\)",
        "correct": false,
        "feedback": "Chose units digit \\(1\\). Multiplied the two divisors, \\(5 × 4 = 20\\), and used \\(20\\) as the exponent. Then \\(20 ÷ 4\\) leaves remainder \\(0\\), which gives the last digit of \\(7\\), \\(9\\), \\(3\\), \\(1\\). The exponent is the least number fitting both remainders, \\(18\\).",
        "misconceptionId": "G6-CYCLE:d3-C"
      },
      {
        "text": "units digit \\(9\\)",
        "correct": true,
        "feedback": "Correct. Leaving remainder \\(3\\) on fives: \\(3\\), \\(8\\), \\(13\\), \\(18\\). Leaving remainder \\(2\\) on fours: \\(2\\), \\(6\\), \\(10\\), \\(14\\), \\(18\\). The least number on both lists is \\(18\\), and \\(18 ÷ 4\\) leaves remainder \\(2\\), so \\(7^{1}^{8}\\) ends in the second digit of \\(7\\), \\(9\\), \\(3\\), \\(1\\), which is \\(9\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers units-digit cycles; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:d3-A",
        "description": "Chose units digit \\(3\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Took the first number that leaves remainder \\(3\\) on division by \\(5\\), which is \\(3\\), and used it as the exponent without testing the division by \\(4\\), and \\(3 ÷ 4\\) leaves \\(3\\), not \\(2\\).",
        "remediation": "The least number that fits both is \\(18\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:d3-B",
        "description": "Chose units digit \\(7\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Found the exponent \\(18\\) but then gave the units digit of the base, \\(7\\), instead of using the cycle.",
        "remediation": "The exponent decides the digit: \\(18 ÷ 4\\) leaves remainder \\(2\\), so the second digit, \\(9\\), is needed."
      },
      {
        "misconceptionId": "G6-CYCLE:d3-C",
        "description": "Chose units digit \\(1\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Multiplied the two divisors, \\(5 × 4 = 20\\), and used \\(20\\) as the exponent.",
        "remediation": "Then \\(20 ÷ 4\\) leaves remainder \\(0\\), which gives the last digit of \\(7\\), \\(9\\), \\(3\\), \\(1\\). The exponent is the least number fitting both remainders, \\(18\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Neha adds the first few odd numbers, starting from \\(1\\). She adds at least \\(21\\) of them and at most \\(27\\), and her total ends in \\(4\\). What is her total?",
    "options": [
      {
        "text": "\\(576\\)",
        "correct": false,
        "feedback": "Chose \\(576\\). You looked for a count that ends in \\(4\\), found \\(24\\), and squared it, \\(24 × 24 = 576\\). The clue is about the total, not the count, and \\(576\\) ends in \\(6\\), so it fails.",
        "misconceptionId": "G6-UNITSDIGIT:d4-A"
      },
      {
        "text": "\\(441\\)",
        "correct": false,
        "feedback": "Chose \\(441\\). You squared the smallest allowed count, \\(21 × 21 = 441\\), without testing the clue. The total \\(441\\) ends in \\(1\\), not \\(4\\), so another count is needed.",
        "misconceptionId": "G6-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(484\\)",
        "correct": true,
        "feedback": "Correct. The first odd numbers add to the count times itself, as \\(1 + 3 + 5 = 9 = 3 × 3\\) shows. For counts from \\(21\\) to \\(27\\) the totals are \\(441\\), \\(484\\), \\(529\\), \\(576\\), \\(625\\), \\(676\\) and \\(729\\), and only \\(22 × 22 = 484\\) ends in \\(4\\)."
      },
      {
        "text": "\\(784\\)",
        "correct": false,
        "feedback": "Chose \\(784\\). You squared \\(28\\), \\(28 × 28 = 784\\), which ends in \\(4\\). But \\(28\\) is more than the \\(27\\) odd numbers she adds at most, so the count must be \\(22\\) and the total \\(22 × 22 = 484\\).",
        "misconceptionId": "G6-UNITSDIGIT:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the sum of the first odd numbers; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d4-A",
        "description": "Chose \\(576\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — You looked for a count that ends in \\(4\\), found \\(24\\), and squared it, \\(24 × 24 = 576\\).",
        "remediation": "The clue is about the total, not the count, and \\(576\\) ends in \\(6\\), so it fails."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-B",
        "description": "Chose \\(441\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — You squared the smallest allowed count, \\(21 × 21 = 441\\), without testing the clue.",
        "remediation": "The total \\(441\\) ends in \\(1\\), not \\(4\\), so another count is needed."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d4-D",
        "description": "Chose \\(784\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — You squared \\(28\\), \\(28 × 28 = 784\\), which ends in \\(4\\).",
        "remediation": "But \\(28\\) is more than the \\(27\\) odd numbers she adds at most, so the count must be \\(22\\) and the total \\(22 × 22 = 484\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Tarun lists \\(2 × 3\\), \\(2^{2} × 3\\), \\(2^{3} × 3\\) and so on, stopping at the last number that is less than \\(100\\). Exactly one number in his list ends in \\(8\\). How many divisors does that number have?",
    "options": [
      {
        "text": "\\(8\\) divisors",
        "correct": false,
        "feedback": "Chose \\(8\\) divisors. Left out \\(1\\) and \\(48\\) from the full list, \\(10 − 2 = 8\\), but both divide \\(48\\), so the count is \\(10\\).",
        "misconceptionId": "G6-DIVCOUNT:d5-A"
      },
      {
        "text": "\\(12\\) divisors",
        "correct": false,
        "feedback": "Chose \\(12\\) divisors. Picked \\(96\\), which ends in \\(6\\), and counted its divisors, \\(6 × 2 = 12\\), but the number that ends in \\(8\\) is \\(48\\), which has \\(10\\).",
        "misconceptionId": "G6-UNITSDIGIT:d5-B"
      },
      {
        "text": "\\(10\\) divisors",
        "correct": true,
        "feedback": "Correct. The numbers are \\(6\\), \\(12\\), \\(24\\), \\(48\\) and \\(96\\), and only \\(48\\) ends in \\(8\\). Then \\(48 = 2^{4} × 3\\), so \\(4 + 1 = 5\\) and \\(1 + 1 = 2\\), and \\(5 × 2 = 10\\) divisors."
      },
      {
        "text": "\\(5\\) divisors",
        "correct": false,
        "feedback": "Chose \\(5\\) divisors. Added the exponents \\(4\\) and \\(1\\) to get \\(5\\), but each exponent needs \\(1\\) added and the results multiplied, \\(5 × 2 = 10\\).",
        "misconceptionId": "G6-CYCLE:d5-D"
      }
    ],
    "backward": "Chapter 3 of this grade, factors and powers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:d5-A",
        "description": "Chose \\(8\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Left out \\(1\\) and \\(48\\) from the full list, \\(10 − 2 = 8\\), but both divide \\(48\\), so the count is \\(10\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d5-B",
        "description": "Chose \\(12\\) divisors",
        "rootCause": "Units Digit Found From the Wrong Digits — Picked \\(96\\), which ends in \\(6\\), and counted its divisors, \\(6 × 2 = 12\\), but the number that ends in \\(8\\) is \\(48\\), which has \\(10\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-CYCLE:d5-D",
        "description": "Chose \\(5\\) divisors",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Added the exponents \\(4\\) and \\(1\\) to get \\(5\\), but each exponent needs \\(1\\) added and the results multiplied, \\(5 × 2 = 10\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Tanvi adds the odd numbers in the list. What happens when her total is divided by \\(7\\)? List: \\(1\\), \\(3\\), \\(5\\), ..., \\(31\\)",
    "options": [
      {
        "text": "leaves remainder \\(4\\)",
        "correct": true,
        "feedback": "Correct. The list goes up in steps of \\(2\\), so there are \\((31 − 1) ÷ 2 + 1\\) numbers, and \\(30 ÷ 2 = 15\\), \\(15 + 1 = 16\\). The first and last add to \\(1 + 31 = 32\\), and \\(8\\) pairs give \\(32 × 8 = 256\\). Then \\(7 × 36 = 252\\) and \\(256 − 252 = 4\\)."
      },
      {
        "text": "leaves remainder \\(6\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(6\\). Added every whole number from \\(1\\) to \\(31\\) and not only the odd ones, so the total came to \\(496\\). Then \\(7 × 70 = 490\\) and \\(496 − 490 = 6\\). The list holds \\(16\\) numbers, and they add to \\(256\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-B"
      },
      {
        "text": "leaves remainder \\(1\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(1\\). Found \\(32 × 16 = 512\\) and forgot to halve it, so the total was twice too big. Then \\(7 × 73 = 511\\) and \\(512 − 511 = 1\\).",
        "misconceptionId": "G6-PAIRSUM:d6-C"
      },
      {
        "text": "leaves remainder \\(3\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(3\\). Divided only the last number, \\(31\\), by \\(7\\), since \\(7 × 4 = 28\\) and \\(31 − 28 = 3\\). The whole total must be divided, not one term.",
        "misconceptionId": "G6-INCOMPLETE:d6-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers summing a list by pairs; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d6-B",
        "description": "Chose leaves remainder \\(6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added every whole number from \\(1\\) to \\(31\\) and not only the odd ones, so the total came to \\(496\\).",
        "remediation": "Then \\(7 × 70 = 490\\) and \\(496 − 490 = 6\\). The list holds \\(16\\) numbers, and they add to \\(256\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d6-C",
        "description": "Chose leaves remainder \\(1\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Found \\(32 × 16 = 512\\) and forgot to halve it, so the total was twice too big.",
        "remediation": "Then \\(7 × 73 = 511\\) and \\(512 − 511 = 1\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-D",
        "description": "Chose leaves remainder \\(3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the last number, \\(31\\), by \\(7\\), since \\(7 × 4 = 28\\) and \\(31 − 28 = 3\\).",
        "remediation": "The whole total must be divided, not one term."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "A \\(3\\)-digit number is \\(198\\) more than its reversal. It is also a multiple of \\(4\\). What is the greatest number that fits?",
    "options": [
      {
        "text": "\\(986\\)",
        "correct": false,
        "feedback": "Chose \\(986\\). Took the digits \\(9\\), \\(8\\), \\(6\\) in decreasing order as the greatest, but \\(986 − 689 = 297\\), not \\(198\\). It is also not a multiple of \\(4\\), since \\(86 ÷ 4\\) leaves a remainder.",
        "misconceptionId": "G6-EUCLID:d7-A"
      },
      {
        "text": "\\(896\\)",
        "correct": true,
        "feedback": "Correct. A difference of \\(198\\) is \\(99 × 2\\), so the hundreds digit is \\(2\\) more than the units digit. Hundreds digit \\(9\\) ends in \\(7\\), which is odd, so it cannot be a multiple of \\(4\\). Hundreds digit \\(8\\) ends in \\(6\\), and \\(96 ÷ 4 = 24\\), so \\(896\\) fits, with \\(896 − 698 = 198\\)."
      },
      {
        "text": "\\(876\\)",
        "correct": false,
        "feedback": "Chose \\(876\\). Found a number that fits, \\(876 − 678 = 198\\) and \\(76 ÷ 4 = 19\\), but stopped at the tens digit \\(7\\). The tens digit can go up to \\(9\\), and \\(896\\) also fits and is greater.",
        "misconceptionId": "G6-UNITSDIGIT:d7-C"
      },
      {
        "text": "\\(897\\)",
        "correct": false,
        "feedback": "Chose \\(897\\). Took the greatest number that starts with \\(8\\) and ends in \\(7\\), but a gap of \\(1\\) between the end digits gives a difference of \\(99\\), since \\(897 − 798 = 99\\), not \\(198\\).",
        "misconceptionId": "G6-UNITSDIGIT:d7-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a number and its reversal; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EUCLID:d7-A",
        "description": "Chose \\(986\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Took the digits \\(9\\), \\(8\\), \\(6\\) in decreasing order as the greatest, but \\(986 − 689 = 297\\), not \\(198\\).",
        "remediation": "It is also not a multiple of \\(4\\), since \\(86 ÷ 4\\) leaves a remainder."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d7-C",
        "description": "Chose \\(876\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Found a number that fits, \\(876 − 678 = 198\\) and \\(76 ÷ 4 = 19\\), but stopped at the tens digit \\(7\\).",
        "remediation": "The tens digit can go up to \\(9\\), and \\(896\\) also fits and is greater."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d7-D",
        "description": "Chose \\(897\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Took the greatest number that starts with \\(8\\) and ends in \\(7\\), but a gap of \\(1\\) between the end digits gives a difference of \\(99\\), since \\(897 − 798 = 99\\), not \\(198\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Three digits are rubbed off Fatima's water meter card, where the earlier reading is taken away. The difference is divisible by \\(9\\). What is the greatest digit that can go in the tens place of the first number? Puzzle: \\(5\\)☐☐ − \\(205 = 32\\)☐",
    "options": [
      {
        "text": "☐ = \\(3\\) in the tens place",
        "correct": false,
        "feedback": "Chose ☐ = \\(3\\) in the tens place. Listed every way to fill the puzzle and took the greatest tens digit, \\(3\\) in \\(530 − 205 = 325\\), but \\(325\\) has digit sum \\(3 + 2 + 5 = 10\\), so it is not divisible by \\(9\\); the tens digit must be \\(2\\).",
        "misconceptionId": "G6-UNITSDIGIT:d8-A"
      },
      {
        "text": "☐ = \\(9\\) in the tens place",
        "correct": false,
        "feedback": "Chose ☐ = \\(9\\) in the tens place. Gave the units digit \\(9\\) of the first number \\(529\\), which is the wrong place; the tens digit of \\(529\\) is \\(2\\).",
        "misconceptionId": "G6-UNITSDIGIT:d8-B"
      },
      {
        "text": "☐ = \\(4\\) in the tens place",
        "correct": false,
        "feedback": "Chose ☐ = \\(4\\) in the tens place. Gave the units digit \\(4\\) of the difference \\(324\\), which is the wrong place; the tens digit of the first number \\(324 + 205 = 529\\) is \\(2\\).",
        "misconceptionId": "G6-UNITSDIGIT:d8-C"
      },
      {
        "text": "☐ = \\(2\\) in the tens place",
        "correct": true,
        "feedback": "Correct. The difference is between \\(320\\) and \\(329\\), and only \\(324\\) has digit sum \\(3 + 2 + 4 = 9\\), so it is the one divisible by \\(9\\). Then the first number is \\(324 + 205 = 529\\), so the tens digit is \\(2\\)."
      }
    ],
    "backward": "Chapter 3 of this grade, divisibility tests.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d8-A",
        "description": "Chose ☐ = \\(3\\) in the tens place",
        "rootCause": "Units Digit Found From the Wrong Digits — Listed every way to fill the puzzle and took the greatest tens digit, \\(3\\) in \\(530 − 205 = 325\\), but \\(325\\) has digit sum \\(3 + 2 + 5 = 10\\), so it is not divisible by \\(9\\); the tens digit must be \\(2\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d8-B",
        "description": "Chose ☐ = \\(9\\) in the tens place",
        "rootCause": "Units Digit Found From the Wrong Digits — Gave the units digit \\(9\\) of the first number \\(529\\), which is the wrong place; the tens digit of \\(529\\) is \\(2\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d8-C",
        "description": "Chose ☐ = \\(4\\) in the tens place",
        "rootCause": "Units Digit Found From the Wrong Digits — Gave the units digit \\(4\\) of the difference \\(324\\), which is the wrong place; the tens digit of the first number \\(324 + 205 = 529\\) is \\(2\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "A palindrome reads the same forwards and backwards. What is the least \\(3\\)-digit palindrome that leaves remainder \\(2\\) on division by \\(3\\) and remainder \\(7\\) on division by \\(8\\)?",
    "options": [
      {
        "text": "\\(101\\)",
        "correct": false,
        "feedback": "Chose \\(101\\). Found a palindrome that leaves remainder \\(2\\) on division by \\(3\\) \\((99 + 2 = 101)\\) and never tested the division by \\(8\\). \\(101 ÷ 8\\) leaves \\(5\\), not \\(7\\).",
        "misconceptionId": "G6-PALIN:d9-A"
      },
      {
        "text": "\\(151\\)",
        "correct": false,
        "feedback": "Chose \\(151\\). Found a palindrome that leaves remainder \\(7\\) on division by \\(8\\) \\((144 + 7 = 151)\\) and never tested the division by \\(3\\). \\(151 ÷ 3\\) leaves \\(1\\), not \\(2\\).",
        "misconceptionId": "G6-PALIN:d9-B"
      },
      {
        "text": "\\(119\\)",
        "correct": false,
        "feedback": "Chose \\(119\\). Took the first \\(3\\)-digit number on both remainder lists (\\(112 + 7 = 119\\) and \\(117 + 2 = 119\\)) without checking that it reads the same backwards. Reversed, \\(119\\) is \\(911\\).",
        "misconceptionId": "G6-PALIN:d9-C"
      },
      {
        "text": "\\(191\\)",
        "correct": true,
        "feedback": "Correct. Numbers leaving remainder \\(2\\) on division by \\(3\\) and remainder \\(7\\) on division by \\(8\\) form the list \\(23\\), \\(47\\), \\(71\\), \\(95\\), \\(119\\), \\(143\\), \\(167\\), \\(191\\). The first \\(3\\)-digit one that reads the same backwards is \\(191\\)."
      }
    ],
    "backward": "Chapter 13 of this grade, systematic listing in a fixed order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PALIN:d9-A",
        "description": "Chose \\(101\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Found a palindrome that leaves remainder \\(2\\) on division by \\(3\\) \\((99 + 2 = 101)\\) and never tested the division by \\(8\\).",
        "remediation": "\\(101 ÷ 8\\) leaves \\(5\\), not \\(7\\)."
      },
      {
        "misconceptionId": "G6-PALIN:d9-B",
        "description": "Chose \\(151\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Found a palindrome that leaves remainder \\(7\\) on division by \\(8\\) \\((144 + 7 = 151)\\) and never tested the division by \\(3\\).",
        "remediation": "\\(151 ÷ 3\\) leaves \\(1\\), not \\(2\\)."
      },
      {
        "misconceptionId": "G6-PALIN:d9-C",
        "description": "Chose \\(119\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Took the first \\(3\\)-digit number on both remainder lists (\\(112 + 7 = 119\\) and \\(117 + 2 = 119\\)) without checking that it reads the same backwards.",
        "remediation": "Reversed, \\(119\\) is \\(911\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Karthik starts with a whole number. He finds its ★ with \\(3\\), then finds that result's ★ with \\(5\\), and gets \\(87\\). What number did he start with? Rule: a ★ \\(b = 2 × a + b\\)",
    "options": [
      {
        "text": "\\(79\\)",
        "correct": false,
        "feedback": "Chose \\(79\\). You took away the \\(5\\) and the \\(3\\), \\(87 − 5 = 82\\) and \\(82 − 3 = 79\\), but you never undid the doubling. Undo each step fully by halving after taking away, \\(82 ÷ 2 = 41\\), \\(41 − 3 = 38\\), \\(38 ÷ 2 = 19\\).",
        "misconceptionId": "G6-WORKBACK:d10-A"
      },
      {
        "text": "\\(71\\)",
        "correct": false,
        "feedback": "Chose \\(71\\). You swapped a and b, so each step added \\(2 × 5 = 10\\) and then \\(2 × 3 = 6\\) to the start. Then \\(87 − 10 = 77\\) and \\(77 − 6 = 71\\). The rule doubles the first number, so work back as \\(87 − 5 = 82\\), \\(82 ÷ 2 = 41\\), \\(41 − 3 = 38\\), \\(38 ÷ 2 = 19\\).",
        "misconceptionId": "G6-DEFOP:d10-B"
      },
      {
        "text": "\\(19\\)",
        "correct": true,
        "feedback": "Correct. Work back from \\(87\\) by undoing the last step first. Then \\(87 − 5 = 82\\) and \\(82 ÷ 2 = 41\\). Then \\(41 − 3 = 38\\) and \\(38 ÷ 2 = 19\\). Check: \\(2 × 19 + 3 = 41\\) and \\(2 × 41 + 5 = 87\\)."
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). You undid only the last step, \\(87 − 5 = 82\\) and \\(82 ÷ 2 = 41\\), so \\(41\\) is the number before the last ★, not the start. Undo the first step too: \\(41 − 3 = 38\\) and \\(38 ÷ 2 = 19\\).",
        "misconceptionId": "G6-WORKBACK:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers working back through a defined operation; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:d10-A",
        "description": "Chose \\(79\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — You took away the \\(5\\) and the \\(3\\), \\(87 − 5 = 82\\) and \\(82 − 3 = 79\\), but you never undid the doubling.",
        "remediation": "Undo each step fully by halving after taking away, \\(82 ÷ 2 = 41\\), \\(41 − 3 = 38\\), \\(38 ÷ 2 = 19\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:d10-B",
        "description": "Chose \\(71\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You swapped a and b, so each step added \\(2 × 5 = 10\\) and then \\(2 × 3 = 6\\) to the start.",
        "remediation": "Then \\(87 − 10 = 77\\) and \\(77 − 6 = 71\\). The rule doubles the first number, so work back as \\(87 − 5 = 82\\), \\(82 ÷ 2 = 41\\), \\(41 − 3 = 38\\), \\(38 ÷ 2 = 19\\)."
      },
      {
        "misconceptionId": "G6-WORKBACK:d10-D",
        "description": "Chose \\(41\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — You undid only the last step, \\(87 − 5 = 82\\) and \\(82 ÷ 2 = 41\\), so \\(41\\) is the number before the last ★, not the start.",
        "remediation": "Undo the first step too: \\(41 − 3 = 38\\) and \\(38 ÷ 2 = 19\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Wasim finds how many divisors the sum of the first \\(20\\) odd numbers has. Which line contains the first mistake? Line \\(1\\): The sum of the first \\(20\\) odd numbers is \\(20 × 20 = 400\\). Line \\(2\\): \\(400 = 2^{3} × 5^{2}\\). Line \\(3\\): Adding \\(1\\) to each exponent gives \\(4\\) and \\(3\\), and \\(4 × 3 = 12\\). Line \\(4\\): So the sum has \\(12\\) divisors.",
    "options": [
      {
        "text": "Line \\(2\\) \\((400 = 2^{3} × 5^{2})\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{3} × 5^{2} = 8 × 25 = 200\\), not \\(400\\). Since \\(2^{4} × 5^{2} = 16 × 25 = 400\\), the exponents are \\(4\\) and \\(2\\), giving \\(5 × 3 = 15\\) divisors. Line \\(2\\) is the first mistake, even though later lines follow from it."
      },
      {
        "text": "Line \\(1\\) (The sum of the first \\(20\\) odd numbers is \\(20 × 20 = 400\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The sum of the first \\(20\\) odd numbers is \\(20 × 20 = 400\\)). Took the last odd number, \\(2 × 20 − 1 = 39\\), and worked out \\(20 × 39 ÷ 2 = 390\\), so \\(400\\) looked wrong. Pairing the first with the last gives \\(1 + 39 = 40\\), and \\(10\\) pairs of \\(40\\) make \\(400\\).",
        "misconceptionId": "G6-LINEJUDGE:d11-B"
      },
      {
        "text": "Line \\(3\\) (Adding \\(1\\) to each exponent gives \\(4\\) and \\(3\\), and \\(4 × 3 = 12\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Adding \\(1\\) to each exponent gives \\(4\\) and \\(3\\), and \\(4 × 3 = 12\\)). Added the two results, \\(4 + 3 = 7\\), so the \\(12\\) in this line looked wrong. The two counts multiply, so for the exponents Line \\(2\\) gives, \\(4 × 3 = 12\\) is right and the mistake is earlier.",
        "misconceptionId": "G6-LINEJUDGE:d11-C"
      },
      {
        "text": "Line \\(4\\) (So the sum has \\(12\\) divisors)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the sum has \\(12\\) divisors). Listed the divisors of \\(400\\) and counted \\(15\\) of them, so the \\(12\\) was wrong and this is the line that states it. The \\(12\\) was worked out in Line \\(3\\) from the exponents Line \\(2\\) gives, so Line \\(2\\) is the first mistake.",
        "misconceptionId": "G6-DIVCOUNT:d11-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers finding the first mistake in a worked count; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d11-B",
        "description": "Chose Line \\(1\\) (The sum of the first \\(20\\) odd numbers is \\(20 × 20 = 400\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Took the last odd number, \\(2 × 20 − 1 = 39\\), and worked out \\(20 × 39 ÷ 2 = 390\\), so \\(400\\) looked wrong.",
        "remediation": "Pairing the first with the last gives \\(1 + 39 = 40\\), and \\(10\\) pairs of \\(40\\) make \\(400\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d11-C",
        "description": "Chose Line \\(3\\) (Adding \\(1\\) to each exponent gives \\(4\\) and \\(3\\), and \\(4 × 3 = 12\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Added the two results, \\(4 + 3 = 7\\), so the \\(12\\) in this line looked wrong.",
        "remediation": "The two counts multiply, so for the exponents Line \\(2\\) gives, \\(4 × 3 = 12\\) is right and the mistake is earlier."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:d11-D",
        "description": "Chose Line \\(4\\) (So the sum has \\(12\\) divisors)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Listed the divisors of \\(400\\) and counted \\(15\\) of them, so the \\(12\\) was wrong and this is the line that states it.",
        "remediation": "The \\(12\\) was worked out in Line \\(3\\) from the exponents Line \\(2\\) gives, so Line \\(2\\) is the first mistake."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "In the puzzle, different letters are different digits and no number starts with \\(0\\). Is the product divisible by \\(9\\), and why? Puzzle: AB × \\(6\\) = BCB",
    "options": [
      {
        "text": "No, because the product is \\(444\\) and its digits add to \\(12\\).",
        "correct": false,
        "feedback": "Chose No, because the product is \\(444\\) and its digits add to \\(12\\). Took \\(B = 4\\), so the product lies between \\(404\\) and \\(494\\) and AB = \\(74\\), since \\(74 × 6 = 444\\). That makes C the same digit as B, which the puzzle does not allow, so \\(B = 4\\) fails and \\(B = 2\\) gives \\(42 × 6 = 252\\).",
        "misconceptionId": "G6-ORDER:d12-A"
      },
      {
        "text": "Yes, because the product is \\(252\\) and its digits add to \\(9\\).",
        "correct": true,
        "feedback": "Correct. In the units column \\(6 × B\\) must end in B, so \\(5 × B\\) ends in \\(0\\) and B is even. B cannot be \\(0\\) because BCB starts with B. The product is at most \\(6 × 99 = 594\\), so B is \\(2\\) or \\(4\\). If \\(B = 4\\), the product is between \\(404\\) and \\(494\\), so AB is between \\(68\\) and \\(82\\) and ends in \\(4\\), which is \\(74\\), and \\(6 × 74 = 444\\) makes C = B, not allowed. So \\(B = 2\\), the product is between \\(202\\) and \\(292\\), and AB is between \\(34\\) and \\(48\\) and ends in \\(2\\), which is \\(42\\), and \\(6 × 42 = 252\\). Its digits add to \\(2 + 5 + 2 = 9\\), so it is divisible by \\(9\\), and \\(9 × 28 = 252\\)."
      },
      {
        "text": "Yes, because the product is \\(414\\) and its digits add to \\(9\\).",
        "correct": false,
        "feedback": "Chose Yes, because the product is \\(414\\) and its digits add to \\(9\\). Matched only the hundreds and the units digit of BCB, taking \\(B = 4\\) and AB = \\(69\\), since \\(69 × 6 = 414\\), and forgot that AB must also end in B. The number multiplied is \\(42\\), so the product is \\(252\\).",
        "misconceptionId": "G6-UNITSDIGIT:d12-C"
      },
      {
        "text": "No, because the product is \\(242\\) and its digits add to \\(8\\).",
        "correct": false,
        "feedback": "Chose No, because the product is \\(242\\) and its digits add to \\(8\\). Found AB = \\(42\\), then multiplied by \\(6\\) and dropped the carried \\(1\\): the units column gives \\(2 × 6 = 12\\), and the tens column was written as \\(4 × 6 = 24\\) with nothing carried in, making \\(242\\). With the carry, \\(24 + 1 = 25\\), so the product is \\(252\\) and \\(2 + 5 + 2 = 9\\).",
        "misconceptionId": "G6-CARRY:d12-D"
      }
    ],
    "backward": "Chapter 3 of this grade, the divisibility test for \\(9\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDER:d12-A",
        "description": "Chose No, because the product is \\(444\\) and its digits add to \\(12\\).",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Took \\(B = 4\\), so the product lies between \\(404\\) and \\(494\\) and AB = \\(74\\), since \\(74 × 6 = 444\\).",
        "remediation": "That makes C the same digit as B, which the puzzle does not allow, so \\(B = 4\\) fails and \\(B = 2\\) gives \\(42 × 6 = 252\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d12-C",
        "description": "Chose Yes, because the product is \\(414\\) and its digits add to \\(9\\).",
        "rootCause": "Units Digit Found From the Wrong Digits — Matched only the hundreds and the units digit of BCB, taking \\(B = 4\\) and AB = \\(69\\), since \\(69 × 6 = 414\\), and forgot that AB must also end in B.",
        "remediation": "The number multiplied is \\(42\\), so the product is \\(252\\)."
      },
      {
        "misconceptionId": "G6-CARRY:d12-D",
        "description": "Chose No, because the product is \\(242\\) and its digits add to \\(8\\).",
        "rootCause": "Carry Missed or Doubled When Adding — Found AB = \\(42\\), then multiplied by \\(6\\) and dropped the carried \\(1\\): the units column gives \\(2 × 6 = 12\\), and the tens column was written as \\(4 × 6 = 24\\) with nothing carried in, making \\(242\\).",
        "remediation": "With the carry, \\(24 + 1 = 25\\), so the product is \\(252\\) and \\(2 + 5 + 2 = 9\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "The digit sum of a number is the total of its digits. Dev's ticket serial is the greatest \\(4\\)-digit multiple of \\(7\\). What is the digit sum of the serial?",
    "options": [
      {
        "text": "digit sum \\(36\\)",
        "correct": false,
        "feedback": "Chose digit sum \\(36\\). Used \\(9\\,999\\) itself, \\(9 + 9 + 9 + 9 = 36\\), without checking that it is a multiple of \\(7\\). Dividing gives \\(9\\,999 ÷ 7 = 1\\,428\\) remainder \\(3\\), so \\(9\\,999\\) is not a multiple of \\(7\\).",
        "misconceptionId": "G6-DIVCOUNT:d13-A"
      },
      {
        "text": "digit sum \\(34\\)",
        "correct": false,
        "feedback": "Chose digit sum \\(34\\). Subtracted \\(2\\) instead of the remainder \\(3\\) and used \\(9\\,997\\), with \\(9 + 9 + 9 + 7 = 34\\). But \\(9\\,997\\) is \\(1\\) more than the multiple \\(9\\,996\\), so it is not a multiple of \\(7\\).",
        "misconceptionId": "G6-WRONGOP:d13-B"
      },
      {
        "text": "digit sum \\(33\\)",
        "correct": true,
        "feedback": "Correct. Divide: \\(9\\,999 ÷ 7 = 1\\,428\\) remainder \\(3\\), since \\(7 × 1\\,428 = 9\\,996\\). The greatest multiple is \\(9\\,999 − 3 = 9\\,996\\), with digit sum \\(9 + 9 + 9 + 6 = 33\\)."
      },
      {
        "text": "digit sum \\(30\\)",
        "correct": false,
        "feedback": "Chose digit sum \\(30\\). Subtracted \\(6\\) and used \\(9\\,993\\), with \\(9 + 9 + 9 + 3 = 30\\). But \\(9\\,993\\) is \\(4\\) more than the multiple \\(9\\,989\\), since \\(7 × 1\\,427 = 9\\,989\\), so it is not a multiple of \\(7\\).",
        "misconceptionId": "G6-DIVRULE:d13-D"
      }
    ],
    "backward": "Chapter 3 of this grade covers multiples and division with a remainder.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:d13-A",
        "description": "Chose digit sum \\(36\\)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Used \\(9\\,999\\) itself, \\(9 + 9 + 9 + 9 = 36\\), without checking that it is a multiple of \\(7\\).",
        "remediation": "Dividing gives \\(9\\,999 ÷ 7 = 1\\,428\\) remainder \\(3\\), so \\(9\\,999\\) is not a multiple of \\(7\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d13-B",
        "description": "Chose digit sum \\(34\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(2\\) instead of the remainder \\(3\\) and used \\(9\\,997\\), with \\(9 + 9 + 9 + 7 = 34\\).",
        "remediation": "But \\(9\\,997\\) is \\(1\\) more than the multiple \\(9\\,996\\), so it is not a multiple of \\(7\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:d13-D",
        "description": "Chose digit sum \\(30\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Subtracted \\(6\\) and used \\(9\\,993\\), with \\(9 + 9 + 9 + 3 = 30\\).",
        "remediation": "But \\(9\\,993\\) is \\(4\\) more than the multiple \\(9\\,989\\), since \\(7 × 1\\,427 = 9\\,989\\), so it is not a multiple of \\(7\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Digits are hidden in the sum of two team scores. Of all the ways to fill the puzzle, what is the greatest total that is divisible by \\(3\\)? Puzzle: \\(4\\)☐\\(6 + 501\\) = ☐☐\\(7\\)",
    "options": [
      {
        "text": "\\(997\\)",
        "correct": false,
        "feedback": "Chose \\(997\\). Put \\(9\\) in every box, but \\(997\\) has digit sum \\(9 + 9 + 7 = 25\\), which is not divisible by \\(3\\), so the greatest total is lower.",
        "misconceptionId": "G6-EUCLID:d14-A"
      },
      {
        "text": "\\(987\\)",
        "correct": true,
        "feedback": "Correct. The totals are \\(907\\), \\(917\\), ..., \\(997\\). A total is divisible by \\(3\\) when its digit sum is, and \\(9 + 8 + 7 = 24\\) works while \\(9 + 9 + 7 = 25\\) does not. The greatest is \\(987\\)."
      },
      {
        "text": "\\(927\\)",
        "correct": false,
        "feedback": "Chose \\(927\\). Listed the totals from the least and stopped at the first one divisible by \\(3\\), which is \\(927\\), but the question asks for the greatest.",
        "misconceptionId": "G6-WRONGQ:d14-C"
      },
      {
        "text": "\\(957\\)",
        "correct": false,
        "feedback": "Chose \\(957\\). Added \\(9 + 8 + 7\\) as \\(23\\), so rejected \\(987\\) and went down to \\(957\\), but \\(9 + 8 + 7 = 24\\), which is divisible by \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:d14-D"
      }
    ],
    "backward": "Chapter 3 of this grade, divisibility tests.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EUCLID:d14-A",
        "description": "Chose \\(997\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Put \\(9\\) in every box, but \\(997\\) has digit sum \\(9 + 9 + 7 = 25\\), which is not divisible by \\(3\\), so the greatest total is lower.",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      },
      {
        "misconceptionId": "G6-WRONGQ:d14-C",
        "description": "Chose \\(927\\)",
        "rootCause": "Wrong Value Reported — Listed the totals from the least and stopped at the first one divisible by \\(3\\), which is \\(927\\), but the question asks for the greatest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d14-D",
        "description": "Chose \\(957\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Added \\(9 + 8 + 7\\) as \\(23\\), so rejected \\(987\\) and went down to \\(957\\), but \\(9 + 8 + 7 = 24\\), which is divisible by \\(3\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Kabir works out the units digit of \\(3^{4}^{7} × 8^{2}^{2}\\). Which line contains the first mistake? Table: Base \\(3\\) — \\(3^{1}\\) \\(3\\), \\(3^{2}\\) \\(9\\), \\(3^{3}\\) \\(27\\); Base \\(8\\) — \\(8^{1}\\) \\(8\\), \\(8^{2}\\) \\(64\\), \\(8^{3}\\) \\(512\\) Line \\(1\\): \\(3^{4}^{7}\\) ends in \\(7\\), since \\(47 ÷ 4\\) leaves remainder \\(3\\). Line \\(2\\): \\(8^{2}^{2}\\) ends in \\(2\\), since \\(22 ÷ 4\\) leaves remainder \\(2\\). Line \\(3\\): \\(7 × 2 = 14\\), so the product ends in \\(4\\). Line \\(4\\): A number ending in \\(4\\) is even, so the product is even.",
    "options": [
      {
        "text": "Line \\(2\\) (\\(8^{2}^{2}\\) ends in \\(2\\), since \\(22 ÷ 4\\) leaves remainder \\(2\\))",
        "correct": true,
        "feedback": "Correct. Remainder \\(2\\) points to the SECOND digit of \\(8\\), \\(4\\), \\(2\\), \\(6\\), which is \\(4\\), not the third digit \\(2\\), so \\(8^{2}^{2}\\) ends in \\(4\\). Then \\(7 × 4 = 28\\) and the product ends in \\(8\\). Line \\(3\\) goes wrong with Line \\(2\\), which is the first wrong line, although the product is indeed even."
      },
      {
        "text": "Line \\(1\\) (\\(3^{4}^{7}\\) ends in \\(7\\), since \\(47 ÷ 4\\) leaves remainder \\(3\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(3^{4}^{7}\\) ends in \\(7\\), since \\(47 ÷ 4\\) leaves remainder \\(3\\)). Treated the cycle \\(3\\), \\(9\\), \\(7\\), \\(1\\) as if it had only the two digits \\(3\\) and \\(9\\), so an odd exponent gave \\(3\\) and Line \\(1\\) looked wrong. The cycle has four digits and remainder \\(3\\) points to the third of them, \\(7\\), so Line \\(1\\) is right.",
        "misconceptionId": "G6-LINEJUDGE:d15-B"
      },
      {
        "text": "Line \\(3\\) (\\(7 × 2 = 14\\), so the product ends in \\(4\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(7 × 2 = 14\\), so the product ends in \\(4\\)). Believed that the whole of \\(14\\) is the ending, so the product should end in \\(14\\) and Line \\(3\\) looked wrong. An ending is one digit, \\(14\\) ends in \\(4\\), so Line \\(3\\) follows from Line \\(2\\).",
        "misconceptionId": "G6-LINEJUDGE:d15-C"
      },
      {
        "text": "Line \\(4\\) (A number ending in \\(4\\) is even, so the product is even)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (A number ending in \\(4\\) is even, so the product is even). Believed that a product with an odd factor is odd, and \\(3^{4}^{7}\\) is odd, so Line \\(4\\) looked wrong. A product with an even factor is even, and \\(8^{2}^{2}\\) is even, so Line \\(4\\) is right.",
        "misconceptionId": "G6-LINEJUDGE:d15-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers units-digit cycles; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d15-B",
        "description": "Chose Line \\(1\\) (\\(3^{4}^{7}\\) ends in \\(7\\), since \\(47 ÷ 4\\) leaves remainder \\(3\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Treated the cycle \\(3\\), \\(9\\), \\(7\\), \\(1\\) as if it had only the two digits \\(3\\) and \\(9\\), so an odd exponent gave \\(3\\) and Line \\(1\\) looked wrong.",
        "remediation": "The cycle has four digits and remainder \\(3\\) points to the third of them, \\(7\\), so Line \\(1\\) is right."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d15-C",
        "description": "Chose Line \\(3\\) (\\(7 × 2 = 14\\), so the product ends in \\(4\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Believed that the whole of \\(14\\) is the ending, so the product should end in \\(14\\) and Line \\(3\\) looked wrong.",
        "remediation": "An ending is one digit, \\(14\\) ends in \\(4\\), so Line \\(3\\) follows from Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d15-D",
        "description": "Chose Line \\(4\\) (A number ending in \\(4\\) is even, so the product is even)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Believed that a product with an odd factor is odd, and \\(3^{4}^{7}\\) is odd, so Line \\(4\\) looked wrong.",
        "remediation": "A product with an even factor is even, and \\(8^{2}^{2}\\) is even, so Line \\(4\\) is right."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Jyoti adds \\(7\\) consecutive whole numbers. Her total has three digits, with hundreds digit \\(3\\) and tens digit \\(4\\). What is the smallest of the \\(7\\) numbers?",
    "options": [
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). You divided the total by \\(7\\), \\(343 ÷ 7 = 49\\), which gives the middle number, and then gave it as the smallest. The smallest is \\(3\\) less than the middle: \\(49 − 3 = 46\\).",
        "misconceptionId": "G6-PAIRSUM:d16-A"
      },
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). You counted up from the middle number, \\(49 + 3 = 52\\), and that is the largest of the \\(7\\) numbers, not the smallest. Count down instead: \\(49 − 3 = 46\\).",
        "misconceptionId": "G6-PAIRSUM:d16-B"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). You took the count away from the middle number, \\(49 − 7 = 42\\), but the \\(7\\) numbers sit \\(3\\) steps down and \\(3\\) steps up from the middle. The smallest is \\(49 − 3 = 46\\).",
        "misconceptionId": "G6-FENCEPOST:d16-C"
      },
      {
        "text": "\\(46\\)",
        "correct": true,
        "feedback": "Correct. Seven consecutive numbers add to \\(7\\) times the middle number, so the total is a multiple of \\(7\\). The only multiple of \\(7\\) from \\(340\\) to \\(349\\) is \\(343\\), since \\(7 × 48 = 336\\), \\(7 × 49 = 343\\) and \\(7 × 50 = 350\\). The middle number is \\(343 ÷ 7 = 49\\), and the smallest is \\(49 − 3 = 46\\)."
      }
    ],
    "backward": "Chapter 3 of this grade, multiples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRSUM:d16-A",
        "description": "Chose \\(49\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You divided the total by \\(7\\), \\(343 ÷ 7 = 49\\), which gives the middle number, and then gave it as the smallest.",
        "remediation": "The smallest is \\(3\\) less than the middle: \\(49 − 3 = 46\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d16-B",
        "description": "Chose \\(52\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You counted up from the middle number, \\(49 + 3 = 52\\), and that is the largest of the \\(7\\) numbers, not the smallest.",
        "remediation": "Count down instead: \\(49 − 3 = 46\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d16-C",
        "description": "Chose \\(42\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You took the count away from the middle number, \\(49 − 7 = 42\\), but the \\(7\\) numbers sit \\(3\\) steps down and \\(3\\) steps up from the middle.",
        "remediation": "The smallest is \\(49 − 3 = 46\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Varun wants the smallest whole number that ends in \\(0\\) and has exactly \\(9\\) divisors. What is it?",
    "options": [
      {
        "text": "\\(100\\)",
        "correct": true,
        "feedback": "Correct. Ending in \\(0\\) means \\(10\\) divides it, so \\(2\\) and \\(5\\) are both factors. Exactly \\(9\\) divisors with two primes needs \\(3 × 3\\), so both exponents are \\(2\\): \\(2^{2} × 5^{2} = 100\\), and \\(3 × 3 = 9\\) divisors."
      },
      {
        "text": "\\(225\\)",
        "correct": false,
        "feedback": "Chose \\(225\\). Used \\(3^{2} × 5^{2} = 225\\) for \\(9\\) divisors, but \\(225\\) ends in \\(5\\), and a number that ends in \\(0\\) needs both \\(2\\) and \\(5\\) as factors.",
        "misconceptionId": "G6-CYCLE:d17-B"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Took the product of the first primes with exponents \\(2\\) and \\(2\\), \\(2^{2} × 3^{2} = 36\\), which has \\(9\\) divisors, but \\(36\\) ends in \\(6\\), not \\(0\\).",
        "misconceptionId": "G6-CYCLE:d17-C"
      },
      {
        "text": "\\(256\\)",
        "correct": false,
        "feedback": "Chose \\(256\\). Used one prime, \\(2^{8}\\), because \\(8 + 1 = 9\\) divisors, but \\(256\\) ends in \\(6\\), and a number that ends in \\(0\\) must also have \\(5\\) as a factor.",
        "misconceptionId": "G6-CYCLE:d17-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the least number with a given count of divisors; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:d17-B",
        "description": "Chose \\(225\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Used \\(3^{2} × 5^{2} = 225\\) for \\(9\\) divisors, but \\(225\\) ends in \\(5\\), and a number that ends in \\(0\\) needs both \\(2\\) and \\(5\\) as factors.",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-CYCLE:d17-C",
        "description": "Chose \\(36\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Took the product of the first primes with exponents \\(2\\) and \\(2\\), \\(2^{2} × 3^{2} = 36\\), which has \\(9\\) divisors, but \\(36\\) ends in \\(6\\), not \\(0\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-CYCLE:d17-D",
        "description": "Chose \\(256\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Used one prime, \\(2^{8}\\), because \\(8 + 1 = 9\\) divisors, but \\(256\\) ends in \\(6\\), and a number that ends in \\(0\\) must also have \\(5\\) as a factor.",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Tanvi claims that when a product of two whole numbers ends in \\(0\\), one of the two numbers ends in \\(0\\). Which example shows her claim is false?",
    "options": [
      {
        "text": "\\(30 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(30 × 7\\). Tested only this example, where the units digits give \\(0 × 7 = 0\\) and \\(30\\) does end in \\(0\\), so the claim fits here. An example that fits cannot show a claim is false.",
        "misconceptionId": "G6-ALWAYSTRUE:d18-A"
      },
      {
        "text": "\\(11 × 20\\)",
        "correct": false,
        "feedback": "Chose \\(11 × 20\\). Thought a product ending in \\(0\\) needs both numbers to be even, and \\(11\\) is odd. Being even is not the test, and \\(20\\) ends in \\(0\\), so the claim fits here.",
        "misconceptionId": "G6-DIVTEST:d18-B"
      },
      {
        "text": "\\(40 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(40 × 3\\). Read the claim as needing both numbers to end in \\(0\\), and \\(3\\) does not, so this looked like a breaker. The claim asks for one of the two, and \\(40\\) ends in \\(0\\).",
        "misconceptionId": "G6-COUNTEREX:d18-C"
      },
      {
        "text": "\\(5 × 12\\)",
        "correct": true,
        "feedback": "Correct. The units digits decide the last digit, and \\(5 × 2 = 10\\), so \\(5 × 12 = 60\\) ends in \\(0\\): a number ending in \\(5\\) and an even number make a multiple of \\(10\\). Neither \\(5\\) nor \\(12\\) ends in \\(0\\), so the claim fails here. In \\(30 × 7 = 210\\), \\(40 × 3 = 120\\) and \\(11 × 20 = 220\\) the product ends in \\(0\\) and one number does end in \\(0\\)."
      }
    ],
    "backward": "Chapter 3 of this grade, divisibility by \\(5\\) and by \\(10\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d18-A",
        "description": "Chose \\(30 × 7\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested only this example, where the units digits give \\(0 × 7 = 0\\) and \\(30\\) does end in \\(0\\), so the claim fits here.",
        "remediation": "An example that fits cannot show a claim is false."
      },
      {
        "misconceptionId": "G6-DIVTEST:d18-B",
        "description": "Chose \\(11 × 20\\)",
        "rootCause": "Divisibility Test Misapplied — Thought a product ending in \\(0\\) needs both numbers to be even, and \\(11\\) is odd.",
        "remediation": "Being even is not the test, and \\(20\\) ends in \\(0\\), so the claim fits here."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d18-C",
        "description": "Chose \\(40 × 3\\)",
        "rootCause": "Claim Accepted Without Checking It — Read the claim as needing both numbers to end in \\(0\\), and \\(3\\) does not, so this looked like a breaker.",
        "remediation": "The claim asks for one of the two, and \\(40\\) ends in \\(0\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "Heena claims that the sum of the first few odd numbers always has an even digit sum. Which example shows the claim is false?",
    "options": [
      {
        "text": "The first \\(8\\) odd numbers",
        "correct": false,
        "feedback": "Chose The first \\(8\\) odd numbers. Took the total as \\(8 × 7 = 56\\), with digit sum \\(5 + 6 = 11\\), which is odd. But the first \\(8\\) odd numbers add to \\(8 × 8 = 64\\), with digit sum \\(6 + 4 = 10\\), which is even, so the claim holds here.",
        "misconceptionId": "G6-DIVRULE:d19-A"
      },
      {
        "text": "The first \\(12\\) odd numbers",
        "correct": true,
        "feedback": "Correct. The first \\(12\\) odd numbers add to \\(12 × 12 = 144\\), and the digit sum of \\(144\\) is \\(1 + 4 + 4 = 9\\), which is odd. So this example breaks the claim."
      },
      {
        "text": "The first \\(11\\) odd numbers",
        "correct": false,
        "feedback": "Chose The first \\(11\\) odd numbers. Took the last odd number, \\(21\\), as the total, with digit sum \\(2 + 1 = 3\\), which is odd. But the first \\(11\\) odd numbers add to \\(11 × 11 = 121\\), with digit sum \\(1 + 2 + 1 = 4\\), which is even, so the claim holds here.",
        "misconceptionId": "G6-FENCEPOST:d19-C"
      },
      {
        "text": "The first \\(13\\) odd numbers",
        "correct": false,
        "feedback": "Chose The first \\(13\\) odd numbers. Squared \\(12\\) instead of \\(13\\), so the total looked like \\(144\\), with digit sum \\(9\\), which is odd. But the first \\(13\\) odd numbers add to \\(13 × 13 = 169\\), with digit sum \\(1 + 6 + 9 = 16\\), which is even, so the claim holds here.",
        "misconceptionId": "G6-DIVRULE:d19-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers sums of the first odd numbers; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d19-A",
        "description": "Chose The first \\(8\\) odd numbers",
        "rootCause": "Divisibility Test Chosen Wrongly — Took the total as \\(8 × 7 = 56\\), with digit sum \\(5 + 6 = 11\\), which is odd.",
        "remediation": "But the first \\(8\\) odd numbers add to \\(8 × 8 = 64\\), with digit sum \\(6 + 4 = 10\\), which is even, so the claim holds here."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d19-C",
        "description": "Chose The first \\(11\\) odd numbers",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Took the last odd number, \\(21\\), as the total, with digit sum \\(2 + 1 = 3\\), which is odd.",
        "remediation": "But the first \\(11\\) odd numbers add to \\(11 × 11 = 121\\), with digit sum \\(1 + 2 + 1 = 4\\), which is even, so the claim holds here."
      },
      {
        "misconceptionId": "G6-DIVRULE:d19-D",
        "description": "Chose The first \\(13\\) odd numbers",
        "rootCause": "Divisibility Test Chosen Wrongly — Squared \\(12\\) instead of \\(13\\), so the total looked like \\(144\\), with digit sum \\(9\\), which is odd.",
        "remediation": "But the first \\(13\\) odd numbers add to \\(13 × 13 = 169\\), with digit sum \\(1 + 6 + 9 = 16\\), which is even, so the claim holds here."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "The maths club board sets this multiplication with letters for digits. Different letters are different digits and no number starts with \\(0\\). What digit is B? Puzzle: AB × \\(9\\) = CDC",
    "options": [
      {
        "text": "\\(B = 9\\)",
        "correct": false,
        "feedback": "Chose \\(B = 9\\). Listed AB from \\(10\\) upwards and stopped at \\(19 × 9 = 171\\), which fits the pattern CDC, but then C = \\(A = 1\\) and different letters are different digits.",
        "misconceptionId": "G6-CRYPTO:d20-A"
      },
      {
        "text": "\\(B = 8\\)",
        "correct": false,
        "feedback": "Chose \\(B = 8\\). Gave B the digit of A, which is \\(8\\), but with \\(B = 8\\) the only fit is \\(28 × 9 = 252\\), where A and C are both \\(2\\), so different letters fail.",
        "misconceptionId": "G6-CRYPTO:d20-B"
      },
      {
        "text": "\\(B = 3\\)",
        "correct": true,
        "feedback": "Correct. The units digit of \\(9 × B\\) is C, so B + C = \\(10\\). Listing AB × \\(9\\) for three-digit palindromes CDC, only \\(83 × 9 = 747\\) has all four letters different, so \\(A = 8\\), \\(B = 3\\), C = \\(7\\), D = \\(4\\)."
      },
      {
        "text": "\\(B = 7\\)",
        "correct": false,
        "feedback": "Chose \\(B = 7\\). Gave B the digit of C, which is \\(7\\), but with \\(B = 7\\) the only fit is \\(37 × 9 = 333\\), where A, C and D repeat a digit, so different letters fail.",
        "misconceptionId": "G6-CRYPTO:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers units digits of products in letter puzzles; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CRYPTO:d20-A",
        "description": "Chose \\(B = 9\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Listed AB from \\(10\\) upwards and stopped at \\(19 × 9 = 171\\), which fits the pattern CDC, but then C = \\(A = 1\\) and different letters are different digits.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G6-CRYPTO:d20-B",
        "description": "Chose \\(B = 8\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Gave B the digit of A, which is \\(8\\), but with \\(B = 8\\) the only fit is \\(28 × 9 = 252\\), where A and C are both \\(2\\), so different letters fail.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G6-CRYPTO:d20-D",
        "description": "Chose \\(B = 7\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Gave B the digit of C, which is \\(7\\), but with \\(B = 7\\) the only fit is \\(37 × 9 = 333\\), where A, C and D repeat a digit, so different letters fail.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Ishaan claims that whenever a power of \\(7\\) ends in \\(3\\), its exponent is a multiple of \\(3\\). Which exponent shows that the claim is false?",
    "options": [
      {
        "text": "Exponent \\(10\\)",
        "correct": false,
        "feedback": "Chose Exponent \\(10\\). Counted the cycle \\(7\\), \\(9\\), \\(3\\), \\(1\\) from \\(0\\), so remainder \\(2\\) gave the third digit, \\(3\\). But \\(10 ÷ 4\\) leaves \\(2\\), which is the second digit, \\(9\\), so \\(7^{1}^{0}\\) ends in \\(9\\) and does not meet the claim's condition.",
        "misconceptionId": "G6-CYCLE:d21-A"
      },
      {
        "text": "Exponent \\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(11 ÷ 4\\) leaves \\(3\\), so \\(7^{1}^{1}\\) ends in \\(3\\), but \\(11\\) is not a multiple of \\(3\\), so the claim fails. The other powers end in \\(9\\), \\(7\\) and \\(3\\), and the one ending in \\(3\\) has exponent \\(27 = 3 × 9\\)."
      },
      {
        "text": "Exponent \\(13\\)",
        "correct": false,
        "feedback": "Chose Exponent \\(13\\). Used the last digit of the exponent and read \\(7^{1}^{3}\\) as \\(7^{3}\\), which ends in \\(3\\). But \\(13 ÷ 4\\) leaves \\(1\\), so \\(7^{1}^{3}\\) ends in \\(7\\), not \\(3\\).",
        "misconceptionId": "G6-CYCLE:d21-C"
      },
      {
        "text": "Exponent \\(27\\)",
        "correct": false,
        "feedback": "Chose Exponent \\(27\\). \\(27 ÷ 4\\) leaves \\(3\\), so \\(7^{2}^{7}\\) does end in \\(3\\). But \\(27 = 3 × 9\\) is a multiple of \\(3\\), so the claim holds here and \\(7^{2}^{7}\\) does not break it.",
        "misconceptionId": "G6-CYCLE:d21-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers claims about units digits; TWM.\\(04\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:d21-A",
        "description": "Chose Exponent \\(10\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Counted the cycle \\(7\\), \\(9\\), \\(3\\), \\(1\\) from \\(0\\), so remainder \\(2\\) gave the third digit, \\(3\\).",
        "remediation": "But \\(10 ÷ 4\\) leaves \\(2\\), which is the second digit, \\(9\\), so \\(7^{1}^{0}\\) ends in \\(9\\) and does not meet the claim's condition."
      },
      {
        "misconceptionId": "G6-CYCLE:d21-C",
        "description": "Chose Exponent \\(13\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Used the last digit of the exponent and read \\(7^{1}^{3}\\) as \\(7^{3}\\), which ends in \\(3\\).",
        "remediation": "But \\(13 ÷ 4\\) leaves \\(1\\), so \\(7^{1}^{3}\\) ends in \\(7\\), not \\(3\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:d21-D",
        "description": "Chose Exponent \\(27\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — \\(27 ÷ 4\\) leaves \\(3\\), so \\(7^{2}^{7}\\) does end in \\(3\\).",
        "remediation": "But \\(27 = 3 × 9\\) is a multiple of \\(3\\), so the claim holds here and \\(7^{2}^{7}\\) does not break it."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Imran writes the list \\(5\\), \\(8\\), \\(11\\), \\(14\\), and so on, adding \\(3\\) each time. He stops at a term less than \\(100\\) and wants the number of terms to be a multiple of \\(7\\). What is the greatest possible number of terms? List: \\(5\\), \\(8\\), \\(11\\), \\(14\\), ...",
    "options": [
      {
        "text": "\\(28\\) terms",
        "correct": true,
        "feedback": "Correct. The last term less than \\(100\\) is \\(98\\), so there are \\(93 ÷ 3 = 31\\) steps and \\(31 + 1 = 32\\) terms at most. The multiples of \\(7\\) up to \\(32\\) are \\(7\\), \\(14\\), \\(21\\) and \\(28\\), so the greatest is \\(28\\) terms. Check: \\(5 + 27 × 3 = 86\\), which is less than \\(100\\)."
      },
      {
        "text": "\\(31\\) terms",
        "correct": false,
        "feedback": "Chose \\(31\\) terms. You worked out \\(98 − 5 = 93\\) and \\(93 ÷ 3 = 31\\) and stopped, with no first term added and no check for a multiple of \\(7\\). The terms less than \\(100\\) number \\(31 + 1 = 32\\), and the greatest multiple of \\(7\\) up to \\(32\\) is \\(28\\).",
        "misconceptionId": "G6-FENCEPOST:d22-B"
      },
      {
        "text": "\\(32\\) terms",
        "correct": false,
        "feedback": "Chose \\(32\\) terms. You found the most terms less than \\(100\\), \\(93 ÷ 3 = 31\\) and \\(31 + 1 = 32\\), but did not test the multiple of \\(7\\). The multiples of \\(7\\) up to \\(32\\) are \\(7\\), \\(14\\), \\(21\\) and \\(28\\), so the greatest is \\(28\\).",
        "misconceptionId": "G6-FENCEPOST:d22-C"
      },
      {
        "text": "\\(35\\) terms",
        "correct": false,
        "feedback": "Chose \\(35\\) terms. You rounded up to the next multiple of \\(7\\), \\(7 × 5 = 35\\), but \\(35\\) terms would end at \\(5 + 34 × 3 = 107\\), which is not less than \\(100\\). The greatest multiple of \\(7\\) that fits is \\(28\\).",
        "misconceptionId": "G6-MULTIPLES:d22-D"
      }
    ],
    "backward": "Chapter 3 of this grade, multiples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:d22-B",
        "description": "Chose \\(31\\) terms",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You worked out \\(98 − 5 = 93\\) and \\(93 ÷ 3 = 31\\) and stopped, with no first term added and no check for a multiple of \\(7\\).",
        "remediation": "The terms less than \\(100\\) number \\(31 + 1 = 32\\), and the greatest multiple of \\(7\\) up to \\(32\\) is \\(28\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d22-C",
        "description": "Chose \\(32\\) terms",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You found the most terms less than \\(100\\), \\(93 ÷ 3 = 31\\) and \\(31 + 1 = 32\\), but did not test the multiple of \\(7\\).",
        "remediation": "The multiples of \\(7\\) up to \\(32\\) are \\(7\\), \\(14\\), \\(21\\) and \\(28\\), so the greatest is \\(28\\)."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d22-D",
        "description": "Chose \\(35\\) terms",
        "rootCause": "Multiple Missed When Counting in a Table — You rounded up to the next multiple of \\(7\\), \\(7 × 5 = 35\\), but \\(35\\) terms would end at \\(5 + 34 × 3 = 107\\), which is not less than \\(100\\).",
        "remediation": "The greatest multiple of \\(7\\) that fits is \\(28\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Uma claims that every number with the same units digit as \\(7^{2}^{0}\\) has an even number of divisors. Which number shows that her claim is false?",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Counted the divisors of \\(21\\), which are \\(1\\), \\(3\\), \\(7\\) and \\(21\\), so \\(4\\), an even count, which agrees with Uma's claim and cannot break it.",
        "misconceptionId": "G6-DIVCOUNT:d23-A"
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Took \\(7^{2} = 49\\) as the units digit, using the exponent \\(2\\) instead of \\(20\\), and saw \\(3\\) divisors, an odd count, but \\(7^{2}^{0}\\) ends in \\(1\\) and \\(49\\) ends in \\(9\\).",
        "misconceptionId": "G6-CYCLE:d23-B"
      },
      {
        "text": "\\(81\\)",
        "correct": true,
        "feedback": "Correct. The units digits of \\(7\\), \\(7^{2}\\), \\(7^{3}\\), \\(7^{4}\\) are \\(7\\), \\(9\\), \\(3\\), \\(1\\) and repeat every \\(4\\) powers, and \\(20 = 4 × 5\\), so \\(7^{2}^{0}\\) ends in \\(1\\). Of \\(21\\), \\(49\\), \\(81\\) and \\(91\\) only \\(21\\), \\(81\\) and \\(91\\) end in \\(1\\), and \\(81 = 9 × 9\\) is a square with \\(5\\) divisors, an odd count."
      },
      {
        "text": "\\(91\\)",
        "correct": false,
        "feedback": "Chose \\(91\\). Counted the divisors of \\(91\\), which are \\(1\\), \\(7\\), \\(13\\) and \\(91\\), so \\(4\\), an even count, which agrees with the claim and cannot break it.",
        "misconceptionId": "G6-DIVCOUNT:d23-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers breaking a claim about divisors with one example; TWM.\\(04\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:d23-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Counted the divisors of \\(21\\), which are \\(1\\), \\(3\\), \\(7\\) and \\(21\\), so \\(4\\), an even count, which agrees with Uma's claim and cannot break it.",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-CYCLE:d23-B",
        "description": "Chose \\(49\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Took \\(7^{2} = 49\\) as the units digit, using the exponent \\(2\\) instead of \\(20\\), and saw \\(3\\) divisors, an odd count, but \\(7^{2}^{0}\\) ends in \\(1\\) and \\(49\\) ends in \\(9\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:d23-D",
        "description": "Chose \\(91\\)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Counted the divisors of \\(91\\), which are \\(1\\), \\(7\\), \\(13\\) and \\(91\\), so \\(4\\), an even count, which agrees with the claim and cannot break it.",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Sameer decides whether \\(3^{2}^{7} + 7^{3}^{0}\\) is divisible by \\(5\\). Which line contains the first mistake? Line \\(1\\): Powers of \\(3\\) end in \\(3\\), \\(9\\), \\(7\\), \\(1\\), and \\(27 = 4 × 6 + 3\\), so \\(3^{2}^{7}\\) ends in \\(9\\). Line \\(2\\): Powers of \\(7\\) end in \\(7\\), \\(9\\), \\(3\\), \\(1\\), and \\(30 = 4 × 7 + 2\\), so \\(7^{3}^{0}\\) ends in \\(9\\). Line \\(3\\): \\(9 + 9 = 18\\), so the sum ends in \\(8\\). Line \\(4\\): A number ending in \\(8\\) is not divisible by \\(5\\), so the sum is not divisible by \\(5\\).",
    "options": [
      {
        "text": "Line \\(4\\) (A number ending in \\(8\\) is not divisible by \\(5\\), so the sum is not divisible by \\(5\\).)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (A number ending in \\(8\\) is not divisible by \\(5\\), so the sum is not divisible by \\(5\\).) Used the test for \\(2\\) in place of the test for \\(5\\), so a sum ending in the even digit \\(8\\) seemed to be a multiple of \\(5\\) and the line looked wrong. A multiple of \\(5\\) ends in \\(0\\) or \\(5\\), as \\(5 × 15 = 75\\) and \\(5 × 16 = 80\\) show, so Line \\(4\\) is right. The first wrong line is Line \\(1\\).",
        "misconceptionId": "G6-LINEJUDGE:d24-A"
      },
      {
        "text": "Line \\(2\\) (Powers of \\(7\\) end in \\(7\\), \\(9\\), \\(3\\), \\(1\\), and \\(30 = 4 × 7 + 2\\), so \\(7^{3}^{0}\\) ends in \\(9\\).)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Powers of \\(7\\) end in \\(7\\), \\(9\\), \\(3\\), \\(1\\), and \\(30 = 4 × 7 + 2\\), so \\(7^{3}^{0}\\) ends in \\(9\\).) Counted the cycle \\(7\\), \\(9\\), \\(3\\), \\(1\\) from the remainder itself, so a remainder of \\(2\\) was read as the third number, \\(3\\), and \\(7^{3}^{0}\\) seemed to end in \\(3\\) instead. A remainder of \\(1\\) means the first number, so a remainder of \\(2\\) means the second, \\(9\\), and Line \\(2\\) is right. The first wrong line is Line \\(1\\).",
        "misconceptionId": "G6-CYCLE:d24-B"
      },
      {
        "text": "Line \\(3\\) (\\(9 + 9 = 18\\), so the sum ends in \\(8\\).)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(9 + 9 = 18\\), so the sum ends in \\(8\\).) Took the last digit of the sum from the tens of \\(18\\), so \\(9 + 9 = 18\\) seemed to make the sum end in \\(1\\) and the line looked wrong. The units digit of \\(18\\) is \\(8\\), so Line \\(3\\) is right for the two digits it was handed. The first wrong line is Line \\(1\\), where the digit \\(9\\) itself came from.",
        "misconceptionId": "G6-LINEJUDGE:d24-C"
      },
      {
        "text": "Line \\(1\\) (Powers of \\(3\\) end in \\(3\\), \\(9\\), \\(7\\), \\(1\\), and \\(27 = 4 × 6 + 3\\), so \\(3^{2}^{7}\\) ends in \\(9\\).)",
        "correct": true,
        "feedback": "Correct. A remainder of \\(3\\) means the third number in the cycle \\(3\\), \\(9\\), \\(7\\), \\(1\\), which is \\(7\\), so \\(3^{2}^{7}\\) ends in \\(7\\), not \\(9\\). Line \\(1\\) is the first wrong line; the later lines follow from it. The true sum ends in \\(7 + 9 = 16\\), so it ends in \\(6\\), and it is still not divisible by \\(5\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers units-digit cycles; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d24-A",
        "description": "Chose Line \\(4\\) (A number ending in \\(8\\) is not divisible by \\(5\\), so the sum is not divisible by \\(5\\).)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Used the test for \\(2\\) in place of the test for \\(5\\), so a sum ending in the even digit \\(8\\) seemed to be a multiple of \\(5\\) and the line looked wrong.",
        "remediation": "A multiple of \\(5\\) ends in \\(0\\) or \\(5\\), as \\(5 × 15 = 75\\) and \\(5 × 16 = 80\\) show, so Line \\(4\\) is right. The first wrong line is Line \\(1\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:d24-B",
        "description": "Chose Line \\(2\\) (Powers of \\(7\\) end in \\(7\\), \\(9\\), \\(3\\), \\(1\\), and \\(30 = 4 × 7 + 2\\), so \\(7^{3}^{0}\\) ends in \\(9\\).)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Counted the cycle \\(7\\), \\(9\\), \\(3\\), \\(1\\) from the remainder itself, so a remainder of \\(2\\) was read as the third number, \\(3\\), and \\(7^{3}^{0}\\) seemed to end in \\(3\\) instead.",
        "remediation": "A remainder of \\(1\\) means the first number, so a remainder of \\(2\\) means the second, \\(9\\), and Line \\(2\\) is right. The first wrong line is Line \\(1\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d24-C",
        "description": "Chose Line \\(3\\) (\\(9 + 9 = 18\\), so the sum ends in \\(8\\).)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Took the last digit of the sum from the tens of \\(18\\), so \\(9 + 9 = 18\\) seemed to make the sum end in \\(1\\) and the line looked wrong.",
        "remediation": "The units digit of \\(18\\) is \\(8\\), so Line \\(3\\) is right for the two digits it was handed. The first wrong line is Line \\(1\\), where the digit \\(9\\) itself came from."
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
    "question": "Gopal adds the whole numbers from \\(1\\) up to a chosen number and claims the total always has a digit sum that is a multiple of \\(3\\). Which choice shows the claim is false?",
    "options": [
      {
        "text": "Up to \\(5\\)",
        "correct": false,
        "feedback": "Chose Up to \\(5\\). Left out the \\(4\\), so the total looked like \\(1 + 2 + 3 + 5 = 11\\), with digit sum \\(2\\). But \\(1 + 2 + 3 + 4 + 5 = 15\\), with digit sum \\(1 + 5 = 6\\), which is a multiple of \\(3\\), so the claim holds here.",
        "misconceptionId": "G6-DIVRULE:r1-A"
      },
      {
        "text": "Up to \\(8\\)",
        "correct": false,
        "feedback": "Chose Up to \\(8\\). Used \\(8 × 8 ÷ 2 = 32\\) for the total, with digit sum \\(3 + 2 = 5\\). But the numbers from \\(1\\) to \\(8\\) add to \\(8 × 9 ÷ 2 = 36\\), with digit sum \\(3 + 6 = 9\\), which is a multiple of \\(3\\), so the claim holds here.",
        "misconceptionId": "G6-DIVRULE:r1-B"
      },
      {
        "text": "Up to \\(6\\)",
        "correct": false,
        "feedback": "Chose Up to \\(6\\). Added only the first and last numbers, \\(1 + 6 = 7\\), as the total, with digit sum \\(7\\). But the numbers from \\(1\\) to \\(6\\) add to \\(6 × 7 ÷ 2 = 21\\), with digit sum \\(2 + 1 = 3\\), which is a multiple of \\(3\\), so the claim holds here.",
        "misconceptionId": "G6-PAIRSUM:r1-C"
      },
      {
        "text": "Up to \\(10\\)",
        "correct": true,
        "feedback": "Correct. The numbers from \\(1\\) to \\(10\\) add to \\(10 × 11 ÷ 2 = 55\\), and the digit sum of \\(55\\) is \\(5 + 5 = 10\\), which is not a multiple of \\(3\\). So this choice breaks the claim."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a digit-sum claim about a sum with a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:r1-A",
        "description": "Chose Up to \\(5\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Left out the \\(4\\), so the total looked like \\(1 + 2 + 3 + 5 = 11\\), with digit sum \\(2\\).",
        "remediation": "But \\(1 + 2 + 3 + 4 + 5 = 15\\), with digit sum \\(1 + 5 = 6\\), which is a multiple of \\(3\\), so the claim holds here."
      },
      {
        "misconceptionId": "G6-DIVRULE:r1-B",
        "description": "Chose Up to \\(8\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Used \\(8 × 8 ÷ 2 = 32\\) for the total, with digit sum \\(3 + 2 = 5\\).",
        "remediation": "But the numbers from \\(1\\) to \\(8\\) add to \\(8 × 9 ÷ 2 = 36\\), with digit sum \\(3 + 6 = 9\\), which is a multiple of \\(3\\), so the claim holds here."
      },
      {
        "misconceptionId": "G6-PAIRSUM:r1-C",
        "description": "Chose Up to \\(6\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Added only the first and last numbers, \\(1 + 6 = 7\\), as the total, with digit sum \\(7\\).",
        "remediation": "But the numbers from \\(1\\) to \\(6\\) add to \\(6 × 7 ÷ 2 = 21\\), with digit sum \\(2 + 1 = 3\\), which is a multiple of \\(3\\), so the claim holds here."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Bela's trip log takes the shorter trip from the longer one, and three digits have faded. Which is the greatest first number whose difference is a multiple of \\(4\\)? Puzzle: \\(6\\)☐\\(2 − 158\\) = ☐☐\\(4\\)",
    "options": [
      {
        "text": "\\(524\\)",
        "correct": false,
        "feedback": "Chose \\(524\\). Gave the difference instead of the first number; \\(524\\) is indeed the greatest difference that is a multiple of \\(4\\), and the first number is \\(524 + 158 = 682\\).",
        "misconceptionId": "G6-EUCLID:r2-A"
      },
      {
        "text": "\\(682\\)",
        "correct": true,
        "feedback": "Correct. As the first box rises the difference runs \\(444\\), \\(454\\), ..., \\(534\\). A number is a multiple of \\(4\\) when its last two digits are, so \\(524\\) is the greatest difference that works, and the first number is \\(524 + 158 = 682\\). Check: \\(682 − 158 = 524\\) and \\(4 × 131 = 524\\)."
      },
      {
        "text": "\\(672\\)",
        "correct": false,
        "feedback": "Chose \\(672\\). Added \\(524\\) and \\(158\\) but dropped the ten carried out of the units column, so the tens came to \\(2 + 5 = 7\\); with the carry the tens are \\(2 + 5 + 1 = 8\\), giving \\(682\\).",
        "misconceptionId": "G6-FENCEPOST:r2-C"
      },
      {
        "text": "\\(692\\)",
        "correct": false,
        "feedback": "Chose \\(692\\). Put the greatest digit \\(9\\) in the first box and ignored the condition, but \\(692 − 158 = 534\\), and \\(34\\) is not a multiple of \\(4\\), so \\(692\\) does not fit.",
        "misconceptionId": "G6-EUCLID:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the greatest total of a puzzle with many fillings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EUCLID:r2-A",
        "description": "Chose \\(524\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Gave the difference instead of the first number; \\(524\\) is indeed the greatest difference that is a multiple of \\(4\\), and the first number is \\(524 + 158 = 682\\).",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      },
      {
        "misconceptionId": "G6-FENCEPOST:r2-C",
        "description": "Chose \\(672\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added \\(524\\) and \\(158\\) but dropped the ten carried out of the units column, so the tens came to \\(2 + 5 = 7\\); with the carry the tens are \\(2 + 5 + 1 = 8\\), giving \\(682\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G6-EUCLID:r2-D",
        "description": "Chose \\(692\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Put the greatest digit \\(9\\) in the first box and ignored the condition, but \\(692 − 158 = 534\\), and \\(34\\) is not a multiple of \\(4\\), so \\(692\\) does not fit.",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Pooja checks whether \\(2^{4}^{4} × 7^{1}^{9}\\) ends in \\(2\\). Which line contains the first mistake? List: units digits of \\(2^{1}\\) to \\(2^{5}\\) — \\(2\\), \\(4\\), \\(8\\), \\(6\\), \\(2\\); units digits of \\(7^{1}\\) to \\(7^{4}\\) — \\(7\\), \\(9\\), \\(3\\), \\(1\\) Line \\(1\\): The units digits of \\(2\\) repeat in a cycle of \\(4\\). Line \\(2\\): \\(19 ÷ 4\\) leaves remainder \\(3\\), so \\(7^{1}^{9}\\) ends in \\(3\\). Line \\(3\\): \\(44 ÷ 4\\) leaves remainder \\(0\\), so \\(2^{4}^{4}\\) ends in \\(2\\). Line \\(4\\): \\(2 × 3 = 6\\), so the product does not end in \\(2\\).",
    "options": [
      {
        "text": "Line \\(1\\) (The units digits of \\(2\\) repeat in a cycle of \\(4\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The units digits of \\(2\\) repeat in a cycle of \\(4\\)). Counted the repeat as part of the cycle, reading \\(2\\), \\(4\\), \\(8\\), \\(6\\), \\(2\\) as five digits, so Line \\(1\\) looked wrong. A cycle is the digits before they start again, so \\(2\\), \\(4\\), \\(8\\), \\(6\\) is a cycle of \\(4\\) and Line \\(1\\) is right.",
        "misconceptionId": "G6-LINEJUDGE:r3-A"
      },
      {
        "text": "Line \\(2\\) (\\(19 ÷ 4\\) leaves remainder \\(3\\), so \\(7^{1}^{9}\\) ends in \\(3\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (\\(19 ÷ 4\\) leaves remainder \\(3\\), so \\(7^{1}^{9}\\) ends in \\(3\\)). Used only the last digit of the exponent, reading \\(7^{1}^{9}\\) as \\(7^{9}\\), which ends in \\(7\\), so Line \\(2\\) looked wrong. The whole exponent is divided: \\(19 ÷ 4\\) leaves \\(3\\), the third digit of \\(7\\), \\(9\\), \\(3\\), \\(1\\), which is \\(3\\), so Line \\(2\\) is right.",
        "misconceptionId": "G6-LINEJUDGE:r3-B"
      },
      {
        "text": "Line \\(3\\) (\\(44 ÷ 4\\) leaves remainder \\(0\\), so \\(2^{4}^{4}\\) ends in \\(2\\))",
        "correct": true,
        "feedback": "Correct. A remainder of \\(0\\) means whole cycles, so \\(2^{4}^{4}\\) ends in the LAST digit of \\(2\\), \\(4\\), \\(8\\), \\(6\\), which is \\(6\\), not \\(2\\). Then \\(6 × 3 = 18\\), so the product ends in \\(8\\). Line \\(4\\)'s verdict survives the slip, but Line \\(3\\) is the first wrong line."
      },
      {
        "text": "Line \\(4\\) (\\(2 × 3 = 6\\), so the product does not end in \\(2\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(2 × 3 = 6\\), so the product does not end in \\(2\\)). Read ending in \\(2\\) as the same as being even, and the product is even, so Line \\(4\\) looked wrong. A number ending in \\(6\\) is even but does not end in \\(2\\), so Line \\(4\\) follows from Line \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked units-digit argument.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:r3-A",
        "description": "Chose Line \\(1\\) (The units digits of \\(2\\) repeat in a cycle of \\(4\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Counted the repeat as part of the cycle, reading \\(2\\), \\(4\\), \\(8\\), \\(6\\), \\(2\\) as five digits, so Line \\(1\\) looked wrong.",
        "remediation": "A cycle is the digits before they start again, so \\(2\\), \\(4\\), \\(8\\), \\(6\\) is a cycle of \\(4\\) and Line \\(1\\) is right."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r3-B",
        "description": "Chose Line \\(2\\) (\\(19 ÷ 4\\) leaves remainder \\(3\\), so \\(7^{1}^{9}\\) ends in \\(3\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Used only the last digit of the exponent, reading \\(7^{1}^{9}\\) as \\(7^{9}\\), which ends in \\(7\\), so Line \\(2\\) looked wrong.",
        "remediation": "The whole exponent is divided: \\(19 ÷ 4\\) leaves \\(3\\), the third digit of \\(7\\), \\(9\\), \\(3\\), \\(1\\), which is \\(3\\), so Line \\(2\\) is right."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r3-D",
        "description": "Chose Line \\(4\\) (\\(2 × 3 = 6\\), so the product does not end in \\(2\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Read ending in \\(2\\) as the same as being even, and the product is even, so Line \\(4\\) looked wrong.",
        "remediation": "A number ending in \\(6\\) is even but does not end in \\(2\\), so Line \\(4\\) follows from Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Leela's machine replaces a number by its ◆ with \\(3\\). She runs it twice in a row, each time on the newest number, and ends with \\(324\\). What number did she put in first? Rule: a ◆ \\(b = a × b − 9\\)",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. Work back from \\(324\\) by undoing the last run first. Then \\(324 + 9 = 333\\) and \\(333 ÷ 3 = 111\\). Then \\(111 + 9 = 120\\) and \\(120 ÷ 3 = 40\\). Check: \\(40 × 3 − 9 = 111\\) and \\(111 × 3 − 9 = 324\\)."
      },
      {
        "text": "\\(111\\)",
        "correct": false,
        "feedback": "Chose \\(111\\). You undid only the second run, \\(324 + 9 = 333\\) and \\(333 ÷ 3 = 111\\), so \\(111\\) is the number after the first run, not the start. Undo the first run too: \\(111 + 9 = 120\\) and \\(120 ÷ 3 = 40\\).",
        "misconceptionId": "G6-WORKBACK:r4-B"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). You only divided by \\(3\\) twice, \\(324 ÷ 3 = 108\\) and \\(108 ÷ 3 = 36\\), and never undid the take-away of \\(9\\). Add \\(9\\) before each division: \\(324 + 9 = 333\\) and \\(333 ÷ 3 = 111\\).",
        "misconceptionId": "G6-WORKBACK:r4-C"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). You undid the subtraction by subtracting again, \\(324 − 9 = 315\\), \\(315 ÷ 3 = 105\\), \\(105 − 9 = 96\\) and \\(96 ÷ 3 = 32\\). The rule takes \\(9\\) away, so undo it by adding \\(9\\).",
        "misconceptionId": "G6-WORKBACK:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back through a rule applied twice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:r4-B",
        "description": "Chose \\(111\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — You undid only the second run, \\(324 + 9 = 333\\) and \\(333 ÷ 3 = 111\\), so \\(111\\) is the number after the first run, not the start.",
        "remediation": "Undo the first run too: \\(111 + 9 = 120\\) and \\(120 ÷ 3 = 40\\)."
      },
      {
        "misconceptionId": "G6-WORKBACK:r4-C",
        "description": "Chose \\(36\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — You only divided by \\(3\\) twice, \\(324 ÷ 3 = 108\\) and \\(108 ÷ 3 = 36\\), and never undid the take-away of \\(9\\).",
        "remediation": "Add \\(9\\) before each division: \\(324 + 9 = 333\\) and \\(333 ÷ 3 = 111\\)."
      },
      {
        "misconceptionId": "G6-WORKBACK:r4-D",
        "description": "Chose \\(32\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — You undid the subtraction by subtracting again, \\(324 − 9 = 315\\), \\(315 ÷ 3 = 105\\), \\(105 − 9 = 96\\) and \\(96 ÷ 3 = 32\\).",
        "remediation": "The rule takes \\(9\\) away, so undo it by adding \\(9\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Rohan finds the HCF of \\(204\\) and \\(85\\) by repeated division. Which line contains the first mistake? Line \\(1\\): \\(204 ÷ 85 = 2\\) remainder \\(34\\). Line \\(2\\): \\(85 ÷ 34 = 2\\) remainder \\(17\\). Line \\(3\\): \\(34 ÷ 17 = 2\\) remainder \\(0\\). Line \\(4\\): So the HCF is \\(2\\).",
    "options": [
      {
        "text": "Line \\(4\\) (So the HCF is \\(2\\))",
        "correct": true,
        "feedback": "Correct. The HCF is the divisor of the division that leaves remainder \\(0\\), which is \\(17\\), not that division's quotient \\(2\\). The first three lines are right, and \\(204 ÷ 17 = 12\\) and \\(85 ÷ 17 = 5\\) show that \\(17\\) divides both numbers."
      },
      {
        "text": "Line \\(2\\) (\\(85 ÷ 34 = 2\\) remainder \\(17\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (\\(85 ÷ 34 = 2\\) remainder \\(17\\)). Subtracted \\(34\\) from \\(85\\) once, \\(85 − 34 = 51\\), and expected the remainder \\(51\\), so this line looked wrong. Two lots of \\(34\\) fit, \\(2 × 34 = 68\\), and \\(85 − 68 = 17\\).",
        "misconceptionId": "G6-LINEJUDGE:r5-B"
      },
      {
        "text": "Line \\(3\\) (\\(34 ÷ 17 = 2\\) remainder \\(0\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(34 ÷ 17 = 2\\) remainder \\(0\\)). Stopped at Line \\(2\\), because its remainder \\(17\\) is already smaller than the divisor \\(34\\), so this line looked unnecessary. The divisions stop only at remainder \\(0\\), which this line reaches.",
        "misconceptionId": "G6-LINEJUDGE:r5-C"
      },
      {
        "text": "Line \\(1\\) (\\(204 ÷ 85 = 2\\) remainder \\(34\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(204 ÷ 85 = 2\\) remainder \\(34\\)). Divided the smaller number by the larger one, expecting \\(85 ÷ 204\\) at the start, so this line looked wrong. Repeated division starts with the larger number, and \\(2 × 85 = 170\\) with \\(204 − 170 = 34\\).",
        "misconceptionId": "G6-LINEJUDGE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:r5-B",
        "description": "Chose Line \\(2\\) (\\(85 ÷ 34 = 2\\) remainder \\(17\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Subtracted \\(34\\) from \\(85\\) once, \\(85 − 34 = 51\\), and expected the remainder \\(51\\), so this line looked wrong.",
        "remediation": "Two lots of \\(34\\) fit, \\(2 × 34 = 68\\), and \\(85 − 68 = 17\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r5-C",
        "description": "Chose Line \\(3\\) (\\(34 ÷ 17 = 2\\) remainder \\(0\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Stopped at Line \\(2\\), because its remainder \\(17\\) is already smaller than the divisor \\(34\\), so this line looked unnecessary.",
        "remediation": "The divisions stop only at remainder \\(0\\), which this line reaches."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r5-D",
        "description": "Chose Line \\(1\\) (\\(204 ÷ 85 = 2\\) remainder \\(34\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Divided the smaller number by the larger one, expecting \\(85 ÷ 204\\) at the start, so this line looked wrong.",
        "remediation": "Repeated division starts with the larger number, and \\(2 × 85 = 170\\) with \\(204 − 170 = 34\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Zainab works out the units digit of \\(3^{2}^{5} × 7^{4}^{4}\\). Which line contains the first mistake? Line \\(1\\): Powers of \\(3\\) end in \\(3\\), \\(9\\), \\(7\\), \\(1\\), and \\(25 = 4 × 6 + 1\\), so \\(3^{2}^{5}\\) ends in \\(3\\). Line \\(2\\): Powers of \\(7\\) end in \\(7\\), \\(9\\), \\(3\\), \\(1\\), and \\(44 = 4 × 11\\), so \\(7^{4}^{4}\\) ends in \\(7\\). Line \\(3\\): \\(3 × 7 = 21\\), so the product ends in \\(1\\). Line \\(4\\): So the units digit is \\(1\\).",
    "options": [
      {
        "text": "Line \\(1\\) (Powers of \\(3\\) end in \\(3\\), \\(9\\), \\(7\\), \\(1\\), and \\(25 = 4 × 6 + 1\\), so \\(3^{2}^{5}\\) ends in \\(3\\).)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Powers of \\(3\\) end in \\(3\\), \\(9\\), \\(7\\), \\(1\\), and \\(25 = 4 × 6 + 1\\), so \\(3^{2}^{5}\\) ends in \\(3\\).) Read the power as a multiple, so \\(3 × 25 = 75\\) made the units digit look like \\(5\\) and the line seemed wrong. A power is a repeated product, and a remainder of \\(1\\) means the first digit of the cycle, so \\(3^{2}^{5}\\) does end in \\(3\\) and Line \\(1\\) is right. The first wrong line is Line \\(2\\).",
        "misconceptionId": "G6-CYCLE:r6-A"
      },
      {
        "text": "Line \\(2\\) (Powers of \\(7\\) end in \\(7\\), \\(9\\), \\(3\\), \\(1\\), and \\(44 = 4 × 11\\), so \\(7^{4}^{4}\\) ends in \\(7\\).)",
        "correct": true,
        "feedback": "Correct. There is no remainder here, because \\(44 = 4 × 11\\) exactly, so the exponent lands on the last digit of the cycle, which is \\(1\\), and \\(7^{4}^{4}\\) ends in \\(1\\), not \\(7\\). Line \\(2\\) is the first wrong line; the lines after it follow from it. The true units digit is \\(3\\), since \\(3 × 1 = 3\\)."
      },
      {
        "text": "Line \\(3\\) (\\(3 × 7 = 21\\), so the product ends in \\(1\\).)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(3 × 7 = 21\\), so the product ends in \\(1\\).) Added the two units digits instead of multiplying them, \\(3 + 7 = 10\\), so the product seemed to end in \\(0\\) and the line looked wrong. Units digits are multiplied, and \\(3 × 7 = 21\\) does end in \\(1\\), so Line \\(3\\) is right for the two digits it was handed. The first wrong line is Line \\(2\\).",
        "misconceptionId": "G6-OPSWAP:r6-C"
      },
      {
        "text": "Line \\(4\\) (So the units digit is \\(1\\).)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the units digit is \\(1\\).) Judged by the answer rather than the working: the true units digit is \\(3\\), so the \\(1\\) printed here is indeed wrong. This is where the fault shows, not where it starts, and Line \\(4\\) only repeats Line \\(3\\). The first wrong line is Line \\(2\\), where an exponent that divides by \\(4\\) exactly was read as the first digit of the cycle.",
        "misconceptionId": "G6-WRONGQ:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a power's units digit from its cycle and the remainder of its exponent.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:r6-A",
        "description": "Chose Line \\(1\\) (Powers of \\(3\\) end in \\(3\\), \\(9\\), \\(7\\), \\(1\\), and \\(25 = 4 × 6 + 1\\), so \\(3^{2}^{5}\\) ends in \\(3\\).)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Read the power as a multiple, so \\(3 × 25 = 75\\) made the units digit look like \\(5\\) and the line seemed wrong.",
        "remediation": "A power is a repeated product, and a remainder of \\(1\\) means the first digit of the cycle, so \\(3^{2}^{5}\\) does end in \\(3\\) and Line \\(1\\) is right. The first wrong line is Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r6-C",
        "description": "Chose Line \\(3\\) (\\(3 × 7 = 21\\), so the product ends in \\(1\\).)",
        "rootCause": "Wrong Operation Substituted — Added the two units digits instead of multiplying them, \\(3 + 7 = 10\\), so the product seemed to end in \\(0\\) and the line looked wrong.",
        "remediation": "Units digits are multiplied, and \\(3 × 7 = 21\\) does end in \\(1\\), so Line \\(3\\) is right for the two digits it was handed. The first wrong line is Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-WRONGQ:r6-D",
        "description": "Chose Line \\(4\\) (So the units digit is \\(1\\).)",
        "rootCause": "Wrong Value Reported — Judged by the answer rather than the working: the true units digit is \\(3\\), so the \\(1\\) printed here is indeed wrong.",
        "remediation": "This is where the fault shows, not where it starts, and Line \\(4\\) only repeats Line \\(3\\). The first wrong line is Line \\(2\\), where an exponent that divides by \\(4\\) exactly was read as the first digit of the cycle."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "question": "Heena makes a \\(2\\)-digit number from two different cards in the list. It is \\(18\\) more than its reversal. Which number is it? List: \\(1\\), \\(4\\), \\(7\\), \\(9\\)",
    "options": [
      {
        "text": "\\(79\\)",
        "correct": false,
        "feedback": "Chose \\(79\\). Subtracted the other way round: \\(79\\) is \\(18\\) less than its reversal \\(97\\), since \\(97 − 79 = 18\\). The number must be the larger one, \\(97\\).",
        "misconceptionId": "G6-REVERSAL:r7-A"
      },
      {
        "text": "\\(74\\)",
        "correct": false,
        "feedback": "Chose \\(74\\). Took the digits \\(7\\) and \\(4\\), which differ by \\(3\\), and \\(74 − 47 = 27\\). A difference of \\(18\\) needs digits that differ by \\(2\\), so the number is \\(97\\).",
        "misconceptionId": "G6-REVERSAL:r7-B"
      },
      {
        "text": "\\(97\\)",
        "correct": true,
        "feedback": "Correct. The digits must differ by \\(2\\), and the only such cards are \\(9\\) and \\(7\\). The number is \\(97\\), and \\(97 − 79 = 18\\)."
      },
      {
        "text": "\\(91\\)",
        "correct": false,
        "feedback": "Chose \\(91\\). Took the \\(8\\) from the last digit of \\(18\\) as the gap between the digits, \\(9 − 1 = 8\\). But \\(91 − 19 = 72\\), not \\(18\\). The digits must differ by \\(2\\), so the number is \\(97\\).",
        "misconceptionId": "G6-UNITSDIGIT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number from its difference with its reversal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REVERSAL:r7-A",
        "description": "Chose \\(79\\)",
        "rootCause": "Number and Its Reversal Mixed Up — Subtracted the other way round: \\(79\\) is \\(18\\) less than its reversal \\(97\\), since \\(97 − 79 = 18\\).",
        "remediation": "The number must be the larger one, \\(97\\)."
      },
      {
        "misconceptionId": "G6-REVERSAL:r7-B",
        "description": "Chose \\(74\\)",
        "rootCause": "Number and Its Reversal Mixed Up — Took the digits \\(7\\) and \\(4\\), which differ by \\(3\\), and \\(74 − 47 = 27\\).",
        "remediation": "A difference of \\(18\\) needs digits that differ by \\(2\\), so the number is \\(97\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r7-D",
        "description": "Chose \\(91\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Took the \\(8\\) from the last digit of \\(18\\) as the gap between the digits, \\(9 − 1 = 8\\).",
        "remediation": "But \\(91 − 19 = 72\\), not \\(18\\). The digits must differ by \\(2\\), so the number is \\(97\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "Dinesh is given this sum in letters. Different letters are different digits and no number starts with \\(0\\). What is the three-digit total BDA? Puzzle: AB + CB = BDA",
    "options": [
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Copied the \\(0\\) of the tens total into the units place as well, but the units column gives \\(1 + 1 = 2\\), so the total ends in \\(2\\) and \\(A = 2\\).",
        "misconceptionId": "G6-UNITSDIGIT:r8-A"
      },
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). Wrote the units total \\(2\\) in the tens place of the answer, so the total read \\(120\\); the units digit of the total is A, and \\(A = 0\\) would leave AB starting with \\(0\\), which no number does.",
        "misconceptionId": "G6-UNITSDIGIT:r8-B"
      },
      {
        "text": "\\(112\\)",
        "correct": false,
        "feedback": "Chose \\(112\\). Let C be \\(9\\), so the sum reads \\(21 + 91 = 112\\), but then D and B are both \\(1\\), and different letters are different digits.",
        "misconceptionId": "G6-CRYPTO:r8-C"
      },
      {
        "text": "\\(102\\)",
        "correct": true,
        "feedback": "Correct. Two two-digit numbers add to less than \\(200\\), so the hundreds digit B is \\(1\\). Units: \\(1 + 1 = 2\\), so \\(A = 2\\) and nothing is carried. Tens: \\(2\\) + C must end in D and keep the \\(1\\) hundred, so \\(2\\) + C = \\(10\\) + D, which gives C = \\(8\\) and D = \\(0\\), because C = \\(9\\) would make D = \\(1\\), the digit B already has. Check: \\(21 + 81 = 102\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a letter puzzle solved column by column.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:r8-A",
        "description": "Chose \\(100\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Copied the \\(0\\) of the tens total into the units place as well, but the units column gives \\(1 + 1 = 2\\), so the total ends in \\(2\\) and \\(A = 2\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r8-B",
        "description": "Chose \\(120\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Wrote the units total \\(2\\) in the tens place of the answer, so the total read \\(120\\); the units digit of the total is A, and \\(A = 0\\) would leave AB starting with \\(0\\), which no number does.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-CRYPTO:r8-C",
        "description": "Chose \\(112\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Let C be \\(9\\), so the sum reads \\(21 + 91 = 112\\), but then D and B are both \\(1\\), and different letters are different digits.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Jaya claims that a power of \\(3\\) with an even exponent always ends in \\(9\\). Which power shows that her claim is false? List: units digits of \\(3^{1}\\) to \\(3^{4}\\) — \\(3\\), \\(9\\), \\(7\\), \\(1\\)",
    "options": [
      {
        "text": "\\(3^{2}^{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(24 ÷ 4\\) leaves remainder \\(0\\), a whole number of cycles, so \\(3^{2}^{4}\\) ends in the last digit of \\(3\\), \\(9\\), \\(7\\), \\(1\\), which is \\(1\\), not \\(9\\), even though \\(24\\) is even."
      },
      {
        "text": "\\(3^{2}^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{2}^{2}\\). Added the digits of the exponent, \\(2 + 2 = 4\\), and used \\(3^{4}\\), which ends in \\(1\\), so \\(3^{2}^{2}\\) looked as if it broke the claim. The whole exponent is divided: \\(22 ÷ 4\\) leaves remainder \\(2\\), so \\(3^{2}^{2}\\) ends in \\(9\\) and fits the claim.",
        "misconceptionId": "G6-CYCLE:r9-B"
      },
      {
        "text": "\\(3^{1}^{8}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{1}^{8}\\). Counted the cycle \\(3\\), \\(9\\), \\(7\\), \\(1\\) from \\(0\\), so the remainder \\(2\\) from \\(18 ÷ 4\\) pointed to the third digit, \\(7\\), and \\(3^{1}^{8}\\) looked as if it ended in \\(7\\). Counting from \\(1\\), remainder \\(2\\) gives the second digit, \\(9\\), so \\(3^{1}^{8}\\) fits the claim.",
        "misconceptionId": "G6-CYCLE:r9-C"
      },
      {
        "text": "\\(3^{2}^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{2}^{6}\\). Halved the exponent and read the units digit of \\(3^{1}^{3}\\), which is \\(3\\), so \\(3^{2}^{6}\\) looked as if it ended in \\(3\\). That digit still has to be squared: \\(26 ÷ 4\\) leaves remainder \\(2\\), so \\(3^{2}^{6}\\) ends in \\(9\\) and fits the claim.",
        "misconceptionId": "G6-CYCLE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about the units digit of a power with a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:r9-B",
        "description": "Chose \\(3^{2}^{2}\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Added the digits of the exponent, \\(2 + 2 = 4\\), and used \\(3^{4}\\), which ends in \\(1\\), so \\(3^{2}^{2}\\) looked as if it broke the claim.",
        "remediation": "The whole exponent is divided: \\(22 ÷ 4\\) leaves remainder \\(2\\), so \\(3^{2}^{2}\\) ends in \\(9\\) and fits the claim."
      },
      {
        "misconceptionId": "G6-CYCLE:r9-C",
        "description": "Chose \\(3^{1}^{8}\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Counted the cycle \\(3\\), \\(9\\), \\(7\\), \\(1\\) from \\(0\\), so the remainder \\(2\\) from \\(18 ÷ 4\\) pointed to the third digit, \\(7\\), and \\(3^{1}^{8}\\) looked as if it ended in \\(7\\).",
        "remediation": "Counting from \\(1\\), remainder \\(2\\) gives the second digit, \\(9\\), so \\(3^{1}^{8}\\) fits the claim."
      },
      {
        "misconceptionId": "G6-CYCLE:r9-D",
        "description": "Chose \\(3^{2}^{6}\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Halved the exponent and read the units digit of \\(3^{1}^{3}\\), which is \\(3\\), so \\(3^{2}^{6}\\) looked as if it ended in \\(3\\).",
        "remediation": "That digit still has to be squared: \\(26 ÷ 4\\) leaves remainder \\(2\\), so \\(3^{2}^{6}\\) ends in \\(9\\) and fits the claim."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "A countdown timer displays the numbers in the list, one after another. How many terms are in the list? List: \\(95\\), \\(90\\), \\(85\\), ..., \\(20\\)",
    "options": [
      {
        "text": "\\(15\\) terms",
        "correct": false,
        "feedback": "Chose \\(15\\) terms. You worked out \\(95 − 20 = 75\\) and \\(75 ÷ 5 = 15\\), which counts the steps between terms, and you did not add the first term. So \\(15 + 1 = 16\\).",
        "misconceptionId": "G6-FENCEPOST:r10-A"
      },
      {
        "text": "\\(19\\) terms",
        "correct": false,
        "feedback": "Chose \\(19\\) terms. You divided the first number by the step, \\(95 ÷ 5 = 19\\), which counts every term down to \\(5\\) and not just down to \\(20\\). The list stops at \\(20\\), and \\(75 ÷ 5 = 15\\) steps give \\(15 + 1 = 16\\) terms.",
        "misconceptionId": "G6-STEPCOUNT:r10-B"
      },
      {
        "text": "\\(16\\) terms",
        "correct": true,
        "feedback": "Correct. The distance from \\(95\\) down to \\(20\\) is \\(95 − 20 = 75\\) and each step is \\(5\\), so \\(75 ÷ 5 = 15\\) steps. There is one more term than steps: \\(15 + 1 = 16\\)."
      },
      {
        "text": "\\(23\\) terms",
        "correct": false,
        "feedback": "Chose \\(23\\) terms. You added the end numbers instead of subtracting, \\(95 + 20 = 115\\) and \\(115 ÷ 5 = 23\\). The distance between the ends is a difference: \\(95 − 20 = 75\\), and \\(75 ÷ 5 = 15\\) steps give \\(16\\) terms.",
        "misconceptionId": "G6-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the terms of \\(7\\), \\(11\\), \\(15\\), ..., \\(83\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:r10-A",
        "description": "Chose \\(15\\) terms",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You worked out \\(95 − 20 = 75\\) and \\(75 ÷ 5 = 15\\), which counts the steps between terms, and you did not add the first term.",
        "remediation": "So \\(15 + 1 = 16\\)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r10-B",
        "description": "Chose \\(19\\) terms",
        "rootCause": "Counting Pattern Step Misapplied — You divided the first number by the step, \\(95 ÷ 5 = 19\\), which counts every term down to \\(5\\) and not just down to \\(20\\).",
        "remediation": "The list stops at \\(20\\), and \\(75 ÷ 5 = 15\\) steps give \\(15 + 1 = 16\\) terms."
      },
      {
        "misconceptionId": "G6-OPSWAP:r10-D",
        "description": "Chose \\(23\\) terms",
        "rootCause": "Wrong Operation Substituted — You added the end numbers instead of subtracting, \\(95 + 20 = 115\\) and \\(115 ÷ 5 = 23\\).",
        "remediation": "The distance between the ends is a difference: \\(95 − 20 = 75\\), and \\(75 ÷ 5 = 15\\) steps give \\(16\\) terms."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Tarun knows that a whole number ends in the units digit of \\(2^{3}^{0}\\) and has an odd number of divisors. Which statement about it must be true?",
    "options": [
      {
        "text": "It has exactly \\(3\\) divisors",
        "correct": false,
        "feedback": "Chose It has exactly \\(3\\) divisors. Took the smallest case, \\(4\\), whose divisors are \\(1\\), \\(2\\) and \\(4\\), and read \\(3\\) as the rule, but \\(64\\) also ends in \\(4\\) and has \\(7\\) divisors, \\(1\\), \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and \\(64\\).",
        "misconceptionId": "G6-UNITSDIGIT:r11-A"
      },
      {
        "text": "It is divisible by \\(4\\)",
        "correct": true,
        "feedback": "Correct. The units digits of \\(2\\), \\(2^{2}\\), \\(2^{3}\\), \\(2^{4}\\) are \\(2\\), \\(4\\), \\(8\\), \\(6\\) and repeat every \\(4\\) powers, and \\(30 = 4 × 7 + 2\\), so \\(2^{3}^{0}\\) ends in \\(4\\). An odd count of divisors means a square, and a square ending in \\(4\\) has a root ending in \\(2\\) or \\(8\\), so the root is even and \\(4\\) divides the number: \\(4 = 2 × 2\\), \\(64 = 8 × 8\\) and \\(144 = 12 × 12\\)."
      },
      {
        "text": "It is the square of an odd number",
        "correct": false,
        "feedback": "Chose It is the square of an odd number. Read the odd count of divisors as an odd root, but an odd number times an odd number is odd, so such a square cannot end in \\(4\\).",
        "misconceptionId": "G6-DIVCOUNT:r11-C"
      },
      {
        "text": "It is divisible by \\(8\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(8\\). Tried only \\(64\\) and \\(144\\), which \\(8\\) divides, but \\(4\\) ends in \\(4\\), has \\(3\\) divisors, and \\(8\\) does not divide \\(4\\).",
        "misconceptionId": "G6-UNITSDIGIT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about the divisors of a square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:r11-A",
        "description": "Chose It has exactly \\(3\\) divisors",
        "rootCause": "Units Digit Found From the Wrong Digits — Took the smallest case, \\(4\\), whose divisors are \\(1\\), \\(2\\) and \\(4\\), and read \\(3\\) as the rule, but \\(64\\) also ends in \\(4\\) and has \\(7\\) divisors, \\(1\\), \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and \\(64\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:r11-C",
        "description": "Chose It is the square of an odd number",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Read the odd count of divisors as an odd root, but an odd number times an odd number is odd, so such a square cannot end in \\(4\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r11-D",
        "description": "Chose It is divisible by \\(8\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Tried only \\(64\\) and \\(144\\), which \\(8\\) divides, but \\(4\\) ends in \\(4\\), has \\(3\\) divisors, and \\(8\\) does not divide \\(4\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Radha says that multiplying any number in the list by \\(4\\) gives a product that is divisible by \\(5\\). Which number breaks her claim? List: \\(25\\), \\(30\\), \\(45\\), \\(58\\)",
    "options": [
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Thought an odd number multiplied by \\(4\\) cannot give a multiple of \\(5\\), but the units digits give \\(5 × 4 = 20\\), so \\(25 × 4 = 100\\) ends in \\(0\\) and \\(5 × 20 = 100\\).",
        "misconceptionId": "G6-UNITSDIGIT:r12-A"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Read the claim as needing the product to end in \\(5\\), and \\(30 × 4 = 120\\) ends in \\(0\\), so this looked like the breaker. A number ending in \\(0\\) is divisible by \\(5\\) as well, since \\(5 × 24 = 120\\).",
        "misconceptionId": "G6-UNITSDIGIT:r12-B"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Added the \\(4\\) instead of multiplying by it, \\(45 + 4 = 49\\), which is not divisible by \\(5\\). The claim multiplies, and \\(45 × 4 = 180\\) ends in \\(0\\).",
        "misconceptionId": "G6-OPSWAP:r12-C"
      },
      {
        "text": "\\(58\\)",
        "correct": true,
        "feedback": "Correct. The units digit of each product decides. For \\(25\\), \\(30\\) and \\(45\\) the units digits give \\(5 × 4 = 20\\), \\(0 × 4 = 0\\) and \\(5 × 4 = 20\\), so \\(25 × 4 = 100\\), \\(30 × 4 = 120\\) and \\(45 × 4 = 180\\) all end in \\(0\\) and are divisible by \\(5\\). But \\(8 × 4 = 32\\), so \\(58 × 4 = 232\\) ends in \\(2\\) and is not."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about the units digit of a product with one example.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:r12-A",
        "description": "Chose \\(25\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Thought an odd number multiplied by \\(4\\) cannot give a multiple of \\(5\\), but the units digits give \\(5 × 4 = 20\\), so \\(25 × 4 = 100\\) ends in \\(0\\) and \\(5 × 20 = 100\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r12-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Read the claim as needing the product to end in \\(5\\), and \\(30 × 4 = 120\\) ends in \\(0\\), so this looked like the breaker.",
        "remediation": "A number ending in \\(0\\) is divisible by \\(5\\) as well, since \\(5 × 24 = 120\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r12-C",
        "description": "Chose \\(45\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) instead of multiplying by it, \\(45 + 4 = 49\\), which is not divisible by \\(5\\).",
        "remediation": "The claim multiplies, and \\(45 × 4 = 180\\) ends in \\(0\\)."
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
  title: "Number Puzzles — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Digits and building numbers, units digits and remainders, factors, divisors and Euclid, missing digits and cryptarithms, sums, sequences and defined operations, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including finding the first mistake in a worked solution; and deciding whether a statement must be true or is false. Many questions join two ideas, so write your working before you choose. It is untimed. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Read each question slowly: it tells you what a box or a letter may be and what a puzzle must satisfy. Take your time.</p>",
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
