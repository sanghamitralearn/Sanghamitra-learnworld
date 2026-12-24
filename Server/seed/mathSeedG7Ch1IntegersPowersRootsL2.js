// Integers, Powers and Roots — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-integers-powers-roots-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch1IntegersPowersRootsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-1-integers-powers-roots";
const CHAPTER_NAME = "Integers, Powers and Roots";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Integer operations, estimation and context",
  "C2": "Factors, multiples, primes and HCF/LCM",
  "C3": "Squares, cubes and roots",
  "C4": "Indices and index laws",
  "C5": "Order of operations and number types",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Find \\(−686 ÷ 7\\).",
    "options": [
      {
        "text": "\\(−97\\)",
        "correct": false,
        "feedback": "Chose \\(−97\\). Counted \\(97\\) groups of \\(7\\), which is \\(7 × 97 = 679\\), and did not count the last group of \\(7\\) left in \\(686 − 679 = 7\\).",
        "misconceptionId": "G7-REPEAT:w1-A"
      },
      {
        "text": "\\(98\\)",
        "correct": false,
        "feedback": "Chose \\(98\\). Divided \\(686 ÷ 7 = 98\\) and left the quotient positive, although a minus number divided by a plus number gives a minus.",
        "misconceptionId": "G7-REMAINDER:w1-B"
      },
      {
        "text": "\\(−98\\)",
        "correct": true,
        "feedback": "Correct. \\(686 ÷ 7 = 98\\), and one minus number divided by a plus number gives a minus, so \\(−686 ÷ 7 = −98\\)."
      },
      {
        "text": "\\(−679\\)",
        "correct": false,
        "feedback": "Chose \\(−679\\). Added the numbers, \\(−686 + 7 = −679\\), instead of dividing the first by the second.",
        "misconceptionId": "G7-OPSWAP:w1-D"
      }
    ],
    "retryHint": "Divide the sizes first, then decide whether the answer is more or less than \\(0\\).",
    "backward": "Multiplying and dividing integers where one is negative, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPEAT:w1-A",
        "description": "Chose \\(−97\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Counted \\(97\\) groups of \\(7\\), which is \\(7 × 97 = 679\\), and did not count the last group of \\(7\\) left in \\(686 − 679 = 7\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G7-REMAINDER:w1-B",
        "description": "Chose \\(98\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Divided \\(686 ÷ 7 = 98\\) and left the quotient positive, although a minus number divided by a plus number gives a minus.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G7-OPSWAP:w1-D",
        "description": "Chose \\(−679\\)",
        "rootCause": "Wrong Operation Substituted — Added the numbers, \\(−686 + 7 = −679\\), instead of dividing the first by the second.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Which power equals \\(125\\)?",
    "options": [
      {
        "text": "\\(5^{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 5 = 25\\), then \\(25 × 5 = 125\\), which used three 5s, so \\(125 = 5^{3}\\)."
      },
      {
        "text": "\\(5^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{2}\\). Multiplied \\(5 × 5 = 25\\) and stopped one factor short; \\(5 × 5 × 5 = 125\\) needs three 5s.",
        "misconceptionId": "G7-FACTORS:w2-B"
      },
      {
        "text": "\\(5^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{4}\\). Went on to a fourth \\(5\\), \\(125 × 5 = 625\\), past the \\(125\\) asked for; \\(125\\) uses three 5s.",
        "misconceptionId": "G7-OTHER:w2-C"
      },
      {
        "text": "\\(3^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{5}\\). Swapped the base and the index, so \\(5 × 5 × 5\\) became \\(3 × 3 × 3 × 3 × 3\\); \\(3^{5} = 243\\), not \\(125\\).",
        "misconceptionId": "G7-INDEX:w2-D"
      }
    ],
    "retryHint": "Try a small number, multiply it by itself again and again, and count the copies you use until you reach \\(125\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORS:w2-B",
        "description": "Chose \\(5^{2}\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied \\(5 × 5 = 25\\) and stopped one factor short; \\(5 × 5 × 5 = 125\\) needs three 5s.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-OTHER:w2-C",
        "description": "Chose \\(5^{4}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Went on to a fourth \\(5\\), \\(125 × 5 = 625\\), past the \\(125\\) asked for; \\(125\\) uses three 5s.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INDEX:w2-D",
        "description": "Chose \\(3^{5}\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped the base and the index, so \\(5 × 5 × 5\\) became \\(3 × 3 × 3 × 3 × 3\\); \\(3^{5} = 243\\), not \\(125\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "What is the largest number that divides both \\(20\\) and \\(50\\)?",
    "options": [
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Found the lowest common multiple instead: \\(20 × 5 = 100\\) and \\(50 × 2 = 100\\), but the number asked for divides \\(20\\) and \\(50\\) and cannot be bigger than either.",
        "misconceptionId": "G7-HCFLCM:w3-A"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Handed back the smaller number: \\(20\\) divides itself, but \\(50 = 20 × 2 + 10\\), so \\(20\\) does not divide \\(50\\).",
        "misconceptionId": "G7-COMPARE:w3-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Took the largest common prime, \\(5\\), but \\(10\\) also divides both numbers (\\(20 = 10 × 2\\) and \\(50 = 10 × 5\\)) and is larger.",
        "misconceptionId": "G7-PRIME:w3-C"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. The common factors of \\(20\\) and \\(50\\) are \\(1\\), \\(2\\), \\(5\\) and \\(10\\), and the largest is \\(10\\) (\\(20 = 10 × 2\\) and \\(50 = 10 × 5\\))."
      }
    ],
    "retryHint": "List the factors of \\(20\\) and of \\(50\\), then look for the largest number that appears in both lists.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:w3-A",
        "description": "Chose \\(100\\)",
        "rootCause": "HCF and LCM Confused — Found the lowest common multiple instead: \\(20 × 5 = 100\\) and \\(50 × 2 = 100\\), but the number asked for divides \\(20\\) and \\(50\\) and cannot be bigger than either.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-COMPARE:w3-B",
        "description": "Chose \\(20\\)",
        "rootCause": "Values Not Actually Compared — Handed back the smaller number: \\(20\\) divides itself, but \\(50 = 20 × 2 + 10\\), so \\(20\\) does not divide \\(50\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-PRIME:w3-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Took the largest common prime, \\(5\\), but \\(10\\) also divides both numbers (\\(20 = 10 × 2\\) and \\(50 = 10 × 5\\)) and is larger.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which operation is done last in \\(7 + 3 × (9 − 4)^{2}\\)?",
    "options": [
      {
        "text": "the power of \\(2\\)",
        "correct": false,
        "feedback": "Chose the power of \\(2\\). Took the power as last because it is written last. The bracket \\(9 − 4 = 5\\) is worked first, and then \\(5^{2} = 25\\) is done before the multiplication and the addition.",
        "misconceptionId": "G7-INDEX:w4-A"
      },
      {
        "text": "the addition of \\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(9 − 4 = 5\\), then \\(5^{2} = 25\\), then \\(3 × 25 = 75\\), and last \\(7 + 75 = 82\\)."
      },
      {
        "text": "the subtraction \\(9 − 4\\)",
        "correct": false,
        "feedback": "Chose the subtraction \\(9 − 4\\). Named the operation done first instead of last. The bracket \\(9 − 4 = 5\\) is done first, and the final step is the addition.",
        "misconceptionId": "G7-WRONGOP:w4-C"
      },
      {
        "text": "the multiplication by \\(3\\)",
        "correct": false,
        "feedback": "Chose the multiplication by \\(3\\). Added \\(7 + 3 = 10\\) first, which would leave the multiplication for last: \\(10 × 25 = 250\\). The multiplication \\(3 × 25 = 75\\) is done before the \\(7\\) is added.",
        "misconceptionId": "G7-OTHER:w4-D"
      }
    ],
    "retryHint": "Work the expression out one operation at a time, and write down which operation you did on each line.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:w4-A",
        "description": "Chose the power of \\(2\\)",
        "rootCause": "Power Worked as Base Times Index — Took the power as last because it is written last.",
        "remediation": "The bracket \\(9 − 4 = 5\\) is worked first, and then \\(5^{2} = 25\\) is done before the multiplication and the addition."
      },
      {
        "misconceptionId": "G7-WRONGOP:w4-C",
        "description": "Chose the subtraction \\(9 − 4\\)",
        "rootCause": "Wrong Operation Substituted — Named the operation done first instead of last.",
        "remediation": "The bracket \\(9 − 4 = 5\\) is done first, and the final step is the addition."
      },
      {
        "misconceptionId": "G7-OTHER:w4-D",
        "description": "Chose the multiplication by \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(7 + 3 = 10\\) first, which would leave the multiplication for last: \\(10 × 25 = 250\\).",
        "remediation": "The multiplication \\(3 × 25 = 75\\) is done before the \\(7\\) is added."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\((−12)^{2} = −144\\)",
        "correct": false,
        "feedback": "Chose \\((−12)^{2} = −144\\). Multiplied \\(12 × 12 = 144\\) and kept the minus sign from the base. Two minus signs multiply to a plus, so \\((−12) × (−12) = 144\\).",
        "misconceptionId": "G7-SIGNRULE:w5-A"
      },
      {
        "text": "\\((−12)^{2} = 24\\)",
        "correct": false,
        "feedback": "Chose \\((−12)^{2} = 24\\). Added \\(12 + 12 = 24\\), doubling the base instead of multiplying it by itself. The square is \\((−12) × (−12) = 144\\).",
        "misconceptionId": "G7-INDEX:w5-B"
      },
      {
        "text": "\\((−12)^{2} = −12\\)",
        "correct": false,
        "feedback": "Chose \\((−12)^{2} = −12\\). Handed back the base, \\(−12\\), without squaring it. The square is \\((−12) × (−12) = 144\\).",
        "misconceptionId": "G7-INDEX:w5-C"
      },
      {
        "text": "\\((−12)^{2} = 144\\)",
        "correct": true,
        "feedback": "Correct. \\((−12) × (−12) = 144\\), because two minus signs multiply to a plus."
      }
    ],
    "retryHint": "Multiply \\(−12\\) by itself and decide the sign of the answer, then compare each statement.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:w5-A",
        "description": "Chose \\((−12)^{2} = −144\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied \\(12 × 12 = 144\\) and kept the minus sign from the base.",
        "remediation": "Two minus signs multiply to a plus, so \\((−12) × (−12) = 144\\)."
      },
      {
        "misconceptionId": "G7-INDEX:w5-B",
        "description": "Chose \\((−12)^{2} = 24\\)",
        "rootCause": "Power Worked as Base Times Index — Added \\(12 + 12 = 24\\), doubling the base instead of multiplying it by itself.",
        "remediation": "The square is \\((−12) × (−12) = 144\\)."
      },
      {
        "misconceptionId": "G7-INDEX:w5-C",
        "description": "Chose \\((−12)^{2} = −12\\)",
        "rootCause": "Power Worked as Base Times Index — Handed back the base, \\(−12\\), without squaring it.",
        "remediation": "The square is \\((−12) × (−12) = 144\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A pupil writes \\(5^{2} − 3^{2} = 4\\). Which reply is right?",
    "options": [
      {
        "text": "Correct as written",
        "correct": false,
        "feedback": "Chose Correct as written. Subtracted the bases first, \\(5 − 3 = 2\\), then squared to get \\(4\\), but \\(5^{2} − 3^{2} = 25 − 9 = 16\\).",
        "misconceptionId": "G7-ROOT:w6-A"
      },
      {
        "text": "Wrong; it equals \\(34\\)",
        "correct": false,
        "feedback": "Chose Wrong; it equals \\(34\\). Added the squares, \\(25 + 9 = 34\\), but the sign between them is a minus, so \\(25 − 9 = 16\\).",
        "misconceptionId": "G7-ROOT:w6-B"
      },
      {
        "text": "Wrong; it equals \\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(5^{2} = 25\\) and \\(3^{2} = 9\\), so \\(5^{2} − 3^{2} = 25 − 9 = 16\\), and \\(4\\) is wrong."
      },
      {
        "text": "Wrong; it equals \\(19\\)",
        "correct": false,
        "feedback": "Chose Wrong; it equals \\(19\\). Squared only the \\(5\\) and doubled the \\(3\\), \\(25 − 6 = 19\\), but \\(3^{2} = 3 × 3 = 9\\), so \\(25 − 9 = 16\\).",
        "misconceptionId": "G7-ROOT:w6-D"
      }
    ],
    "retryHint": "Work out \\(5^{2}\\) and \\(3^{2}\\) each on its own before you combine them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:w6-A",
        "description": "Chose Correct as written",
        "rootCause": "Square and Cube Roots Confused — Subtracted the bases first, \\(5 − 3 = 2\\), then squared to get \\(4\\), but \\(5^{2} − 3^{2} = 25 − 9 = 16\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-ROOT:w6-B",
        "description": "Chose Wrong; it equals \\(34\\)",
        "rootCause": "Square and Cube Roots Confused — Added the squares, \\(25 + 9 = 34\\), but the sign between them is a minus, so \\(25 − 9 = 16\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-ROOT:w6-D",
        "description": "Chose Wrong; it equals \\(19\\)",
        "rootCause": "Square and Cube Roots Confused — Squared only the \\(5\\) and doubled the \\(3\\), \\(25 − 6 = 19\\), but \\(3^{2} = 3 × 3 = 9\\), so \\(25 − 9 = 16\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "How many of \\(1\\); \\(9\\); \\(11\\); \\(15\\); \\(17\\); \\(19\\) are prime?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. The primes are \\(11\\), \\(17\\) and \\(19\\). \\(1\\) has one factor, \\(9 = 3 × 3\\) and \\(15 = 3 × 5\\), so the count is \\(3\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Counted \\(1\\) as a prime as well: \\(3 + 1 = 4\\), but a prime has exactly two factors and \\(1\\) has only one.",
        "misconceptionId": "G7-PRIME:w7-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Counted \\(9\\) and \\(15\\) as primes because they are odd: \\(3 + 2 = 5\\), but \\(9 = 3 × 3\\) and \\(15 = 3 × 5\\).",
        "misconceptionId": "G7-PRIME:w7-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Counted every number in the list because all six are odd, but \\(1\\), \\(9\\) and \\(15\\) are not prime.",
        "misconceptionId": "G7-PRIME:w7-D"
      }
    ],
    "retryHint": "Check each number in turn for a factor other than \\(1\\) and itself, and count the ones with none.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRIME:w7-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(1\\) as a prime as well: \\(3 + 1 = 4\\), but a prime has exactly two factors and \\(1\\) has only one.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-PRIME:w7-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(9\\) and \\(15\\) as primes because they are odd: \\(3 + 2 = 5\\), but \\(9 = 3 × 3\\) and \\(15 = 3 × 5\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-PRIME:w7-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted every number in the list because all six are odd, but \\(1\\), \\(9\\) and \\(15\\) are not prime.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which of these equals \\(7 + 9 × 10\\)?",
    "options": [
      {
        "text": "\\((7 + 9) × 10\\)",
        "correct": false,
        "feedback": "Chose \\((7 + 9) × 10\\). Added inside the bracket first, \\(7 + 9 = 16\\), and then \\(16 × 10 = 160\\). The expression \\(7 + 9 × 10\\) is \\(9 × 10 = 90\\) and \\(7 + 90 = 97\\).",
        "misconceptionId": "G7-OPORDER:w8-A"
      },
      {
        "text": "\\(9 × 10 + 7\\)",
        "correct": true,
        "feedback": "Correct. \\(7 + 9 × 10 = 7 + 90 = 97\\) and \\(9 × 10 + 7 = 90 + 7 = 97\\)."
      },
      {
        "text": "\\(7 × 9 + 10\\)",
        "correct": false,
        "feedback": "Chose \\(7 × 9 + 10\\). Multiplied the first two numbers, \\(7 × 9 = 63\\), and added \\(10\\) to get \\(73\\). The expression \\(7 + 9 × 10\\) is \\(9 × 10 = 90\\) and \\(7 + 90 = 97\\).",
        "misconceptionId": "G7-OTHER:w8-C"
      },
      {
        "text": "\\(7 × 9 × 10\\)",
        "correct": false,
        "feedback": "Chose \\(7 × 9 × 10\\). Multiplied all three numbers, \\(7 × 9 = 63\\) and \\(63 × 10 = 630\\). The expression \\(7 + 9 × 10\\) is \\(9 × 10 = 90\\) and \\(7 + 90 = 97\\).",
        "misconceptionId": "G7-OTHER:w8-D"
      }
    ],
    "retryHint": "Work out the expression in the question, then work out each option and compare with it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:w8-A",
        "description": "Chose \\((7 + 9) × 10\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Added inside the bracket first, \\(7 + 9 = 16\\), and then \\(16 × 10 = 160\\).",
        "remediation": "The expression \\(7 + 9 × 10\\) is \\(9 × 10 = 90\\) and \\(7 + 90 = 97\\)."
      },
      {
        "misconceptionId": "G7-OTHER:w8-C",
        "description": "Chose \\(7 × 9 + 10\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied the first two numbers, \\(7 × 9 = 63\\), and added \\(10\\) to get \\(73\\).",
        "remediation": "The expression \\(7 + 9 × 10\\) is \\(9 × 10 = 90\\) and \\(7 + 90 = 97\\)."
      },
      {
        "misconceptionId": "G7-OTHER:w8-D",
        "description": "Chose \\(7 × 9 × 10\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied all three numbers, \\(7 × 9 = 63\\) and \\(63 × 10 = 630\\).",
        "remediation": "The expression \\(7 + 9 × 10\\) is \\(9 × 10 = 90\\) and \\(7 + 90 = 97\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Find the missing number: \\(−27\\) + ☐ = \\(−47\\).",
    "options": [
      {
        "text": "\\(−74\\)",
        "correct": false,
        "feedback": "Chose \\(−74\\). Added \\(−47 + (−27) = −74\\) instead of undoing the addition, so the blank came out as the two numbers joined.",
        "misconceptionId": "G7-SUBNEG:d1-A"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Subtracted the other way round, \\(−27 − (−47) = 20\\), which gives the blank the wrong sign: \\(−27 + 20 = −7\\), not \\(−47\\).",
        "misconceptionId": "G7-ROUND:d1-B"
      },
      {
        "text": "\\(−20\\)",
        "correct": true,
        "feedback": "Correct. The blank is \\(−47 − (−27) = −20\\), and check: \\(−27 + (−20) = −47\\)."
      },
      {
        "text": "\\(−21\\)",
        "correct": false,
        "feedback": "Chose \\(−21\\). Counted the steps from \\(−27\\) to \\(−47\\) as \\(21\\) by including \\(−27\\) itself, so wrote \\(−21\\); the gap is \\(−47 − (−27) = −20\\).",
        "misconceptionId": "G7-RULE:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers finding a missing integer in a sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SUBNEG:d1-A",
        "description": "Chose \\(−74\\)",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Added \\(−47 + (−27) = −74\\) instead of undoing the addition, so the blank came out as the two numbers joined.",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      },
      {
        "misconceptionId": "G7-ROUND:d1-B",
        "description": "Chose \\(20\\)",
        "rootCause": "Rounding or Significant Figures Error — Subtracted the other way round, \\(−27 − (−47) = 20\\), which gives the blank the wrong sign: \\(−27 + 20 = −7\\), not \\(−47\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-RULE:d1-D",
        "description": "Chose \\(−21\\)",
        "rootCause": "Sequence Rule Misread — Counted the steps from \\(−27\\) to \\(−47\\) as \\(21\\) by including \\(−27\\) itself, so wrote \\(−21\\); the gap is \\(−47 − (−27) = −20\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Write \\(5^{3} × 5^{2}\\) as a single power.",
    "options": [
      {
        "text": "\\(5^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{6}\\). Multiplied the indices, \\(3 × 2 = 6\\), instead of adding them, \\(3 + 2 = 5\\), for powers with the same base.",
        "misconceptionId": "G7-INDEX:d2-A"
      },
      {
        "text": "\\(5^{5}\\)",
        "correct": true,
        "feedback": "Correct. Same base \\(5\\), so add the indices: \\(3 + 2 = 5\\), giving \\(5^{5}\\)."
      },
      {
        "text": "\\(25^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(25^{5}\\). Multiplied the bases, \\(5 × 5 = 25\\), and added the indices; the base must stay \\(5\\) because the bases match.",
        "misconceptionId": "G7-INDEX:d2-C"
      },
      {
        "text": "\\(5^{1}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{1}\\). Subtracted the indices, \\(3 − 2 = 1\\), as for a division; a product needs the indices added.",
        "misconceptionId": "G7-INDEX:d2-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d2-A",
        "description": "Chose \\(5^{6}\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the indices, \\(3 × 2 = 6\\), instead of adding them, \\(3 + 2 = 5\\), for powers with the same base.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d2-C",
        "description": "Chose \\(25^{5}\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the bases, \\(5 × 5 = 25\\), and added the indices; the base must stay \\(5\\) because the bases match.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d2-D",
        "description": "Chose \\(5^{1}\\)",
        "rootCause": "Power Worked as Base Times Index — Subtracted the indices, \\(3 − 2 = 1\\), as for a division; a product needs the indices added.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Which of \\(3\\); \\(4\\); \\(8\\); \\(9\\) divide \\(756\\)?",
    "options": [
      {
        "text": "\\(3\\), \\(4\\), \\(8\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), \\(4\\), \\(8\\) and \\(9\\). Took \\(756\\) as divisible by \\(8\\) because \\(56\\) is divisible by \\(4\\), but \\(8\\) needs the last three digits, and \\(8 × 94 = 752\\) leaves a remainder of \\(4\\).",
        "misconceptionId": "G7-DIVRULE:d3-A"
      },
      {
        "text": "\\(3\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) and \\(9\\). Looked at the last digit only for \\(4\\) and saw that \\(6\\) is not a multiple of \\(4\\), but \\(4\\) needs the last two digits, and \\(56 = 4 × 14\\).",
        "misconceptionId": "G7-DIVRULE:d3-B"
      },
      {
        "text": "\\(3\\) and \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) and \\(4\\). Added the digits to \\(7 + 5 + 6 = 18\\) and stopped, treating \\(18\\) as a multiple of \\(3\\) only, but \\(18 = 9 × 2\\), so \\(9\\) divides \\(756\\) as well.",
        "misconceptionId": "G7-DIVRULE:d3-C"
      },
      {
        "text": "\\(3\\), \\(4\\) and \\(9\\)",
        "correct": true,
        "feedback": "Correct. The digits add to \\(7 + 5 + 6 = 18\\), so \\(3\\) and \\(9\\) pass; the last two digits \\(56 = 4 × 14\\), so \\(4\\) passes; \\(8 × 94 = 752\\) leaves \\(4\\), so \\(8\\) fails."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DIVRULE:d3-A",
        "description": "Chose \\(3\\), \\(4\\), \\(8\\) and \\(9\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Took \\(756\\) as divisible by \\(8\\) because \\(56\\) is divisible by \\(4\\), but \\(8\\) needs the last three digits, and \\(8 × 94 = 752\\) leaves a remainder of \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G7-DIVRULE:d3-B",
        "description": "Chose \\(3\\) and \\(9\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked at the last digit only for \\(4\\) and saw that \\(6\\) is not a multiple of \\(4\\), but \\(4\\) needs the last two digits, and \\(56 = 4 × 14\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G7-DIVRULE:d3-C",
        "description": "Chose \\(3\\) and \\(4\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits to \\(7 + 5 + 6 = 18\\) and stopped, treating \\(18\\) as a multiple of \\(3\\) only, but \\(18 = 9 × 2\\), so \\(9\\) divides \\(756\\) as well.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which placement of brackets makes \\(2 × 6 − 3 + 4\\) equal to \\(5\\)?",
    "options": [
      {
        "text": "\\(2 × 6 − (3 + 4)\\)",
        "correct": true,
        "feedback": "Correct. Bracketing \\(3 + 4\\) gives \\(2 × 6 − (3 + 4) = 12 − 7 = 5\\)."
      },
      {
        "text": "\\(2 × (6 − 3) + 4\\)",
        "correct": false,
        "feedback": "Chose \\(2 × (6 − 3) + 4\\). Bracketed the middle pair, so \\(6 − 3 = 3\\) is multiplied by \\(2\\): \\(2 × 3 = 6\\) and \\(6 + 4 = 10\\), not \\(5\\).",
        "misconceptionId": "G7-OPORDER:d4-B"
      },
      {
        "text": "\\((2 × 6) − 3 + 4\\)",
        "correct": false,
        "feedback": "Chose \\((2 × 6) − 3 + 4\\). Put the bracket round \\(2 × 6\\), which is done first anyway, so nothing changes: \\(12 − 3 = 9\\) and \\(9 + 4 = 13\\), not \\(5\\).",
        "misconceptionId": "G7-OPORDER:d4-C"
      },
      {
        "text": "\\(2 × (6 − 3 + 4)\\)",
        "correct": false,
        "feedback": "Chose \\(2 × (6 − 3 + 4)\\). Bracketed everything after the \\(2\\), so \\(6 − 3 + 4 = 7\\) and \\(2 × 7 = 14\\), not \\(5\\).",
        "misconceptionId": "G7-OPORDER:d4-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers brackets or the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:d4-B",
        "description": "Chose \\(2 × (6 − 3) + 4\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Bracketed the middle pair, so \\(6 − 3 = 3\\) is multiplied by \\(2\\): \\(2 × 3 = 6\\) and \\(6 + 4 = 10\\), not \\(5\\).",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G7-OPORDER:d4-C",
        "description": "Chose \\((2 × 6) − 3 + 4\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Put the bracket round \\(2 × 6\\), which is done first anyway, so nothing changes: \\(12 − 3 = 9\\) and \\(9 + 4 = 13\\), not \\(5\\).",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G7-OPORDER:d4-D",
        "description": "Chose \\(2 × (6 − 3 + 4)\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Bracketed everything after the \\(2\\), so \\(6 − 3 + 4 = 7\\) and \\(2 × 7 = 14\\), not \\(5\\).",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Work out \\((−6)^{3}\\).",
    "options": [
      {
        "text": "\\(−18\\)",
        "correct": false,
        "feedback": "Chose \\(−18\\). Multiplied \\(−6 × 3 = −18\\), using the index as a multiplier. The cube means three factors of \\(−6\\).",
        "misconceptionId": "G7-INDEX:d5-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Multiplied \\((−6) × (−6) = 36\\) and stopped after two factors. The third factor gives \\(36 × (−6) = −216\\).",
        "misconceptionId": "G7-FACTORS:d5-B"
      },
      {
        "text": "\\(−216\\)",
        "correct": true,
        "feedback": "Correct. \\((−6) × (−6) = 36\\), then \\(36 × (−6) = −216\\), because a plus times a minus is a minus."
      },
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\). Multiplied \\(6 × 6 × 6 = 216\\) and wrote it with a plus sign. But two of the minus signs pair up to a plus and the third remains, so the answer has a minus sign.",
        "misconceptionId": "G7-SIGN:d5-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d5-A",
        "description": "Chose \\(−18\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied \\(−6 × 3 = −18\\), using the index as a multiplier.",
        "remediation": "The cube means three factors of \\(−6\\)."
      },
      {
        "misconceptionId": "G7-FACTORS:d5-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied \\((−6) × (−6) = 36\\) and stopped after two factors.",
        "remediation": "The third factor gives \\(36 × (−6) = −216\\)."
      },
      {
        "misconceptionId": "G7-SIGN:d5-D",
        "description": "Chose \\(216\\)",
        "rootCause": "Sign Error (Negative Numbers) — Multiplied \\(6 × 6 × 6 = 216\\) and wrote it with a plus sign.",
        "remediation": "But two of the minus signs pair up to a plus and the third remains, so the answer has a minus sign."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find the HCF of \\(2^{4} × 3 × 5\\) and \\(2^{3} × 5^{2}\\).",
    "options": [
      {
        "text": "\\(2^{4} × 5^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{4} × 5^{2}\\). Took the higher index of each shared prime, \\(2^{4}\\) and \\(5^{2}\\), but the HCF takes the lower indices, \\(2^{3}\\) and \\(5\\), giving \\(2^{3} × 5 = 40\\).",
        "misconceptionId": "G7-HCFLCM:d6-A"
      },
      {
        "text": "\\(2^{3} × 3 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 3 × 5\\). Kept the \\(3\\) from the first number, \\(2^{3} × 3 × 5 = 120\\), but the second number has no factor \\(3\\), so only \\(2^{3} × 5 = 40\\) is common.",
        "misconceptionId": "G7-FACTORS:d6-B"
      },
      {
        "text": "\\(2^{3} × 5^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 5^{2}\\). Gave the second number back, \\(2^{3} × 5^{2} = 200\\), but \\(200\\) does not divide \\(240\\); the HCF is \\(2^{3} × 5 = 40\\).",
        "misconceptionId": "G7-HCFLCM:d6-C"
      },
      {
        "text": "\\(2^{3} × 5\\)",
        "correct": true,
        "feedback": "Correct. The shared primes are \\(2\\) and \\(5\\); take the lower index of each, \\(2^{3}\\) and \\(5^{1}\\), so the HCF is \\(2^{3} × 5 = 40\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:d6-A",
        "description": "Chose \\(2^{4} × 5^{2}\\)",
        "rootCause": "HCF and LCM Confused — Took the higher index of each shared prime, \\(2^{4}\\) and \\(5^{2}\\), but the HCF takes the lower indices, \\(2^{3}\\) and \\(5\\), giving \\(2^{3} × 5 = 40\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-FACTORS:d6-B",
        "description": "Chose \\(2^{3} × 3 × 5\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Kept the \\(3\\) from the first number, \\(2^{3} × 3 × 5 = 120\\), but the second number has no factor \\(3\\), so only \\(2^{3} × 5 = 40\\) is common.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-HCFLCM:d6-C",
        "description": "Chose \\(2^{3} × 5^{2}\\)",
        "rootCause": "HCF and LCM Confused — Gave the second number back, \\(2^{3} × 5^{2} = 200\\), but \\(200\\) does not divide \\(240\\); the HCF is \\(2^{3} × 5 = 40\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Estimate \\(31 × 28\\) by rounding each to the nearest ten.",
    "options": [
      {
        "text": "about \\(900\\)",
        "correct": true,
        "feedback": "Correct. \\(31\\) rounds to \\(30\\) and \\(28\\) rounds to \\(30\\), and \\(30 × 30 = 900\\)."
      },
      {
        "text": "about \\(600\\)",
        "correct": false,
        "feedback": "Chose about \\(600\\). Cut both numbers down to the tens below, \\(30\\) and \\(20\\), instead of rounding \\(28\\) up to \\(30\\), so \\(30 × 20 = 600\\).",
        "misconceptionId": "G7-ROUND:d7-B"
      },
      {
        "text": "about \\(840\\)",
        "correct": false,
        "feedback": "Chose about \\(840\\). Rounded only \\(31\\) to \\(30\\) and kept \\(28\\) as it is, so multiplied \\(30 × 28 = 840\\) instead of rounding both numbers.",
        "misconceptionId": "G7-ROUND:d7-C"
      },
      {
        "text": "about \\(90\\)",
        "correct": false,
        "feedback": "Chose about \\(90\\). Rounded to \\(30\\) and \\(30\\) correctly, then worked \\(3 × 3 = 9\\) and added only one of the two zeros, giving \\(90\\).",
        "misconceptionId": "G7-ROUND:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers estimating a product by rounding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d7-B",
        "description": "Chose about \\(600\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut both numbers down to the tens below, \\(30\\) and \\(20\\), instead of rounding \\(28\\) up to \\(30\\), so \\(30 × 20 = 600\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d7-C",
        "description": "Chose about \\(840\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded only \\(31\\) to \\(30\\) and kept \\(28\\) as it is, so multiplied \\(30 × 28 = 840\\) instead of rounding both numbers.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-ROUND:d7-D",
        "description": "Chose about \\(90\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded to \\(30\\) and \\(30\\) correctly, then worked \\(3 × 3 = 9\\) and added only one of the two zeros, giving \\(90\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Find the missing exponent: \\(2^{\\square} = 32\\).",
    "options": [
      {
        "text": "the exponent is \\(16\\)",
        "correct": false,
        "feedback": "Chose the exponent is \\(16\\). Divided \\(32\\) by the base, \\(32 ÷ 2 = 16\\), and took that as the exponent; one division removes a single \\(2\\), it does not count them.",
        "misconceptionId": "G7-INDEX:d8-A"
      },
      {
        "text": "the exponent is \\(5\\)",
        "correct": true,
        "feedback": "Correct. Multiply 2s until the product reaches \\(32\\): \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) uses five 2s, so \\(2^{5} = 32\\)."
      },
      {
        "text": "the exponent is \\(4\\)",
        "correct": false,
        "feedback": "Chose the exponent is \\(4\\). Multiplied four 2s and stopped, \\(2 × 2 × 2 × 2 = 16\\), one factor short of \\(32\\).",
        "misconceptionId": "G7-FACTORS:d8-C"
      },
      {
        "text": "the exponent is \\(6\\)",
        "correct": false,
        "feedback": "Chose the exponent is \\(6\\). Counted six 2s by starting the doubling from \\(1\\) as well, \\(1\\), \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\); the \\(1\\) is not a factor of \\(32\\) here.",
        "misconceptionId": "G7-FACTORS:d8-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d8-A",
        "description": "Chose the exponent is \\(16\\)",
        "rootCause": "Power Worked as Base Times Index — Divided \\(32\\) by the base, \\(32 ÷ 2 = 16\\), and took that as the exponent; one division removes a single \\(2\\), it does not count them.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-FACTORS:d8-C",
        "description": "Chose the exponent is \\(4\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied four 2s and stopped, \\(2 × 2 × 2 × 2 = 16\\), one factor short of \\(32\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-FACTORS:d8-D",
        "description": "Chose the exponent is \\(6\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Counted six 2s by starting the doubling from \\(1\\) as well, \\(1\\), \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\); the \\(1\\) is not a factor of \\(32\\) here.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Find the lowest common multiple (LCM) of \\(16\\) and \\(24\\).",
    "options": [
      {
        "text": "LCM = \\(48\\)",
        "correct": true,
        "feedback": "Correct. \\(16 = 2^{4}\\) and \\(24 = 2^{3} × 3\\), so take the highest power of each prime: \\(2^{4} × 3 = 48\\)."
      },
      {
        "text": "LCM = \\(384\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(384\\). Multiplied the two numbers: \\(16 × 24 = 384\\), but that is not the lowest common multiple, because \\(16\\) and \\(24\\) share the factor \\(8\\) and \\(384 = 48 × 8\\).",
        "misconceptionId": "G7-HCFLCM:d9-B"
      },
      {
        "text": "LCM = \\(8\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(8\\). Found the highest common factor instead: \\(16 = 8 × 2\\) and \\(24 = 8 × 3\\), but a common multiple cannot be smaller than \\(24\\).",
        "misconceptionId": "G7-HCFLCM:d9-C"
      },
      {
        "text": "LCM = \\(40\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(40\\). Added the two numbers: \\(16 + 24 = 40\\), but \\(40\\) is not a multiple of \\(16\\) (\\(16 × 2 = 32\\), \\(16 × 3 = 48\\)).",
        "misconceptionId": "G7-MULTIPLES:d9-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:d9-B",
        "description": "Chose LCM = \\(384\\)",
        "rootCause": "HCF and LCM Confused — Multiplied the two numbers: \\(16 × 24 = 384\\), but that is not the lowest common multiple, because \\(16\\) and \\(24\\) share the factor \\(8\\) and \\(384 = 48 × 8\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:d9-C",
        "description": "Chose LCM = \\(8\\)",
        "rootCause": "HCF and LCM Confused — Found the highest common factor instead: \\(16 = 8 × 2\\) and \\(24 = 8 × 3\\), but a common multiple cannot be smaller than \\(24\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-MULTIPLES:d9-D",
        "description": "Chose LCM = \\(40\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the two numbers: \\(16 + 24 = 40\\), but \\(40\\) is not a multiple of \\(16\\) (\\(16 × 2 = 32\\), \\(16 × 3 = 48\\)).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which is larger, \\(3 + 4 × 5\\) or \\((3 + 4) × 5\\), and by how much?",
    "options": [
      {
        "text": "\\(3 + 4 × 5\\), by \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(3 + 4 × 5\\), by \\(11\\). Worked \\((3 + 4) × 5\\) as \\(7 + 5 = 12\\), adding after the bracket instead of multiplying. Then \\(23 − 12 = 11\\) made the first look larger, but \\(7 × 5 = 35\\).",
        "misconceptionId": "G7-OPORDER:d10-A"
      },
      {
        "text": "\\((3 + 4) × 5\\), by \\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(3 + 4 × 5 = 3 + 20 = 23\\) and \\((3 + 4) × 5 = 7 × 5 = 35\\), so the second is larger by \\(35 − 23 = 12\\)."
      },
      {
        "text": "\\((3 + 4) × 5\\), by \\(58\\)",
        "correct": false,
        "feedback": "Chose \\((3 + 4) × 5\\), by \\(58\\). Added the two values, \\(35 + 23 = 58\\), instead of finding their difference. The difference is \\(35 − 23 = 12\\).",
        "misconceptionId": "G7-WRONGOP:d10-C"
      },
      {
        "text": "They are equal",
        "correct": false,
        "feedback": "Chose They are equal. Ignored the bracket in the second expression, so both became \\(3 + 4 × 5 = 23\\). With the bracket, \\(7 × 5 = 35\\).",
        "misconceptionId": "G7-OPORDER:d10-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers brackets or the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:d10-A",
        "description": "Chose \\(3 + 4 × 5\\), by \\(11\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Worked \\((3 + 4) × 5\\) as \\(7 + 5 = 12\\), adding after the bracket instead of multiplying.",
        "remediation": "Then \\(23 − 12 = 11\\) made the first look larger, but \\(7 × 5 = 35\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d10-C",
        "description": "Chose \\((3 + 4) × 5\\), by \\(58\\)",
        "rootCause": "Wrong Operation Substituted — Added the two values, \\(35 + 23 = 58\\), instead of finding their difference.",
        "remediation": "The difference is \\(35 − 23 = 12\\)."
      },
      {
        "misconceptionId": "G7-OPORDER:d10-D",
        "description": "Chose They are equal",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Ignored the bracket in the second expression, so both became \\(3 + 4 × 5 = 23\\).",
        "remediation": "With the bracket, \\(7 × 5 = 35\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Work out \\(\\sqrt[3]{−343}\\).",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Found \\(7 × 7 × 7 = 343\\) and dropped the minus sign. The cube root keeps the sign, since \\((−7) × (−7) × (−7) = −343\\).",
        "misconceptionId": "G7-SIGNRULE:d11-A"
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). Cubed \\(6\\) as \\(6 × 6 × 6 = 216\\), found it close to \\(343\\), and settled for \\(−6\\). The exact match is \\(7 × 7 × 7 = 343\\).",
        "misconceptionId": "G7-OTHER:d11-B"
      },
      {
        "text": "\\(−49\\)",
        "correct": false,
        "feedback": "Chose \\(−49\\). Divided \\(343 ÷ 7 = 49\\) to test the number \\(7\\), then reported that quotient with the minus sign. The cube root is the number tested, \\(−7\\).",
        "misconceptionId": "G7-SIGNRULE:d11-C"
      },
      {
        "text": "\\(−7\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 7 × 7 = 343\\), so with the minus sign \\((−7) × (−7) × (−7) = −343\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:d11-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Found \\(7 × 7 × 7 = 343\\) and dropped the minus sign.",
        "remediation": "The cube root keeps the sign, since \\((−7) × (−7) × (−7) = −343\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d11-B",
        "description": "Chose \\(−6\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Cubed \\(6\\) as \\(6 × 6 × 6 = 216\\), found it close to \\(343\\), and settled for \\(−6\\).",
        "remediation": "The exact match is \\(7 × 7 × 7 = 343\\)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d11-C",
        "description": "Chose \\(−49\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Divided \\(343 ÷ 7 = 49\\) to test the number \\(7\\), then reported that quotient with the minus sign.",
        "remediation": "The cube root is the number tested, \\(−7\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which list has every number below \\(50\\) with exactly three factors?",
    "options": [
      {
        "text": "\\(4\\), \\(9\\), \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), \\(9\\), \\(25\\). Stopped at \\(25\\) and missed \\(49 = 7 × 7\\), which has the three factors \\(1\\), \\(7\\) and \\(49\\).",
        "misconceptionId": "G7-FACTORS:d12-A"
      },
      {
        "text": "\\(4\\), \\(9\\), \\(16\\), \\(25\\), \\(36\\), \\(49\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), \\(9\\), \\(16\\), \\(25\\), \\(36\\), \\(49\\). Took every square as having three factors, but \\(16\\) has \\(1\\), \\(2\\), \\(4\\), \\(8\\) and \\(16\\), which is five.",
        "misconceptionId": "G7-ROOT:d12-B"
      },
      {
        "text": "\\(4\\), \\(9\\), \\(25\\), \\(49\\)",
        "correct": true,
        "feedback": "Correct. Only the squares of primes have exactly three factors: \\(2^{2} = 4\\), \\(3^{2} = 9\\), \\(5^{2} = 25\\) and \\(7^{2} = 49\\) (\\(11^{2} = 121\\) is above \\(50\\))."
      },
      {
        "text": "\\(4\\), \\(8\\), \\(9\\), \\(25\\), \\(27\\), \\(49\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), \\(8\\), \\(9\\), \\(25\\), \\(27\\), \\(49\\). Added \\(8 = 2^{3}\\) and \\(27 = 3^{3}\\) as prime powers, but \\(8\\) has the four factors \\(1\\), \\(2\\), \\(4\\) and \\(8\\).",
        "misconceptionId": "G7-PRIME:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORS:d12-A",
        "description": "Chose \\(4\\), \\(9\\), \\(25\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Stopped at \\(25\\) and missed \\(49 = 7 × 7\\), which has the three factors \\(1\\), \\(7\\) and \\(49\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-ROOT:d12-B",
        "description": "Chose \\(4\\), \\(9\\), \\(16\\), \\(25\\), \\(36\\), \\(49\\)",
        "rootCause": "Square and Cube Roots Confused — Took every square as having three factors, but \\(16\\) has \\(1\\), \\(2\\), \\(4\\), \\(8\\) and \\(16\\), which is five.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-PRIME:d12-D",
        "description": "Chose \\(4\\), \\(8\\), \\(9\\), \\(25\\), \\(27\\), \\(49\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Added \\(8 = 2^{3}\\) and \\(27 = 3^{3}\\) as prime powers, but \\(8\\) has the four factors \\(1\\), \\(2\\), \\(4\\) and \\(8\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "A lift at floor \\(−3\\) goes up \\(9\\) floors, then down \\(14\\). Which floor now?",
    "options": [
      {
        "text": "floor \\(2\\)",
        "correct": false,
        "feedback": "Chose floor \\(2\\). Reversed both moves, going down \\(9\\) and up \\(14\\): \\(−3 − 9 + 14 = 2\\).",
        "misconceptionId": "G7-OTHER:d13-A"
      },
      {
        "text": "floor \\(8\\)",
        "correct": false,
        "feedback": "Chose floor \\(8\\). Worked \\(−3 + 9 − 14\\) and kept the size \\(8\\) but dropped its minus sign, placing the lift above ground; \\(6 − 14\\) lands \\(8\\) floors below \\(0\\).",
        "misconceptionId": "G7-SIGNRULE:d13-B"
      },
      {
        "text": "floor \\(−5\\)",
        "correct": false,
        "feedback": "Chose floor \\(−5\\). Started the lift at floor \\(0\\) instead of floor \\(−3\\), so only \\(9 − 14 = −5\\) was worked.",
        "misconceptionId": "G7-INCOMPLETE:d13-C"
      },
      {
        "text": "floor \\(−8\\)",
        "correct": true,
        "feedback": "Correct. \\(−3 + 9 = 6\\), then \\(6 − 14 = −8\\), which is floor \\(−8\\)."
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers integers in a lift context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d13-A",
        "description": "Chose floor \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Reversed both moves, going down \\(9\\) and up \\(14\\): \\(−3 − 9 + 14 = 2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d13-B",
        "description": "Chose floor \\(8\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Worked \\(−3 + 9 − 14\\) and kept the size \\(8\\) but dropped its minus sign, placing the lift above ground; \\(6 − 14\\) lands \\(8\\) floors below \\(0\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-C",
        "description": "Chose floor \\(−5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Started the lift at floor \\(0\\) instead of floor \\(−3\\), so only \\(9 − 14 = −5\\) was worked.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Write \\((3^{2})^{3}\\) as a single power.",
    "options": [
      {
        "text": "\\(3^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{5}\\). Added the indices, \\(2 + 3 = 5\\), as for a product; here \\(3^{2}\\) is itself cubed, so the indices multiply.",
        "misconceptionId": "G7-INDEX:d14-A"
      },
      {
        "text": "\\(9^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(9^{2}\\). Multiplied the base by the outer index, \\(3 × 3 = 9\\), and kept the inner index \\(2\\); the base stays \\(3\\).",
        "misconceptionId": "G7-INDEX:d14-B"
      },
      {
        "text": "\\(3^{6}\\)",
        "correct": true,
        "feedback": "Correct. \\((3^{2})^{3} = 3^{2} × 3^{2} × 3^{2}\\), whose index is \\(2 + 2 + 2 = 6\\), so the result is \\(3^{6}\\)."
      },
      {
        "text": "\\(3^{8}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{8}\\). Raised the inner index to the outer one, \\(2^{3} = 8\\), instead of multiplying the indices, \\(2 × 3 = 6\\).",
        "misconceptionId": "G7-INDEX:d14-D"
      }
    ],
    "backward": "Power of a power, extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d14-A",
        "description": "Chose \\(3^{5}\\)",
        "rootCause": "Power Worked as Base Times Index — Added the indices, \\(2 + 3 = 5\\), as for a product; here \\(3^{2}\\) is itself cubed, so the indices multiply.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d14-B",
        "description": "Chose \\(9^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the outer index, \\(3 × 3 = 9\\), and kept the inner index \\(2\\); the base stays \\(3\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d14-D",
        "description": "Chose \\(3^{8}\\)",
        "rootCause": "Power Worked as Base Times Index — Raised the inner index to the outer one, \\(2^{3} = 8\\), instead of multiplying the indices, \\(2 × 3 = 6\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Write \\(504\\) as a product of prime powers.",
    "options": [
      {
        "text": "\\(2^{3} × 3^{2} × 7\\)",
        "correct": true,
        "feedback": "Correct. \\(504 = 2 × 252 = 2 × 2 × 126 = 2 × 2 × 2 × 63 = 2 × 2 × 2 × 3 × 21 = 2 × 2 × 2 × 3 × 3 × 7\\), so \\(2^{3} × 3^{2} × 7\\)."
      },
      {
        "text": "\\(2^{2} × 3^{3} × 7\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 3^{3} × 7\\). Swapped the indices of \\(2\\) and \\(3\\), but \\(2^{2} × 3^{3} × 7 = 756\\) and not \\(504\\).",
        "misconceptionId": "G7-INDEX:d15-B"
      },
      {
        "text": "\\(2^{3} × 9 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 9 × 7\\). Left \\(9\\) unsplit, but \\(9 = 3 × 3\\) is not prime, so it must be written as \\(3^{2}\\).",
        "misconceptionId": "G7-PRIME:d15-C"
      },
      {
        "text": "\\(2^{3} × 3 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 3 × 7\\). Counted only one \\(3\\) when dividing, but \\(2^{3} × 3 × 7 = 168\\), and \\(504 = 168 × 3\\).",
        "misconceptionId": "G7-PARTIAL:d15-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d15-B",
        "description": "Chose \\(2^{2} × 3^{3} × 7\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped the indices of \\(2\\) and \\(3\\), but \\(2^{2} × 3^{3} × 7 = 756\\) and not \\(504\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-PRIME:d15-C",
        "description": "Chose \\(2^{3} × 9 × 7\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Left \\(9\\) unsplit, but \\(9 = 3 × 3\\) is not prime, so it must be written as \\(3^{2}\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-PARTIAL:d15-D",
        "description": "Chose \\(2^{3} × 3 × 7\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Counted only one \\(3\\) when dividing, but \\(2^{3} × 3 × 7 = 168\\), and \\(504 = 168 × 3\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "True or false, and why: the difference of two natural numbers is always natural.",
    "options": [
      {
        "text": "True, because \\(9 − 4 = 5\\) is natural",
        "correct": false,
        "feedback": "Chose True, because \\(9 − 4 = 5\\) is natural. Tested one example only, with the larger number first. One example cannot show \"always\", and \\(4 − 9 = −5\\) is not natural.",
        "misconceptionId": "G7-COMPARE:d16-A"
      },
      {
        "text": "False, because \\(4 − 9 = −5\\) is not natural",
        "correct": true,
        "feedback": "Correct. One counterexample settles it: \\(4 − 9 = −5\\) is not natural, so the claim is false. Corrected: the difference of two natural numbers is always an integer."
      },
      {
        "text": "True, because natural numbers are never negative",
        "correct": false,
        "feedback": "Chose True, because natural numbers are never negative. Used the fact that each number is positive, but a difference of two positive numbers can be negative: \\(4 − 9 = −5\\).",
        "misconceptionId": "G7-NEGATIVE:d16-C"
      },
      {
        "text": "False, because subtraction is not commutative",
        "correct": false,
        "feedback": "Chose False, because subtraction is not commutative. Gave the right verdict with the wrong reason. Order matters, since \\(9 − 4 = 5\\) but \\(4 − 9 = −5\\), yet the reason is that \\(−5\\) is not natural.",
        "misconceptionId": "G7-OTHER:d16-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers natural numbers as a set.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d16-A",
        "description": "Chose True, because \\(9 − 4 = 5\\) is natural",
        "rootCause": "Values Not Actually Compared — Tested one example only, with the larger number first.",
        "remediation": "One example cannot show \"always\", and \\(4 − 9 = −5\\) is not natural."
      },
      {
        "misconceptionId": "G7-NEGATIVE:d16-C",
        "description": "Chose True, because natural numbers are never negative",
        "rootCause": "Negative Number Error (Temperature) — Used the fact that each number is positive, but a difference of two positive numbers can be negative: \\(4 − 9 = −5\\).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G7-OTHER:d16-D",
        "description": "Chose False, because subtraction is not commutative",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave the right verdict with the wrong reason.",
        "remediation": "Order matters, since \\(9 − 4 = 5\\) but \\(4 − 9 = −5\\), yet the reason is that \\(−5\\) is not natural."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Work out \\(\\sqrt{25 + 144}\\).",
    "options": [
      {
        "text": "\\(169\\)",
        "correct": false,
        "feedback": "Chose \\(169\\). Added \\(25 + 144 = 169\\) and stopped without taking the root. The root of that sum is \\(13\\), since \\(13 × 13 = 169\\).",
        "misconceptionId": "G7-ROOT:d17-A"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Took \\(\\sqrt{25} = 5\\) and \\(\\sqrt{144} = 12\\) separately and added them, \\(5 + 12 = 17\\). The root covers the whole sum, \\(25 + 144 = 169\\), and \\(13 × 13 = 169\\).",
        "misconceptionId": "G7-ROOT:d17-B"
      },
      {
        "text": "\\(149\\)",
        "correct": false,
        "feedback": "Chose \\(149\\). Took \\(\\sqrt{25} = 5\\) and then added \\(144\\), applying the root to the first number only. The bracket puts both numbers inside the root: \\(25 + 144 = 169\\).",
        "misconceptionId": "G7-ROOT:d17-C"
      },
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. \\(25 + 144 = 169\\) and \\(13 × 13 = 169\\), so \\(\\sqrt{169} = 13\\)."
      }
    ],
    "backward": "No Stage 7 source covers roots and powers, extended here beyond Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:d17-A",
        "description": "Chose \\(169\\)",
        "rootCause": "Square and Cube Roots Confused — Added \\(25 + 144 = 169\\) and stopped without taking the root.",
        "remediation": "The root of that sum is \\(13\\), since \\(13 × 13 = 169\\)."
      },
      {
        "misconceptionId": "G7-ROOT:d17-B",
        "description": "Chose \\(17\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(\\sqrt{25} = 5\\) and \\(\\sqrt{144} = 12\\) separately and added them, \\(5 + 12 = 17\\).",
        "remediation": "The root covers the whole sum, \\(25 + 144 = 169\\), and \\(13 × 13 = 169\\)."
      },
      {
        "misconceptionId": "G7-ROOT:d17-C",
        "description": "Chose \\(149\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(\\sqrt{25} = 5\\) and then added \\(144\\), applying the root to the first number only.",
        "remediation": "The bracket puts both numbers inside the root: \\(25 + 144 = 169\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The HCF of \\(18\\) and another number is \\(6\\). Which could it be?",
    "options": [
      {
        "text": "\\(126\\)",
        "correct": false,
        "feedback": "Chose \\(126\\). Picked a multiple of \\(18\\), \\(18 × 7 = 126\\), but then \\(18\\) divides both numbers, so their HCF is \\(18\\), not \\(6\\).",
        "misconceptionId": "G7-HCFLCM:d18-A"
      },
      {
        "text": "\\(114\\)",
        "correct": true,
        "feedback": "Correct. \\(114 = 6 × 19\\) and \\(18 = 6 × 3\\), and \\(19\\) and \\(3\\) share no factor, so the HCF of \\(18\\) and \\(114\\) is \\(6\\)."
      },
      {
        "text": "\\(112\\)",
        "correct": false,
        "feedback": "Chose \\(112\\). Checked only that \\(2\\) divides it, but \\(3\\) does not divide \\(112\\), so the HCF of \\(18\\) and \\(112\\) is \\(2\\), not \\(6\\).",
        "misconceptionId": "G7-HCFLCM:d18-C"
      },
      {
        "text": "\\(105\\)",
        "correct": false,
        "feedback": "Chose \\(105\\). Checked only that \\(3\\) divides it, but \\(105\\) is odd, so the HCF of \\(18\\) and \\(105\\) is \\(3\\), not \\(6\\).",
        "misconceptionId": "G7-HCFLCM:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:d18-A",
        "description": "Chose \\(126\\)",
        "rootCause": "HCF and LCM Confused — Picked a multiple of \\(18\\), \\(18 × 7 = 126\\), but then \\(18\\) divides both numbers, so their HCF is \\(18\\), not \\(6\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:d18-C",
        "description": "Chose \\(112\\)",
        "rootCause": "HCF and LCM Confused — Checked only that \\(2\\) divides it, but \\(3\\) does not divide \\(112\\), so the HCF of \\(18\\) and \\(112\\) is \\(2\\), not \\(6\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:d18-D",
        "description": "Chose \\(105\\)",
        "rootCause": "HCF and LCM Confused — Checked only that \\(3\\) divides it, but \\(105\\) is odd, so the HCF of \\(18\\) and \\(105\\) is \\(3\\), not \\(6\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Work out \\(−45 − (−17) − 30\\).",
    "options": [
      {
        "text": "\\(−58\\)",
        "correct": true,
        "feedback": "Correct. Taking away \\(−17\\) adds \\(17\\): \\(−45 + 17 = −28\\), then \\(−28 − 30 = −58\\)."
      },
      {
        "text": "\\(−92\\)",
        "correct": false,
        "feedback": "Chose \\(−92\\). Subtracted \\(17\\) as \\(−45 − 17 − 30 = −92\\), reading − \\((−17)\\) as a plain − \\(17\\), so the bracketed minus did not turn it into a plus.",
        "misconceptionId": "G7-OPORDER:d19-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Added the \\(30\\) instead of taking it away, \\(−45 + 17 + 30 = 2\\), ignoring the minus sign in front of the \\(30\\).",
        "misconceptionId": "G7-SIGNRULE:d19-C"
      },
      {
        "text": "\\(−57\\)",
        "correct": false,
        "feedback": "Chose \\(−57\\). Counted \\(−28\\) itself as the first of the \\(30\\) steps left, so moved only \\(29\\) steps: \\(−45 + 17 − 29 = −57\\).",
        "misconceptionId": "G7-ORIGIN:d19-D"
      }
    ],
    "backward": "Adding and subtracting integers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:d19-B",
        "description": "Chose \\(−92\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Subtracted \\(17\\) as \\(−45 − 17 − 30 = −92\\), reading − \\((−17)\\) as a plain − \\(17\\), so the bracketed minus did not turn it into a plus.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d19-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added the \\(30\\) instead of taking it away, \\(−45 + 17 + 30 = 2\\), ignoring the minus sign in front of the \\(30\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-ORIGIN:d19-D",
        "description": "Chose \\(−57\\)",
        "rootCause": "Count Through the Origin Miscounted — Counted \\(−28\\) itself as the first of the \\(30\\) steps left, so moved only \\(29\\) steps: \\(−45 + 17 − 29 = −57\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Which power has the greatest value?",
    "options": [
      {
        "text": "\\(6^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(6^{3}\\). Multiplied each base by its index and took the largest, \\(6 × 3 = 18\\); but \\(6^{3} = 216\\) is less than \\(4^{4} = 256\\).",
        "misconceptionId": "G7-INDEX:d20-A"
      },
      {
        "text": "\\(7^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(7^{2}\\). Compared the bases and took the largest, \\(7\\); but \\(7^{2} = 49\\) is the smallest of the four.",
        "misconceptionId": "G7-COMPARE:d20-B"
      },
      {
        "text": "\\(4^{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(3^{5} = 243\\), \\(4^{4} = 256\\), \\(6^{3} = 216\\) and \\(7^{2} = 49\\), so \\(4^{4}\\) is the greatest."
      },
      {
        "text": "\\(3^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{5}\\). Compared the indices and took the largest, \\(5\\); but \\(3^{5} = 243\\) is less than \\(4^{4} = 256\\).",
        "misconceptionId": "G7-INDEX:d20-D"
      }
    ],
    "backward": "Positive indices, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d20-A",
        "description": "Chose \\(6^{3}\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied each base by its index and took the largest, \\(6 × 3 = 18\\); but \\(6^{3} = 216\\) is less than \\(4^{4} = 256\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-COMPARE:d20-B",
        "description": "Chose \\(7^{2}\\)",
        "rootCause": "Values Not Actually Compared — Compared the bases and took the largest, \\(7\\); but \\(7^{2} = 49\\) is the smallest of the four.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-INDEX:d20-D",
        "description": "Chose \\(3^{5}\\)",
        "rootCause": "Power Worked as Base Times Index — Compared the indices and took the largest, \\(5\\); but \\(3^{5} = 243\\) is less than \\(4^{4} = 256\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Find the highest common factor (HCF) of \\(60\\) and \\(72\\).",
    "options": [
      {
        "text": "HCF = \\(360\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(360\\). Found the lowest common multiple instead: \\(60 × 6 = 360\\) and \\(72 × 5 = 360\\), but a common factor cannot be bigger than \\(60\\).",
        "misconceptionId": "G7-HCFLCM:d21-A"
      },
      {
        "text": "HCF = \\(6\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(6\\). Used each shared prime once, \\(2 × 3 = 6\\), and ignored the indices, but both numbers contain \\(2^{2}\\), so the HCF is \\(2^{2} × 3 = 12\\).",
        "misconceptionId": "G7-HCFLCM:d21-B"
      },
      {
        "text": "HCF = \\(24\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(24\\). Took the higher power of \\(2\\), so \\(2^{3} × 3 = 24\\), but the HCF takes the lower power, and \\(60 = 2^{2} × 3 × 5\\) has only \\(2^{2}\\).",
        "misconceptionId": "G7-HCFLCM:d21-C"
      },
      {
        "text": "HCF = \\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(60 = 2^{2} × 3 × 5\\) and \\(72 = 2^{3} × 3^{2}\\). The lowest power of each shared prime gives \\(2^{2} × 3 = 12\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:d21-A",
        "description": "Chose HCF = \\(360\\)",
        "rootCause": "HCF and LCM Confused — Found the lowest common multiple instead: \\(60 × 6 = 360\\) and \\(72 × 5 = 360\\), but a common factor cannot be bigger than \\(60\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:d21-B",
        "description": "Chose HCF = \\(6\\)",
        "rootCause": "HCF and LCM Confused — Used each shared prime once, \\(2 × 3 = 6\\), and ignored the indices, but both numbers contain \\(2^{2}\\), so the HCF is \\(2^{2} × 3 = 12\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:d21-C",
        "description": "Chose HCF = \\(24\\)",
        "rootCause": "HCF and LCM Confused — Took the higher power of \\(2\\), so \\(2^{3} × 3 = 24\\), but the HCF takes the lower power, and \\(60 = 2^{2} × 3 × 5\\) has only \\(2^{2}\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Work out \\((9 − 4)^{2} × 5 + 7\\).",
    "options": [
      {
        "text": "\\(125\\)",
        "correct": false,
        "feedback": "Chose \\(125\\). Worked out \\((9 − 4)^{2} × 5 = 25 × 5 = 125\\) and stopped, leaving out the + \\(7\\). Adding it gives \\(125 + 7 = 132\\).",
        "misconceptionId": "G7-INCOMPLETE:d22-A"
      },
      {
        "text": "\\(300\\)",
        "correct": false,
        "feedback": "Chose \\(300\\). Added \\(5 + 7 = 12\\) before multiplying, giving \\(25 × 12 = 300\\). The multiplication comes before the addition: \\(25 × 5 = 125\\), then \\(125 + 7 = 132\\).",
        "misconceptionId": "G7-OPORDER:d22-B"
      },
      {
        "text": "\\(132\\)",
        "correct": true,
        "feedback": "Correct. \\(9 − 4 = 5\\), then \\(5^{2} = 25\\), then \\(25 × 5 = 125\\), and last \\(125 + 7 = 132\\)."
      },
      {
        "text": "\\(−64\\)",
        "correct": false,
        "feedback": "Chose \\(−64\\). Ignored the bracket, so the power acted on the \\(4\\) alone: \\(9 − 16 × 5 + 7 = 9 − 80 + 7 = −64\\). The bracket \\(9 − 4 = 5\\) comes first, then \\(5^{2} = 25\\).",
        "misconceptionId": "G7-INDEX:d22-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers brackets, powers or the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d22-A",
        "description": "Chose \\(125\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out \\((9 − 4)^{2} × 5 = 25 × 5 = 125\\) and stopped, leaving out the + \\(7\\).",
        "remediation": "Adding it gives \\(125 + 7 = 132\\)."
      },
      {
        "misconceptionId": "G7-OPORDER:d22-B",
        "description": "Chose \\(300\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Added \\(5 + 7 = 12\\) before multiplying, giving \\(25 × 12 = 300\\).",
        "remediation": "The multiplication comes before the addition: \\(25 × 5 = 125\\), then \\(125 + 7 = 132\\)."
      },
      {
        "misconceptionId": "G7-INDEX:d22-D",
        "description": "Chose \\(−64\\)",
        "rootCause": "Power Worked as Base Times Index — Ignored the bracket, so the power acted on the \\(4\\) alone: \\(9 − 16 × 5 + 7 = 9 − 80 + 7 = −64\\).",
        "remediation": "The bracket \\(9 − 4 = 5\\) comes first, then \\(5^{2} = 25\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Which has the greatest value?",
    "options": [
      {
        "text": "\\(\\sqrt{400}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{400} = 20\\) because \\(20 × 20 = 400\\), and the others are \\(\\sqrt[3]{729} = 9\\), \\(2^{4} = 16\\) and \\(−5^{2} = −25\\)."
      },
      {
        "text": "\\(\\sqrt[3]{729}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{729}\\). Divided \\(729 ÷ 3 = 243\\), thirding the number instead of taking its cube root, so it looked far the largest. The cube root is \\(9\\), since \\(9 × 9 × 9 = 729\\).",
        "misconceptionId": "G7-ROOT:d23-B"
      },
      {
        "text": "\\(2^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{4}\\). Wrote \\(2\\) and \\(4\\) together as \\(24\\), so it looked larger than \\(20\\). But \\(2^{4} = 2 × 2 × 2 × 2 = 16\\).",
        "misconceptionId": "G7-COMPARE:d23-C"
      },
      {
        "text": "\\(−5^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−5^{2}\\). Dropped the minus sign and squared \\(5\\) to get \\(25\\), so it looked the largest. But \\(−5^{2}\\) is minus \\(5 × 5\\), which is \\(−25\\), the smallest of the four.",
        "misconceptionId": "G7-SIGNRULE:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers roots and powers, extended here beyond Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:d23-B",
        "description": "Chose \\(\\sqrt[3]{729}\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(729 ÷ 3 = 243\\), thirding the number instead of taking its cube root, so it looked far the largest.",
        "remediation": "The cube root is \\(9\\), since \\(9 × 9 × 9 = 729\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d23-C",
        "description": "Chose \\(2^{4}\\)",
        "rootCause": "Values Not Actually Compared — Wrote \\(2\\) and \\(4\\) together as \\(24\\), so it looked larger than \\(20\\).",
        "remediation": "But \\(2^{4} = 2 × 2 × 2 × 2 = 16\\)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d23-D",
        "description": "Chose \\(−5^{2}\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Dropped the minus sign and squared \\(5\\) to get \\(25\\), so it looked the largest.",
        "remediation": "But \\(−5^{2}\\) is minus \\(5 × 5\\), which is \\(−25\\), the smallest of the four."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The LCM of two numbers is always their product: which pair disproves it?",
    "options": [
      {
        "text": "\\(4\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(9\\). Judged that they share a factor because \\(4 = 2^{2}\\) and \\(9 = 3^{2}\\) are both squares, but they share only \\(1\\), so the LCM is \\(36 = 4 × 9\\) and the pair agrees.",
        "misconceptionId": "G7-HCFLCM:d24-A"
      },
      {
        "text": "\\(6\\) and \\(10\\)",
        "correct": true,
        "feedback": "Correct. The LCM of \\(6\\) and \\(10\\) is \\(30\\), but \\(6 × 10 = 60\\), so the product is not always the LCM."
      },
      {
        "text": "\\(5\\) and \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(7\\). Took the larger number \\(7\\) as the LCM, which differs from \\(5 × 7 = 35\\), but the LCM of \\(5\\) and \\(7\\) is \\(35\\), so the pair agrees.",
        "misconceptionId": "G7-HCFLCM:d24-C"
      },
      {
        "text": "\\(3\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) and \\(8\\). Listed the multiples of \\(3\\) and of \\(8\\) and found the first shared one, \\(24\\), which equals \\(3 × 8\\), so the pair agrees with the claim.",
        "misconceptionId": "G7-COUNTEREX:d24-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:d24-A",
        "description": "Chose \\(4\\) and \\(9\\)",
        "rootCause": "HCF and LCM Confused — Judged that they share a factor because \\(4 = 2^{2}\\) and \\(9 = 3^{2}\\) are both squares, but they share only \\(1\\), so the LCM is \\(36 = 4 × 9\\) and the pair agrees.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:d24-C",
        "description": "Chose \\(5\\) and \\(7\\)",
        "rootCause": "HCF and LCM Confused — Took the larger number \\(7\\) as the LCM, which differs from \\(5 × 7 = 35\\), but the LCM of \\(5\\) and \\(7\\) is \\(35\\), so the pair agrees.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-COUNTEREX:d24-D",
        "description": "Chose \\(3\\) and \\(8\\)",
        "rootCause": "Claim Accepted Without Checking It — Listed the multiples of \\(3\\) and of \\(8\\) and found the first shared one, \\(24\\), which equals \\(3 × 8\\), so the pair agrees with the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "\\(−26 + 38 − (−49)\\) = ☐",
    "options": [
      {
        "text": "\\(−61\\)",
        "correct": false,
        "feedback": "Chose \\(−61\\). Added \\(12 + 49 = 61\\) correctly, then gave the total the minus sign of the first number, \\(−26\\), though \\(38\\) and \\(49\\) outweigh it.",
        "misconceptionId": "G7-SIGNRULE:r1-A"
      },
      {
        "text": "\\(61\\)",
        "correct": true,
        "feedback": "Correct. \\(−26 + 38 = 12\\), and taking away \\(−49\\) adds \\(49\\), so \\(12 + 49 = 61\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Worked \\(−26 + 38 = 12\\) and stopped there, leaving the last part, − \\((−49)\\), unused.",
        "misconceptionId": "G7-MULTISTEP:r1-C"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Counted \\(12\\) itself as the first of the \\(49\\) steps right, so moved only \\(48\\) steps: \\(12 + 48 = 60\\).",
        "misconceptionId": "G7-ORIGIN:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding and subtracting three integers with a double minus.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:r1-A",
        "description": "Chose \\(−61\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Added \\(12 + 49 = 61\\) correctly, then gave the total the minus sign of the first number, \\(−26\\), though \\(38\\) and \\(49\\) outweigh it.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-MULTISTEP:r1-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Worked \\(−26 + 38 = 12\\) and stopped there, leaving the last part, − \\((−49)\\), unused.",
        "remediation": "List what each step finds, and check the last line answers the question: the change, the share, or the amount left."
      },
      {
        "misconceptionId": "G7-ORIGIN:r1-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Count Through the Origin Miscounted — Counted \\(12\\) itself as the first of the \\(49\\) steps right, so moved only \\(48\\) steps: \\(12 + 48 = 60\\).",
        "remediation": "Count the steps, not the marks: the first step lands one mark past the start, and the mark at 0 counts like any other."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Which is greatest: \\(9^{2}\\); \\(3^{5}\\); \\(5^{4}\\); \\(7^{3}\\)?",
    "options": [
      {
        "text": "the first power",
        "correct": false,
        "feedback": "Chose the first power. Added each base to its index, \\(9 + 2 = 11\\) being the largest sum, and picked \\(9^{2}\\); but \\(9^{2} = 81\\) is the smallest of the four.",
        "misconceptionId": "G7-INDEX:r2-A"
      },
      {
        "text": "the second power",
        "correct": false,
        "feedback": "Chose the second power. Compared the indices and took the largest, \\(5\\), so picked \\(3^{5}\\); but \\(3^{5} = 243\\) is less than \\(5^{4} = 625\\).",
        "misconceptionId": "G7-INDEX:r2-B"
      },
      {
        "text": "the fourth power",
        "correct": false,
        "feedback": "Chose the fourth power. Swapped the base and the index in each power, so \\(7^{3}\\) became \\(3^{7}\\), the largest of the four swapped numbers; but \\(7^{3} = 343\\) is less than \\(5^{4} = 625\\).",
        "misconceptionId": "G7-INDEX:r2-C"
      },
      {
        "text": "the third power",
        "correct": true,
        "feedback": "Correct. \\(9^{2} = 81\\), \\(3^{5} = 243\\), \\(5^{4} = 625\\) and \\(7^{3} = 343\\), so \\(5^{4}\\), the third power, is the greatest."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing powers by value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:r2-A",
        "description": "Chose the first power",
        "rootCause": "Power Worked as Base Times Index — Added each base to its index, \\(9 + 2 = 11\\) being the largest sum, and picked \\(9^{2}\\); but \\(9^{2} = 81\\) is the smallest of the four.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:r2-B",
        "description": "Chose the second power",
        "rootCause": "Power Worked as Base Times Index — Compared the indices and took the largest, \\(5\\), so picked \\(3^{5}\\); but \\(3^{5} = 243\\) is less than \\(5^{4} = 625\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:r2-C",
        "description": "Chose the fourth power",
        "rootCause": "Power Worked as Base Times Index — Swapped the base and the index in each power, so \\(7^{3}\\) became \\(3^{7}\\), the largest of the four swapped numbers; but \\(7^{3} = 343\\) is less than \\(5^{4} = 625\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "What is the largest number that divides both \\(54\\) and \\(90\\)?",
    "options": [
      {
        "text": "HCF = \\(270\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(270\\). Gave the lowest common multiple, \\(2 × 3^{3} × 5 = 270\\), which is a multiple of both numbers \\((270 = 54 × 5 = 90 × 3)\\), but the HCF is a factor of both and is at most \\(54\\).",
        "misconceptionId": "G7-HCFLCM:r3-A"
      },
      {
        "text": "HCF = \\(12\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(12\\). Read \\(3^{2}\\) as \\(3 × 2 = 6\\) and multiplied by the shared \\(2\\), so \\(2 × 6 = 12\\), but \\(3^{2} = 3 × 3 = 9\\) and the HCF is \\(2 × 9 = 18\\).",
        "misconceptionId": "G7-HCFLCM:r3-B"
      },
      {
        "text": "HCF = \\(18\\)",
        "correct": true,
        "feedback": "Correct. \\(54 = 2 × 3^{3}\\) and \\(90 = 2 × 3^{2} × 5\\). The lowest power of each shared prime gives \\(2 × 3^{2} = 18\\)."
      },
      {
        "text": "HCF = \\(36\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(36\\). Subtracted the two numbers: \\(90 − 54 = 36\\), but \\(36\\) does not divide \\(54\\) (\\(36 × 1 = 36\\), \\(36 × 2 = 72\\)).",
        "misconceptionId": "G7-HCFLCM:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an HCF from prime factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:r3-A",
        "description": "Chose HCF = \\(270\\)",
        "rootCause": "HCF and LCM Confused — Gave the lowest common multiple, \\(2 × 3^{3} × 5 = 270\\), which is a multiple of both numbers \\((270 = 54 × 5 = 90 × 3)\\), but the HCF is a factor of both and is at most \\(54\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:r3-B",
        "description": "Chose HCF = \\(12\\)",
        "rootCause": "HCF and LCM Confused — Read \\(3^{2}\\) as \\(3 × 2 = 6\\) and multiplied by the shared \\(2\\), so \\(2 × 6 = 12\\), but \\(3^{2} = 3 × 3 = 9\\) and the HCF is \\(2 × 9 = 18\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:r3-D",
        "description": "Chose HCF = \\(36\\)",
        "rootCause": "HCF and LCM Confused — Subtracted the two numbers: \\(90 − 54 = 36\\), but \\(36\\) does not divide \\(54\\) (\\(36 × 1 = 36\\), \\(36 × 2 = 72\\)).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Find the value of \\((15 − 6) × 4^{2} + 3\\).",
    "options": [
      {
        "text": "\\(147\\)",
        "correct": true,
        "feedback": "Correct. \\(15 − 6 = 9\\), then \\(4^{2} = 16\\), then \\(9 × 16 = 144\\), and last \\(144 + 3 = 147\\)."
      },
      {
        "text": "\\(75\\)",
        "correct": false,
        "feedback": "Chose \\(75\\). Read \\(4^{2}\\) as \\(4 × 2 = 8\\) instead of \\(4 × 4 = 16\\), so \\(9 × 8 + 3 = 75\\). With \\(4^{2} = 16\\), the value is \\(9 × 16 + 3 = 147\\).",
        "misconceptionId": "G7-WRONGOP:r4-B"
      },
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). Read \\(4^{2}\\) as \\(4 + 2 = 6\\) instead of \\(4 × 4 = 16\\), so \\(9 × 6 + 3 = 57\\). With \\(4^{2} = 16\\), the value is \\(9 × 16 + 3 = 147\\).",
        "misconceptionId": "G7-WRONGOP:r4-C"
      },
      {
        "text": "\\(171\\)",
        "correct": false,
        "feedback": "Chose \\(171\\). Added \\(16 + 3 = 19\\) before multiplying, giving \\(9 × 19 = 171\\). The multiplication comes first: \\(9 × 16 = 144\\), then \\(144 + 3 = 147\\).",
        "misconceptionId": "G7-OPORDER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for evaluating an expression with a bracket, a power, a product and a sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r4-B",
        "description": "Chose \\(75\\)",
        "rootCause": "Wrong Operation Substituted — Read \\(4^{2}\\) as \\(4 × 2 = 8\\) instead of \\(4 × 4 = 16\\), so \\(9 × 8 + 3 = 75\\).",
        "remediation": "With \\(4^{2} = 16\\), the value is \\(9 × 16 + 3 = 147\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r4-C",
        "description": "Chose \\(57\\)",
        "rootCause": "Wrong Operation Substituted — Read \\(4^{2}\\) as \\(4 + 2 = 6\\) instead of \\(4 × 4 = 16\\), so \\(9 × 6 + 3 = 57\\).",
        "remediation": "With \\(4^{2} = 16\\), the value is \\(9 × 16 + 3 = 147\\)."
      },
      {
        "misconceptionId": "G7-OPORDER:r4-D",
        "description": "Chose \\(171\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Added \\(16 + 3 = 19\\) before multiplying, giving \\(9 × 19 = 171\\).",
        "remediation": "The multiplication comes first: \\(9 × 16 = 144\\), then \\(144 + 3 = 147\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Which of these is the largest?",
    "options": [
      {
        "text": "\\(\\sqrt[3]{512}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{512}\\). Took half of \\(512\\), which is \\(256\\), in place of the cube root, so it looked the largest. The cube root is \\(8\\), since \\(8 × 8 × 8 = 512\\).",
        "misconceptionId": "G7-ROOT:r5-A"
      },
      {
        "text": "\\(\\sqrt{361}\\)",
        "correct": true,
        "feedback": "Correct. \\(19 × 19 = 361\\), so \\(\\sqrt{361} = 19\\); the others are \\(\\sqrt[3]{512} = 8\\), \\(\\sqrt{144 + 81} = \\sqrt{225} = 15\\) and \\(\\sqrt{144} = 12\\)."
      },
      {
        "text": "\\(\\sqrt{144 + 81}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{144 + 81}\\). Rooted each term and added, \\(12 + 9 = 21\\), so it looked the largest. The sum comes first: \\(144 + 81 = 225\\), and \\(\\sqrt{225} = 15\\).",
        "misconceptionId": "G7-PARTIAL:r5-C"
      },
      {
        "text": "\\(\\sqrt{144}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{144}\\). Gave the \\(144\\) under the root as the value, so it looked the largest. The root is \\(12\\), since \\(12 × 12 = 144\\).",
        "misconceptionId": "G7-ROOT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing roots and powers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:r5-A",
        "description": "Chose \\(\\sqrt[3]{512}\\)",
        "rootCause": "Square and Cube Roots Confused — Took half of \\(512\\), which is \\(256\\), in place of the cube root, so it looked the largest.",
        "remediation": "The cube root is \\(8\\), since \\(8 × 8 × 8 = 512\\)."
      },
      {
        "misconceptionId": "G7-PARTIAL:r5-C",
        "description": "Chose \\(\\sqrt{144 + 81}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Rooted each term and added, \\(12 + 9 = 21\\), so it looked the largest.",
        "remediation": "The sum comes first: \\(144 + 81 = 225\\), and \\(\\sqrt{225} = 15\\)."
      },
      {
        "misconceptionId": "G7-ROOT:r5-D",
        "description": "Chose \\(\\sqrt{144}\\)",
        "rootCause": "Square and Cube Roots Confused — Gave the \\(144\\) under the root as the value, so it looked the largest.",
        "remediation": "The root is \\(12\\), since \\(12 × 12 = 144\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Someone says every HCF is below both numbers. Which pair proves them wrong?",
    "options": [
      {
        "text": "\\(6\\) and \\(12\\)",
        "correct": true,
        "feedback": "Correct. The HCF of \\(6\\) and \\(12\\) is \\(6\\), which is not below \\(6\\), so the claim fails for this pair."
      },
      {
        "text": "\\(14\\) and \\(21\\)",
        "correct": false,
        "feedback": "Chose \\(14\\) and \\(21\\). Gave the LCM \\(42\\) as the HCF, which is above both, but the HCF of \\(14\\) and \\(21\\) is \\(7\\), below both.",
        "misconceptionId": "G7-HCFLCM:r6-B"
      },
      {
        "text": "\\(8\\) and \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) and \\(12\\). Gave the smaller number \\(8\\) back as the HCF, but the HCF of \\(8\\) and \\(12\\) is \\(4\\), below both.",
        "misconceptionId": "G7-HCFLCM:r6-C"
      },
      {
        "text": "\\(9\\) and \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) and \\(10\\). Gave the product \\(90\\) as the HCF, which is above both, but the HCF of \\(9\\) and \\(10\\) is \\(1\\), below both.",
        "misconceptionId": "G7-HCFLCM:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a pair that breaks a claim about LCMs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:r6-B",
        "description": "Chose \\(14\\) and \\(21\\)",
        "rootCause": "HCF and LCM Confused — Gave the LCM \\(42\\) as the HCF, which is above both, but the HCF of \\(14\\) and \\(21\\) is \\(7\\), below both.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:r6-C",
        "description": "Chose \\(8\\) and \\(12\\)",
        "rootCause": "HCF and LCM Confused — Gave the smaller number \\(8\\) back as the HCF, but the HCF of \\(8\\) and \\(12\\) is \\(4\\), below both.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:r6-D",
        "description": "Chose \\(9\\) and \\(10\\)",
        "rootCause": "HCF and LCM Confused — Gave the product \\(90\\) as the HCF, which is above both, but the HCF of \\(9\\) and \\(10\\) is \\(1\\), below both.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Rounding each factor to the nearest ten, estimate \\((−38) × 21\\).",
    "options": [
      {
        "text": "about \\(800\\)",
        "correct": false,
        "feedback": "Chose about \\(800\\). Multiplied \\(40 × 20 = 800\\) after rounding both numbers, but left off the minus sign, although one of the factors is a minus number.",
        "misconceptionId": "G7-SIGNRULE:r7-A"
      },
      {
        "text": "about \\(−20\\)",
        "correct": false,
        "feedback": "Chose about \\(−20\\). Added the rounded numbers, \\(−40 + 20 = −20\\), instead of multiplying them.",
        "misconceptionId": "G7-OPSWAP:r7-B"
      },
      {
        "text": "about \\(−840\\)",
        "correct": false,
        "feedback": "Chose about \\(−840\\). Rounded only \\(−38\\) to \\(−40\\) and multiplied by the unrounded \\(21\\): \\((−40) × 21 = −840\\).",
        "misconceptionId": "G7-ROUND:r7-C"
      },
      {
        "text": "about \\(−800\\)",
        "correct": true,
        "feedback": "Correct. \\(−38\\) rounds to \\(−40\\) and \\(21\\) rounds to \\(20\\), and \\((−40) × 20 = −800\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating a product by rounding each factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:r7-A",
        "description": "Chose about \\(800\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied \\(40 × 20 = 800\\) after rounding both numbers, but left off the minus sign, although one of the factors is a minus number.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-OPSWAP:r7-B",
        "description": "Chose about \\(−20\\)",
        "rootCause": "Wrong Operation Substituted — Added the rounded numbers, \\(−40 + 20 = −20\\), instead of multiplying them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-ROUND:r7-C",
        "description": "Chose about \\(−840\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded only \\(−38\\) to \\(−40\\) and multiplied by the unrounded \\(21\\): \\((−40) × 21 = −840\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "How many 3s multiplied together make \\(729\\)?",
    "options": [
      {
        "text": "\\(5\\) threes",
        "correct": false,
        "feedback": "Chose \\(5\\) threes. Stopped at \\(3 × 3 × 3 × 3 × 3 = 243\\) and did not multiply by the sixth \\(3\\), which gives \\(729\\).",
        "misconceptionId": "G7-MULTISTEP:r8-A"
      },
      {
        "text": "\\(9\\) threes",
        "correct": false,
        "feedback": "Chose \\(9\\) threes. Found that \\(9 × 9 × 9 = 729\\) and gave the number \\(9\\) as the count, but \\(9\\) is a factor in that product, not the number of 3s.",
        "misconceptionId": "G7-WRONGQ:r8-B"
      },
      {
        "text": "\\(6\\) threes",
        "correct": true,
        "feedback": "Correct. Multiply by \\(3\\) until the product reaches \\(729\\): \\(3\\), \\(9\\), \\(27\\), \\(81\\), \\(243\\), \\(729\\) uses six 3s, so \\(3^{6} = 729\\)."
      },
      {
        "text": "\\(243\\) threes",
        "correct": false,
        "feedback": "Chose \\(243\\) threes. Divided \\(729\\) by \\(3\\) once, \\(729 ÷ 3 = 243\\), and read the quotient as the count; one division removes a single \\(3\\) and does not count them.",
        "misconceptionId": "G7-REMAINDER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing exponent.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTISTEP:r8-A",
        "description": "Chose \\(5\\) threes",
        "rootCause": "Multi-Step Problem Stopped Early — Stopped at \\(3 × 3 × 3 × 3 × 3 = 243\\) and did not multiply by the sixth \\(3\\), which gives \\(729\\).",
        "remediation": "List what each step finds, and check the last line answers the question: the change, the share, or the amount left."
      },
      {
        "misconceptionId": "G7-WRONGQ:r8-B",
        "description": "Chose \\(9\\) threes",
        "rootCause": "Wrong Value Reported — Found that \\(9 × 9 × 9 = 729\\) and gave the number \\(9\\) as the count, but \\(9\\) is a factor in that product, not the number of 3s.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-REMAINDER:r8-D",
        "description": "Chose \\(243\\) threes",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Divided \\(729\\) by \\(3\\) once, \\(729 ÷ 3 = 243\\), and read the quotient as the count; one division removes a single \\(3\\) and does not count them.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "What is the smallest number that both \\(12\\) and \\(18\\) divide into exactly?",
    "options": [
      {
        "text": "LCM = \\(30\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(30\\). Added the two numbers: \\(12 + 18 = 30\\), but \\(30\\) is not a multiple of \\(12\\) (\\(12 × 2 = 24\\), \\(12 × 3 = 36\\)).",
        "misconceptionId": "G7-MULTIPLES:r9-A"
      },
      {
        "text": "LCM = \\(18\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(18\\). Handed back the larger number, but \\(18\\) is not a multiple of \\(12\\) (\\(12 × 1 = 12\\), \\(12 × 2 = 24\\)).",
        "misconceptionId": "G7-MULTIPLES:r9-B"
      },
      {
        "text": "LCM = \\(108\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(108\\). Divided the product by the shared prime \\(2\\): \\(12 × 18 = 216\\) and \\(216 ÷ 2 = 108\\), but \\(12\\) and \\(18\\) share \\(6\\), so the product must be divided by \\(6\\).",
        "misconceptionId": "G7-PRIME:r9-C"
      },
      {
        "text": "LCM = \\(36\\)",
        "correct": true,
        "feedback": "Correct. \\(12 = 2^{2} × 3\\) and \\(18 = 2 × 3^{2}\\), so the highest powers give \\(2^{2} × 3^{2} = 36\\) (\\(12 × 3 = 36\\) and \\(18 × 2 = 36\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the lowest common multiple of two numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTIPLES:r9-A",
        "description": "Chose LCM = \\(30\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the two numbers: \\(12 + 18 = 30\\), but \\(30\\) is not a multiple of \\(12\\) (\\(12 × 2 = 24\\), \\(12 × 3 = 36\\)).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-MULTIPLES:r9-B",
        "description": "Chose LCM = \\(18\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Handed back the larger number, but \\(18\\) is not a multiple of \\(12\\) (\\(12 × 1 = 12\\), \\(12 × 2 = 24\\)).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-PRIME:r9-C",
        "description": "Chose LCM = \\(108\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Divided the product by the shared prime \\(2\\): \\(12 × 18 = 216\\) and \\(216 ÷ 2 = 108\\), but \\(12\\) and \\(18\\) share \\(6\\), so the product must be divided by \\(6\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which is larger, \\(5 − 2^{2}\\) or \\((5 − 2)^{2}\\), and by how much?",
    "options": [
      {
        "text": "\\((5 − 2)^{2}\\), by \\(20\\)",
        "correct": false,
        "feedback": "Chose \\((5 − 2)^{2}\\), by \\(20\\). Squared each number in the bracket separately, \\(5^{2} − 2^{2} = 25 − 4 = 21\\), instead of working out \\(5 − 2 = 3\\) first. Then \\(21 − 1 = 20\\), but the real value is \\(3^{2} = 9\\) and the margin is \\(9 − 1 = 8\\).",
        "misconceptionId": "G7-ROOT:r10-A"
      },
      {
        "text": "They are equal",
        "correct": false,
        "feedback": "Chose They are equal. Read \\(5 − 2^{2}\\) as \\((5 − 2)^{2}\\), so both expressions became \\(3^{2} = 9\\). In fact \\(5 − 2^{2} = 5 − 4 = 1\\).",
        "misconceptionId": "G7-ORDER:r10-B"
      },
      {
        "text": "\\((5 − 2)^{2}\\), by \\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(5 − 2^{2} = 5 − 4 = 1\\) and \\((5 − 2)^{2} = 3^{2} = 9\\), so the second is larger by \\(9 − 1 = 8\\)."
      },
      {
        "text": "\\(5 − 2^{2}\\), by \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(5 − 2^{2}\\), by \\(8\\). Subtracted the values in the wrong order, \\(1 − 9 = −8\\), and read it as the first expression being larger. The larger value is \\(9\\), from \\((5 − 2)^{2}\\), and \\(9 − 1 = 8\\).",
        "misconceptionId": "G7-DIGITORDER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two expressions that differ by a bracket.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:r10-A",
        "description": "Chose \\((5 − 2)^{2}\\), by \\(20\\)",
        "rootCause": "Square and Cube Roots Confused — Squared each number in the bracket separately, \\(5^{2} − 2^{2} = 25 − 4 = 21\\), instead of working out \\(5 − 2 = 3\\) first.",
        "remediation": "Then \\(21 − 1 = 20\\), but the real value is \\(3^{2} = 9\\) and the margin is \\(9 − 1 = 8\\)."
      },
      {
        "misconceptionId": "G7-ORDER:r10-B",
        "description": "Chose They are equal",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Read \\(5 − 2^{2}\\) as \\((5 − 2)^{2}\\), so both expressions became \\(3^{2} = 9\\).",
        "remediation": "In fact \\(5 − 2^{2} = 5 − 4 = 1\\)."
      },
      {
        "misconceptionId": "G7-DIGITORDER:r10-D",
        "description": "Chose \\(5 − 2^{2}\\), by \\(8\\)",
        "rootCause": "Digits Arranged in the Wrong Order — Subtracted the values in the wrong order, \\(1 − 9 = −8\\), and read it as the first expression being larger.",
        "remediation": "The larger value is \\(9\\), from \\((5 − 2)^{2}\\), and \\(9 − 1 = 8\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Find the missing number: ☐³ = \\(−216\\).",
    "options": [
      {
        "text": "\\(−72\\)",
        "correct": false,
        "feedback": "Chose \\(−72\\). Divided \\(−216 ÷ 3 = −72\\), thirding the number as if ☐³ meant ☐ × \\(3\\). The cube means ☐ used three times, and \\((−6) × (−6) × (−6) = −216\\).",
        "misconceptionId": "G7-ROOT:r11-A"
      },
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 6 × 6 = 216\\), so with the minus sign \\((−6) × (−6) × (−6) = −216\\)."
      },
      {
        "text": "\\(−108\\)",
        "correct": false,
        "feedback": "Chose \\(−108\\). Divided \\(−216 ÷ 2 = −108\\), halving the number instead of finding the number used three times. The cube root is \\(−6\\), since \\((−6) × (−6) × (−6) = −216\\).",
        "misconceptionId": "G7-WRONGOP:r11-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Found \\(6 × 6 × 6 = 216\\) and dropped the minus sign. Three factors of \\(6\\) give \\(216\\), but \\((−6) × (−6) × (−6) = −216\\).",
        "misconceptionId": "G7-SIGNRULE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a cube root of a number with a minus sign.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:r11-A",
        "description": "Chose \\(−72\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(−216 ÷ 3 = −72\\), thirding the number as if ☐³ meant ☐ × \\(3\\).",
        "remediation": "The cube means ☐ used three times, and \\((−6) × (−6) × (−6) = −216\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r11-C",
        "description": "Chose \\(−108\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(−216 ÷ 2 = −108\\), halving the number instead of finding the number used three times.",
        "remediation": "The cube root is \\(−6\\), since \\((−6) × (−6) × (−6) = −216\\)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:r11-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Found \\(6 × 6 × 6 = 216\\) and dropped the minus sign.",
        "remediation": "Three factors of \\(6\\) give \\(216\\), but \\((−6) × (−6) × (−6) = −216\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "How many numbers from \\(30\\) to \\(200\\) have exactly three factors?",
    "options": [
      {
        "text": "\\(3\\) numbers",
        "correct": true,
        "feedback": "Correct. Only the squares of primes have three factors: \\(7^{2} = 49\\), \\(11^{2} = 121\\) and \\(13^{2} = 169\\), which is \\(3\\) numbers."
      },
      {
        "text": "\\(9\\) numbers",
        "correct": false,
        "feedback": "Chose \\(9\\) numbers. Counted every square from \\(36\\) to \\(196\\) as having three factors, but \\(36\\) has nine factors.",
        "misconceptionId": "G7-ROOT:r12-B"
      },
      {
        "text": "\\(4\\) numbers",
        "correct": false,
        "feedback": "Chose \\(4\\) numbers. Counted \\(81 = 9^{2}\\) as the square of a prime because \\(9\\) is odd, but \\(9 = 3 × 3\\) is not prime, so \\(81\\) has five factors.",
        "misconceptionId": "G7-PRIME:r12-C"
      },
      {
        "text": "\\(6\\) numbers",
        "correct": false,
        "feedback": "Chose \\(6\\) numbers. Ignored the lower limit and also counted \\(4\\), \\(9\\) and \\(25\\), which are below \\(30\\).",
        "misconceptionId": "G7-COUNT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for listing every number with exactly three factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:r12-B",
        "description": "Chose \\(9\\) numbers",
        "rootCause": "Square and Cube Roots Confused — Counted every square from \\(36\\) to \\(196\\) as having three factors, but \\(36\\) has nine factors.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-PRIME:r12-C",
        "description": "Chose \\(4\\) numbers",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(81 = 9^{2}\\) as the square of a prime because \\(9\\) is odd, but \\(9 = 3 × 3\\) is not prime, so \\(81\\) has five factors.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-COUNT:r12-D",
        "description": "Chose \\(6\\) numbers",
        "rootCause": "Counting Off-By-One — Ignored the lower limit and also counted \\(4\\), \\(9\\) and \\(25\\), which are below \\(30\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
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
  title: "Integers, Powers and Roots — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Integer operations, estimation and context, factors, multiples, primes, HCF and LCM, squares, cubes and roots, indices and the index laws, order of operations and number types, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter a power is written like 2⁴, a square root like √49 and a cube root like ∛27. Multiplication is written × and division ÷. Every number here is an integer; a minus sign shows a negative one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
