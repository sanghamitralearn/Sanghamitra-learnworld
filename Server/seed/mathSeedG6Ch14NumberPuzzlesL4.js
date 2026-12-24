// Number Puzzles — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch14-number-puzzles-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch14NumberPuzzlesL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-14-number-puzzles";
const CHAPTER_NAME = "Number Puzzles";
const LEVEL = 4;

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
    "tier": "H",
    "question": "A \\(4\\)-digit ticket serial has thousands digit \\(3\\), hundreds digit \\(9\\) and units digit \\(4\\). It is a multiple of \\(3\\), and its tens digit is as small as possible. What is the serial?",
    "options": [
      {
        "text": "\\(3\\,924\\)",
        "correct": true,
        "feedback": "Correct. The known digits add to \\(3 + 9 + 4 = 16\\). Tens digits \\(2\\), \\(5\\) and \\(8\\) make totals \\(18\\), \\(21\\) and \\(24\\), all multiples of \\(3\\), and the smallest is \\(2\\). The serial is \\(3\\,924\\)."
      },
      {
        "text": "\\(3\\,954\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,954\\). Found a tens digit that works, \\(3 + 9 + 5 + 4 = 21\\), but took a middle one. The tens digit should be as small as possible, and \\(2\\) also works, so the serial is \\(3\\,924\\).",
        "misconceptionId": "G6-UNITSDIGIT:w1-B"
      },
      {
        "text": "\\(3\\,984\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,984\\). Found a tens digit that works, \\(3 + 9 + 8 + 4 = 24\\), but took the largest one. The tens digit should be as small as possible, so the serial is \\(3\\,924\\).",
        "misconceptionId": "G6-UNITSDIGIT:w1-C"
      },
      {
        "text": "\\(3\\,904\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,904\\). Took the smallest digit, \\(0\\), without testing it. The digits would add to \\(3 + 9 + 0 + 4 = 16\\), which is not a multiple of \\(3\\). The smallest tens digit that works is \\(2\\).",
        "misconceptionId": "G6-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "Add the digits you know, then find which tens digits make the total a multiple of \\(3\\) and take the one you need.",
    "backward": "Chapter 3 of this grade covers the divisibility test for \\(3\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:w1-B",
        "description": "Chose \\(3\\,954\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Found a tens digit that works, \\(3 + 9 + 5 + 4 = 21\\), but took a middle one.",
        "remediation": "The tens digit should be as small as possible, and \\(2\\) also works, so the serial is \\(3\\,924\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:w1-C",
        "description": "Chose \\(3\\,984\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Found a tens digit that works, \\(3 + 9 + 8 + 4 = 24\\), but took the largest one.",
        "remediation": "The tens digit should be as small as possible, so the serial is \\(3\\,924\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w1-D",
        "description": "Chose \\(3\\,904\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the smallest digit, \\(0\\), without testing it.",
        "remediation": "The digits would add to \\(3 + 9 + 0 + 4 = 16\\), which is not a multiple of \\(3\\). The smallest tens digit that works is \\(2\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Dinesh adds the counting numbers from \\(1\\) to \\(9\\) and gets the two-digit number CD. Different letters are different digits and no number starts with \\(0\\). What is the least possible two-digit number AB? Puzzle: AB − BA = CD",
    "options": [
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). Allowed a leading zero, BA = \\(05\\), but no number starts with \\(0\\), so B cannot be \\(0\\) and the least number is \\(61\\).",
        "misconceptionId": "G6-CRYPTO:w2-A"
      },
      {
        "text": "\\(61\\)",
        "correct": true,
        "feedback": "Correct. Pairing \\(1 + 9 = 10\\) four times and adding the middle \\(5\\) gives \\(45\\), so CD = \\(45\\). AB − BA is \\(9\\) times the gap between A and B, so the gap is \\(45 ÷ 9 = 5\\), and the least valid AB is \\(61\\) \\((61 − 16 = 45)\\)."
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Listed the next solution, \\(72\\), but \\(61\\) is smaller and also works: \\(61 − 16 = 45\\) with all four letters different.",
        "misconceptionId": "G6-COMPARE:w2-C"
      },
      {
        "text": "\\(94\\)",
        "correct": false,
        "feedback": "Chose \\(94\\). Took \\(94\\), the largest-looking number, but in \\(94 − 49 = 45\\) the digits B and C are both \\(4\\), so \\(94\\) is not allowed and \\(61\\) is the least.",
        "misconceptionId": "G6-COMPARE:w2-D"
      }
    ],
    "retryHint": "Add the counting numbers first, then think about what AB − BA is made of.",
    "backward": "New in this chapter; no Stage 6 source covers adding consecutive numbers by pairing; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CRYPTO:w2-A",
        "description": "Chose \\(50\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Allowed a leading zero, BA = \\(05\\), but no number starts with \\(0\\), so B cannot be \\(0\\) and the least number is \\(61\\).",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G6-COMPARE:w2-C",
        "description": "Chose \\(72\\)",
        "rootCause": "Values Not Actually Compared — Listed the next solution, \\(72\\), but \\(61\\) is smaller and also works: \\(61 − 16 = 45\\) with all four letters different.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:w2-D",
        "description": "Chose \\(94\\)",
        "rootCause": "Values Not Actually Compared — Took \\(94\\), the largest-looking number, but in \\(94 − 49 = 45\\) the digits B and C are both \\(4\\), so \\(94\\) is not allowed and \\(61\\) is the least.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "tier": "H",
    "question": "Which of these sums is a multiple of \\(5\\)?",
    "options": [
      {
        "text": "\\(2^{3}^{3} + 9^{4}^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3}^{3} + 9^{4}^{5}\\). Counted each cycle from \\(0\\), so \\(2^{3}^{3}\\) gave \\(4\\) and \\(9^{4}^{5}\\) gave \\(1\\), a sum ending in \\(5\\). But \\(2^{3}^{3}\\) ends in \\(2\\) and \\(9^{4}^{5}\\) ends in \\(9\\), so the sum ends in \\(1\\), because \\(2 + 9 = 11\\).",
        "misconceptionId": "G6-CYCLE:w3-A"
      },
      {
        "text": "\\(18^{4}^{1} + 7^{3}^{9}\\)",
        "correct": false,
        "feedback": "Chose \\(18^{4}^{1} + 7^{3}^{9}\\). Used the last digit of each exponent, reading the powers as \\(18^{1}\\) and \\(7^{9}\\), which gives \\(8 + 7 = 15\\). But \\(18^{4}^{1}\\) ends in \\(8\\) and \\(7^{3}^{9}\\) ends in \\(3\\), so the sum ends in \\(1\\), because \\(8 + 3 = 11\\).",
        "misconceptionId": "G6-CYCLE:w3-B"
      },
      {
        "text": "\\(13^{2}^{5} + 8^{4}^{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(13^{2}^{5}\\) ends in \\(3\\) (\\(25 ÷ 4\\) leaves \\(1\\), the first digit of \\(3\\), \\(9\\), \\(7\\), \\(1\\)) and \\(8^{4}^{3}\\) ends in \\(2\\) (\\(43 ÷ 4\\) leaves \\(3\\), the third digit of \\(8\\), \\(4\\), \\(2\\), \\(6\\)). \\(3 + 2 = 5\\), so the sum ends in \\(5\\) and is a multiple of \\(5\\)."
      },
      {
        "text": "\\(2^{2}^{8} + 14^{1}^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2}^{8} + 14^{1}^{4}\\). Treated the cycle \\(2\\), \\(4\\), \\(8\\), \\(6\\) as if it had two digits, so \\(2^{2}^{8}\\) gave \\(4\\) and the sum ended in \\(0\\). But \\(28 ÷ 4\\) leaves \\(0\\), the last digit, \\(6\\), so the sum ends in \\(2\\), because \\(6 + 6 = 12\\).",
        "misconceptionId": "G6-CYCLE:w3-D"
      }
    ],
    "retryHint": "Write out the first few powers of each base and check their last digits before adding.",
    "backward": "New in this chapter; no Stage 6 source covers units-digit cycles; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:w3-A",
        "description": "Chose \\(2^{3}^{3} + 9^{4}^{5}\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Counted each cycle from \\(0\\), so \\(2^{3}^{3}\\) gave \\(4\\) and \\(9^{4}^{5}\\) gave \\(1\\), a sum ending in \\(5\\).",
        "remediation": "But \\(2^{3}^{3}\\) ends in \\(2\\) and \\(9^{4}^{5}\\) ends in \\(9\\), so the sum ends in \\(1\\), because \\(2 + 9 = 11\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:w3-B",
        "description": "Chose \\(18^{4}^{1} + 7^{3}^{9}\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Used the last digit of each exponent, reading the powers as \\(18^{1}\\) and \\(7^{9}\\), which gives \\(8 + 7 = 15\\).",
        "remediation": "But \\(18^{4}^{1}\\) ends in \\(8\\) and \\(7^{3}^{9}\\) ends in \\(3\\), so the sum ends in \\(1\\), because \\(8 + 3 = 11\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:w3-D",
        "description": "Chose \\(2^{2}^{8} + 14^{1}^{4}\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Treated the cycle \\(2\\), \\(4\\), \\(8\\), \\(6\\) as if it had two digits, so \\(2^{2}^{8}\\) gave \\(4\\) and the sum ended in \\(0\\).",
        "remediation": "But \\(28 ÷ 4\\) leaves \\(0\\), the last digit, \\(6\\), so the sum ends in \\(2\\), because \\(6 + 6 = 12\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "tier": "H",
    "question": "Mohan adds the first few odd numbers, starting from \\(1\\), on his cards. He adds \\(13\\), \\(14\\) or \\(15\\) of them, and his total ends in \\(6\\). What is his total?",
    "options": [
      {
        "text": "\\(169\\)",
        "correct": false,
        "feedback": "Chose \\(169\\). You took the smallest count, \\(13\\), and squared it, \\(13 × 13 = 169\\), without testing the clue. The total \\(169\\) ends in \\(9\\), not \\(6\\).",
        "misconceptionId": "G6-INCOMPLETE:w4-A"
      },
      {
        "text": "\\(225\\)",
        "correct": false,
        "feedback": "Chose \\(225\\). You took the largest count, \\(15\\), and squared it, \\(15 × 15 = 225\\), without testing the clue. The total \\(225\\) ends in \\(5\\), not \\(6\\).",
        "misconceptionId": "G6-INCOMPLETE:w4-B"
      },
      {
        "text": "\\(210\\)",
        "correct": false,
        "feedback": "Chose \\(210\\). You multiplied the count \\(14\\) by one more than the count, \\(14 × 15 = 210\\). Small cases show the pattern is different: \\(1 + 3 + 5 = 9 = 3 × 3\\), so \\(14\\) numbers give \\(14 × 14 = 196\\).",
        "misconceptionId": "G6-FENCEPOST:w4-C"
      },
      {
        "text": "\\(196\\)",
        "correct": true,
        "feedback": "Correct. The first odd numbers add to the count times itself, so the totals are \\(13 × 13 = 169\\), \\(14 × 14 = 196\\) and \\(15 × 15 = 225\\). Only \\(196\\) ends in \\(6\\)."
      }
    ],
    "retryHint": "Work out the total for each possible count, one at a time, and look at the last digit of each total.",
    "backward": "New in this chapter; no Stage 6 source covers the sum of the first odd numbers; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w4-A",
        "description": "Chose \\(169\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — You took the smallest count, \\(13\\), and squared it, \\(13 × 13 = 169\\), without testing the clue.",
        "remediation": "The total \\(169\\) ends in \\(9\\), not \\(6\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w4-B",
        "description": "Chose \\(225\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — You took the largest count, \\(15\\), and squared it, \\(15 × 15 = 225\\), without testing the clue.",
        "remediation": "The total \\(225\\) ends in \\(5\\), not \\(6\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:w4-C",
        "description": "Chose \\(210\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You multiplied the count \\(14\\) by one more than the count, \\(14 × 15 = 210\\).",
        "remediation": "Small cases show the pattern is different: \\(1 + 3 + 5 = 9 = 3 × 3\\), so \\(14\\) numbers give \\(14 × 14 = 196\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "tier": "H",
    "question": "Yamini lists \\(27 × 2\\), \\(27 × 2^{2}\\), \\(27 × 2^{3}\\) and so on, stopping at the last number that is less than \\(500\\). Exactly one number in her list ends in \\(6\\). How many divisors does that number have?",
    "options": [
      {
        "text": "\\(14\\) divisors",
        "correct": false,
        "feedback": "Chose \\(14\\) divisors. Left out \\(1\\) and the number itself from the full list, \\(16 − 2 = 14\\), but both divide it, so the count is \\(16\\).",
        "misconceptionId": "G6-DIVCOUNT:w5-A"
      },
      {
        "text": "\\(6\\) divisors",
        "correct": false,
        "feedback": "Chose \\(6\\) divisors. Added the exponents of \\(2^{3} × 3^{3}\\), \\(3 + 3 = 6\\), instead of adding \\(1\\) to each and multiplying, \\(4 × 4 = 16\\).",
        "misconceptionId": "G6-OPSWAP:w5-B"
      },
      {
        "text": "\\(8\\) divisors",
        "correct": false,
        "feedback": "Chose \\(8\\) divisors. Added the two results, \\(4 + 4 = 8\\), after adding \\(1\\) to each exponent, but the results must be multiplied, \\(4 × 4 = 16\\).",
        "misconceptionId": "G6-CYCLE:w5-C"
      },
      {
        "text": "\\(16\\) divisors",
        "correct": true,
        "feedback": "Correct. The numbers are \\(54\\), \\(108\\), \\(216\\) and \\(432\\), and only \\(216\\) ends in \\(6\\). Then \\(216 = 2^{3} × 3^{3}\\), so \\(3 + 1 = 4\\) and \\(3 + 1 = 4\\), and \\(4 × 4 = 16\\) divisors."
      }
    ],
    "retryHint": "Work out each number in the list first, then check its last digit before you count.",
    "backward": "New in this chapter; no Stage 6 source covers counting divisors from the prime factorisation; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVCOUNT:w5-A",
        "description": "Chose \\(14\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Left out \\(1\\) and the number itself from the full list, \\(16 − 2 = 14\\), but both divide it, so the count is \\(16\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-OPSWAP:w5-B",
        "description": "Chose \\(6\\) divisors",
        "rootCause": "Wrong Operation Substituted — Added the exponents of \\(2^{3} × 3^{3}\\), \\(3 + 3 = 6\\), instead of adding \\(1\\) to each and multiplying, \\(4 × 4 = 16\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-CYCLE:w5-C",
        "description": "Chose \\(8\\) divisors",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Added the two results, \\(4 + 4 = 8\\), after adding \\(1\\) to each exponent, but the results must be multiplied, \\(4 × 4 = 16\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Uday adds all the numbers in the list. Which describes dividing his total by \\(8\\)? List: \\(5\\), \\(9\\), \\(13\\), ..., \\(57\\)",
    "options": [
      {
        "text": "leaves remainder \\(3\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(3\\). Counted \\(52 ÷ 4 = 13\\) numbers and forgot the +\\(1\\) for the first number, so the total was \\(62 × 13 ÷ 2 = 403\\). Then \\(8 × 50 = 400\\) and \\(403 − 400 = 3\\).",
        "misconceptionId": "G6-COUNT:w6-A"
      },
      {
        "text": "leaves remainder \\(2\\)",
        "correct": true,
        "feedback": "Correct. The list goes up in steps of \\(4\\), so there are \\((57 − 5) ÷ 4 + 1\\) numbers, and \\(52 ÷ 4 = 13\\), \\(13 + 1 = 14\\). The first and last add to \\(5 + 57 = 62\\), and \\(7\\) pairs give \\(62 × 7 = 434\\). Then \\(8 × 54 = 432\\) and \\(434 − 432 = 2\\)."
      },
      {
        "text": "leaves remainder \\(4\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(4\\). Found \\(62 × 14 = 868\\) and forgot to halve it, so the total was twice too big. Then \\(8 × 108 = 864\\) and \\(868 − 864 = 4\\).",
        "misconceptionId": "G6-PAIRSUM:w6-C"
      },
      {
        "text": "leaves remainder \\(1\\)",
        "correct": false,
        "feedback": "Chose leaves remainder \\(1\\). Divided only the last number, \\(57\\), by \\(8\\), since \\(8 × 7 = 56\\) and \\(57 − 56 = 1\\). The whole total must be divided, not one term.",
        "misconceptionId": "G6-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Count how many numbers the list has, work out the total, and only then divide it by \\(8\\).",
    "backward": "New in this chapter; no Stage 6 source covers summing a list by pairs; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:w6-A",
        "description": "Chose leaves remainder \\(3\\)",
        "rootCause": "Counting Off-By-One — Counted \\(52 ÷ 4 = 13\\) numbers and forgot the +\\(1\\) for the first number, so the total was \\(62 × 13 ÷ 2 = 403\\).",
        "remediation": "Then \\(8 × 50 = 400\\) and \\(403 − 400 = 3\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:w6-C",
        "description": "Chose leaves remainder \\(4\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Found \\(62 × 14 = 868\\) and forgot to halve it, so the total was twice too big.",
        "remediation": "Then \\(8 × 108 = 864\\) and \\(868 − 864 = 4\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-D",
        "description": "Chose leaves remainder \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the last number, \\(57\\), by \\(8\\), since \\(8 × 7 = 56\\) and \\(57 − 56 = 1\\).",
        "remediation": "The whole total must be divided, not one term."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "tier": "H",
    "question": "A \\(2\\)-digit number and its reversal add to a \\(3\\)-digit number whose first two digits both equal the units digit of the original number. The two digits differ and neither is \\(0\\). What is the original number?",
    "options": [
      {
        "text": "\\(91\\)",
        "correct": true,
        "feedback": "Correct. Try numbers and their reversals: \\(91 + 19 = 110\\), whose first two digits are \\(1\\) and \\(1\\), and the units digit of \\(91\\) is \\(1\\). For \\(82\\) the sum is \\(82 + 28 = 110\\), but its units digit is \\(2\\), not \\(1\\)."
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Added \\(19 + 91 = 110\\), which is right for the pair, but the units digit of \\(19\\) is \\(9\\). The first two digits of \\(110\\) are \\(1\\), so the units digit must be \\(1\\) and the number is \\(91\\).",
        "misconceptionId": "G6-UNITSDIGIT:w7-B"
      },
      {
        "text": "\\(82\\)",
        "correct": false,
        "feedback": "Chose \\(82\\). Found a number whose sum with its reversal is \\(110\\), since \\(82 + 28 = 110\\), but never matched the units digit. It is \\(2\\), and the first two digits of \\(110\\) are \\(1\\), so the number is \\(91\\).",
        "misconceptionId": "G6-UNITSDIGIT:w7-C"
      },
      {
        "text": "\\(73\\)",
        "correct": false,
        "feedback": "Chose \\(73\\). Found a number whose sum with its reversal is \\(110\\), since \\(73 + 37 = 110\\), but never matched the units digit. It is \\(3\\), and the first two digits of \\(110\\) are \\(1\\), so the number is \\(91\\).",
        "misconceptionId": "G6-UNITSDIGIT:w7-D"
      }
    ],
    "retryHint": "Try a number and its reversal, add them, and compare the first two digits of the total with the units digit of the number you tried.",
    "backward": "New in this chapter; no Stage 6 source covers a reversal checked against a digit clue; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:w7-B",
        "description": "Chose \\(19\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added \\(19 + 91 = 110\\), which is right for the pair, but the units digit of \\(19\\) is \\(9\\).",
        "remediation": "The first two digits of \\(110\\) are \\(1\\), so the units digit must be \\(1\\) and the number is \\(91\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:w7-C",
        "description": "Chose \\(82\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Found a number whose sum with its reversal is \\(110\\), since \\(82 + 28 = 110\\), but never matched the units digit.",
        "remediation": "It is \\(2\\), and the first two digits of \\(110\\) are \\(1\\), so the number is \\(91\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:w7-D",
        "description": "Chose \\(73\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Found a number whose sum with its reversal is \\(110\\), since \\(73 + 37 = 110\\), but never matched the units digit.",
        "remediation": "It is \\(3\\), and the first two digits of \\(110\\) are \\(1\\), so the number is \\(91\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "tier": "H",
    "question": "A relay team's bib code is the product in the puzzle. Different letters are different digits and no number starts with \\(0\\). Is the code divisible by \\(8\\), and why? Puzzle: DE × \\(7\\) = EFD",
    "options": [
      {
        "text": "Yes, because the code is \\(168\\) and \\(8 × 21 = 168\\).",
        "correct": false,
        "feedback": "Chose Yes, because the code is \\(168\\) and \\(8 × 21 = 168\\). Read DE as ED, so \\(24 × 7 = 168\\). The puzzle multiplies DE, which is \\(42\\), so the true code is \\(294\\).",
        "misconceptionId": "G6-WRONGOP:w8-A"
      },
      {
        "text": "Yes, because the code is \\(224\\) and \\(8 × 28 = 224\\).",
        "correct": false,
        "feedback": "Chose Yes, because the code is \\(224\\) and \\(8 × 28 = 224\\). Took E = \\(2\\) from the hundreds digit and D = \\(3\\) as the smallest digit that works for a three-digit product, so \\(7 × 32 = 224\\). The units digit \\(4\\) is not D = \\(3\\), so the true code is \\(294\\).",
        "misconceptionId": "G6-UNITSDIGIT:w8-B"
      },
      {
        "text": "No, because the code is \\(294\\) and \\(8 × 36 = 288\\) leaves \\(6\\).",
        "correct": true,
        "feedback": "Correct. The product has three digits and starts with E, so it is below \\(700\\) and E is at most \\(6\\). The units digit of \\(7\\) × E must be D. E = \\(1\\) gives D = \\(7\\), and \\(71 × 7 = 497\\) starts with \\(4\\). E = \\(3\\) gives D = \\(1\\), and \\(13 × 7 = 91\\) has two digits. E = \\(4\\) gives D = \\(8\\), and \\(84 × 7 = 588\\) starts with \\(5\\). E = \\(5\\) gives D = \\(5\\), which repeats E. E = \\(6\\) gives D = \\(2\\), and \\(26 × 7 = 182\\) starts with \\(1\\). E = \\(2\\) gives D = \\(4\\), and \\(42 × 7 = 294\\). Then \\(8 × 36 = 288\\) and \\(294 − 288 = 6\\), so \\(294\\) is not divisible by \\(8\\)."
      },
      {
        "text": "No, because the code is \\(42\\) and \\(8 × 5 = 40\\) leaves \\(2\\).",
        "correct": false,
        "feedback": "Chose No, because the code is \\(42\\) and \\(8 × 5 = 40\\) leaves \\(2\\). Found DE = \\(42\\) but stopped there, and tested DE instead of the code EFD. The code is \\(7 × 42 = 294\\).",
        "misconceptionId": "G6-WRONGOP:w8-D"
      }
    ],
    "retryHint": "Look at the units column first: \\(7\\) times E must end in D. Then test each E and check the hundreds digit of the product.",
    "backward": "New in this chapter; no Stage 6 source covers letter puzzles; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w8-A",
        "description": "Chose Yes, because the code is \\(168\\) and \\(8 × 21 = 168\\).",
        "rootCause": "Wrong Operation Substituted — Read DE as ED, so \\(24 × 7 = 168\\).",
        "remediation": "The puzzle multiplies DE, which is \\(42\\), so the true code is \\(294\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:w8-B",
        "description": "Chose Yes, because the code is \\(224\\) and \\(8 × 28 = 224\\).",
        "rootCause": "Units Digit Found From the Wrong Digits — Took E = \\(2\\) from the hundreds digit and D = \\(3\\) as the smallest digit that works for a three-digit product, so \\(7 × 32 = 224\\).",
        "remediation": "The units digit \\(4\\) is not D = \\(3\\), so the true code is \\(294\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w8-D",
        "description": "Chose No, because the code is \\(42\\) and \\(8 × 5 = 40\\) leaves \\(2\\).",
        "rootCause": "Wrong Operation Substituted — Found DE = \\(42\\) but stopped there, and tested DE instead of the code EFD.",
        "remediation": "The code is \\(7 × 42 = 294\\)."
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
    "tier": "S",
    "question": "Farhan's locker code is a \\(4\\)-digit multiple of \\(5\\) with no repeated digit. What is the largest code it can be?",
    "options": [
      {
        "text": "\\(9\\,870\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,870\\). Ended the code in \\(0\\) because \\(0\\) is the first multiple-of-\\(5\\) digit that comes to mind. But \\(5\\) is also allowed as the last digit, and \\(9\\,875\\) is larger than \\(9\\,870\\).",
        "misconceptionId": "G6-UNITSDIGIT:d1-A"
      },
      {
        "text": "\\(9\\,785\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,785\\). Put the \\(5\\) last and used the digits \\(9\\), \\(7\\), \\(8\\), but in the wrong order. Writing the larger digit \\(8\\) before \\(7\\) gives \\(9\\,875\\).",
        "misconceptionId": "G6-DIGITORDER:d1-B"
      },
      {
        "text": "\\(9\\,876\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,876\\). Used the four largest distinct digits and ignored the condition. The code ends in \\(6\\), so it is not a multiple of \\(5\\). The largest code that ends in \\(5\\) or \\(0\\) is \\(9\\,875\\).",
        "misconceptionId": "G6-INCOMPLETE:d1-C"
      },
      {
        "text": "\\(9\\,875\\)",
        "correct": true,
        "feedback": "Correct. A multiple of \\(5\\) ends in \\(0\\) or \\(5\\). Taking the largest digits \\(9\\), \\(8\\), \\(7\\) first leaves \\(5\\) for the last place, and \\(9\\,875\\) beats \\(9\\,870\\)."
      }
    ],
    "backward": "Chapter 3 of this grade covers the divisibility test for \\(5\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d1-A",
        "description": "Chose \\(9\\,870\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Ended the code in \\(0\\) because \\(0\\) is the first multiple-of-\\(5\\) digit that comes to mind.",
        "remediation": "But \\(5\\) is also allowed as the last digit, and \\(9\\,875\\) is larger than \\(9\\,870\\)."
      },
      {
        "misconceptionId": "G6-DIGITORDER:d1-B",
        "description": "Chose \\(9\\,785\\)",
        "rootCause": "Digits Arranged in the Wrong Order — Put the \\(5\\) last and used the digits \\(9\\), \\(7\\), \\(8\\), but in the wrong order.",
        "remediation": "Writing the larger digit \\(8\\) before \\(7\\) gives \\(9\\,875\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d1-C",
        "description": "Chose \\(9\\,876\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the four largest distinct digits and ignored the condition.",
        "remediation": "The code ends in \\(6\\), so it is not a multiple of \\(5\\). The largest code that ends in \\(5\\) or \\(0\\) is \\(9\\,875\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "tier": "C",
    "question": "A subtraction is written out in letters. Different letters are different digits and no number starts with \\(0\\). What is the least possible value of the three-digit number ABA? Puzzle: ABA − CD = BC",
    "options": [
      {
        "text": "\\(131\\)",
        "correct": true,
        "feedback": "Correct. Taking C from the tens still leaves B, so the tens column borrows and C = \\(9\\); the units then give \\(11\\) − D = \\(9\\), so D = \\(2\\), and the hundreds digit A is \\(1\\), used up by that borrow. B may be \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\) or \\(8\\), so the least ABA is \\(131\\). Check: \\(131 − 92 = 39\\)."
      },
      {
        "text": "\\(121\\)",
        "correct": false,
        "feedback": "Chose \\(121\\). Took \\(B = 2\\), so that \\(121 − 92 = 29\\) looks like the smaller answer, but the units column forces D = \\(2\\), and B and D would then be the same digit.",
        "misconceptionId": "G6-CRYPTO:d2-B"
      },
      {
        "text": "\\(111\\)",
        "correct": false,
        "feedback": "Chose \\(111\\). Gave B the smallest digit there is, \\(1\\), but A is \\(1\\) already in ABA, and different letters are different digits, so B starts at \\(3\\).",
        "misconceptionId": "G6-CRYPTO:d2-C"
      },
      {
        "text": "\\(181\\)",
        "correct": false,
        "feedback": "Chose \\(181\\). Gave the greatest possible value of ABA, which comes from \\(181 − 92 = 89\\), instead of the least one the question asks for.",
        "misconceptionId": "G6-WRONGQ:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers least and greatest values of a puzzle; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CRYPTO:d2-B",
        "description": "Chose \\(121\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Took \\(B = 2\\), so that \\(121 − 92 = 29\\) looks like the smaller answer, but the units column forces D = \\(2\\), and B and D would then be the same digit.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G6-CRYPTO:d2-C",
        "description": "Chose \\(111\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Gave B the smallest digit there is, \\(1\\), but A is \\(1\\) already in ABA, and different letters are different digits, so B starts at \\(3\\).",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G6-WRONGQ:d2-D",
        "description": "Chose \\(181\\)",
        "rootCause": "Wrong Value Reported — Gave the greatest possible value of ABA, which comes from \\(181 − 92 = 89\\), instead of the least one the question asks for.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "tier": "S",
    "question": "What is the units digit of the sum of all the numbers on the list? List: \\(13\\), \\(23\\), \\(33\\), \\(43\\), \\(53\\), \\(63\\), \\(73\\), \\(83\\), \\(93\\)",
    "options": [
      {
        "text": "units digit \\(3\\)",
        "correct": false,
        "feedback": "Chose units digit \\(3\\). Took the units digit of one number as the answer. All nine numbers are added, so their units digits add to \\(9 × 3 = 27\\).",
        "misconceptionId": "G6-UNITSDIGIT:d3-A"
      },
      {
        "text": "units digit \\(7\\)",
        "correct": true,
        "feedback": "Correct. Each of the \\(9\\) numbers ends in \\(3\\), so the units digits add to \\(9 × 3 = 27\\), and \\(27\\) has units digit \\(7\\). Indeed the whole sum is \\(477\\)."
      },
      {
        "text": "units digit \\(4\\)",
        "correct": false,
        "feedback": "Chose units digit \\(4\\). Counted the numbers as \\(93 − 13 = 80\\), then \\(80 ÷ 10 = 8\\), leaving out the first one, so eight 3s give \\(8 × 3 = 24\\). There are \\(9\\) numbers, and \\(9 × 3 = 27\\), units digit \\(7\\).",
        "misconceptionId": "G6-FENCEPOST:d3-C"
      },
      {
        "text": "units digit \\(9\\)",
        "correct": false,
        "feedback": "Chose units digit \\(9\\). Gave the number of numbers on the list instead of adding their units digits. Nine 3s make \\(9 × 3 = 27\\), units digit \\(7\\).",
        "misconceptionId": "G6-OPSWAP:d3-D"
      }
    ],
    "backward": "Chapter 1 of this grade, place value: the units digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d3-A",
        "description": "Chose units digit \\(3\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Took the units digit of one number as the answer.",
        "remediation": "All nine numbers are added, so their units digits add to \\(9 × 3 = 27\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d3-C",
        "description": "Chose units digit \\(4\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Counted the numbers as \\(93 − 13 = 80\\), then \\(80 ÷ 10 = 8\\), leaving out the first one, so eight 3s give \\(8 × 3 = 24\\).",
        "remediation": "There are \\(9\\) numbers, and \\(9 × 3 = 27\\), units digit \\(7\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d3-D",
        "description": "Chose units digit \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Gave the number of numbers on the list instead of adding their units digits.",
        "remediation": "Nine 3s make \\(9 × 3 = 27\\), units digit \\(7\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "tier": "S",
    "question": "What is \\(17\\) ◆ \\(12\\)? Rule: a ◆ \\(b = b × b + a\\)",
    "options": [
      {
        "text": "\\(301\\)",
        "correct": false,
        "feedback": "Chose \\(301\\). You put \\(12\\) in place of a and \\(17\\) in place of b, so you worked out \\(17 × 17 = 289\\) and \\(289 + 12 = 301\\). The square belongs to b, which is \\(12\\), so \\(12 × 12 = 144\\) and \\(144 + 17 = 161\\).",
        "misconceptionId": "G6-DEFOP:d4-A"
      },
      {
        "text": "\\(221\\)",
        "correct": false,
        "feedback": "Chose \\(221\\). You read \\(b × b\\) as \\(a × b\\), so you worked out \\(17 × 12 = 204\\) and \\(204 + 17 = 221\\). The rule multiplies b by itself: \\(12 × 12 = 144\\) and \\(144 + 17 = 161\\).",
        "misconceptionId": "G6-DEFOP:d4-B"
      },
      {
        "text": "\\(161\\)",
        "correct": true,
        "feedback": "Correct. The rule squares b and adds a: \\(12 × 12 = 144\\), then \\(144 + 17 = 161\\)."
      },
      {
        "text": "\\(144\\)",
        "correct": false,
        "feedback": "Chose \\(144\\). You worked out \\(12 × 12 = 144\\) and stopped, leaving out the last part of the rule. The rule also adds a, so \\(144 + 17 = 161\\).",
        "misconceptionId": "G6-DEFOP:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers substituting into a defined operation; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DEFOP:d4-A",
        "description": "Chose \\(301\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You put \\(12\\) in place of a and \\(17\\) in place of b, so you worked out \\(17 × 17 = 289\\) and \\(289 + 12 = 301\\).",
        "remediation": "The square belongs to b, which is \\(12\\), so \\(12 × 12 = 144\\) and \\(144 + 17 = 161\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:d4-B",
        "description": "Chose \\(221\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You read \\(b × b\\) as \\(a × b\\), so you worked out \\(17 × 12 = 204\\) and \\(204 + 17 = 221\\).",
        "remediation": "The rule multiplies b by itself: \\(12 × 12 = 144\\) and \\(144 + 17 = 161\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:d4-D",
        "description": "Chose \\(144\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You worked out \\(12 × 12 = 144\\) and stopped, leaving out the last part of the rule.",
        "remediation": "The rule also adds a, so \\(144 + 17 = 161\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "tier": "C",
    "question": "Wasim stacks \\(168\\) crates of rice, \\(252\\) crates of wheat and \\(294\\) crates of millet in stacks of equal size, with no crate left over and each stack holding one kind. What is the greatest number of crates in a stack?",
    "options": [
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Stopped after the first two totals, where \\(252 ÷ 168 = 1\\) remainder \\(84\\) and \\(168 ÷ 84 = 2\\) remainder \\(0\\) give \\(84\\), but \\(294 ÷ 84 = 3\\) remainder \\(42\\), so \\(84\\) does not divide the third total.",
        "misconceptionId": "G6-REMAINDER:d5-A"
      },
      {
        "text": "\\(42\\)",
        "correct": true,
        "feedback": "Correct. \\(252 ÷ 168 = 1\\) remainder \\(84\\) and \\(168 ÷ 84 = 2\\) remainder \\(0\\), so the first two totals give \\(84\\). Then \\(294 ÷ 84 = 3\\) remainder \\(42\\) and \\(84 ÷ 42 = 2\\) remainder \\(0\\), so the greatest size for all three is \\(42\\)."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Found a size that divides all three totals, since \\(168 ÷ 21 = 8\\) and \\(252 ÷ 21 = 12\\) and \\(294 ÷ 21 = 14\\), and stopped there, but a common size need not be the greatest, and \\(42\\) divides all three as well.",
        "misconceptionId": "G6-EUCLID:d5-C"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Took the quotient of the last division, \\(84 ÷ 42 = 2\\), as the stack size, but a quotient counts stacks, and the size is the divisor that leaves remainder \\(0\\), which is \\(42\\).",
        "misconceptionId": "G6-EUCLID:d5-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers repeated division for the HCF; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REMAINDER:d5-A",
        "description": "Chose \\(84\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Stopped after the first two totals, where \\(252 ÷ 168 = 1\\) remainder \\(84\\) and \\(168 ÷ 84 = 2\\) remainder \\(0\\) give \\(84\\), but \\(294 ÷ 84 = 3\\) remainder \\(42\\), so \\(84\\) does not divide the third total.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G6-EUCLID:d5-C",
        "description": "Chose \\(21\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Found a size that divides all three totals, since \\(168 ÷ 21 = 8\\) and \\(252 ÷ 21 = 12\\) and \\(294 ÷ 21 = 14\\), and stopped there, but a common size need not be the greatest, and \\(42\\) divides all three as well.",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      },
      {
        "misconceptionId": "G6-EUCLID:d5-D",
        "description": "Chose \\(2\\)",
        "rootCause": "Repeated Division Stopped Early or Quotient Taken (HCF) — Took the quotient of the last division, \\(84 ÷ 42 = 2\\), as the stack size, but a quotient counts stacks, and the size is the divisor that leaves remainder \\(0\\), which is \\(42\\).",
        "remediation": "Keep dividing the last divisor by the last remainder until the remainder is 0; the last nonzero remainder is the HCF."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "C",
    "question": "A school quiz code is the least whole number whose digits add to \\(20\\) and that is divisible by \\(4\\). What is the code?",
    "options": [
      {
        "text": "\\(596\\)",
        "correct": false,
        "feedback": "Chose \\(596\\). Started from the last two digits \\(96\\), a multiple of \\(4\\), then \\(20 − 15 = 5\\) gave \\(596\\). It works, but it was the first number found and \\(488\\) is smaller.",
        "misconceptionId": "G6-DIVRULE:d6-A"
      },
      {
        "text": "\\(299\\)",
        "correct": false,
        "feedback": "Chose \\(299\\). Found the least number with digit sum \\(20\\) and ignored divisibility. Then \\(99 ÷ 4 = 24\\) remainder \\(3\\), so \\(299\\) is not divisible by \\(4\\).",
        "misconceptionId": "G6-DIVRULE:d6-B"
      },
      {
        "text": "\\(398\\)",
        "correct": false,
        "feedback": "Chose \\(398\\). Treated an even number as divisible by \\(4\\) and took the first even number with digit sum \\(20\\). But \\(98 ÷ 4 = 24\\) remainder \\(2\\), so \\(398\\) is not a multiple of \\(4\\).",
        "misconceptionId": "G6-DIVRULE:d6-C"
      },
      {
        "text": "\\(488\\)",
        "correct": true,
        "feedback": "Correct. Two digits add to at most \\(18\\), so the code has three digits. A hundreds digit of \\(1\\) would need the other two digits to add to \\(19\\), which is too much. A hundreds digit of \\(2\\) leaves \\(18\\), giving only \\(299\\), which is odd. A hundreds digit of \\(3\\) leaves \\(17\\), giving \\(389\\) and \\(398\\); \\(389\\) is odd and \\(98\\) is not a multiple of \\(4\\). A hundreds digit of \\(4\\) leaves \\(16\\), giving \\(479\\), \\(488\\) and \\(497\\); the odd ones are out and \\(88 ÷ 4 = 22\\), so \\(488\\) is the least."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers least-number arguments; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d6-A",
        "description": "Chose \\(596\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Started from the last two digits \\(96\\), a multiple of \\(4\\), then \\(20 − 15 = 5\\) gave \\(596\\).",
        "remediation": "It works, but it was the first number found and \\(488\\) is smaller."
      },
      {
        "misconceptionId": "G6-DIVRULE:d6-B",
        "description": "Chose \\(299\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Found the least number with digit sum \\(20\\) and ignored divisibility.",
        "remediation": "Then \\(99 ÷ 4 = 24\\) remainder \\(3\\), so \\(299\\) is not divisible by \\(4\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:d6-C",
        "description": "Chose \\(398\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Treated an even number as divisible by \\(4\\) and took the first even number with digit sum \\(20\\).",
        "remediation": "But \\(98 ÷ 4 = 24\\) remainder \\(2\\), so \\(398\\) is not a multiple of \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "tier": "C",
    "question": "Dev's house number is the largest \\(4\\)-digit palindrome whose digits add to \\(14\\). What is the number?",
    "options": [
      {
        "text": "\\(7\\,007\\)",
        "correct": true,
        "feedback": "Correct. The first two digits are repeated, so they add to \\(14 ÷ 2 = 7\\). The largest first digit is \\(7\\), with \\(0\\) next, so the number is \\(7\\,007\\)."
      },
      {
        "text": "\\(9\\,559\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,559\\). Used \\(14\\) as the total of the first two digits, \\(9 + 5 = 14\\), and forgot that the last two digits repeat them. The digits of \\(9\\,559\\) add to \\(28\\), not \\(14\\).",
        "misconceptionId": "G6-DIVRULE:d7-B"
      },
      {
        "text": "\\(7\\,070\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,070\\). Repeated the pair \\(70\\) instead of mirroring it. Read from the right it gives \\(707\\), not \\(7\\,070\\), so it is not a palindrome. Mirroring \\(70\\) gives \\(7\\,007\\).",
        "misconceptionId": "G6-PAIRSUM:d7-C"
      },
      {
        "text": "\\(4\\,334\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,334\\). Used first digits that add to \\(7\\) but chose digits close together, \\(4\\) and \\(3\\). That number is a palindrome with digit sum \\(14\\), but \\(7\\,007\\) is larger.",
        "misconceptionId": "G6-PALIN:d7-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers palindromes found by trial; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d7-B",
        "description": "Chose \\(9\\,559\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Used \\(14\\) as the total of the first two digits, \\(9 + 5 = 14\\), and forgot that the last two digits repeat them.",
        "remediation": "The digits of \\(9\\,559\\) add to \\(28\\), not \\(14\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d7-C",
        "description": "Chose \\(7\\,070\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Repeated the pair \\(70\\) instead of mirroring it.",
        "remediation": "Read from the right it gives \\(707\\), not \\(7\\,070\\), so it is not a palindrome. Mirroring \\(70\\) gives \\(7\\,007\\)."
      },
      {
        "misconceptionId": "G6-PALIN:d7-D",
        "description": "Chose \\(4\\,334\\)",
        "rootCause": "Palindrome Not Checked From Both Ends — Used first digits that add to \\(7\\) but chose digits close together, \\(4\\) and \\(3\\).",
        "remediation": "That number is a palindrome with digit sum \\(14\\), but \\(7\\,007\\) is larger."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "tier": "T",
    "question": "At the end of the lesson the teacher writes this addition in letters on the board. Different letters are different digits and no number starts with \\(0\\). What is the greatest possible value of the three-digit number DBC? Puzzle: CA + CD = DBC",
    "options": [
      {
        "text": "\\(189\\)",
        "correct": false,
        "feedback": "Chose \\(189\\). Took \\(98 + 91 = 189\\), which fits the pattern, but \\(A = 8\\) and \\(B = 8\\) are the same digit, and different letters are different digits.",
        "misconceptionId": "G6-CRYPTO:d8-A"
      },
      {
        "text": "\\(147\\)",
        "correct": false,
        "feedback": "Chose \\(147\\). Listed the solutions from the least and stopped one early at \\(76 + 71 = 147\\), but \\(87 + 81 = 168\\) also works and is greater.",
        "misconceptionId": "G6-COMPARE:d8-B"
      },
      {
        "text": "\\(168\\)",
        "correct": true,
        "feedback": "Correct. The total is under \\(200\\), so D = \\(1\\). The solutions are \\(54 + 51 = 105\\), \\(65 + 61 = 126\\), \\(76 + 71 = 147\\) and \\(87 + 81 = 168\\); the next, \\(98 + 91\\), repeats a digit. The greatest is \\(168\\)."
      },
      {
        "text": "\\(105\\)",
        "correct": false,
        "feedback": "Chose \\(105\\). Gave the least total \\(105\\) instead of the greatest, but the question asks for the greatest possible value.",
        "misconceptionId": "G6-WRONGQ:d8-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers least and greatest values of a puzzle; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CRYPTO:d8-A",
        "description": "Chose \\(189\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Took \\(98 + 91 = 189\\), which fits the pattern, but \\(A = 8\\) and \\(B = 8\\) are the same digit, and different letters are different digits.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G6-COMPARE:d8-B",
        "description": "Chose \\(147\\)",
        "rootCause": "Values Not Actually Compared — Listed the solutions from the least and stopped one early at \\(76 + 71 = 147\\), but \\(87 + 81 = 168\\) also works and is greater.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-WRONGQ:d8-D",
        "description": "Chose \\(105\\)",
        "rootCause": "Wrong Value Reported — Gave the least total \\(105\\) instead of the greatest, but the question asks for the greatest possible value.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "tier": "T",
    "question": "What is the units digit of \\(4^{3}^{8} + 7^{3}^{4} + 8^{4}^{4}\\)?",
    "options": [
      {
        "text": "units digit \\(3\\)",
        "correct": false,
        "feedback": "Chose units digit \\(3\\). Used only the last digit of each exponent, reading the powers as \\(4^{8}\\), \\(7^{4}\\) and \\(8^{4}\\), which give \\(6 + 1 + 6 = 13\\). But each whole exponent must be divided by the length of its cycle.",
        "misconceptionId": "G6-CYCLE:d9-A"
      },
      {
        "text": "units digit \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(4^{3}^{8}\\): the cycle is \\(4\\), \\(6\\) and \\(38\\) is even, so \\(6\\). \\(7^{3}^{4}\\): \\(34 ÷ 4\\) leaves \\(2\\), the second digit of \\(7\\), \\(9\\), \\(3\\), \\(1\\), so \\(9\\). \\(8^{4}^{4}\\): \\(44 ÷ 4\\) leaves \\(0\\), the last digit of \\(8\\), \\(4\\), \\(2\\), \\(6\\), so \\(6\\). \\(6 + 9 + 6 = 21\\), units digit \\(1\\)."
      },
      {
        "text": "units digit \\(9\\)",
        "correct": false,
        "feedback": "Chose units digit \\(9\\). Treated the cycles \\(7\\), \\(9\\), \\(3\\), \\(1\\) and \\(8\\), \\(4\\), \\(2\\), \\(6\\) as if they had two digits, so \\(8^{4}^{4}\\) gave \\(4\\) instead of \\(6\\), and \\(6 + 9 + 4 = 19\\).",
        "misconceptionId": "G6-CYCLE:d9-C"
      },
      {
        "text": "units digit \\(5\\)",
        "correct": false,
        "feedback": "Chose units digit \\(5\\). Counted each cycle from \\(0\\), so a remainder of \\(0\\) gave the first digit and a remainder of \\(2\\) gave the third digit: \\(4 + 3 + 8 = 15\\). A remainder of \\(0\\) means the last digit of the cycle, and a remainder of \\(2\\) means the second.",
        "misconceptionId": "G6-CYCLE:d9-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers units-digit cycles; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:d9-A",
        "description": "Chose units digit \\(3\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Used only the last digit of each exponent, reading the powers as \\(4^{8}\\), \\(7^{4}\\) and \\(8^{4}\\), which give \\(6 + 1 + 6 = 13\\).",
        "remediation": "But each whole exponent must be divided by the length of its cycle."
      },
      {
        "misconceptionId": "G6-CYCLE:d9-C",
        "description": "Chose units digit \\(9\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Treated the cycles \\(7\\), \\(9\\), \\(3\\), \\(1\\) and \\(8\\), \\(4\\), \\(2\\), \\(6\\) as if they had two digits, so \\(8^{4}^{4}\\) gave \\(4\\) instead of \\(6\\), and \\(6 + 9 + 4 = 19\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-CYCLE:d9-D",
        "description": "Chose units digit \\(5\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Counted each cycle from \\(0\\), so a remainder of \\(0\\) gave the first digit and a remainder of \\(2\\) gave the third digit: \\(4 + 3 + 8 = 15\\).",
        "remediation": "A remainder of \\(0\\) means the last digit of the cycle, and a remainder of \\(2\\) means the second."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "tier": "H",
    "question": "Karthik starts with \\(7\\). He replaces it by its ★ with \\(4\\), and repeats this on each new number until he has done it three times in all. What number does he end with? Rule: a ★ \\(b = a × b − b\\)",
    "options": [
      {
        "text": "\\(364\\)",
        "correct": true,
        "feedback": "Correct. First \\(7 × 4 = 28\\) and \\(28 − 4 = 24\\). Then \\(24 × 4 = 96\\) and \\(96 − 4 = 92\\). Then \\(92 × 4 = 368\\) and \\(368 − 4 = 364\\)."
      },
      {
        "text": "\\(448\\)",
        "correct": false,
        "feedback": "Chose \\(448\\). You left out the take-away of b each time, \\(7 × 4 = 28\\), \\(28 × 4 = 112\\) and \\(112 × 4 = 448\\). The rule takes away \\(4\\) after every multiplication, so the answer is \\(364\\).",
        "misconceptionId": "G6-INCOMPLETE:d10-B"
      },
      {
        "text": "\\(92\\)",
        "correct": false,
        "feedback": "Chose \\(92\\). You stopped after two replacements, \\(7 × 4 = 28\\), \\(28 − 4 = 24\\) and \\(24 × 4 = 96\\), \\(96 − 4 = 92\\). The third replacement is still to do: \\(92 × 4 = 368\\) and \\(368 − 4 = 364\\).",
        "misconceptionId": "G6-DEFOP:d10-C"
      },
      {
        "text": "\\(189\\)",
        "correct": false,
        "feedback": "Chose \\(189\\). You swapped a and b, putting the number in the b place each time: \\(4 × 7 = 28\\), \\(28 − 7 = 21\\), then \\(4 × 21 = 84\\), \\(84 − 21 = 63\\), then \\(4 × 63 = 252\\), \\(252 − 63 = 189\\). The number goes in place of a and the \\(4\\) stays as b.",
        "misconceptionId": "G6-DEFOP:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers applying a defined operation to its own result; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d10-B",
        "description": "Chose \\(448\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — You left out the take-away of b each time, \\(7 × 4 = 28\\), \\(28 × 4 = 112\\) and \\(112 × 4 = 448\\).",
        "remediation": "The rule takes away \\(4\\) after every multiplication, so the answer is \\(364\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:d10-C",
        "description": "Chose \\(92\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You stopped after two replacements, \\(7 × 4 = 28\\), \\(28 − 4 = 24\\) and \\(24 × 4 = 96\\), \\(96 − 4 = 92\\).",
        "remediation": "The third replacement is still to do: \\(92 × 4 = 368\\) and \\(368 − 4 = 364\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:d10-D",
        "description": "Chose \\(189\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You swapped a and b, putting the number in the b place each time: \\(4 × 7 = 28\\), \\(28 − 7 = 21\\), then \\(4 × 21 = 84\\), \\(84 − 21 = 63\\), then \\(4 × 63 = 252\\), \\(252 − 63 = 189\\).",
        "remediation": "The number goes in place of a and the \\(4\\) stays as b."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "tier": "C",
    "question": "Tarun wants the smallest whole number with exactly \\(10\\) divisors that is also divisible by \\(9\\). What is it?",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Took \\(2^{4} × 3 = 48\\), the least number with \\(10\\) divisors, without checking the condition, but \\(5 × 9 = 45\\) and \\(48 − 45 = 3\\), so \\(9\\) does not divide \\(48\\).",
        "misconceptionId": "G6-CYCLE:d11-A"
      },
      {
        "text": "\\(144\\)",
        "correct": false,
        "feedback": "Chose \\(144\\). Multiplied \\(48\\) by \\(3\\) to bring in a factor \\(9\\), \\(48 × 3 = 144\\), but \\(144 = 2^{4} × 3^{2}\\) has \\(5 × 3 = 15\\) divisors, not \\(10\\).",
        "misconceptionId": "G6-CYCLE:d11-B"
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Raised the power of \\(3\\) to get a factor \\(9\\), \\(2 × 3^{3} = 54\\), but then the count is \\(2 × 4 = 8\\) divisors, not \\(10\\).",
        "misconceptionId": "G6-CYCLE:d11-C"
      },
      {
        "text": "\\(162\\)",
        "correct": true,
        "feedback": "Correct. Ten divisors means a prime to the power \\(4\\) times another prime, since \\(5 × 2 = 10\\), or one prime to the power \\(9\\), which is far larger. The factor \\(9\\) needs \\(3^{2}\\) inside, so \\(3\\) takes the power \\(4\\), which gives \\(2 × 3^{4} = 162\\), and \\(5 × 2 = 10\\) divisors."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the least number with a given count of divisors; TWM.\\(01\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:d11-A",
        "description": "Chose \\(48\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Took \\(2^{4} × 3 = 48\\), the least number with \\(10\\) divisors, without checking the condition, but \\(5 × 9 = 45\\) and \\(48 − 45 = 3\\), so \\(9\\) does not divide \\(48\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-CYCLE:d11-B",
        "description": "Chose \\(144\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Multiplied \\(48\\) by \\(3\\) to bring in a factor \\(9\\), \\(48 × 3 = 144\\), but \\(144 = 2^{4} × 3^{2}\\) has \\(5 × 3 = 15\\) divisors, not \\(10\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-CYCLE:d11-C",
        "description": "Chose \\(54\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Raised the power of \\(3\\) to get a factor \\(9\\), \\(2 × 3^{3} = 54\\), but then the count is \\(2 × 4 = 8\\) divisors, not \\(10\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Uday puts a number in place of a and \\(3\\) in place of b. He then puts his result in place of a and \\(2\\) in place of b, and gets \\(132\\). Which number did he start with? Rule: a ★ \\(b = a × b + 6\\)",
    "options": [
      {
        "text": "He started with \\(25\\).",
        "correct": false,
        "feedback": "Chose He started with \\(25\\). Added \\(6\\) instead of taking it away at each undo: \\(132 + 6 = 138\\), \\(138 ÷ 2 = 69\\), \\(69 + 6 = 75\\) and \\(75 ÷ 3 = 25\\). The rule adds \\(6\\), so working back must subtract it.",
        "misconceptionId": "G6-OPSWAP:d12-A"
      },
      {
        "text": "He started with \\(63\\).",
        "correct": false,
        "feedback": "Chose He started with \\(63\\). Undid only the second use of the rule, so \\(63\\) is the middle result. The first use still has to be undone, which gives \\(19\\).",
        "misconceptionId": "G6-DEFOP:d12-B"
      },
      {
        "text": "He started with \\(19\\).",
        "correct": true,
        "feedback": "Correct. Work back from \\(132\\). Undo the second use: \\(132 − 6 = 126\\) and \\(126 ÷ 2 = 63\\). Undo the first use: \\(63 − 6 = 57\\) and \\(57 ÷ 3 = 19\\). Check: \\(19 × 3 + 6 = 63\\) and \\(63 × 2 + 6 = 132\\)."
      },
      {
        "text": "He started with \\(21\\).",
        "correct": false,
        "feedback": "Chose He started with \\(21\\). Forgot to take away \\(6\\) at the second undo: \\(132 − 6 = 126\\), \\(126 ÷ 2 = 63\\) and then \\(63 ÷ 3 = 21\\). Both undos must take away the \\(6\\), which gives \\(19\\).",
        "misconceptionId": "G6-WORKBACK:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers working back through a defined operation; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d12-A",
        "description": "Chose He started with \\(25\\).",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) instead of taking it away at each undo: \\(132 + 6 = 138\\), \\(138 ÷ 2 = 69\\), \\(69 + 6 = 75\\) and \\(75 ÷ 3 = 25\\).",
        "remediation": "The rule adds \\(6\\), so working back must subtract it."
      },
      {
        "misconceptionId": "G6-DEFOP:d12-B",
        "description": "Chose He started with \\(63\\).",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — Undid only the second use of the rule, so \\(63\\) is the middle result.",
        "remediation": "The first use still has to be undone, which gives \\(19\\)."
      },
      {
        "misconceptionId": "G6-WORKBACK:d12-D",
        "description": "Chose He started with \\(21\\).",
        "rootCause": "Inverse Operation Not Used When Working Back — Forgot to take away \\(6\\) at the second undo: \\(132 − 6 = 126\\), \\(126 ÷ 2 = 63\\) and then \\(63 ÷ 3 = 21\\).",
        "remediation": "Both undos must take away the \\(6\\), which gives \\(19\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Digits and building numbers",
    "tier": "S",
    "question": "Bhavna picks four of the five cards in the list, each card at most once, and arranges them to make a \\(4\\)-digit multiple of \\(3\\). What is the smallest number she can make? List: \\(7\\), \\(3\\), \\(8\\), \\(2\\), \\(4\\)",
    "options": [
      {
        "text": "\\(2\\,238\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,238\\). Used the \\(2\\) twice to force the digit sum, \\(2 + 2 + 3 + 8 = 15\\), which is a multiple of \\(3\\). Each card may be used at most once, so no digit may be repeated, and the cards \\(2\\), \\(4\\), \\(7\\), \\(8\\) give \\(2\\,478\\).",
        "misconceptionId": "G6-DIVRULE:d13-A"
      },
      {
        "text": "\\(2\\,347\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,347\\). Took the four smallest cards, \\(2\\), \\(3\\), \\(4\\) and \\(7\\), because the number has to be small, and never tested the total. Those digits add to \\(2 + 3 + 4 + 7 = 16\\), which is not a multiple of \\(3\\).",
        "misconceptionId": "G6-MULTIPLES:d13-B"
      },
      {
        "text": "\\(2\\,478\\)",
        "correct": true,
        "feedback": "Correct. The five cards add to \\(7 + 3 + 8 + 2 + 4 = 24\\), and leaving one card out takes it away from \\(24\\). Only the \\(3\\) may go, since \\(24 − 3 = 21\\). The cards \\(2\\), \\(4\\), \\(7\\), \\(8\\) in order give \\(2\\,478\\)."
      },
      {
        "text": "\\(2\\,473\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,473\\). Looked for a number ending in \\(3\\), \\(6\\) or \\(9\\), the way a multiple of \\(5\\) ends in \\(0\\) or \\(5\\), and took the smallest one. The test for \\(3\\) uses the digit sum, and \\(2 + 4 + 7 + 3 = 16\\) is not a multiple of \\(3\\).",
        "misconceptionId": "G6-UNITSDIGIT:d13-D"
      }
    ],
    "backward": "Chapter 3 of this grade covers the divisibility test for \\(3\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d13-A",
        "description": "Chose \\(2\\,238\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Used the \\(2\\) twice to force the digit sum, \\(2 + 2 + 3 + 8 = 15\\), which is a multiple of \\(3\\).",
        "remediation": "Each card may be used at most once, so no digit may be repeated, and the cards \\(2\\), \\(4\\), \\(7\\), \\(8\\) give \\(2\\,478\\)."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d13-B",
        "description": "Chose \\(2\\,347\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took the four smallest cards, \\(2\\), \\(3\\), \\(4\\) and \\(7\\), because the number has to be small, and never tested the total.",
        "remediation": "Those digits add to \\(2 + 3 + 4 + 7 = 16\\), which is not a multiple of \\(3\\)."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d13-D",
        "description": "Chose \\(2\\,473\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Looked for a number ending in \\(3\\), \\(6\\) or \\(9\\), the way a multiple of \\(5\\) ends in \\(0\\) or \\(5\\), and took the smallest one.",
        "remediation": "The test for \\(3\\) uses the digit sum, and \\(2 + 4 + 7 + 3 = 16\\) is not a multiple of \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "tier": "C",
    "question": "Three digits have worn off Eshwar's printing order sheet, where the pages are multiplied by the \\(7\\) copies ordered. What is the first number? Puzzle: ☐\\(6\\)☐ × \\(7 = 1\\,8\\)☐\\(5\\)",
    "options": [
      {
        "text": "\\(265\\)",
        "correct": true,
        "feedback": "Correct. Units: \\(7\\) × ☐ ends in \\(5\\), so ☐ = \\(5\\) and the carry is \\(3\\). Tens: \\(7 × 6 + 3 = 45\\), write \\(5\\), carry \\(4\\). Hundreds: \\(7\\) × ☐ + \\(4\\) ends in \\(8\\), so ☐ = \\(2\\). Check: \\(265 × 7 = 1\\,855\\)."
      },
      {
        "text": "\\(965\\)",
        "correct": false,
        "feedback": "Chose \\(965\\). Used \\(5\\), the digit written in the tens column, as the carry instead of \\(4\\), so \\(7\\) × ☐ + \\(5\\) ends in \\(8\\) gave ☐ = \\(9\\), but the carry is \\(4\\) and \\(7\\) × ☐ + \\(4\\) ends in \\(8\\).",
        "misconceptionId": "G6-UNITSDIGIT:d14-B"
      },
      {
        "text": "\\(264\\)",
        "correct": false,
        "feedback": "Chose \\(264\\). Matched \\(7\\) × ☐ to end in \\(8\\), the hundreds digit of the product, instead of the units digit \\(5\\), so the units box became \\(4\\) and the number \\(264\\), but \\(7 × 4 = 28\\) does not end in \\(5\\); the units box is \\(5\\).",
        "misconceptionId": "G6-UNITSDIGIT:d14-C"
      },
      {
        "text": "\\(665\\)",
        "correct": false,
        "feedback": "Chose \\(665\\). Added the carry to the \\(8\\) instead of taking it away, so \\(7\\) × ☐ ended in \\(2\\) and gave ☐ = \\(6\\), but \\(7\\) × ☐ + \\(4\\) ends in \\(8\\) gives ☐ = \\(2\\).",
        "misconceptionId": "G6-OPSWAP:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a missing digit in a written product; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITSDIGIT:d14-B",
        "description": "Chose \\(965\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Used \\(5\\), the digit written in the tens column, as the carry instead of \\(4\\), so \\(7\\) × ☐ + \\(5\\) ends in \\(8\\) gave ☐ = \\(9\\), but the carry is \\(4\\) and \\(7\\) × ☐ + \\(4\\) ends in \\(8\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:d14-C",
        "description": "Chose \\(264\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Matched \\(7\\) × ☐ to end in \\(8\\), the hundreds digit of the product, instead of the units digit \\(5\\), so the units box became \\(4\\) and the number \\(264\\), but \\(7 × 4 = 28\\) does not end in \\(5\\); the units box is \\(5\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-OPSWAP:d14-D",
        "description": "Chose \\(665\\)",
        "rootCause": "Wrong Operation Substituted — Added the carry to the \\(8\\) instead of taking it away, so \\(7\\) × ☐ ended in \\(2\\) and gave ☐ = \\(6\\), but \\(7\\) × ☐ + \\(4\\) ends in \\(8\\) gives ☐ = \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "tier": "C",
    "question": "A pile has more than \\(50\\) tiles. When the tiles are put into stacks of \\(8\\), the last stack is \\(3\\) tiles short of being full. When they are put into stacks of \\(9\\), there are \\(4\\) tiles left over. What is the least number of tiles the pile could have?",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Found the least number that fits both conditions and ignored that the pile has more than \\(50\\) tiles. \\(13\\) does fit, since \\(8 × 1 = 8\\) leaves \\(5\\), which is \\(3\\) short of \\(8\\), and \\(9 × 1 = 9\\) leaves \\(4\\), but \\(13\\) is fewer than \\(50\\).",
        "misconceptionId": "G6-COMPARE:d15-A"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Swapped the two stack sizes, taking \\(3\\) short of a full stack of \\(9\\) and \\(4\\) left over in stacks of \\(8\\), since \\(9 × 6 = 54\\) with \\(60 − 54 = 6\\), which is \\(3\\) short of \\(9\\), and \\(8 × 7 = 56\\) with \\(60 − 56 = 4\\). The stacks of \\(8\\) are the ones that fall short.",
        "misconceptionId": "G6-SWAP:d15-B"
      },
      {
        "text": "\\(67\\)",
        "correct": false,
        "feedback": "Chose \\(67\\). Read the stack \\(3\\) tiles short of full as a stack with \\(3\\) tiles left over, since \\(8 × 8 = 64\\) and \\(67 − 64 = 3\\), and \\(9 × 7 = 63\\) and \\(67 − 63 = 4\\). A stack \\(3\\) short of full holds \\(5\\) of its \\(8\\) tiles, so the leftover is \\(5\\).",
        "misconceptionId": "G6-REMAINDER:d15-C"
      },
      {
        "text": "\\(85\\)",
        "correct": true,
        "feedback": "Correct. A stack of \\(8\\) that is \\(3\\) short holds \\(5\\) tiles, so the numbers that fit are \\(5\\), \\(13\\), \\(21\\), \\(29\\), \\(37\\), \\(45\\), \\(53\\), \\(61\\), \\(69\\), \\(77\\), \\(85\\). Of these, \\(13\\) and \\(85\\) also leave \\(4\\) in stacks of \\(9\\), and \\(85\\) is the least one more than \\(50\\)."
      }
    ],
    "backward": "Chapter 13 of this grade, systematic listing in a fixed order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d15-A",
        "description": "Chose \\(13\\)",
        "rootCause": "Values Not Actually Compared — Found the least number that fits both conditions and ignored that the pile has more than \\(50\\) tiles.",
        "remediation": "\\(13\\) does fit, since \\(8 × 1 = 8\\) leaves \\(5\\), which is \\(3\\) short of \\(8\\), and \\(9 × 1 = 9\\) leaves \\(4\\), but \\(13\\) is fewer than \\(50\\)."
      },
      {
        "misconceptionId": "G6-SWAP:d15-B",
        "description": "Chose \\(60\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two stack sizes, taking \\(3\\) short of a full stack of \\(9\\) and \\(4\\) left over in stacks of \\(8\\), since \\(9 × 6 = 54\\) with \\(60 − 54 = 6\\), which is \\(3\\) short of \\(9\\), and \\(8 × 7 = 56\\) with \\(60 − 56 = 4\\).",
        "remediation": "The stacks of \\(8\\) are the ones that fall short."
      },
      {
        "misconceptionId": "G6-REMAINDER:d15-C",
        "description": "Chose \\(67\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Read the stack \\(3\\) tiles short of full as a stack with \\(3\\) tiles left over, since \\(8 × 8 = 64\\) and \\(67 − 64 = 3\\), and \\(9 × 7 = 63\\) and \\(67 − 63 = 4\\).",
        "remediation": "A stack \\(3\\) short of full holds \\(5\\) of its \\(8\\) tiles, so the leftover is \\(5\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "tier": "H",
    "question": "Mohan works out the sum of the whole numbers from \\(14\\) to \\(43\\). Which line contains the first mistake? List: \\(14\\), \\(15\\), \\(16\\), ..., \\(43\\) Line \\(1\\): \\(43 − 14 + 1 = 30\\). Line \\(2\\): \\(30 ÷ 2 = 15\\). Line \\(3\\): \\(14 + 43 = 67\\). Line \\(4\\): \\(15 × 67 = 1\\,005\\).",
    "options": [
      {
        "text": "Line \\(4\\) \\((15 × 67 = 1\\,005)\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) \\((15 × 67 = 1\\,005)\\). Worked out \\(15 × 67\\) as \\(15 × 60 + 7 = 907\\) and so read the product as wrong. The \\(7\\) is multiplied too: \\(900 + 105 = 1\\,005\\), which is true. The wrong number \\(67\\) came in earlier, at Line \\(3\\), where \\(14 + 43 = 57\\).",
        "misconceptionId": "G6-FENCEPOST:d16-A"
      },
      {
        "text": "Line \\(3\\) \\((14 + 43 = 67)\\)",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) is true, \\(43 − 14 = 29\\) and \\(29 + 1 = 30\\), and Line \\(2\\) is true, \\(30 ÷ 2 = 15\\). Line \\(3\\) is false because \\(14 + 43 = 57\\), not \\(67\\). Line \\(4\\) multiplies the wrong \\(67\\) correctly, so it is not the first mistake. The true sum is \\(15 × 57 = 855\\)."
      },
      {
        "text": "Line \\(2\\) \\((30 ÷ 2 = 15)\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) \\((30 ÷ 2 = 15)\\). Took the \\(30\\) numbers to make \\(30\\) pairs and so read the halving as wrong. Two numbers make one pair, so \\(30\\) numbers give \\(30 ÷ 2 = 15\\) pairs. The first wrong line is Line \\(3\\), where \\(14 + 43 = 57\\).",
        "misconceptionId": "G6-PAIRSUM:d16-C"
      },
      {
        "text": "Line \\(1\\) \\((43 − 14 + 1 = 30)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((43 − 14 + 1 = 30)\\). Counted \\(43 − 14 = 29\\) numbers and took the + \\(1\\) as an error. Both ends are counted, so the list holds \\(30\\) numbers. The first wrong line is Line \\(3\\), where \\(14 + 43 = 57\\).",
        "misconceptionId": "G6-FENCEPOST:d16-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pairing the first with the last; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:d16-A",
        "description": "Chose Line \\(4\\) \\((15 × 67 = 1\\,005)\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Worked out \\(15 × 67\\) as \\(15 × 60 + 7 = 907\\) and so read the product as wrong.",
        "remediation": "The \\(7\\) is multiplied too: \\(900 + 105 = 1\\,005\\), which is true. The wrong number \\(67\\) came in earlier, at Line \\(3\\), where \\(14 + 43 = 57\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:d16-C",
        "description": "Chose Line \\(2\\) \\((30 ÷ 2 = 15)\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Took the \\(30\\) numbers to make \\(30\\) pairs and so read the halving as wrong.",
        "remediation": "Two numbers make one pair, so \\(30\\) numbers give \\(30 ÷ 2 = 15\\) pairs. The first wrong line is Line \\(3\\), where \\(14 + 43 = 57\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d16-D",
        "description": "Chose Line \\(1\\) \\((43 − 14 + 1 = 30)\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Counted \\(43 − 14 = 29\\) numbers and took the + \\(1\\) as an error.",
        "remediation": "Both ends are counted, so the list holds \\(30\\) numbers. The first wrong line is Line \\(3\\), where \\(14 + 43 = 57\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "tier": "H",
    "question": "Varun pairs each divisor of \\(360\\) with the divisor that multiplies with it to give \\(360\\). How many divisors of \\(360\\) are greater than \\(8\\)?",
    "options": [
      {
        "text": "\\(17\\) divisors",
        "correct": true,
        "feedback": "Correct. \\(360 = 2^{3} × 3^{2} × 5\\), so \\(4 × 3 × 2 = 24\\) divisors. The ones that are not greater than \\(8\\) are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) and \\(8\\), which is \\(7\\), and each of those pairs with a divisor greater than \\(8\\), so \\(24 − 7 = 17\\)."
      },
      {
        "text": "\\(12\\) divisors",
        "correct": false,
        "feedback": "Chose \\(12\\) divisors. Took the count and halved it, \\(24 ÷ 2 = 12\\), as though the pairs split at \\(8\\), but only \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) and \\(8\\) are not greater than \\(8\\), which is \\(7\\) of them, so \\(24 − 7 = 17\\).",
        "misconceptionId": "G6-PAIRSUM:d17-B"
      },
      {
        "text": "\\(24\\) divisors",
        "correct": false,
        "feedback": "Chose \\(24\\) divisors. Counted every divisor of \\(360\\), since \\(360 = 2^{3} × 3^{2} × 5\\) gives \\(4 × 3 × 2 = 24\\), and left out the words greater than \\(8\\).",
        "misconceptionId": "G6-CYCLE:d17-C"
      },
      {
        "text": "\\(18\\) divisors",
        "correct": false,
        "feedback": "Chose \\(18\\) divisors. Counted the divisor \\(8\\) with the larger ones, \\(17 + 1 = 18\\), but \\(8\\) is not greater than \\(8\\).",
        "misconceptionId": "G6-DIVCOUNT:d17-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pairing the divisors of a number to count them; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRSUM:d17-B",
        "description": "Chose \\(12\\) divisors",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Took the count and halved it, \\(24 ÷ 2 = 12\\), as though the pairs split at \\(8\\), but only \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\) and \\(8\\) are not greater than \\(8\\), which is \\(7\\) of them, so \\(24 − 7 = 17\\).",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G6-CYCLE:d17-C",
        "description": "Chose \\(24\\) divisors",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Counted every divisor of \\(360\\), since \\(360 = 2^{3} × 3^{2} × 5\\) gives \\(4 × 3 × 2 = 24\\), and left out the words greater than \\(8\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:d17-D",
        "description": "Chose \\(18\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Counted the divisor \\(8\\) with the larger ones, \\(17 + 1 = 18\\), but \\(8\\) is not greater than \\(8\\).",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "tier": "T",
    "question": "Zainab claims that the sum of any three consecutive multiples of \\(4\\) is divisible by \\(8\\). Which example shows her claim is false?",
    "options": [
      {
        "text": "\\(4 + 8 + 12 = 24\\)",
        "correct": false,
        "feedback": "Chose \\(4 + 8 + 12 = 24\\). Tested only the first example, and \\(24 ÷ 8 = 3\\) exactly, so the claim fits here. An example that fits cannot show the claim is false.",
        "misconceptionId": "G6-ALWAYSTRUE:d18-A"
      },
      {
        "text": "\\(12 + 16 + 20 = 48\\)",
        "correct": false,
        "feedback": "Chose \\(12 + 16 + 20 = 48\\). Expected a sum of multiples of \\(4\\) to fail the test for \\(8\\), but \\(8 × 6 = 48\\) shows the claim holds here, so this is not a counterexample.",
        "misconceptionId": "G6-COUNTEREX:d18-B"
      },
      {
        "text": "\\(8 + 12 + 16 = 36\\)",
        "correct": true,
        "feedback": "Correct. Check each sum against \\(8\\). \\(24 ÷ 8 = 3\\), \\(48 ÷ 8 = 6\\) and \\(72 ÷ 8 = 9\\) all fit, but \\(8 × 4 = 32\\) and \\(36 − 32 = 4\\), so \\(36\\) is not divisible by \\(8\\). One such example is enough to show the claim is false."
      },
      {
        "text": "\\(20 + 24 + 28 = 72\\)",
        "correct": false,
        "feedback": "Chose \\(20 + 24 + 28 = 72\\). Picked the largest numbers because they seemed likeliest to break the claim, but \\(8 × 9 = 72\\), so the claim holds here too.",
        "misconceptionId": "G6-COUNTEREX:d18-D"
      }
    ],
    "backward": "Chapter 3 of this grade, divisibility and multiples of \\(8\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d18-A",
        "description": "Chose \\(4 + 8 + 12 = 24\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested only the first example, and \\(24 ÷ 8 = 3\\) exactly, so the claim fits here.",
        "remediation": "An example that fits cannot show the claim is false."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d18-B",
        "description": "Chose \\(12 + 16 + 20 = 48\\)",
        "rootCause": "Claim Accepted Without Checking It — Expected a sum of multiples of \\(4\\) to fail the test for \\(8\\), but \\(8 × 6 = 48\\) shows the claim holds here, so this is not a counterexample.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d18-D",
        "description": "Chose \\(20 + 24 + 28 = 72\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked the largest numbers because they seemed likeliest to break the claim, but \\(8 × 9 = 72\\), so the claim holds here too.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "tier": "H",
    "question": "A number divided by \\(7\\) gives quotient \\(25\\) and remainder \\(2\\). What is the remainder when twice the number is divided by \\(9\\)?",
    "options": [
      {
        "text": "remainder \\(8\\)",
        "correct": false,
        "feedback": "Chose remainder \\(8\\). Built the number as \\(7 × 25 = 175\\) without adding the remainder \\(2\\), then doubled: \\(350 ÷ 9\\) leaves \\(8\\). The number is \\(175 + 2 = 177\\).",
        "misconceptionId": "G6-INCOMPLETE:d19-A"
      },
      {
        "text": "remainder \\(4\\)",
        "correct": false,
        "feedback": "Chose remainder \\(4\\). Doubled the given remainder, \\(2 × 2 = 4\\), and used it. The remainder depends on the new divisor, and \\(354 ÷ 9\\) leaves \\(3\\).",
        "misconceptionId": "G6-REMAINDER:d19-B"
      },
      {
        "text": "remainder \\(6\\)",
        "correct": false,
        "feedback": "Chose remainder \\(6\\). Found the remainder of the number itself, \\(177 ÷ 9\\) leaves \\(6\\), and forgot to double. Twice the number is \\(354\\), which leaves \\(3\\).",
        "misconceptionId": "G6-DIVCOUNT:d19-C"
      },
      {
        "text": "remainder \\(3\\)",
        "correct": true,
        "feedback": "Correct. The number is \\(7 × 25 = 175\\), and \\(175 + 2 = 177\\). Twice it is \\(2 × 177 = 354\\). \\(9 × 39 = 351\\) and \\(354 − 351 = 3\\), so the remainder is \\(3\\)."
      }
    ],
    "backward": "Chapter 3 of this grade, multiples of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d19-A",
        "description": "Chose remainder \\(8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Built the number as \\(7 × 25 = 175\\) without adding the remainder \\(2\\), then doubled: \\(350 ÷ 9\\) leaves \\(8\\).",
        "remediation": "The number is \\(175 + 2 = 177\\)."
      },
      {
        "misconceptionId": "G6-REMAINDER:d19-B",
        "description": "Chose remainder \\(4\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Doubled the given remainder, \\(2 × 2 = 4\\), and used it.",
        "remediation": "The remainder depends on the new divisor, and \\(354 ÷ 9\\) leaves \\(3\\)."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:d19-C",
        "description": "Chose remainder \\(6\\)",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Found the remainder of the number itself, \\(177 ÷ 9\\) leaves \\(6\\), and forgot to double.",
        "remediation": "Twice the number is \\(354\\), which leaves \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "tier": "T",
    "question": "Pranav writes the numbers in the list, adding \\(4\\) each time. What is the sum of all the numbers he writes? List: \\(9\\), \\(13\\), \\(17\\), ..., \\(93\\)",
    "options": [
      {
        "text": "\\(2\\,244\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,244\\). You counted \\(22\\) terms correctly and then made \\(22\\) pairs, each \\(9 + 93 = 102\\), so \\(22 × 102 = 2\\,244\\). A pair uses two terms, so there are \\(22 ÷ 2 = 11\\) pairs and \\(11 × 102 = 1\\,122\\).",
        "misconceptionId": "G6-PAIRSUM:d20-A"
      },
      {
        "text": "\\(1\\,122\\)",
        "correct": true,
        "feedback": "Correct. There are \\(93 − 9 = 84\\), and \\(84 ÷ 4 = 21\\) steps, so \\(21 + 1 = 22\\) terms. Pair the first with the last: \\(9 + 93 = 102\\), and \\(22 ÷ 2 = 11\\) pairs, so \\(11 × 102 = 1\\,122\\)."
      },
      {
        "text": "\\(4\\,335\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,335\\). You treated the list as every whole number from \\(9\\) to \\(93\\), which is \\(93 − 9 + 1 = 85\\) numbers, so \\(85 × 102 = 8\\,670\\) and \\(8\\,670 ÷ 2 = 4\\,335\\). The list jumps by \\(4\\), so it has far fewer terms.",
        "misconceptionId": "G6-FENCEPOST:d20-C"
      },
      {
        "text": "\\(1\\,071\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,071\\). You counted \\(93 − 9 = 84\\) and \\(84 ÷ 4 = 21\\) and used \\(21\\) as the number of terms, so \\(21 × 102 = 2\\,142\\) and \\(2\\,142 ÷ 2 = 1\\,071\\). The \\(21\\) counts steps, and one more is the first term: \\(21 + 1 = 22\\) terms.",
        "misconceptionId": "G6-COUNT:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pairing the first with the last; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRSUM:d20-A",
        "description": "Chose \\(2\\,244\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You counted \\(22\\) terms correctly and then made \\(22\\) pairs, each \\(9 + 93 = 102\\), so \\(22 × 102 = 2\\,244\\).",
        "remediation": "A pair uses two terms, so there are \\(22 ÷ 2 = 11\\) pairs and \\(11 × 102 = 1\\,122\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:d20-C",
        "description": "Chose \\(4\\,335\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You treated the list as every whole number from \\(9\\) to \\(93\\), which is \\(93 − 9 + 1 = 85\\) numbers, so \\(85 × 102 = 8\\,670\\) and \\(8\\,670 ÷ 2 = 4\\,335\\).",
        "remediation": "The list jumps by \\(4\\), so it has far fewer terms."
      },
      {
        "misconceptionId": "G6-COUNT:d20-D",
        "description": "Chose \\(1\\,071\\)",
        "rootCause": "Counting Off-By-One — You counted \\(93 − 9 = 84\\) and \\(84 ÷ 4 = 21\\) and used \\(21\\) as the number of terms, so \\(21 × 102 = 2\\,142\\) and \\(2\\,142 ÷ 2 = 1\\,071\\).",
        "remediation": "The \\(21\\) counts steps, and one more is the first term: \\(21 + 1 = 22\\) terms."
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
    "question": "Heena's library shelf code is a \\(4\\)-digit palindrome. Its digits add to \\(12\\), and its first digit is twice its second digit. What is the code?",
    "options": [
      {
        "text": "\\(2\\,442\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,442\\). Turned the relation round, so the second digit is twice the first. The digits add to \\(2 + 4 + 4 + 2 = 12\\), but the first digit must be twice the second, which gives \\(4\\,224\\).",
        "misconceptionId": "G6-ROUND:r1-A"
      },
      {
        "text": "\\(8\\,448\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,448\\). Used the relation, \\(8\\) is twice \\(4\\), and mirrored the pair, but never checked the digit sum. \\(8 + 4 + 4 + 8 = 24\\), not \\(12\\), so the pair must be halved to \\(4\\) and \\(2\\).",
        "misconceptionId": "G6-PAIRSUM:r1-B"
      },
      {
        "text": "\\(4\\,224\\)",
        "correct": true,
        "feedback": "Correct. The first two digits are repeated, so they add to \\(12 ÷ 2 = 6\\). With the first digit twice the second, the pair is \\(4\\) and \\(2\\), since \\(4 + 2 = 6\\). The code is \\(4\\,224\\)."
      },
      {
        "text": "\\(6\\,006\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,006\\). Matched only the digit sum, \\(6 + 0 + 0 + 6 = 12\\), with a first digit of \\(6\\). But \\(6\\) is not twice \\(0\\), so the relation fails.",
        "misconceptionId": "G6-DIVRULE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building a palindrome from its digit sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r1-A",
        "description": "Chose \\(2\\,442\\)",
        "rootCause": "Rounding or Significant Figures Error — Turned the relation round, so the second digit is twice the first.",
        "remediation": "The digits add to \\(2 + 4 + 4 + 2 = 12\\), but the first digit must be twice the second, which gives \\(4\\,224\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:r1-B",
        "description": "Chose \\(8\\,448\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Used the relation, \\(8\\) is twice \\(4\\), and mirrored the pair, but never checked the digit sum.",
        "remediation": "\\(8 + 4 + 4 + 8 = 24\\), not \\(12\\), so the pair must be halved to \\(4\\) and \\(2\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:r1-D",
        "description": "Chose \\(6\\,006\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Matched only the digit sum, \\(6 + 0 + 0 + 6 = 12\\), with a first digit of \\(6\\).",
        "remediation": "But \\(6\\) is not twice \\(0\\), so the relation fails."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Missing digits and cryptarithms",
    "question": "This puzzle adds a two-digit number and the same number with its digits swapped. Different letters are different digits and no number starts with \\(0\\). What is the greatest possible value of the two-digit number AB? Puzzle: AB + BA = CDC",
    "options": [
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). Gave BA, the second number in the sum, instead of AB; the two digits are right, and AB is the greater of the pair, \\(83\\).",
        "misconceptionId": "G6-PAIRSUM:r2-A"
      },
      {
        "text": "\\(93\\)",
        "correct": false,
        "feedback": "Chose \\(93\\). Read the tens digit \\(2\\) of the total as \\(A + B = 12\\) and so dropped the ten the units column keeps; the tens column holds \\(A + B + 1\\), so \\(A + B = 11\\), and \\(93 + 39 = 132\\), not \\(121\\).",
        "misconceptionId": "G6-UNITSDIGIT:r2-B"
      },
      {
        "text": "\\(92\\)",
        "correct": false,
        "feedback": "Chose \\(92\\). Took \\(A = 9\\) and \\(B = 2\\) to make AB as large as possible, but D is \\(2\\) in the total \\(121\\), and different letters are different digits.",
        "misconceptionId": "G6-CRYPTO:r2-C"
      },
      {
        "text": "\\(83\\)",
        "correct": true,
        "feedback": "Correct. AB + BA is \\(11\\) lots of \\(A + B\\), so the total is a multiple of \\(11\\). \\(A + B\\) is at most \\(9 + 8 = 17\\), so the total is at most \\(187\\), and the only multiple of \\(11\\) of the form CDC up to \\(187\\) is \\(121\\). So \\(A + B = 11\\), C = \\(1\\) and D = \\(2\\), which leaves the pairs \\(3\\) and \\(8\\), \\(4\\) and \\(7\\), and \\(5\\) and \\(6\\), since \\(9\\) and \\(2\\) would repeat D. The greatest AB is \\(83\\). Check: \\(83 + 38 = 121\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the greatest value of a letter puzzle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRSUM:r2-A",
        "description": "Chose \\(38\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Gave BA, the second number in the sum, instead of AB; the two digits are right, and AB is the greater of the pair, \\(83\\).",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G6-UNITSDIGIT:r2-B",
        "description": "Chose \\(93\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Read the tens digit \\(2\\) of the total as \\(A + B = 12\\) and so dropped the ten the units column keeps; the tens column holds \\(A + B + 1\\), so \\(A + B = 11\\), and \\(93 + 39 = 132\\), not \\(121\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G6-CRYPTO:r2-C",
        "description": "Chose \\(92\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Took \\(A = 9\\) and \\(B = 2\\) to make AB as large as possible, but D is \\(2\\) in the total \\(121\\), and different letters are different digits.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Kabir adds the four numbers \\(3^{1}^{7}\\), \\(3^{1}^{8}\\), \\(3^{1}^{9}\\) and \\(3^{2}^{0}\\). What is the units digit of his total?",
    "options": [
      {
        "text": "units digit \\(0\\)",
        "correct": true,
        "feedback": "Correct. The four exponents leave remainders \\(1\\), \\(2\\), \\(3\\) and \\(0\\) on division by \\(4\\), so the powers end in \\(3\\), \\(9\\), \\(7\\) and \\(1\\), the whole cycle once each. \\(3 + 9 + 7 + 1 = 20\\), so the total ends in \\(0\\)."
      },
      {
        "text": "units digit \\(2\\)",
        "correct": false,
        "feedback": "Chose units digit \\(2\\). Added the units digits of the four bases, \\(3 + 3 + 3 + 3 = 12\\), and ignored the exponents. Each exponent decides its own digit, and those digits are \\(3\\), \\(9\\), \\(7\\) and \\(1\\).",
        "misconceptionId": "G6-CYCLE:r3-B"
      },
      {
        "text": "units digit \\(4\\)",
        "correct": false,
        "feedback": "Chose units digit \\(4\\). Treated the cycle \\(3\\), \\(9\\), \\(7\\), \\(1\\) as if it had only two digits, so the odd exponents gave \\(3\\) and the even ones gave \\(9\\), making \\(3 + 9 + 3 + 9 = 24\\). The cycle has four digits, so the endings are \\(3\\), \\(9\\), \\(7\\) and \\(1\\).",
        "misconceptionId": "G6-CYCLE:r3-C"
      },
      {
        "text": "units digit \\(9\\)",
        "correct": false,
        "feedback": "Chose units digit \\(9\\). Added the exponents instead of the powers, reading the total as a single power with exponent \\(17 + 18 + 19 + 20 = 74\\), and \\(74 ÷ 4\\) leaves remainder \\(2\\), giving \\(9\\). Adding powers does not add their exponents.",
        "misconceptionId": "G6-CYCLE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the units digit of a sum of powers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:r3-B",
        "description": "Chose units digit \\(2\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Added the units digits of the four bases, \\(3 + 3 + 3 + 3 = 12\\), and ignored the exponents.",
        "remediation": "Each exponent decides its own digit, and those digits are \\(3\\), \\(9\\), \\(7\\) and \\(1\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:r3-C",
        "description": "Chose units digit \\(4\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Treated the cycle \\(3\\), \\(9\\), \\(7\\), \\(1\\) as if it had only two digits, so the odd exponents gave \\(3\\) and the even ones gave \\(9\\), making \\(3 + 9 + 3 + 9 = 24\\).",
        "remediation": "The cycle has four digits, so the endings are \\(3\\), \\(9\\), \\(7\\) and \\(1\\)."
      },
      {
        "misconceptionId": "G6-CYCLE:r3-D",
        "description": "Chose units digit \\(9\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Added the exponents instead of the powers, reading the total as a single power with exponent \\(17 + 18 + 19 + 20 = 74\\), and \\(74 ÷ 4\\) leaves remainder \\(2\\), giving \\(9\\).",
        "remediation": "Adding powers does not add their exponents."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "What is (\\(3\\) ⊕ \\(4\\)) ⊕ (\\(2\\) ⊕ \\(5\\))? Rule: a ⊕ \\(b = a × b + a\\)",
    "options": [
      {
        "text": "\\(270\\)",
        "correct": false,
        "feedback": "Chose \\(270\\). You read the chain from left to right and ignored the brackets, \\(3 × 4 + 3 = 15\\), then \\(15 × 2 + 15 = 45\\), then \\(45 × 5 + 45 = 270\\). Each bracket must be worked out first, and its answer used as one number.",
        "misconceptionId": "G6-DEFOP:r4-A"
      },
      {
        "text": "\\(195\\)",
        "correct": true,
        "feedback": "Correct. The first bracket gives \\(3 × 4 = 12\\) and \\(12 + 3 = 15\\). The second gives \\(2 × 5 = 10\\) and \\(10 + 2 = 12\\). Then \\(15 × 12 = 180\\) and \\(180 + 15 = 195\\)."
      },
      {
        "text": "\\(132\\)",
        "correct": false,
        "feedback": "Chose \\(132\\). You treated each bracket as a plain product, \\(3 × 4 = 12\\) and \\(2 × 5 = 10\\), and then \\(12 × 10 = 120\\) and \\(120 + 12 = 132\\). Each bracket is itself a ⊕, so it also adds a: \\(12 + 3 = 15\\) and \\(10 + 2 = 12\\).",
        "misconceptionId": "G6-DEFOP:r4-C"
      },
      {
        "text": "\\(192\\)",
        "correct": false,
        "feedback": "Chose \\(192\\). You swapped a and b in the last step, \\(12 × 15 = 180\\) and \\(180 + 12 = 192\\). The left bracket, \\(15\\), is a: \\(15 × 12 = 180\\) and \\(180 + 15 = 195\\).",
        "misconceptionId": "G6-DEFOP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for applying a rule three times in a row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DEFOP:r4-A",
        "description": "Chose \\(270\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You read the chain from left to right and ignored the brackets, \\(3 × 4 + 3 = 15\\), then \\(15 × 2 + 15 = 45\\), then \\(45 × 5 + 45 = 270\\).",
        "remediation": "Each bracket must be worked out first, and its answer used as one number."
      },
      {
        "misconceptionId": "G6-DEFOP:r4-C",
        "description": "Chose \\(132\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You treated each bracket as a plain product, \\(3 × 4 = 12\\) and \\(2 × 5 = 10\\), and then \\(12 × 10 = 120\\) and \\(120 + 12 = 132\\).",
        "remediation": "Each bracket is itself a ⊕, so it also adds a: \\(12 + 3 = 15\\) and \\(10 + 2 = 12\\)."
      },
      {
        "misconceptionId": "G6-DEFOP:r4-D",
        "description": "Chose \\(192\\)",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — You swapped a and b in the last step, \\(12 × 15 = 180\\) and \\(180 + 12 = 192\\).",
        "remediation": "The left bracket, \\(15\\), is a: \\(15 × 12 = 180\\) and \\(180 + 15 = 195\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factors, divisors and Euclid",
    "question": "Uma seats \\(420\\) students in equal groups, so each group size is a divisor of \\(420\\). How many of the divisors of \\(420\\) are less than \\(20\\)?",
    "options": [
      {
        "text": "\\(24\\) divisors",
        "correct": false,
        "feedback": "Chose \\(24\\) divisors. Counted every divisor of \\(420\\), since \\(420 = 2^{2} × 3 × 5 × 7\\) gives \\(3 × 2 × 2 × 2 = 24\\), and left out the words less than \\(20\\).",
        "misconceptionId": "G6-CYCLE:r5-A"
      },
      {
        "text": "\\(10\\) divisors",
        "correct": false,
        "feedback": "Chose \\(10\\) divisors. Left out \\(1\\) as a group size, \\(11 − 1 = 10\\), but \\(1\\) divides \\(420\\) exactly, so one student in a group is a size that works.",
        "misconceptionId": "G6-DIVCOUNT:r5-B"
      },
      {
        "text": "\\(12\\) divisors",
        "correct": false,
        "feedback": "Chose \\(12\\) divisors. Counted the group sizes greater than \\(20\\) instead, since \\(24 − 11 = 13\\) includes the size \\(20\\) itself, \\(13 − 1 = 12\\), but the question asks for the sizes less than \\(20\\).",
        "misconceptionId": "G6-WRONGQ:r5-C"
      },
      {
        "text": "\\(11\\) divisors",
        "correct": true,
        "feedback": "Correct. \\(420 = 2^{2} × 3 × 5 × 7\\), so \\(3 × 2 × 2 × 2 = 24\\) divisors. Those less than \\(20\\) are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(10\\), \\(12\\), \\(14\\) and \\(15\\), which is \\(11\\), and each of them pairs with a divisor greater than \\(20\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the divisors greater than a given number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CYCLE:r5-A",
        "description": "Chose \\(24\\) divisors",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Counted every divisor of \\(420\\), since \\(420 = 2^{2} × 3 × 5 × 7\\) gives \\(3 × 2 × 2 × 2 = 24\\), and left out the words less than \\(20\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G6-DIVCOUNT:r5-B",
        "description": "Chose \\(10\\) divisors",
        "rootCause": "Divisor Count Built Wrongly (Add One to Each Exponent) — Left out \\(1\\) as a group size, \\(11 − 1 = 10\\), but \\(1\\) divides \\(420\\) exactly, so one student in a group is a size that works.",
        "remediation": "For p^a × q^b the number of divisors is (a + 1)(b + 1). Include 1 and the number itself; a square has one divisor that pairs with itself."
      },
      {
        "misconceptionId": "G6-WRONGQ:r5-C",
        "description": "Chose \\(12\\) divisors",
        "rootCause": "Wrong Value Reported — Counted the group sizes greater than \\(20\\) instead, since \\(24 − 11 = 13\\) includes the size \\(20\\) itself, \\(13 − 1 = 12\\), but the question asks for the sizes less than \\(20\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "A bell schedule uses the rule. Vimala puts \\(3\\) in place of a and \\(5\\) in place of b. She then puts her result in place of a and a secret number in place of b, and the final answer is \\(115\\). Which number was the secret one? Rule: a ◆ \\(b = a × b − 5\\)",
    "options": [
      {
        "text": "The secret number was \\(24\\).",
        "correct": false,
        "feedback": "Chose The secret number was \\(24\\). Divided by \\(5\\), the b of the first use, instead of by the \\(10\\) that use produced, so \\(115 + 5 = 120\\) and \\(120 ÷ 5 = 24\\). The second use multiplies the first result, which is \\(10\\).",
        "misconceptionId": "G6-WRONGOP:r6-A"
      },
      {
        "text": "The secret number was \\(12\\).",
        "correct": true,
        "feedback": "Correct. The first use gives \\(3 × 5 − 5 = 10\\), so the second use is \\(10 × b − 5 = 115\\). Work back: \\(115 + 5 = 120\\) and \\(120 ÷ 10 = 12\\). Check: \\(10 × 12 − 5 = 115\\)."
      },
      {
        "text": "The secret number was \\(11\\).",
        "correct": false,
        "feedback": "Chose The secret number was \\(11\\). Took the \\(5\\) away instead of adding it when working back, so \\(115 − 5 = 110\\) and \\(110 ÷ 10 = 11\\). The rule takes \\(5\\) away, so undoing it puts the \\(5\\) back: \\(115 + 5 = 120\\).",
        "misconceptionId": "G6-OPSWAP:r6-C"
      },
      {
        "text": "The secret number was \\(8\\).",
        "correct": false,
        "feedback": "Chose The secret number was \\(8\\). Forgot that the first use also takes \\(5\\) away, so the middle value was read as \\(3 × 5 = 15\\), and \\(120 ÷ 15 = 8\\). The first use gives \\(15 − 5 = 10\\).",
        "misconceptionId": "G6-PAIRSUM:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back through a rule applied twice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r6-A",
        "description": "Chose The secret number was \\(24\\).",
        "rootCause": "Wrong Operation Substituted — Divided by \\(5\\), the b of the first use, instead of by the \\(10\\) that use produced, so \\(115 + 5 = 120\\) and \\(120 ÷ 5 = 24\\).",
        "remediation": "The second use multiplies the first result, which is \\(10\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r6-C",
        "description": "Chose The secret number was \\(11\\).",
        "rootCause": "Wrong Operation Substituted — Took the \\(5\\) away instead of adding it when working back, so \\(115 − 5 = 110\\) and \\(110 ÷ 10 = 11\\).",
        "remediation": "The rule takes \\(5\\) away, so undoing it puts the \\(5\\) back: \\(115 + 5 = 120\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:r6-D",
        "description": "Chose The secret number was \\(8\\).",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Forgot that the first use also takes \\(5\\) away, so the middle value was read as \\(3 × 5 = 15\\), and \\(120 ÷ 15 = 8\\).",
        "remediation": "The first use gives \\(15 − 5 = 10\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Units digits and remainders",
    "question": "Omkar packs lamps in boxes of \\(8\\) and fills \\(31\\) boxes, with \\(5\\) lamps left over. The next day he gets the same number of lamps again. He packs the lamps from both days together in boxes of \\(9\\). What is the remainder when the total number of lamps is divided by \\(9\\)?",
    "options": [
      {
        "text": "remainder \\(2\\)",
        "correct": true,
        "feedback": "Correct. The lamps in one lot: \\(8 × 31 = 248\\), and \\(248 + 5 = 253\\). Twice that is \\(2 × 253 = 506\\). \\(9 × 56 = 504\\) and \\(506 − 504 = 2\\), so the remainder is \\(2\\)."
      },
      {
        "text": "remainder \\(1\\)",
        "correct": false,
        "feedback": "Chose remainder \\(1\\). Found the remainder for one lot, \\(253 ÷ 9\\) leaves \\(1\\) \\((9 × 28 = 252)\\), and forgot that the same number comes again. Twice \\(253\\) is \\(506\\), which leaves \\(2\\).",
        "misconceptionId": "G6-WORKBACK:r7-B"
      },
      {
        "text": "remainder \\(4\\)",
        "correct": false,
        "feedback": "Chose remainder \\(4\\). Divided the number of full boxes, \\(31\\), by \\(9\\) instead of the number of lamps: \\(31 ÷ 9\\) leaves \\(4\\). The lamps are \\(8 × 31 = 248\\) and \\(248 + 5 = 253\\).",
        "misconceptionId": "G6-WRONGOP:r7-C"
      },
      {
        "text": "remainder \\(7\\)",
        "correct": false,
        "feedback": "Chose remainder \\(7\\). Added \\(8 + 31 + 5 = 44\\) instead of multiplying the box size by the number of boxes, then doubled: \\(88 ÷ 9\\) leaves \\(7\\). The lamps in one lot are \\(8 × 31 + 5 = 253\\).",
        "misconceptionId": "G6-OPSWAP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rebuilding a number from its quotient and remainder.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:r7-B",
        "description": "Chose remainder \\(1\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Found the remainder for one lot, \\(253 ÷ 9\\) leaves \\(1\\) \\((9 × 28 = 252)\\), and forgot that the same number comes again.",
        "remediation": "Twice \\(253\\) is \\(506\\), which leaves \\(2\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:r7-C",
        "description": "Chose remainder \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Divided the number of full boxes, \\(31\\), by \\(9\\) instead of the number of lamps: \\(31 ÷ 9\\) leaves \\(4\\).",
        "remediation": "The lamps are \\(8 × 31 = 248\\) and \\(248 + 5 = 253\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r7-D",
        "description": "Chose remainder \\(7\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(8 + 31 + 5 = 44\\) instead of multiplying the box size by the number of boxes, then doubled: \\(88 ÷ 9\\) leaves \\(7\\).",
        "remediation": "The lamps in one lot are \\(8 × 31 + 5 = 253\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "Imran works out the sum of the numbers in the list by pairing. Which line contains the first mistake? List: \\(16\\), \\(21\\), \\(26\\), ..., \\(91\\) Line \\(1\\): \\(91 − 16 = 85\\). Line \\(2\\): \\(85 ÷ 5 + 1 = 18\\). Line \\(3\\): \\(16 + 91 = 107\\). Line \\(4\\): \\(18 ÷ 2 × 107 = 963\\).",
    "options": [
      {
        "text": "Line \\(4\\) \\((18 ÷ 2 × 107 = 963)\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) \\((18 ÷ 2 × 107 = 963)\\). Paired each term with its neighbour instead of with the term at the other end, took every pair to add to \\(16 + 21 = 37\\), and so expected \\(9 × 37 = 333\\). Pairing runs from the two ends, and every such pair adds to \\(107\\), so halving the count here is right. The wrong number came in at Line \\(1\\), where \\(91 − 16 = 75\\).",
        "misconceptionId": "G6-PAIRSUM:r8-A"
      },
      {
        "text": "Line \\(2\\) \\((85 ÷ 5 + 1 = 18)\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) \\((85 ÷ 5 + 1 = 18)\\). Added \\(1\\) at each end of the count, expecting \\(17 + 2 = 19\\) terms. One \\(1\\) covers both ends, because there is one more term than steps, so this line follows the right method. The first false line is Line \\(1\\), where \\(91 − 16 = 75\\).",
        "misconceptionId": "G6-FENCEPOST:r8-B"
      },
      {
        "text": "Line \\(1\\) \\((91 − 16 = 85)\\)",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) is false, because \\(91 − 16 = 75\\), not \\(85\\). Taking the smaller digit from the larger in each column gives \\(85\\) instead. With \\(75\\) the count is \\(75 ÷ 5 + 1 = 16\\) terms, so \\(16 ÷ 2 = 8\\) pairs of \\(16 + 91 = 107\\), and \\(8 × 107 = 856\\)."
      },
      {
        "text": "Line \\(3\\) \\((16 + 91 = 107)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((16 + 91 = 107)\\). Added the units as \\(6 + 1 = 7\\) and the tens as \\(1 + 9 = 10\\), then wrote that \\(10\\) as a single \\(0\\) with no hundred carried, giving \\(97\\). Ten tens are \\(100\\), so \\(16 + 91 = 107\\) and this line is true. The first false line is Line \\(1\\), where \\(91 − 16 = 75\\).",
        "misconceptionId": "G6-FENCEPOST:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked sum of \\(14\\) to \\(43\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRSUM:r8-A",
        "description": "Chose Line \\(4\\) \\((18 ÷ 2 × 107 = 963)\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Paired each term with its neighbour instead of with the term at the other end, took every pair to add to \\(16 + 21 = 37\\), and so expected \\(9 × 37 = 333\\).",
        "remediation": "Pairing runs from the two ends, and every such pair adds to \\(107\\), so halving the count here is right. The wrong number came in at Line \\(1\\), where \\(91 − 16 = 75\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:r8-B",
        "description": "Chose Line \\(2\\) \\((85 ÷ 5 + 1 = 18)\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added \\(1\\) at each end of the count, expecting \\(17 + 2 = 19\\) terms.",
        "remediation": "One \\(1\\) covers both ends, because there is one more term than steps, so this line follows the right method. The first false line is Line \\(1\\), where \\(91 − 16 = 75\\)."
      },
      {
        "misconceptionId": "G6-FENCEPOST:r8-D",
        "description": "Chose Line \\(3\\) \\((16 + 91 = 107)\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the units as \\(6 + 1 = 7\\) and the tens as \\(1 + 9 = 10\\), then wrote that \\(10\\) as a single \\(0\\) with no hundred carried, giving \\(97\\).",
        "remediation": "Ten tens are \\(100\\), so \\(16 + 91 = 107\\) and this line is true. The first false line is Line \\(1\\), where \\(91 − 16 = 75\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Uday says that the total of any five consecutive whole numbers is divisible by \\(10\\). Which example shows his claim is false?",
    "options": [
      {
        "text": "\\(2 + 3 + 4 + 5 + 6 = 20\\)",
        "correct": false,
        "feedback": "Chose \\(2 + 3 + 4 + 5 + 6 = 20\\). Added only the first four numbers, \\(2 + 3 + 4 + 5 = 14\\), and read \\(14\\) as no multiple of \\(10\\), so this looked like the breaker. All five numbers give \\(20\\), and \\(10 × 2 = 20\\), so the claim fits here.",
        "misconceptionId": "G6-INCOMPLETE:r9-A"
      },
      {
        "text": "\\(3 + 4 + 5 + 6 + 7 = 25\\)",
        "correct": true,
        "feedback": "Correct. Five consecutive numbers add to five times the middle one, so the total is always a multiple of \\(5\\) and is a multiple of \\(10\\) only when that middle number is even. Here the middle number is \\(5\\), and \\(5 × 5 = 25\\), which \\(10\\) does not divide, since \\(10 × 2 = 20\\) and \\(25 − 20 = 5\\). The other three totals are \\(20\\), \\(30\\) and \\(40\\), and \\(10 × 2 = 20\\), \\(10 × 3 = 30\\) and \\(10 × 4 = 40\\)."
      },
      {
        "text": "\\(4 + 5 + 6 + 7 + 8 = 30\\)",
        "correct": false,
        "feedback": "Chose \\(4 + 5 + 6 + 7 + 8 = 30\\). Looked for a \\(10\\) among the five numbers and, finding none, called this the breaker. A total can be a multiple of \\(10\\) with no \\(10\\) among the numbers, and \\(10 × 3 = 30\\).",
        "misconceptionId": "G6-MULTIPLES:r9-C"
      },
      {
        "text": "\\(6 + 7 + 8 + 9 + 10 = 40\\)",
        "correct": false,
        "feedback": "Chose \\(6 + 7 + 8 + 9 + 10 = 40\\). Picked the largest numbers, expecting the biggest total to be the one that fails, but \\(10 × 4 = 40\\), so the claim fits here too.",
        "misconceptionId": "G6-COUNTEREX:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about the total of a run of numbers with one example.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r9-A",
        "description": "Chose \\(2 + 3 + 4 + 5 + 6 = 20\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the first four numbers, \\(2 + 3 + 4 + 5 = 14\\), and read \\(14\\) as no multiple of \\(10\\), so this looked like the breaker.",
        "remediation": "All five numbers give \\(20\\), and \\(10 × 2 = 20\\), so the claim fits here."
      },
      {
        "misconceptionId": "G6-MULTIPLES:r9-C",
        "description": "Chose \\(4 + 5 + 6 + 7 + 8 = 30\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Looked for a \\(10\\) among the five numbers and, finding none, called this the breaker.",
        "remediation": "A total can be a multiple of \\(10\\) with no \\(10\\) among the numbers, and \\(10 × 3 = 30\\)."
      },
      {
        "misconceptionId": "G6-COUNTEREX:r9-D",
        "description": "Chose \\(6 + 7 + 8 + 9 + 10 = 40\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked the largest numbers, expecting the biggest total to be the one that fails, but \\(10 × 4 = 40\\), so the claim fits here too.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Sums, sequences and defined operations",
    "question": "The seat numbers in one block of a hall go up in equal steps, as the table gives. What is the sum of all the seat numbers in the block? Table: Block — first \\(12\\), step \\(6\\), seats \\(14\\)",
    "options": [
      {
        "text": "\\(756\\)",
        "correct": false,
        "feedback": "Chose \\(756\\). You found the last seat as \\(12 + 14 × 6 = 96\\), using \\(14\\) steps, but \\(14\\) seats have only \\(13\\) steps. The last seat is \\(12 + 13 × 6 = 90\\), and \\(7\\) pairs of \\(12 + 90 = 102\\) give \\(7 × 102 = 714\\).",
        "misconceptionId": "G6-FENCEPOST:r10-A"
      },
      {
        "text": "\\(1\\,080\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,080\\). You multiplied the first seat number by the last, \\(12 × 90 = 1\\,080\\), and that is not the sum of the numbers between them. Pair them instead: \\(12 + 90 = 102\\), and \\(7\\) pairs give \\(7 × 102 = 714\\).",
        "misconceptionId": "G6-ORDER:r10-B"
      },
      {
        "text": "\\(714\\)",
        "correct": true,
        "feedback": "Correct. \\(14\\) seats have \\(13\\) steps, so the last seat is \\(12 + 13 × 6 = 90\\). Pair the first with the last: \\(12 + 90 = 102\\), and \\(14 ÷ 2 = 7\\) pairs, so \\(7 × 102 = 714\\)."
      },
      {
        "text": "\\(672\\)",
        "correct": false,
        "feedback": "Chose \\(672\\). You took the last seat as \\(14 × 6 = 84\\) and forgot to start from \\(12\\), so you made \\(7\\) pairs of \\(12 + 84 = 96\\) and \\(7 × 96 = 672\\). The last seat is \\(12 + 13 × 6 = 90\\).",
        "misconceptionId": "G6-PAIRSUM:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the sum of the list \\(9\\), \\(13\\), \\(17\\), ..., \\(93\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FENCEPOST:r10-A",
        "description": "Chose \\(756\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — You found the last seat as \\(12 + 14 × 6 = 96\\), using \\(14\\) steps, but \\(14\\) seats have only \\(13\\) steps.",
        "remediation": "The last seat is \\(12 + 13 × 6 = 90\\), and \\(7\\) pairs of \\(12 + 90 = 102\\) give \\(7 × 102 = 714\\)."
      },
      {
        "misconceptionId": "G6-ORDER:r10-B",
        "description": "Chose \\(1\\,080\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — You multiplied the first seat number by the last, \\(12 × 90 = 1\\,080\\), and that is not the sum of the numbers between them.",
        "remediation": "Pair them instead: \\(12 + 90 = 102\\), and \\(7\\) pairs give \\(7 × 102 = 714\\)."
      },
      {
        "misconceptionId": "G6-PAIRSUM:r10-D",
        "description": "Chose \\(672\\)",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — You took the last seat as \\(14 × 6 = 84\\) and forgot to start from \\(12\\), so you made \\(7\\) pairs of \\(12 + 84 = 96\\) and \\(7 × 96 = 672\\).",
        "remediation": "The last seat is \\(12 + 13 × 6 = 90\\)."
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
  title: "Number Puzzles — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every number puzzles cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take several steps, up to four, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. You will also meet working back from a result to the start; finding the first mistake in a worked solution; and deciding whether a statement must be true or is false. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. Read each question slowly: it tells you what a box or a letter may be and what a puzzle must satisfy. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1800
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
