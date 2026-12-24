// Integers, Powers and Roots — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-integers-powers-roots-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch1IntegersPowersRootsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-1-integers-powers-roots";
const CHAPTER_NAME = "Integers, Powers and Roots";
const LEVEL = 3;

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
    "question": "☐ − \\((−21) = −55\\). Which number fits the box?",
    "options": [
      {
        "text": "\\(−34\\)",
        "correct": false,
        "feedback": "Chose \\(−34\\). Subtracted \\(−55 − (−21) = −34\\), repeating the operation in the stem instead of undoing it.",
        "misconceptionId": "G7-SUBNEG:w1-A"
      },
      {
        "text": "\\(76\\)",
        "correct": false,
        "feedback": "Chose \\(76\\). Added the sizes \\(55 + 21 = 76\\) and gave the blank a plus sign, although a blank that gives \\(−55\\) after \\(21\\) is added back cannot sit right of \\(0\\).",
        "misconceptionId": "G7-SIGN:w1-B"
      },
      {
        "text": "\\(−76\\)",
        "correct": true,
        "feedback": "Correct. The blank is \\(−55 + (−21) = −76\\), and check: \\(−76 − (−21) = −55\\)."
      },
      {
        "text": "\\(−77\\)",
        "correct": false,
        "feedback": "Chose \\(−77\\). Counted the numbers from \\(−55\\) down to the blank as \\(77\\) by including both ends, instead of finding \\(−55 + (−21) = −76\\).",
        "misconceptionId": "G7-COUNT:w1-D"
      }
    ],
    "retryHint": "Start at \\(−55\\) and decide whether the blank sits to the left or to the right of it.",
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers finding a missing integer in a difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SUBNEG:w1-A",
        "description": "Chose \\(−34\\)",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Subtracted \\(−55 − (−21) = −34\\), repeating the operation in the stem instead of undoing it.",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      },
      {
        "misconceptionId": "G7-SIGN:w1-B",
        "description": "Chose \\(76\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added the sizes \\(55 + 21 = 76\\) and gave the blank a plus sign, although a blank that gives \\(−55\\) after \\(21\\) is added back cannot sit right of \\(0\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-COUNT:w1-D",
        "description": "Chose \\(−77\\)",
        "rootCause": "Counting Off-By-One — Counted the numbers from \\(−55\\) down to the blank as \\(77\\) by including both ends, instead of finding \\(−55 + (−21) = −76\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Which product can be written as one power of \\(4\\)?",
    "options": [
      {
        "text": "\\(4^{3} × 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{3} × 3^{2}\\). Added the indices, \\(3 + 2 = 5\\), without noticing the bases \\(4\\) and \\(3\\) differ; \\(4^{3} × 3^{2} = 576\\), which is not a power of \\(4\\).",
        "misconceptionId": "G7-INDEX:w2-A"
      },
      {
        "text": "\\(4^{3} × 5^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{3} × 5^{3}\\). Saw the matching index \\(3\\) and combined the two as one power of \\(4\\), but the factor \\(5^{3}\\) brings in a base of \\(5\\); \\(4^{3} × 5^{3} = 20^{3}\\).",
        "misconceptionId": "G7-INDEX:w2-B"
      },
      {
        "text": "\\(4^{3} + 4^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{3} + 4^{2}\\). Applied the index rule to a sum; \\(4^{3} + 4^{2} = 64 + 16 = 80\\), which is not a power of \\(4\\).",
        "misconceptionId": "G7-INDEX:w2-C"
      },
      {
        "text": "\\(4^{3} × 4^{2}\\)",
        "correct": true,
        "feedback": "Correct. Both factors have base \\(4\\), so \\(4^{3} × 4^{2} = 4^{5}\\) because \\(3 + 2 = 5\\)."
      }
    ],
    "retryHint": "Check each option: ask whether every factor in it is a power of \\(4\\) before combining anything.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:w2-A",
        "description": "Chose \\(4^{3} × 3^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Added the indices, \\(3 + 2 = 5\\), without noticing the bases \\(4\\) and \\(3\\) differ; \\(4^{3} × 3^{2} = 576\\), which is not a power of \\(4\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:w2-B",
        "description": "Chose \\(4^{3} × 5^{3}\\)",
        "rootCause": "Power Worked as Base Times Index — Saw the matching index \\(3\\) and combined the two as one power of \\(4\\), but the factor \\(5^{3}\\) brings in a base of \\(5\\); \\(4^{3} × 5^{3} = 20^{3}\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:w2-C",
        "description": "Chose \\(4^{3} + 4^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Applied the index rule to a sum; \\(4^{3} + 4^{2} = 64 + 16 = 80\\), which is not a power of \\(4\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Which of these is divisible by both \\(4\\) and \\(9\\)?",
    "options": [
      {
        "text": "\\(720\\)",
        "correct": true,
        "feedback": "Correct. The last two digits \\(20 = 4 × 5\\), and the digits add to \\(7 + 2 + 0 = 9\\), so \\(720\\) passes both tests."
      },
      {
        "text": "\\(724\\)",
        "correct": false,
        "feedback": "Chose \\(724\\). Checked only the test for \\(4\\): the last two digits \\(24 = 4 × 6\\) pass, but \\(7 + 2 + 4 = 13\\) is not a multiple of \\(9\\).",
        "misconceptionId": "G7-DIVRULE:w3-B"
      },
      {
        "text": "\\(729\\)",
        "correct": false,
        "feedback": "Chose \\(729\\). Checked only the test for \\(9\\): \\(7 + 2 + 9 = 18\\) passes, but the last two digits \\(29\\) are not a multiple of \\(4\\) \\((4 × 7 = 28)\\).",
        "misconceptionId": "G7-DIVRULE:w3-C"
      },
      {
        "text": "\\(738\\)",
        "correct": false,
        "feedback": "Chose \\(738\\). Took an even number to be enough for \\(4\\), but the last two digits \\(38\\) are not a multiple of \\(4\\) \\((4 × 9 = 36)\\), although \\(7 + 3 + 8 = 18\\) passes the test for \\(9\\).",
        "misconceptionId": "G7-SIGNRULE:w3-D"
      }
    ],
    "retryHint": "Test each number for \\(4\\) and for \\(9\\) separately, and keep the one that passes both.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DIVRULE:w3-B",
        "description": "Chose \\(724\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Checked only the test for \\(4\\): the last two digits \\(24 = 4 × 6\\) pass, but \\(7 + 2 + 4 = 13\\) is not a multiple of \\(9\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G7-DIVRULE:w3-C",
        "description": "Chose \\(729\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Checked only the test for \\(9\\): \\(7 + 2 + 9 = 18\\) passes, but the last two digits \\(29\\) are not a multiple of \\(4\\) \\((4 × 7 = 28)\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G7-SIGNRULE:w3-D",
        "description": "Chose \\(738\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took an even number to be enough for \\(4\\), but the last two digits \\(38\\) are not a multiple of \\(4\\) \\((4 × 9 = 36)\\), although \\(7 + 3 + 8 = 18\\) passes the test for \\(9\\).",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which brackets change the value of \\(20 − 8 + 3 − 2\\)?",
    "options": [
      {
        "text": "\\((20 − 8) + 3 − 2\\)",
        "correct": false,
        "feedback": "Chose \\((20 − 8) + 3 − 2\\). Bracketed the first pair, which is worked first anyway, so the value stays \\(12 + 3 − 2 = 13\\).",
        "misconceptionId": "G7-OPORDER:w4-A"
      },
      {
        "text": "\\(20 − (8 + 3) − 2\\)",
        "correct": true,
        "feedback": "Correct. \\(20 − (8 + 3) − 2 = 20 − 11 − 2 = 7\\), while \\(20 − 8 + 3 − 2 = 13\\)."
      },
      {
        "text": "\\(20 − 8 + (3 − 2)\\)",
        "correct": false,
        "feedback": "Chose \\(20 − 8 + (3 − 2)\\). Bracketed the last pair: \\(3 − 2 = 1\\), and \\(20 − 8 + 1 = 13\\), the same as without brackets.",
        "misconceptionId": "G7-OPORDER:w4-C"
      },
      {
        "text": "\\((20 − 8 + 3) − 2\\)",
        "correct": false,
        "feedback": "Chose \\((20 − 8 + 3) − 2\\). Bracketed the first three numbers: \\(20 − 8 + 3 = 15\\) and \\(15 − 2 = 13\\), with no change.",
        "misconceptionId": "G7-OPORDER:w4-D"
      }
    ],
    "retryHint": "Work out the expression with no brackets, then work out each option and compare.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:w4-A",
        "description": "Chose \\((20 − 8) + 3 − 2\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Bracketed the first pair, which is worked first anyway, so the value stays \\(12 + 3 − 2 = 13\\).",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G7-OPORDER:w4-C",
        "description": "Chose \\(20 − 8 + (3 − 2)\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Bracketed the last pair: \\(3 − 2 = 1\\), and \\(20 − 8 + 1 = 13\\), the same as without brackets.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G7-OPORDER:w4-D",
        "description": "Chose \\((20 − 8 + 3) − 2\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Bracketed the first three numbers: \\(20 − 8 + 3 = 15\\) and \\(15 − 2 = 13\\), with no change.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Which of these has the value \\(−125\\)?",
    "options": [
      {
        "text": "\\((−5) × 3\\)",
        "correct": false,
        "feedback": "Chose \\((−5) × 3\\). Multiplied \\(−5 × 3 = −15\\), using the index as a multiplier. The cube needs three factors of \\(−5\\).",
        "misconceptionId": "G7-INDEX:w5-A"
      },
      {
        "text": "\\(5^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{3}\\). Worked out \\(5 × 5 × 5 = 125\\) and ignored the minus sign. With the minus sign the answer is the opposite: \\((−5) × (−5) × (−5) = −125\\).",
        "misconceptionId": "G7-SIGNRULE:w5-B"
      },
      {
        "text": "\\((−5)^{3}\\)",
        "correct": true,
        "feedback": "Correct. \\((−5) × (−5) = 25\\) and \\(25 × (−5) = −125\\)."
      },
      {
        "text": "\\((−5)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((−5)^{2}\\). Multiplied \\((−5) × (−5) = 25\\) and stopped after two factors. The third factor gives \\(25 × (−5) = −125\\).",
        "misconceptionId": "G7-FACTORS:w5-D"
      }
    ],
    "retryHint": "Work out each option in turn, starting with the part in brackets.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:w5-A",
        "description": "Chose \\((−5) × 3\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied \\(−5 × 3 = −15\\), using the index as a multiplier.",
        "remediation": "The cube needs three factors of \\(−5\\)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:w5-B",
        "description": "Chose \\(5^{3}\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Worked out \\(5 × 5 × 5 = 125\\) and ignored the minus sign.",
        "remediation": "With the minus sign the answer is the opposite: \\((−5) × (−5) × (−5) = −125\\)."
      },
      {
        "misconceptionId": "G7-FACTORS:w5-D",
        "description": "Chose \\((−5)^{2}\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied \\((−5) × (−5) = 25\\) and stopped after two factors.",
        "remediation": "The third factor gives \\(25 × (−5) = −125\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Find the HCF of \\(2 × 2 × 3 × 3 × 7\\) and \\(2 × 2 × 2 × 3 × 5\\).",
    "options": [
      {
        "text": "\\(2 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3\\). Counted each shared prime once, \\(2 × 3 = 6\\), but \\(2\\) appears twice in both numbers, so \\(2^{2} × 3 = 12\\) is the highest common factor.",
        "misconceptionId": "G7-HCFLCM:w6-A"
      },
      {
        "text": "\\(2^{2} × 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 3^{2}\\). Took the larger count of 3s from the first number, \\(2^{2} × 3^{2} = 36\\), but the second number has only one \\(3\\), so \\(36\\) does not divide it.",
        "misconceptionId": "G7-MULTIPLES:w6-B"
      },
      {
        "text": "\\(2^{3} × 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 3^{2}\\). Took the larger count of each prime, \\(2^{3} × 3^{2} = 72\\), but \\(72\\) does not divide \\(252\\), so it is not a common factor.",
        "misconceptionId": "G7-HCFLCM:w6-C"
      },
      {
        "text": "\\(2^{2} × 3\\)",
        "correct": true,
        "feedback": "Correct. Both numbers have two 2s and at least one \\(3\\), so the shared factors are \\(2 × 2 × 3 = 12 = 2^{2} × 3\\)."
      }
    ],
    "retryHint": "Count how many 2s and how many 3s each number has, then keep only what both numbers have.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:w6-A",
        "description": "Chose \\(2 × 3\\)",
        "rootCause": "HCF and LCM Confused — Counted each shared prime once, \\(2 × 3 = 6\\), but \\(2\\) appears twice in both numbers, so \\(2^{2} × 3 = 12\\) is the highest common factor.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-MULTIPLES:w6-B",
        "description": "Chose \\(2^{2} × 3^{2}\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took the larger count of 3s from the first number, \\(2^{2} × 3^{2} = 36\\), but the second number has only one \\(3\\), so \\(36\\) does not divide it.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-HCFLCM:w6-C",
        "description": "Chose \\(2^{3} × 3^{2}\\)",
        "rootCause": "HCF and LCM Confused — Took the larger count of each prime, \\(2^{3} × 3^{2} = 72\\), but \\(72\\) does not divide \\(252\\), so it is not a common factor.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Find the missing number: \\(\\sqrt{\\square} = 15\\).",
    "options": [
      {
        "text": "\\(225\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{\\square} = 15\\) means ☐ is the number whose root is \\(15\\), so ☐ = \\(15 × 15 = 225\\)."
      },
      {
        "text": "\\(125\\)",
        "correct": false,
        "feedback": "Chose \\(125\\). Squared the digits separately, \\(1^{2} = 1\\) and \\(5^{2} = 25\\), and joined them as \\(125\\). But \\(15 × 15 = 225\\).",
        "misconceptionId": "G7-ROOT:w7-B"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Handed back the root without squaring it. But \\(\\sqrt{15}\\) is not \\(15\\), since \\(15 × 15 = 225\\).",
        "misconceptionId": "G7-ROOT:w7-C"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Doubled \\(15\\) to get \\(30\\), treating the root as half of the number. But \\(\\sqrt{30}\\) is not \\(15\\), since \\(15 × 15 = 225\\).",
        "misconceptionId": "G7-ROOT:w7-D"
      }
    ],
    "retryHint": "Work forwards: which number has \\(15\\) as its root? Check your answer by taking its root.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:w7-B",
        "description": "Chose \\(125\\)",
        "rootCause": "Square and Cube Roots Confused — Squared the digits separately, \\(1^{2} = 1\\) and \\(5^{2} = 25\\), and joined them as \\(125\\).",
        "remediation": "But \\(15 × 15 = 225\\)."
      },
      {
        "misconceptionId": "G7-ROOT:w7-C",
        "description": "Chose \\(15\\)",
        "rootCause": "Square and Cube Roots Confused — Handed back the root without squaring it.",
        "remediation": "But \\(\\sqrt{15}\\) is not \\(15\\), since \\(15 × 15 = 225\\)."
      },
      {
        "misconceptionId": "G7-ROOT:w7-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Square and Cube Roots Confused — Doubled \\(15\\) to get \\(30\\), treating the root as half of the number.",
        "remediation": "But \\(\\sqrt{30}\\) is not \\(15\\), since \\(15 × 15 = 225\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "The LCM of \\(12\\) and another number is \\(36\\). Which could it be?",
    "options": [
      {
        "text": "the number \\(6\\)",
        "correct": false,
        "feedback": "Chose the number \\(6\\). Picked a factor of \\(12\\), but \\(6\\) divides \\(12\\), so the LCM of \\(12\\) and \\(6\\) is \\(12\\), not \\(36\\).",
        "misconceptionId": "G7-HCFLCM:w8-A"
      },
      {
        "text": "the number \\(18\\)",
        "correct": true,
        "feedback": "Correct. \\(18 = 2 × 3^{2}\\) and \\(12 = 2^{2} × 3\\), so the LCM takes \\(2^{2}\\) and \\(3^{2}\\), which is \\(4 × 9 = 36\\)."
      },
      {
        "text": "the number \\(72\\)",
        "correct": false,
        "feedback": "Chose the number \\(72\\). Picked a multiple of \\(36\\), \\(36 × 2 = 72\\), but the LCM of \\(12\\) and \\(72\\) is \\(72\\), not \\(36\\).",
        "misconceptionId": "G7-HCFLCM:w8-C"
      },
      {
        "text": "the number \\(24\\)",
        "correct": false,
        "feedback": "Chose the number \\(24\\). Picked a multiple of \\(12\\), \\(12 × 2 = 24\\), but the LCM of \\(12\\) and \\(24\\) is \\(24\\), not \\(36\\).",
        "misconceptionId": "G7-HCFLCM:w8-D"
      }
    ],
    "retryHint": "Test each option: list the multiples of \\(12\\) and of that number until they first meet.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:w8-A",
        "description": "Chose the number \\(6\\)",
        "rootCause": "HCF and LCM Confused — Picked a factor of \\(12\\), but \\(6\\) divides \\(12\\), so the LCM of \\(12\\) and \\(6\\) is \\(12\\), not \\(36\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:w8-C",
        "description": "Chose the number \\(72\\)",
        "rootCause": "HCF and LCM Confused — Picked a multiple of \\(36\\), \\(36 × 2 = 72\\), but the LCM of \\(12\\) and \\(72\\) is \\(72\\), not \\(36\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:w8-D",
        "description": "Chose the number \\(24\\)",
        "rootCause": "HCF and LCM Confused — Picked a multiple of \\(12\\), \\(12 × 2 = 24\\), but the LCM of \\(12\\) and \\(24\\) is \\(24\\), not \\(36\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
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
    "question": "The temperature fell \\(4\\) degrees an hour for \\(6\\) hours, then rose \\(9\\), ending at \\(−13\\) °C. What was it at the start?",
    "options": [
      {
        "text": "\\(−28\\) °C",
        "correct": false,
        "feedback": "Chose \\(−28\\) °C. Applied both changes forward from \\(−13\\) °C, \\(−13 − 24 + 9 = −28\\), instead of undoing them to find where the temperature began.",
        "misconceptionId": "G7-SUBNEG:d1-A"
      },
      {
        "text": "\\(2\\) °C",
        "correct": true,
        "feedback": "Correct. The fall is \\(4 × 6 = 24\\) degrees; undo the rise, \\(−13 − 9 = −22\\), then undo the fall, \\(−22 + 24 = 2\\). Check: \\(2 − 24 + 9 = −13\\)."
      },
      {
        "text": "\\(20\\) °C",
        "correct": false,
        "feedback": "Chose \\(20\\) °C. Added both the \\(9\\) and the \\(24\\) to \\(−13\\), \\(−13 + 9 + 24 = 20\\), which undoes the fall but repeats the rise instead of reversing it.",
        "misconceptionId": "G7-SUBNEG:d1-C"
      },
      {
        "text": "\\(−18\\) °C",
        "correct": false,
        "feedback": "Chose \\(−18\\) °C. Undid the rise, \\(−13 − 9 = −22\\), then undid the fall for one hour only, \\(−22 + 4 = −18\\), instead of all \\(6\\) hours.",
        "misconceptionId": "G7-TIME:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers a repeated fall and a rise undone backwards.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SUBNEG:d1-A",
        "description": "Chose \\(−28\\) °C",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Applied both changes forward from \\(−13\\) °C, \\(−13 − 24 + 9 = −28\\), instead of undoing them to find where the temperature began.",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      },
      {
        "misconceptionId": "G7-SUBNEG:d1-C",
        "description": "Chose \\(20\\) °C",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Added both the \\(9\\) and the \\(24\\) to \\(−13\\), \\(−13 + 9 + 24 = 20\\), which undoes the fall but repeats the rise instead of reversing it.",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      },
      {
        "misconceptionId": "G7-TIME:d1-D",
        "description": "Chose \\(−18\\) °C",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Undid the rise, \\(−13 − 9 = −22\\), then undid the fall for one hour only, \\(−22 + 4 = −18\\), instead of all \\(6\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Write \\(2^{6} × 3^{4} ÷ 18\\) as a product of prime powers.",
    "options": [
      {
        "text": "\\(2^{5} × 3^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(18 = 2 × 3^{2}\\), so the 2s lose \\(1\\), \\(6 − 1 = 5\\), and the 3s lose \\(2\\), \\(4 − 2 = 2\\), giving \\(2^{5} × 3^{2}\\)."
      },
      {
        "text": "\\(2^{5} × 3^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{5} × 3^{4}\\). Divided only the 2s, \\(6 − 1 = 5\\), and left \\(3^{4}\\) alone; but \\(18 = 2 × 3^{2}\\), so \\(3^{2}\\) has to come off the 3s too.",
        "misconceptionId": "G7-INCOMPLETE:d2-B"
      },
      {
        "text": "\\(2^{5} × 3^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{5} × 3^{3}\\). Wrote \\(18\\) as \\(2 × 3\\) and took one away from each index, \\(6 − 1 = 5\\) and \\(4 − 1 = 3\\); but \\(2 × 3 = 6\\), and \\(18 = 2 × 3 × 3\\) holds two 3s.",
        "misconceptionId": "G7-INDEX:d2-C"
      },
      {
        "text": "\\(2^{4} × 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{4} × 3^{2}\\). Wrote \\(18\\) as \\(2^{2} × 3^{2}\\) and took \\(2\\) from each index, \\(6 − 2 = 4\\) and \\(4 − 2 = 2\\); but \\(2^{2} × 3^{2} = 36\\), and \\(18\\) has only one \\(2\\).",
        "misconceptionId": "G7-INDEX:d2-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d2-B",
        "description": "Chose \\(2^{5} × 3^{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the 2s, \\(6 − 1 = 5\\), and left \\(3^{4}\\) alone; but \\(18 = 2 × 3^{2}\\), so \\(3^{2}\\) has to come off the 3s too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INDEX:d2-C",
        "description": "Chose \\(2^{5} × 3^{3}\\)",
        "rootCause": "Power Worked as Base Times Index — Wrote \\(18\\) as \\(2 × 3\\) and took one away from each index, \\(6 − 1 = 5\\) and \\(4 − 1 = 3\\); but \\(2 × 3 = 6\\), and \\(18 = 2 × 3 × 3\\) holds two 3s.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d2-D",
        "description": "Chose \\(2^{4} × 3^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Wrote \\(18\\) as \\(2^{2} × 3^{2}\\) and took \\(2\\) from each index, \\(6 − 2 = 4\\) and \\(4 − 2 = 2\\); but \\(2^{2} × 3^{2} = 36\\), and \\(18\\) has only one \\(2\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "\\(47\\)☐ is divisible by \\(6\\). Which digit goes in the box?",
    "options": [
      {
        "text": "the missing digit is \\(6\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(6\\). Wrote the divisor itself in the box, but \\(4 + 7 + 6 = 17\\) is not a multiple of \\(3\\), so \\(476\\) is not divisible by \\(6\\).",
        "misconceptionId": "G7-DIVTEST:d3-A"
      },
      {
        "text": "the missing digit is \\(1\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(1\\). Made the digits add to a multiple of \\(3\\): \\(4 + 7 + 1 = 12\\), but \\(471\\) is odd, so it fails the test for \\(2\\) and is not divisible by \\(6\\).",
        "misconceptionId": "G7-DIVTEST:d3-B"
      },
      {
        "text": "the missing digit is \\(0\\)",
        "correct": false,
        "feedback": "Chose the missing digit is \\(0\\). Put in \\(0\\) to make the number even, but \\(4 + 7 + 0 = 11\\) is not a multiple of \\(3\\), so \\(470\\) fails the test for \\(3\\).",
        "misconceptionId": "G7-DIVTEST:d3-C"
      },
      {
        "text": "the missing digit is \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\) needs both \\(2\\) and \\(3\\): the last digit must be even, and \\(4 + 7\\) + the digit must be a multiple of \\(3\\). That allows \\(1\\), \\(4\\) or \\(7\\), and only \\(4\\) is even \\((474 = 6 × 79)\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DIVTEST:d3-A",
        "description": "Chose the missing digit is \\(6\\)",
        "rootCause": "Divisibility Test Misapplied — Wrote the divisor itself in the box, but \\(4 + 7 + 6 = 17\\) is not a multiple of \\(3\\), so \\(476\\) is not divisible by \\(6\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G7-DIVTEST:d3-B",
        "description": "Chose the missing digit is \\(1\\)",
        "rootCause": "Divisibility Test Misapplied — Made the digits add to a multiple of \\(3\\): \\(4 + 7 + 1 = 12\\), but \\(471\\) is odd, so it fails the test for \\(2\\) and is not divisible by \\(6\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G7-DIVTEST:d3-C",
        "description": "Chose the missing digit is \\(0\\)",
        "rootCause": "Divisibility Test Misapplied — Put in \\(0\\) to make the number even, but \\(4 + 7 + 0 = 11\\) is not a multiple of \\(3\\), so \\(470\\) fails the test for \\(3\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which placement of brackets makes \\(−9 × 2 − \\sqrt{16} + 6\\) a natural number?",
    "options": [
      {
        "text": "\\((−9 × 2 − \\sqrt{16}) + 6\\)",
        "correct": false,
        "feedback": "Chose \\((−9 × 2 − \\sqrt{16}) + 6\\). Bracketed the first three terms, which is the order anyway: \\(−9 × 2 = −18\\), \\(−18 − 4 = −22\\) and \\(−22 + 6 = −16\\), which is negative, not natural.",
        "misconceptionId": "G7-OPORDER:d4-A"
      },
      {
        "text": "\\(−9 × (2 − \\sqrt{16} + 6)\\)",
        "correct": false,
        "feedback": "Chose \\(−9 × (2 − \\sqrt{16} + 6)\\). Bracketed everything after \\(−9\\): \\(2 − 4 + 6 = 4\\), so \\(−9 × 4 = −36\\), which is negative, not natural.",
        "misconceptionId": "G7-OPORDER:d4-B"
      },
      {
        "text": "\\(−9 × (2 − \\sqrt{16}) + 6\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{16} = 4\\), so \\(−9 × (2 − 4) + 6 = −9 × (−2) + 6 = 18 + 6 = 24\\), a natural number."
      },
      {
        "text": "\\(−9 × 2 − (\\sqrt{16} + 6)\\)",
        "correct": false,
        "feedback": "Chose \\(−9 × 2 − (\\sqrt{16} + 6)\\). Bracketed the root with the \\(6\\): \\(4 + 6 = 10\\), so \\(−18 − 10 = −28\\), which is negative, not natural.",
        "misconceptionId": "G7-ROOT:d4-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers brackets, roots or the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:d4-A",
        "description": "Chose \\((−9 × 2 − \\sqrt{16}) + 6\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Bracketed the first three terms, which is the order anyway: \\(−9 × 2 = −18\\), \\(−18 − 4 = −22\\) and \\(−22 + 6 = −16\\), which is negative, not natural.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G7-OPORDER:d4-B",
        "description": "Chose \\(−9 × (2 − \\sqrt{16} + 6)\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Bracketed everything after \\(−9\\): \\(2 − 4 + 6 = 4\\), so \\(−9 × 4 = −36\\), which is negative, not natural.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G7-ROOT:d4-D",
        "description": "Chose \\(−9 × 2 − (\\sqrt{16} + 6)\\)",
        "rootCause": "Square and Cube Roots Confused — Bracketed the root with the \\(6\\): \\(4 + 6 = 10\\), so \\(−18 − 10 = −28\\), which is negative, not natural.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Work out \\(5^{2} + 2 × \\sqrt[3]{−27}\\).",
    "options": [
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Read \\(\\sqrt[3]{−27}\\) as \\(3\\), losing the minus sign, so \\(2 × 3 = 6\\) and \\(25 + 6 = 31\\). But \\(\\sqrt[3]{−27} = −3\\), so \\(2 × (−3) = −6\\) and \\(25 + (−6) = 19\\).",
        "misconceptionId": "G7-SIGNRULE:d5-A"
      },
      {
        "text": "\\(−81\\)",
        "correct": false,
        "feedback": "Chose \\(−81\\). Added first, \\(25 + 2 = 27\\), then multiplied \\(27 × (−3) = −81\\), so the addition went ahead of the multiplication. The product comes first: \\(2 × (−3) = −6\\), and \\(25 + (−6) = 19\\).",
        "misconceptionId": "G7-OPORDER:d5-B"
      },
      {
        "text": "\\(19\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt[3]{−27} = −3\\) because \\((−3) × (−3) × (−3) = −27\\), and \\(5^{2} = 25\\). Multiply first, \\(2 × (−3) = −6\\), then \\(25 + (−6) = 19\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Doubled \\(5\\) to get \\(10\\) instead of squaring it, then \\(2 × (−3) = −6\\) and \\(10 + (−6) = 4\\). The square is \\(5 × 5 = 25\\), so \\(25 + (−6) = 19\\).",
        "misconceptionId": "G7-OPSWAP:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers roots and powers, extended here beyond Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:d5-A",
        "description": "Chose \\(31\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read \\(\\sqrt[3]{−27}\\) as \\(3\\), losing the minus sign, so \\(2 × 3 = 6\\) and \\(25 + 6 = 31\\).",
        "remediation": "But \\(\\sqrt[3]{−27} = −3\\), so \\(2 × (−3) = −6\\) and \\(25 + (−6) = 19\\)."
      },
      {
        "misconceptionId": "G7-OPORDER:d5-B",
        "description": "Chose \\(−81\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Added first, \\(25 + 2 = 27\\), then multiplied \\(27 × (−3) = −81\\), so the addition went ahead of the multiplication.",
        "remediation": "The product comes first: \\(2 × (−3) = −6\\), and \\(25 + (−6) = 19\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d5-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Doubled \\(5\\) to get \\(10\\) instead of squaring it, then \\(2 × (−3) = −6\\) and \\(10 + (−6) = 4\\).",
        "remediation": "The square is \\(5 × 5 = 25\\), so \\(25 + (−6) = 19\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Claim: if \\(n^{2}\\) is divisible by \\(12\\), so is \\(n\\). Which \\(n\\) disproves it?",
    "options": [
      {
        "text": "\\(n = 30\\)",
        "correct": true,
        "feedback": "Correct. \\(30^{2} = 900 = 12 × 75\\), so \\(n^{2}\\) is divisible by \\(12\\), but \\(30 = 12 × 2 + 6\\) is not, so the claim fails."
      },
      {
        "text": "\\(n = 16\\)",
        "correct": false,
        "feedback": "Chose \\(n = 16\\). Tested \\(256\\) for \\(4\\) only, since \\(56 = 4 × 14\\), and skipped \\(3\\); \\(2 + 5 + 6 = 13\\) is not a multiple of \\(3\\), so \\(256\\) is not divisible by \\(12\\) and the claim says nothing about \\(16\\).",
        "misconceptionId": "G7-COUNTEREX:d6-B"
      },
      {
        "text": "\\(n = 20\\)",
        "correct": false,
        "feedback": "Chose \\(n = 20\\). Checked only that \\(20\\) is not a multiple of \\(12\\), since \\(20 = 12 + 8\\), without squaring it; \\(20^{2} = 400 = 12 × 33 + 4\\), so \\(400\\) is not divisible by \\(12\\) and the claim says nothing about \\(20\\).",
        "misconceptionId": "G7-COUNTEREX:d6-C"
      },
      {
        "text": "\\(n = 24\\)",
        "correct": false,
        "feedback": "Chose \\(n = 24\\). Squared it to get \\(576 = 12 × 48\\), which meets the condition, but \\(24 = 12 × 2\\) is divisible by \\(12\\), so it agrees with the claim.",
        "misconceptionId": "G7-ROOT:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNTEREX:d6-B",
        "description": "Chose \\(n = 16\\)",
        "rootCause": "Claim Accepted Without Checking It — Tested \\(256\\) for \\(4\\) only, since \\(56 = 4 × 14\\), and skipped \\(3\\); \\(2 + 5 + 6 = 13\\) is not a multiple of \\(3\\), so \\(256\\) is not divisible by \\(12\\) and the claim says nothing about \\(16\\).",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-COUNTEREX:d6-C",
        "description": "Chose \\(n = 20\\)",
        "rootCause": "Claim Accepted Without Checking It — Checked only that \\(20\\) is not a multiple of \\(12\\), since \\(20 = 12 + 8\\), without squaring it; \\(20^{2} = 400 = 12 × 33 + 4\\), so \\(400\\) is not divisible by \\(12\\) and the claim says nothing about \\(20\\).",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-ROOT:d6-D",
        "description": "Chose \\(n = 24\\)",
        "rootCause": "Square and Cube Roots Confused — Squared it to get \\(576 = 12 × 48\\), which meets the condition, but \\(24 = 12 × 2\\) is divisible by \\(12\\), so it agrees with the claim.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Claim: negative product and positive sum mean a positive first number. Which pair disproves it?",
    "options": [
      {
        "text": "(\\(7\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(−4\\)). Found \\(7 × (−4) = −28\\) negative and \\(7 + (−4) = 3\\) positive, but the first number, \\(7\\), is positive, so the claim holds here and the pair supports it.",
        "misconceptionId": "G7-COUNTEREX:d7-A"
      },
      {
        "text": "(\\(−5\\), \\(8\\))",
        "correct": true,
        "feedback": "Correct. \\((−5) × 8 = −40\\) is negative and \\(−5 + 8 = 3\\) is positive, yet the first number, \\(−5\\), is not positive, so this pair breaks the claim."
      },
      {
        "text": "(\\(−6\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(2\\)). Spotted that \\((−6) × 2 = −12\\) is negative and the first number is negative, but never tested the sum: \\(−6 + 2 = −4\\) is not positive, so the claim says nothing about this pair.",
        "misconceptionId": "G7-COUNTEREX:d7-C"
      },
      {
        "text": "(\\(−3\\), \\(−9\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−9\\)). Picked the pair because its first number is negative, without testing either condition: \\((−3) × (−9) = 27\\) is positive and \\(−3 + (−9) = −12\\) is negative.",
        "misconceptionId": "G7-NEGATIVE:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers testing a claim about signs with a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNTEREX:d7-A",
        "description": "Chose (\\(7\\), \\(−4\\))",
        "rootCause": "Claim Accepted Without Checking It — Found \\(7 × (−4) = −28\\) negative and \\(7 + (−4) = 3\\) positive, but the first number, \\(7\\), is positive, so the claim holds here and the pair supports it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-COUNTEREX:d7-C",
        "description": "Chose (\\(−6\\), \\(2\\))",
        "rootCause": "Claim Accepted Without Checking It — Spotted that \\((−6) × 2 = −12\\) is negative and the first number is negative, but never tested the sum: \\(−6 + 2 = −4\\) is not positive, so the claim says nothing about this pair.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-NEGATIVE:d7-D",
        "description": "Chose (\\(−3\\), \\(−9\\))",
        "rootCause": "Negative Number Error (Temperature) — Picked the pair because its first number is negative, without testing either condition: \\((−3) × (−9) = 27\\) is positive and \\(−3 + (−9) = −12\\) is negative.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "\\(2^{3} × 3^{2} × 19 × k\\) is a perfect square. Smallest whole \\(k\\)?",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Fixed only the \\(19\\), whose index \\(1\\) is odd, and passed over the odd index \\(3\\) on the \\(2\\); \\(2^{3} × 3^{2} × 19^{2}\\) still has \\(2^{3}\\).",
        "misconceptionId": "G7-INDEX:d8-A"
      },
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). Looked at which bases are odd and took \\(3 × 19 = 57\\), instead of looking at which indices are odd; the \\(3^{2}\\) is already even.",
        "misconceptionId": "G7-INDEX:d8-B"
      },
      {
        "text": "\\(114\\)",
        "correct": false,
        "feedback": "Chose \\(114\\). Multiplied by one of every prime shown, \\(2 × 3 × 19 = 114\\), which makes the \\(3^{2}\\) into \\(3^{3}\\) and spoils the square.",
        "misconceptionId": "G7-PRIME:d8-C"
      },
      {
        "text": "\\(38\\)",
        "correct": true,
        "feedback": "Correct. A square needs every index even; \\(2^{3}\\) and \\(19^{1}\\) are odd, so one more \\(2\\) and one more \\(19\\) give \\(k = 2 × 19 = 38\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d8-A",
        "description": "Chose \\(19\\)",
        "rootCause": "Power Worked as Base Times Index — Fixed only the \\(19\\), whose index \\(1\\) is odd, and passed over the odd index \\(3\\) on the \\(2\\); \\(2^{3} × 3^{2} × 19^{2}\\) still has \\(2^{3}\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:d8-B",
        "description": "Chose \\(57\\)",
        "rootCause": "Power Worked as Base Times Index — Looked at which bases are odd and took \\(3 × 19 = 57\\), instead of looking at which indices are odd; the \\(3^{2}\\) is already even.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-PRIME:d8-C",
        "description": "Chose \\(114\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied by one of every prime shown, \\(2 × 3 × 19 = 114\\), which makes the \\(3^{2}\\) into \\(3^{3}\\) and spoils the square.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "\\(36\\) pens and \\(60\\) pencils make the most identical bundles, none left. Pencils per bundle?",
    "options": [
      {
        "text": "\\(12\\) pencils",
        "correct": false,
        "feedback": "Chose \\(12\\) pencils. Found the HCF of \\(36\\) and \\(60\\), which is \\(12\\), but \\(12\\) is the number of bundles, not the pencils in each bundle: \\(60 ÷ 12 = 5\\).",
        "misconceptionId": "G7-HCFLCM:d9-A"
      },
      {
        "text": "\\(3\\) pencils",
        "correct": false,
        "feedback": "Chose \\(3\\) pencils. Worked out the pens in each bundle, \\(36 ÷ 12 = 3\\), but the question asks about the pencils, and \\(60 ÷ 12 = 5\\).",
        "misconceptionId": "G7-WRONGQ:d9-B"
      },
      {
        "text": "\\(10\\) pencils",
        "correct": false,
        "feedback": "Chose \\(10\\) pencils. Used each shared prime once, \\(2 × 3 = 6\\), as the number of bundles, so \\(60 ÷ 6 = 10\\), but \\(36\\) and \\(60\\) share \\(2^{2} × 3 = 12\\).",
        "misconceptionId": "G7-PRIME:d9-C"
      },
      {
        "text": "\\(5\\) pencils",
        "correct": true,
        "feedback": "Correct. The most bundles is the HCF: \\(36 = 2^{2} × 3^{2}\\) and \\(60 = 2^{2} × 3 × 5\\) give \\(2^{2} × 3 = 12\\) bundles, so each holds \\(60 ÷ 12 = 5\\) pencils."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:d9-A",
        "description": "Chose \\(12\\) pencils",
        "rootCause": "HCF and LCM Confused — Found the HCF of \\(36\\) and \\(60\\), which is \\(12\\), but \\(12\\) is the number of bundles, not the pencils in each bundle: \\(60 ÷ 12 = 5\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-WRONGQ:d9-B",
        "description": "Chose \\(3\\) pencils",
        "rootCause": "Wrong Value Reported — Worked out the pens in each bundle, \\(36 ÷ 12 = 3\\), but the question asks about the pencils, and \\(60 ÷ 12 = 5\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-PRIME:d9-C",
        "description": "Chose \\(10\\) pencils",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Used each shared prime once, \\(2 × 3 = 6\\), as the number of bundles, so \\(60 ÷ 6 = 10\\), but \\(36\\) and \\(60\\) share \\(2^{2} × 3 = 12\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which step is first wrong? \\(18 − 2 × (4^{2} − 7)\\). Step 1: \\(4^{2} = 16\\). Step 2: \\(16 − 7 = 9\\). Step 3: \\(18 − 2 = 16\\). Step 4: \\(16 × 9 = 144\\).",
    "options": [
      {
        "text": "Step 1: \\(4^{2} = 16\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(4^{2} = 16\\). Took \\(4^{2}\\) as \\(4 × 2 = 8\\), so the \\(16\\) looked wrong; but \\(4^{2} = 4 × 4 = 16\\) and the step is right. The first wrong line is Step 3, where \\(18 − 2\\) was done before the multiplication.",
        "misconceptionId": "G7-STEPCOUNT:d10-A"
      },
      {
        "text": "Step 2: \\(16 − 7 = 9\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(16 − 7 = 9\\). Expected the multiplication to come before the bracket, so \\(16 − 7\\) looked premature; but a bracket is worked out first and \\(16 − 7 = 9\\) is right. The first wrong line is Step 3, where \\(18 − 2\\) was done before the multiplication.",
        "misconceptionId": "G7-OPORDER:d10-B"
      },
      {
        "text": "Step 3: \\(18 − 2 = 16\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(9\\), so \\(2 × 9 = 18\\) must come before the subtraction, but Step 3 did \\(18 − 2 = 16\\) first. The right value is \\(18 − 18 = 0\\)."
      },
      {
        "text": "Step 4: \\(16 × 9 = 144\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(16 × 9 = 144\\). Picked the last line because the final answer is wrong, yet \\(16 × 9 = 144\\) is correct for the \\(16\\) it was given. The slip is earlier, in Step 3.",
        "misconceptionId": "G7-STEP:d10-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers brackets, powers or the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEPCOUNT:d10-A",
        "description": "Chose Step 1: \\(4^{2} = 16\\)",
        "rootCause": "Counting Pattern Step Misapplied — Took \\(4^{2}\\) as \\(4 × 2 = 8\\), so the \\(16\\) looked wrong; but \\(4^{2} = 4 × 4 = 16\\) and the step is right.",
        "remediation": "The first wrong line is Step 3, where \\(18 − 2\\) was done before the multiplication."
      },
      {
        "misconceptionId": "G7-OPORDER:d10-B",
        "description": "Chose Step 2: \\(16 − 7 = 9\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Expected the multiplication to come before the bracket, so \\(16 − 7\\) looked premature; but a bracket is worked out first and \\(16 − 7 = 9\\) is right.",
        "remediation": "The first wrong line is Step 3, where \\(18 − 2\\) was done before the multiplication."
      },
      {
        "misconceptionId": "G7-STEP:d10-D",
        "description": "Chose Step 4: \\(16 × 9 = 144\\)",
        "rootCause": "Error Location Misidentified — Picked the last line because the final answer is wrong, yet \\(16 × 9 = 144\\) is correct for the \\(16\\) it was given.",
        "remediation": "The slip is earlier, in Step 3."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Which of these has the greatest value?",
    "options": [
      {
        "text": "\\(\\sqrt[3]{−125} + 4^{2}\\)",
        "correct": true,
        "feedback": "Correct. The four values are \\((−2)^{3} + 4^{2} = 8\\), \\(\\sqrt[3]{−125} + 4^{2} = 11\\), \\(\\sqrt{144} − \\sqrt[3]{8} = 10\\) and \\(3^{2} + \\sqrt[3]{−27} = 6\\), so this one is the greatest because \\(\\sqrt[3]{−125} = −5\\) gives \\(−5 + 16 = 11\\)."
      },
      {
        "text": "\\((−2)^{3} + 4^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((−2)^{3} + 4^{2}\\). Read \\((−2)^{3}\\) as \\(8\\), dropping the minus sign, and added \\(8 + 16 = 24\\). But \\((−2)^{3} = −8\\), so the value is \\(−8 + 16 = 8\\).",
        "misconceptionId": "G7-SIGNRULE:d11-B"
      },
      {
        "text": "\\(\\sqrt{144} − \\sqrt[3]{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{144} − \\sqrt[3]{8}\\). Divided \\(144 ÷ 2 = 72\\) instead of taking the root, so \\(72 − 2 = 70\\) looked the largest. But \\(\\sqrt{144} = 12\\), so the value is \\(12 − 2 = 10\\).",
        "misconceptionId": "G7-ROOT:d11-C"
      },
      {
        "text": "\\(3^{2} + \\sqrt[3]{−27}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{2} + \\sqrt[3]{−27}\\). Read \\(\\sqrt[3]{−27}\\) as \\(3\\), dropping the minus sign, and added \\(9 + 3 = 12\\), which looked the largest. But \\(\\sqrt[3]{−27} = −3\\), so the value is \\(9 + (−3) = 6\\).",
        "misconceptionId": "G7-SIGNRULE:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers roots and powers, extended here beyond Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:d11-B",
        "description": "Chose \\((−2)^{3} + 4^{2}\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read \\((−2)^{3}\\) as \\(8\\), dropping the minus sign, and added \\(8 + 16 = 24\\).",
        "remediation": "But \\((−2)^{3} = −8\\), so the value is \\(−8 + 16 = 8\\)."
      },
      {
        "misconceptionId": "G7-ROOT:d11-C",
        "description": "Chose \\(\\sqrt{144} − \\sqrt[3]{8}\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(144 ÷ 2 = 72\\) instead of taking the root, so \\(72 − 2 = 70\\) looked the largest.",
        "remediation": "But \\(\\sqrt{144} = 12\\), so the value is \\(12 − 2 = 10\\)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d11-D",
        "description": "Chose \\(3^{2} + \\sqrt[3]{−27}\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Read \\(\\sqrt[3]{−27}\\) as \\(3\\), dropping the minus sign, and added \\(9 + 3 = 12\\), which looked the largest.",
        "remediation": "But \\(\\sqrt[3]{−27} = −3\\), so the value is \\(9 + (−3) = 6\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Divisible by \\(4\\) and by \\(6\\) means divisible by \\(24\\): which disproves it?",
    "options": [
      {
        "text": "the number \\(144\\)",
        "correct": false,
        "feedback": "Chose the number \\(144\\). Found \\(144 = 24 × 6\\) is divisible by \\(24\\), so it agrees with the claim, and an agreeing number cannot disprove it.",
        "misconceptionId": "G7-COUNTEREX:d12-A"
      },
      {
        "text": "the number \\(108\\)",
        "correct": true,
        "feedback": "Correct. \\(108 = 4 × 27\\) and \\(108 = 6 × 18\\), so it is divisible by \\(4\\) and by \\(6\\), but \\(24 × 4 = 96\\) and \\(24 × 5 = 120\\) skip it."
      },
      {
        "text": "the number \\(160\\)",
        "correct": false,
        "feedback": "Chose the number \\(160\\). Tested only \\(4\\), since \\(60 = 4 × 15\\), but \\(160 ÷ 6\\) leaves remainder \\(4\\), so it is not divisible by \\(6\\) and the claim says nothing about it.",
        "misconceptionId": "G7-COUNTEREX:d12-C"
      },
      {
        "text": "the number \\(126\\)",
        "correct": false,
        "feedback": "Chose the number \\(126\\). Tested only \\(6\\), since \\(1 + 2 + 6 = 9\\) and \\(126\\) is even, but \\(126 ÷ 4\\) leaves remainder \\(2\\), so it is not divisible by \\(4\\) and the claim says nothing about it.",
        "misconceptionId": "G7-COUNTEREX:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNTEREX:d12-A",
        "description": "Chose the number \\(144\\)",
        "rootCause": "Claim Accepted Without Checking It — Found \\(144 = 24 × 6\\) is divisible by \\(24\\), so it agrees with the claim, and an agreeing number cannot disprove it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-COUNTEREX:d12-C",
        "description": "Chose the number \\(160\\)",
        "rootCause": "Claim Accepted Without Checking It — Tested only \\(4\\), since \\(60 = 4 × 15\\), but \\(160 ÷ 6\\) leaves remainder \\(4\\), so it is not divisible by \\(6\\) and the claim says nothing about it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-COUNTEREX:d12-D",
        "description": "Chose the number \\(126\\)",
        "rootCause": "Claim Accepted Without Checking It — Tested only \\(6\\), since \\(1 + 2 + 6 = 9\\) and \\(126\\) is even, but \\(126 ÷ 4\\) leaves remainder \\(2\\), so it is not divisible by \\(4\\) and the claim says nothing about it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Which step is first wrong when finding \\(−15 − (−9) + 4\\)? Step 1: \\(−15 − (−9) = −15 − 9\\). Step 2: \\(−15 − 9 = −24\\). Step 3: \\(−24 + 4 = −20\\).",
    "options": [
      {
        "text": "Step 3: \\(−24 + 4 = −20\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(−24 + 4 = −20\\). Checked the last line, where \\(−24 + 4 = −20\\) is right, and took the odd-looking answer as a sign the error was there, though the working was wrong before this line.",
        "misconceptionId": "G7-PARITY:d13-A"
      },
      {
        "text": "Step 2: \\(−15 − 9 = −24\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(−15 − 9 = −24\\). Checked only the subtraction on this line, which is right as written, and missed that Step 1 had already changed − \\((−9)\\) into − \\(9\\).",
        "misconceptionId": "G7-STEP:d13-B"
      },
      {
        "text": "Step 1: \\(−15 − (−9) = −15 − 9\\)",
        "correct": true,
        "feedback": "Correct. Subtracting \\(−9\\) means adding \\(9\\), so Step 1 should be \\(−15 + 9 = −6\\), and then \\(−6 + 4 = −2\\); the error is in Step 1."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked each line on its own, \\(−15 − 9 = −24\\) and \\(−24 + 4 = −20\\), which are right as written, and did not compare the first line with the original sum.",
        "misconceptionId": "G7-PARTIAL:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers finding the first wrong step in a signed sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARITY:d13-A",
        "description": "Chose Step 3: \\(−24 + 4 = −20\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Checked the last line, where \\(−24 + 4 = −20\\) is right, and took the odd-looking answer as a sign the error was there, though the working was wrong before this line.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G7-STEP:d13-B",
        "description": "Chose Step 2: \\(−15 − 9 = −24\\)",
        "rootCause": "Error Location Misidentified — Checked only the subtraction on this line, which is right as written, and missed that Step 1 had already changed − \\((−9)\\) into − \\(9\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-PARTIAL:d13-D",
        "description": "Chose No step is wrong",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Checked each line on its own, \\(−15 − 9 = −24\\) and \\(−24 + 4 = −20\\), which are right as written, and did not compare the first line with the original sum.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Find the exponent: \\(2^{\\square} × 2^{5} ÷ 8 = 4^{3}\\).",
    "options": [
      {
        "text": "the exponent is \\(1\\)",
        "correct": false,
        "feedback": "Chose the exponent is \\(1\\). Undid only the × \\(2^{5}\\), \\(6 − 5 = 1\\), and forgot that the ÷ \\(8\\) also changes the index.",
        "misconceptionId": "G7-INDEX:d14-A"
      },
      {
        "text": "the exponent is \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(4^{3} = 64 = 2^{6}\\) and \\(8 = 2^{3}\\), so ☐ + \\(5 − 3 = 6\\); working back, ☐ = \\(6 − 5 + 3 = 4\\)."
      },
      {
        "text": "the exponent is \\(9\\)",
        "correct": false,
        "feedback": "Chose the exponent is \\(9\\). Read ÷ \\(8\\) as ÷ \\(2^{8}\\) and took \\(8\\) away, \\(9 + 5 − 8 = 6\\); but \\(8 = 2^{3}\\), so the ÷ \\(8\\) takes only \\(3\\) away.",
        "misconceptionId": "G7-INCOMPLETE:d14-C"
      },
      {
        "text": "the exponent is \\(3\\)",
        "correct": false,
        "feedback": "Chose the exponent is \\(3\\). Added the base's \\(2\\) and the index \\(3\\) of \\(4^{3}\\), \\(2 + 3 = 5\\), to make \\(2^{5}\\) instead of \\(2^{6}\\); then \\(3 + 5 − 3 = 5\\) fitted.",
        "misconceptionId": "G7-INDEX:d14-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d14-A",
        "description": "Chose the exponent is \\(1\\)",
        "rootCause": "Power Worked as Base Times Index — Undid only the × \\(2^{5}\\), \\(6 − 5 = 1\\), and forgot that the ÷ \\(8\\) also changes the index.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d14-C",
        "description": "Chose the exponent is \\(9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read ÷ \\(8\\) as ÷ \\(2^{8}\\) and took \\(8\\) away, \\(9 + 5 − 8 = 6\\); but \\(8 = 2^{3}\\), so the ÷ \\(8\\) takes only \\(3\\) away.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INDEX:d14-D",
        "description": "Chose the exponent is \\(3\\)",
        "rootCause": "Power Worked as Base Times Index — Added the base's \\(2\\) and the index \\(3\\) of \\(4^{3}\\), \\(2 + 3 = 5\\), to make \\(2^{5}\\) instead of \\(2^{6}\\); then \\(3 + 5 − 3 = 5\\) fitted.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Which number disproves: 'not divisible by \\(2\\), \\(3\\) or \\(5\\) means prime'?",
    "options": [
      {
        "text": "\\(77\\), because \\(77 = 7 × 11\\)",
        "correct": true,
        "feedback": "Correct. A disproof must be composite yet not divisible by \\(2\\), \\(3\\) or \\(5\\). \\(85\\) ends in \\(5\\), and \\(87\\) has digit sum \\(8 + 7 = 15\\), so both fail the condition; \\(89\\) is prime; \\(77\\) is odd, \\(7 + 7 = 14\\) and it does not end in \\(0\\) or \\(5\\), and \\(77 = 7 × 11\\)."
      },
      {
        "text": "\\(85\\), because \\(85 = 5 × 17\\)",
        "correct": false,
        "feedback": "Chose \\(85\\), because \\(85 = 5 × 17\\). Picked a composite number without checking the claim's condition: \\(5\\) divides \\(85\\), so \\(85\\) is divisible by one of \\(2\\), \\(3\\) or \\(5\\) and cannot disprove the claim.",
        "misconceptionId": "G7-PRIME:d15-B"
      },
      {
        "text": "\\(87\\), because \\(87 = 3 × 29\\)",
        "correct": false,
        "feedback": "Chose \\(87\\), because \\(87 = 3 × 29\\). Picked a composite number and stopped, but \\(8 + 7 = 15\\) is a multiple of \\(3\\), so \\(3\\) divides \\(87\\) and it breaks the condition of the claim.",
        "misconceptionId": "G7-PRIME:d15-C"
      },
      {
        "text": "\\(89\\), because \\(89\\) is not divisible by \\(2\\), \\(3\\) or \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(89\\), because \\(89\\) is not divisible by \\(2\\), \\(3\\) or \\(5\\). Took a number that meets the claim's condition, but \\(89\\) is prime (\\(7 × 12 = 84\\) and \\(7 × 13 = 91\\) miss it), so it agrees with the claim and disproves nothing.",
        "misconceptionId": "G7-PRIME:d15-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PRIME:d15-B",
        "description": "Chose \\(85\\), because \\(85 = 5 × 17\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Picked a composite number without checking the claim's condition: \\(5\\) divides \\(85\\), so \\(85\\) is divisible by one of \\(2\\), \\(3\\) or \\(5\\) and cannot disprove the claim.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-PRIME:d15-C",
        "description": "Chose \\(87\\), because \\(87 = 3 × 29\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Picked a composite number and stopped, but \\(8 + 7 = 15\\) is a multiple of \\(3\\), so \\(3\\) divides \\(87\\) and it breaks the condition of the claim.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-PRIME:d15-D",
        "description": "Chose \\(89\\), because \\(89\\) is not divisible by \\(2\\), \\(3\\) or \\(5\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Took a number that meets the claim's condition, but \\(89\\) is prime (\\(7 × 12 = 84\\) and \\(7 × 13 = 91\\) miss it), so it agrees with the claim and disproves nothing.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Judge: every natural number is an integer; a product of integers is always natural.",
    "options": [
      {
        "text": "Both are true, since every integer is natural",
        "correct": false,
        "feedback": "Chose Both are true, since every integer is natural. Took \"integer\" and \"natural\" to mean the same, so a product of integers would always be natural. But \\(−2\\) is an integer, and \\((−2) × 3 = −6\\) is not natural.",
        "misconceptionId": "G7-OTHER:d16-A"
      },
      {
        "text": "Both are false; \\(−2\\) is an integer but not a natural number",
        "correct": false,
        "feedback": "Chose Both are false; \\(−2\\) is an integer but not a natural number. Used \\(−2\\) against the first claim, but \\(−2\\) only refutes \"every integer is natural\". The first claim is true, since every natural number is an integer.",
        "misconceptionId": "G7-COUNTEREX:d16-B"
      },
      {
        "text": "Only the second is true; natural numbers are not integers",
        "correct": false,
        "feedback": "Chose Only the second is true; natural numbers are not integers. Treated the natural numbers as outside the integers, so the first claim failed. Every natural number, such as \\(5\\) in \\(1\\), \\(2\\), \\(3\\) …, is an integer.",
        "misconceptionId": "G7-COUNTEREX:d16-C"
      },
      {
        "text": "Only the first is true; \\((−2) × 3 = −6\\) is not natural",
        "correct": true,
        "feedback": "Correct. Every natural number is an integer, so the first is true. The second fails, since \\((−2) × 3 = −6\\) is an integer but not natural. Corrected: a product of integers is always an integer."
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers natural numbers as a set.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d16-A",
        "description": "Chose Both are true, since every integer is natural",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \"integer\" and \"natural\" to mean the same, so a product of integers would always be natural.",
        "remediation": "But \\(−2\\) is an integer, and \\((−2) × 3 = −6\\) is not natural."
      },
      {
        "misconceptionId": "G7-COUNTEREX:d16-B",
        "description": "Chose Both are false; \\(−2\\) is an integer but not a natural number",
        "rootCause": "Claim Accepted Without Checking It — Used \\(−2\\) against the first claim, but \\(−2\\) only refutes \"every integer is natural\".",
        "remediation": "The first claim is true, since every natural number is an integer."
      },
      {
        "misconceptionId": "G7-COUNTEREX:d16-C",
        "description": "Chose Only the second is true; natural numbers are not integers",
        "rootCause": "Claim Accepted Without Checking It — Treated the natural numbers as outside the integers, so the first claim failed.",
        "remediation": "Every natural number, such as \\(5\\) in \\(1\\), \\(2\\), \\(3\\) …, is an integer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "How many cube numbers between \\(−700\\) and \\(−20\\) are multiples of \\(4\\)?",
    "options": [
      {
        "text": "\\(3\\) cube numbers",
        "correct": true,
        "feedback": "Correct. The cubes in the range are \\(−27\\), \\(−64\\), \\(−125\\), \\(−216\\), \\(−343\\) and \\(−512\\), since \\(−8\\) is above \\(−20\\) and \\(−729\\) is below \\(−700\\). Of these, \\(−64 = 4 × (−16)\\), \\(−216 = 4 × (−54)\\) and \\(−512 = 4 × (−128)\\) are multiples of \\(4\\), so there are \\(3\\)."
      },
      {
        "text": "\\(4\\) cube numbers",
        "correct": false,
        "feedback": "Chose \\(4\\) cube numbers. Counted \\(−8\\) as well, because \\(−8 = 4 × (−2)\\) is a multiple of \\(4\\), but \\(−8\\) is greater than \\(−20\\) and lies outside the range. Only \\(−64\\), \\(−216\\) and \\(−512\\) count.",
        "misconceptionId": "G7-MULTIPLES:d17-B"
      },
      {
        "text": "\\(6\\) cube numbers",
        "correct": false,
        "feedback": "Chose \\(6\\) cube numbers. Counted every cube in the range, \\(−27\\), \\(−64\\), \\(−125\\), \\(−216\\), \\(−343\\) and \\(−512\\), and never tested for multiples of \\(4\\). Only \\(−64\\), \\(−216\\) and \\(−512\\) are multiples of \\(4\\).",
        "misconceptionId": "G7-ROOT:d17-C"
      },
      {
        "text": "\\(2\\) cube numbers",
        "correct": false,
        "feedback": "Chose \\(2\\) cube numbers. Tested the roots for multiples of \\(4\\), which keeps \\(−4\\) and \\(−8\\) but drops \\(−6\\). But \\((−6)^{3} = −216 = 4 × (−54)\\) is a multiple of \\(4\\) even though \\(−6\\) is not.",
        "misconceptionId": "G7-ROOT:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers roots and powers, extended here beyond Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTIPLES:d17-B",
        "description": "Chose \\(4\\) cube numbers",
        "rootCause": "Multiple Missed When Counting in a Table — Counted \\(−8\\) as well, because \\(−8 = 4 × (−2)\\) is a multiple of \\(4\\), but \\(−8\\) is greater than \\(−20\\) and lies outside the range.",
        "remediation": "Only \\(−64\\), \\(−216\\) and \\(−512\\) count."
      },
      {
        "misconceptionId": "G7-ROOT:d17-C",
        "description": "Chose \\(6\\) cube numbers",
        "rootCause": "Square and Cube Roots Confused — Counted every cube in the range, \\(−27\\), \\(−64\\), \\(−125\\), \\(−216\\), \\(−343\\) and \\(−512\\), and never tested for multiples of \\(4\\).",
        "remediation": "Only \\(−64\\), \\(−216\\) and \\(−512\\) are multiples of \\(4\\)."
      },
      {
        "misconceptionId": "G7-ROOT:d17-D",
        "description": "Chose \\(2\\) cube numbers",
        "rootCause": "Square and Cube Roots Confused — Tested the roots for multiples of \\(4\\), which keeps \\(−4\\) and \\(−8\\) but drops \\(−6\\).",
        "remediation": "But \\((−6)^{3} = −216 = 4 × (−54)\\) is a multiple of \\(4\\) even though \\(−6\\) is not."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which list holds every square between \\(50\\) and \\(300\\) that is divisible by \\(3\\)?",
    "options": [
      {
        "text": "\\(81\\), \\(225\\)",
        "correct": false,
        "feedback": "Chose \\(81\\), \\(225\\). Dropped \\(144\\) because it is even, but \\(1 + 4 + 4 = 9\\) is a multiple of \\(3\\), so \\(144 = 3 × 48\\) is divisible by \\(3\\).",
        "misconceptionId": "G7-DIVTEST:d18-A"
      },
      {
        "text": "\\(36\\), \\(81\\), \\(144\\), \\(225\\)",
        "correct": false,
        "feedback": "Chose \\(36\\), \\(81\\), \\(144\\), \\(225\\). Started the squares at \\(6^{2} = 36\\), but \\(36\\) is below \\(50\\), so it is outside the range.",
        "misconceptionId": "G7-ROOT:d18-B"
      },
      {
        "text": "\\(81\\), \\(144\\), \\(225\\), \\(324\\)",
        "correct": false,
        "feedback": "Chose \\(81\\), \\(144\\), \\(225\\), \\(324\\). Kept going to \\(18^{2} = 324\\), but \\(324\\) is above \\(300\\), so it is outside the range.",
        "misconceptionId": "G7-OTHER:d18-C"
      },
      {
        "text": "\\(81\\), \\(144\\), \\(225\\)",
        "correct": true,
        "feedback": "Correct. The squares between \\(50\\) and \\(300\\) are \\(64\\), \\(81\\), \\(100\\), \\(121\\), \\(144\\), \\(169\\), \\(196\\), \\(225\\), \\(256\\) and \\(289\\), and only \\(81\\), \\(144\\) and \\(225\\) have a digit sum divisible by \\(3\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DIVTEST:d18-A",
        "description": "Chose \\(81\\), \\(225\\)",
        "rootCause": "Divisibility Test Misapplied — Dropped \\(144\\) because it is even, but \\(1 + 4 + 4 = 9\\) is a multiple of \\(3\\), so \\(144 = 3 × 48\\) is divisible by \\(3\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G7-ROOT:d18-B",
        "description": "Chose \\(36\\), \\(81\\), \\(144\\), \\(225\\)",
        "rootCause": "Square and Cube Roots Confused — Started the squares at \\(6^{2} = 36\\), but \\(36\\) is below \\(50\\), so it is outside the range.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-OTHER:d18-C",
        "description": "Chose \\(81\\), \\(144\\), \\(225\\), \\(324\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Kept going to \\(18^{2} = 324\\), but \\(324\\) is above \\(300\\), so it is outside the range.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Find the missing number: \\((\\square − 7) × (−6) + 15 = 465\\).",
    "options": [
      {
        "text": "\\(−75\\)",
        "correct": false,
        "feedback": "Chose \\(−75\\). Undid the + \\(15\\) and the × \\((−6)\\), \\(465 − 15 = 450\\) and \\(450 ÷ (−6) = −75\\), but stopped before undoing the − \\(7\\) inside the bracket.",
        "misconceptionId": "G7-SUBNEG:d19-A"
      },
      {
        "text": "\\(−68\\)",
        "correct": true,
        "feedback": "Correct. Undo + \\(15\\): \\(465 − 15 = 450\\); undo × \\((−6)\\): \\(450 ÷ (−6) = −75\\); undo − \\(7\\): \\(−75 + 7 = −68\\). Check: \\((−68 − 7) × (−6) + 15 = 465\\)."
      },
      {
        "text": "\\(−82\\)",
        "correct": false,
        "feedback": "Chose \\(−82\\). Reached \\(−75\\) correctly, then subtracted \\(7\\) from it, \\(−75 − 7 = −82\\), instead of adding \\(7\\) to undo the − \\(7\\).",
        "misconceptionId": "G7-SUBNEG:d19-C"
      },
      {
        "text": "\\(−73\\)",
        "correct": false,
        "feedback": "Chose \\(−73\\). Added \\(15\\) instead of taking it away, \\(465 + 15 = 480\\), then \\(480 ÷ (−6) = −80\\) and \\(−80 + 7 = −73\\).",
        "misconceptionId": "G7-OPSWAP:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 7, as no Stage 7 source covers working back through a bracket and two operations to a blank.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SUBNEG:d19-A",
        "description": "Chose \\(−75\\)",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Undid the + \\(15\\) and the × \\((−6)\\), \\(465 − 15 = 450\\) and \\(450 ÷ (−6) = −75\\), but stopped before undoing the − \\(7\\) inside the bracket.",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      },
      {
        "misconceptionId": "G7-SUBNEG:d19-C",
        "description": "Chose \\(−82\\)",
        "rootCause": "Subtracting a Negative Not Turned Into Adding — Reached \\(−75\\) correctly, then subtracted \\(7\\) from it, \\(−75 − 7 = −82\\), instead of adding \\(7\\) to undo the − \\(7\\).",
        "remediation": "Subtracting a negative adds: 7 − (−2) = 9. Cancelling a negative change is subtracting it."
      },
      {
        "misconceptionId": "G7-OPSWAP:d19-D",
        "description": "Chose \\(−73\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(15\\) instead of taking it away, \\(465 + 15 = 480\\), then \\(480 ÷ (−6) = −80\\) and \\(−80 + 7 = −73\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Which step is first wrong? \\((2^{2} × 3)^{3} ÷ 6^{2}\\). Step 1: \\((2^{2} × 3)^{3} = 2^{6} × 3^{3}\\). Step 2: \\(6^{2} = 2^{2} × 3\\). Step 3: \\(2^{6} × 3^{3} ÷ (2^{2} × 3) = 2^{4} × 3^{2}\\). Step 4: \\(2^{4} × 3^{2} = 16 × 9 = 144\\).",
    "options": [
      {
        "text": "Step 1: \\((2^{2} × 3)^{3} = 2^{6} × 3^{3}\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\((2^{2} × 3)^{3} = 2^{6} × 3^{3}\\). Cubed only the \\(3\\) and added \\(3\\) to the \\(2\\)'s index, \\(2 + 3 = 5\\), so \\(2^{6}\\) looked wrong; but every factor in the bracket is cubed, so \\(2^{2}\\) gives \\(2^{6}\\) since \\(2 × 3 = 6\\).",
        "misconceptionId": "G7-INDEX:d20-A"
      },
      {
        "text": "Step 3: \\(2^{6} × 3^{3} ÷ (2^{2} × 3) = 2^{4} × 3^{2}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(2^{6} × 3^{3} ÷ (2^{2} × 3) = 2^{4} × 3^{2}\\). Added the indices of the 3s, \\(3 + 1 = 4\\), so \\(3^{2}\\) looked wrong; but ÷ takes away, \\(3 − 1 = 2\\), so Step 3 is right for the line before it. The slip is in Step 2.",
        "misconceptionId": "G7-STEP:d20-B"
      },
      {
        "text": "Step 2: \\(6^{2} = 2^{2} × 3\\)",
        "correct": true,
        "feedback": "Correct. \\(6^{2} = 36 = 2^{2} × 3^{2}\\), but Step 2 wrote \\(2^{2} × 3\\), which is only \\(12\\) and drops a \\(3\\). Right: \\(2^{6} × 3^{3} ÷ (2^{2} × 3^{2}) = 2^{4} × 3 = 48\\)."
      },
      {
        "text": "Step 4: \\(2^{4} × 3^{2} = 16 × 9 = 144\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(2^{4} × 3^{2} = 16 × 9 = 144\\). Picked the last line because \\(144\\) looked too large, but \\(16 × 9 = 144\\) is right for the powers it was given. The slip is earlier, in Step 2.",
        "misconceptionId": "G7-INDEX:d20-D"
      }
    ],
    "backward": "Power of a product, extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:d20-A",
        "description": "Chose Step 1: \\((2^{2} × 3)^{3} = 2^{6} × 3^{3}\\)",
        "rootCause": "Power Worked as Base Times Index — Cubed only the \\(3\\) and added \\(3\\) to the \\(2\\)'s index, \\(2 + 3 = 5\\), so \\(2^{6}\\) looked wrong; but every factor in the bracket is cubed, so \\(2^{2}\\) gives \\(2^{6}\\) since \\(2 × 3 = 6\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-STEP:d20-B",
        "description": "Chose Step 3: \\(2^{6} × 3^{3} ÷ (2^{2} × 3) = 2^{4} × 3^{2}\\)",
        "rootCause": "Error Location Misidentified — Added the indices of the 3s, \\(3 + 1 = 4\\), so \\(3^{2}\\) looked wrong; but ÷ takes away, \\(3 − 1 = 2\\), so Step 3 is right for the line before it.",
        "remediation": "The slip is in Step 2."
      },
      {
        "misconceptionId": "G7-INDEX:d20-D",
        "description": "Chose Step 4: \\(2^{4} × 3^{2} = 16 × 9 = 144\\)",
        "rootCause": "Power Worked as Base Times Index — Picked the last line because \\(144\\) looked too large, but \\(16 × 9 = 144\\) is right for the powers it was given.",
        "remediation": "The slip is earlier, in Step 2."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Two numbers have HCF \\(6\\) and LCM \\(180\\). One is \\(36\\); the other is?",
    "options": [
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Used the whole \\(2^{2}\\) of the LCM as well as the \\(3\\) and the missing \\(5\\), so \\(2^{2} × 3 × 5 = 60\\), but \\(36\\) and \\(60\\) share \\(2^{2} × 3 = 12\\), and the HCF must be \\(6\\).",
        "misconceptionId": "G7-HCFLCM:d21-A"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. \\(36 = 2^{2} × 3^{2}\\), HCF \\(6 = 2 × 3\\) and LCM \\(180 = 2^{2} × 3^{2} × 5\\). The other number has one \\(2\\) and one \\(3\\) (the HCF) and the \\(5\\) that \\(36\\) lacks, so \\(2 × 3 × 5 = 30\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Divided the LCM by the known number, \\(180 ÷ 36 = 5\\), and ignored the HCF, but \\(5\\) and \\(36\\) share only \\(1\\), and the HCF must be \\(6\\).",
        "misconceptionId": "G7-HCFLCM:d21-C"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Handed back the number already given, but \\(36\\) and \\(36\\) have HCF \\(36\\) and not \\(6\\).",
        "misconceptionId": "G7-HCFLCM:d21-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:d21-A",
        "description": "Chose \\(60\\)",
        "rootCause": "HCF and LCM Confused — Used the whole \\(2^{2}\\) of the LCM as well as the \\(3\\) and the missing \\(5\\), so \\(2^{2} × 3 × 5 = 60\\), but \\(36\\) and \\(60\\) share \\(2^{2} × 3 = 12\\), and the HCF must be \\(6\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:d21-C",
        "description": "Chose \\(5\\)",
        "rootCause": "HCF and LCM Confused — Divided the LCM by the known number, \\(180 ÷ 36 = 5\\), and ignored the HCF, but \\(5\\) and \\(36\\) share only \\(1\\), and the HCF must be \\(6\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:d21-D",
        "description": "Chose \\(36\\)",
        "rootCause": "HCF and LCM Confused — Handed back the number already given, but \\(36\\) and \\(36\\) have HCF \\(36\\) and not \\(6\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which is larger, \\(6 × (8 + \\sqrt{36}) − 5\\) or \\(4 × 5^{2} − 19\\), and by how much?",
    "options": [
      {
        "text": "\\(4 × 5^{2} − 19\\), by \\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × (8 + 6) − 5 = 6 × 14 − 5 = 79\\) and \\(4 × 25 − 19 = 81\\), so the second is larger by \\(81 − 79 = 2\\)."
      },
      {
        "text": "\\(6 × (8 + \\sqrt{36}) − 5\\), by \\(70\\)",
        "correct": false,
        "feedback": "Chose \\(6 × (8 + \\sqrt{36}) − 5\\), by \\(70\\). Halved \\(36\\) to get \\(18\\) for \\(\\sqrt{36}\\), so \\(6 × (8 + 18) − 5 = 6 × 26 − 5 = 151\\), and \\(151 − 81 = 70\\). The root is \\(6\\), since \\(6 × 6 = 36\\).",
        "misconceptionId": "G7-ROOT:d22-B"
      },
      {
        "text": "\\(6 × (8 + \\sqrt{36}) − 5\\), by \\(58\\)",
        "correct": false,
        "feedback": "Chose \\(6 × (8 + \\sqrt{36}) − 5\\), by \\(58\\). Read \\(5^{2}\\) as \\(5 × 2 = 10\\), so \\(4 × 10 − 19 = 21\\), and \\(79 − 21 = 58\\). The power is \\(5^{2} = 25\\), so \\(4 × 25 − 19 = 81\\).",
        "misconceptionId": "G7-INDEX:d22-C"
      },
      {
        "text": "\\(4 × 5^{2} − 19\\), by \\(32\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 5^{2} − 19\\), by \\(32\\). Ignored the bracket in the first expression, so \\(6 × 8 = 48\\) and \\(48 + 6 − 5 = 49\\) with \\(\\sqrt{36} = 6\\), and \\(81 − 49 = 32\\). With the bracket, \\(6 × 14 − 5 = 79\\).",
        "misconceptionId": "G7-OPORDER:d22-D"
      }
    ],
    "backward": "Declared extension: no Stage 7 source covers roots, powers or the order of operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:d22-B",
        "description": "Chose \\(6 × (8 + \\sqrt{36}) − 5\\), by \\(70\\)",
        "rootCause": "Square and Cube Roots Confused — Halved \\(36\\) to get \\(18\\) for \\(\\sqrt{36}\\), so \\(6 × (8 + 18) − 5 = 6 × 26 − 5 = 151\\), and \\(151 − 81 = 70\\).",
        "remediation": "The root is \\(6\\), since \\(6 × 6 = 36\\)."
      },
      {
        "misconceptionId": "G7-INDEX:d22-C",
        "description": "Chose \\(6 × (8 + \\sqrt{36}) − 5\\), by \\(58\\)",
        "rootCause": "Power Worked as Base Times Index — Read \\(5^{2}\\) as \\(5 × 2 = 10\\), so \\(4 × 10 − 19 = 21\\), and \\(79 − 21 = 58\\).",
        "remediation": "The power is \\(5^{2} = 25\\), so \\(4 × 25 − 19 = 81\\)."
      },
      {
        "misconceptionId": "G7-OPORDER:d22-D",
        "description": "Chose \\(4 × 5^{2} − 19\\), by \\(32\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Ignored the bracket in the first expression, so \\(6 × 8 = 48\\) and \\(48 + 6 − 5 = 49\\) with \\(\\sqrt{36} = 6\\), and \\(81 − 49 = 32\\).",
        "remediation": "With the bracket, \\(6 × 14 − 5 = 79\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Between which two consecutive integers does \\(\\sqrt[3]{−100} + 3^{2}\\) lie?",
    "options": [
      {
        "text": "\\(1\\) and \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) and \\(2\\). Read \\(3^{2}\\) as \\(3 × 2 = 6\\), then added \\(−5 + 6 = 1\\) and \\(−4 + 6 = 2\\). The square is \\(3 × 3 = 9\\), which gives \\(−5 + 9 = 4\\) and \\(−4 + 9 = 5\\).",
        "misconceptionId": "G7-ROOT:d23-A"
      },
      {
        "text": "\\(13\\) and \\(14\\)",
        "correct": false,
        "feedback": "Chose \\(13\\) and \\(14\\). Bracketed \\(\\sqrt[3]{100}\\) between \\(4\\) and \\(5\\), losing the minus sign, then added \\(4 + 9 = 13\\) and \\(5 + 9 = 14\\). But \\(\\sqrt[3]{−100}\\) lies between \\(−5\\) and \\(−4\\), so the sum lies between \\(−5 + 9 = 4\\) and \\(−4 + 9 = 5\\).",
        "misconceptionId": "G7-SIGNRULE:d23-B"
      },
      {
        "text": "\\(4\\) and \\(5\\)",
        "correct": true,
        "feedback": "Correct. \\((−5)^{3} = −125\\) is below \\(−100\\) and \\((−4)^{3} = −64\\) is above it, so \\(\\sqrt[3]{−100}\\) lies between \\(−5\\) and \\(−4\\). With \\(3^{2} = 9\\), the sum lies between \\(−5 + 9 = 4\\) and \\(−4 + 9 = 5\\)."
      },
      {
        "text": "\\(5\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(6\\). Stopped at the cubes \\(−64\\) and \\(−27\\) and went one step too near zero, so \\(−4 + 9 = 5\\) and \\(−3 + 9 = 6\\). But \\(−100\\) is below \\(−64\\), so the root is not between \\(−4\\) and \\(−3\\).",
        "misconceptionId": "G7-ROOT:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers roots and powers, extended here beyond Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:d23-A",
        "description": "Chose \\(1\\) and \\(2\\)",
        "rootCause": "Square and Cube Roots Confused — Read \\(3^{2}\\) as \\(3 × 2 = 6\\), then added \\(−5 + 6 = 1\\) and \\(−4 + 6 = 2\\).",
        "remediation": "The square is \\(3 × 3 = 9\\), which gives \\(−5 + 9 = 4\\) and \\(−4 + 9 = 5\\)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:d23-B",
        "description": "Chose \\(13\\) and \\(14\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Bracketed \\(\\sqrt[3]{100}\\) between \\(4\\) and \\(5\\), losing the minus sign, then added \\(4 + 9 = 13\\) and \\(5 + 9 = 14\\).",
        "remediation": "But \\(\\sqrt[3]{−100}\\) lies between \\(−5\\) and \\(−4\\), so the sum lies between \\(−5 + 9 = 4\\) and \\(−4 + 9 = 5\\)."
      },
      {
        "misconceptionId": "G7-ROOT:d23-D",
        "description": "Chose \\(5\\) and \\(6\\)",
        "rootCause": "Square and Cube Roots Confused — Stopped at the cubes \\(−64\\) and \\(−27\\) and went one step too near zero, so \\(−4 + 9 = 5\\) and \\(−3 + 9 = 6\\).",
        "remediation": "But \\(−100\\) is below \\(−64\\), so the root is not between \\(−4\\) and \\(−3\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Claim: HCF and LCM of \\(72\\) and \\(108\\) are both squares. Correct it if false.",
    "options": [
      {
        "text": "True",
        "correct": false,
        "feedback": "Chose True. Took the lower index of each prime for the LCM as well, so both came out \\(2^{2} × 3^{2} = 36\\), but the LCM takes the higher indices, \\(2^{3} × 3^{3} = 216\\), which is not a square.",
        "misconceptionId": "G7-HCFLCM:d24-A"
      },
      {
        "text": "False; neither is a square",
        "correct": false,
        "feedback": "Chose False; neither is a square. Gave the smaller number back as the HCF, \\(72 = 2^{3} × 3^{2}\\), but \\(108\\) is not a multiple of \\(72\\), so the HCF is \\(36 = 6^{2}\\).",
        "misconceptionId": "G7-HCFLCM:d24-B"
      },
      {
        "text": "False; the LCM is a square but the HCF is not",
        "correct": false,
        "feedback": "Chose False; the LCM is a square but the HCF is not. Swapped the two, calling \\(216\\) the HCF and \\(36\\) the LCM, but the HCF is \\(36\\), which is \\(6^{2}\\), and the LCM is \\(216\\).",
        "misconceptionId": "G7-HCFLCM:d24-C"
      },
      {
        "text": "False; the HCF is a square but the LCM is not",
        "correct": true,
        "feedback": "Correct. \\(72 = 2^{3} × 3^{2}\\) and \\(108 = 2^{2} × 3^{3}\\), so the HCF is \\(2^{2} × 3^{2} = 36 = 6^{2}\\), while the LCM \\(2^{3} × 3^{3} = 216\\) has odd indices and is not a square."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:d24-A",
        "description": "Chose True",
        "rootCause": "HCF and LCM Confused — Took the lower index of each prime for the LCM as well, so both came out \\(2^{2} × 3^{2} = 36\\), but the LCM takes the higher indices, \\(2^{3} × 3^{3} = 216\\), which is not a square.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:d24-B",
        "description": "Chose False; neither is a square",
        "rootCause": "HCF and LCM Confused — Gave the smaller number back as the HCF, \\(72 = 2^{3} × 3^{2}\\), but \\(108\\) is not a multiple of \\(72\\), so the HCF is \\(36 = 6^{2}\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:d24-C",
        "description": "Chose False; the LCM is a square but the HCF is not",
        "rootCause": "HCF and LCM Confused — Swapped the two, calling \\(216\\) the HCF and \\(36\\) the LCM, but the HCF is \\(36\\), which is \\(6^{2}\\), and the LCM is \\(216\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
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
    "question": "\\(192 = 12 − 4 × (\\square + 5)\\). Which number goes in the box?",
    "options": [
      {
        "text": "\\(−40\\)",
        "correct": false,
        "feedback": "Chose \\(−40\\). Found ☐ + \\(5 = −45\\) correctly, then added \\(5\\) to it, \\(−45 + 5 = −40\\), where the \\(5\\) inside the bracket has to be taken away.",
        "misconceptionId": "G7-OPORDER:r1-A"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Treated \\(4 × (\\square + 5)\\) as added to \\(12\\), so \\(192 − 12 = 180\\), then \\(180 ÷ 4 = 45\\) and \\(45 − 5 = 40\\), losing the sign of the part that is taken away.",
        "misconceptionId": "G7-ROOT:r1-B"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Worked \\(12 − 4 = 8\\) first, so \\(8 × (\\square + 5) = 192\\), then \\(192 ÷ 8 = 24\\) and \\(24 − 5 = 19\\), ignoring that the multiplication comes before the subtraction.",
        "misconceptionId": "G7-ROOT:r1-C"
      },
      {
        "text": "\\(−50\\)",
        "correct": true,
        "feedback": "Correct. The part \\(4 × (\\square + 5)\\) is taken from \\(12\\) to leave \\(192\\), so it equals \\(12 − 192 = −180\\); then \\(\\square + 5 = −180 ÷ 4 = −45\\) and \\(\\square = −45 − 5 = −50\\). Check: \\(12 − 4 × (−45) = 192\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back through a bracket and two operations to find a blank.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:r1-A",
        "description": "Chose \\(−40\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Found ☐ + \\(5 = −45\\) correctly, then added \\(5\\) to it, \\(−45 + 5 = −40\\), where the \\(5\\) inside the bracket has to be taken away.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G7-ROOT:r1-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Square and Cube Roots Confused — Treated \\(4 × (\\square + 5)\\) as added to \\(12\\), so \\(192 − 12 = 180\\), then \\(180 ÷ 4 = 45\\) and \\(45 − 5 = 40\\), losing the sign of the part that is taken away.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-ROOT:r1-C",
        "description": "Chose \\(19\\)",
        "rootCause": "Square and Cube Roots Confused — Worked \\(12 − 4 = 8\\) first, so \\(8 × (\\square + 5) = 192\\), then \\(192 ÷ 8 = 24\\) and \\(24 − 5 = 19\\), ignoring that the multiplication comes before the subtraction.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Which step is first wrong? \\(6^{2} ÷ 3^{2} × (2^{2})^{2}\\). Step 1: \\(6^{2} ÷ 3^{2} = 2^{2}\\). Step 2: \\((2^{2})^{2} = 2^{4}\\). Step 3: \\(2^{2} × 2^{4} = 2^{8}\\). Step 4: \\(2^{8} = 256\\).",
    "options": [
      {
        "text": "Step 1: \\(6^{2} ÷ 3^{2} = 2^{2}\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(6^{2} ÷ 3^{2} = 2^{2}\\). Divided the indices as well as the bases, \\(2 − 2 = 0\\), so a bare \\(2\\) looked expected; but with equal indices only the bases divide, \\(6 ÷ 3 = 2\\), and \\(36 ÷ 9 = 4 = 2^{2}\\).",
        "misconceptionId": "G7-INDEX:r2-A"
      },
      {
        "text": "Step 3: \\(2^{2} × 2^{4} = 2^{8}\\)",
        "correct": true,
        "feedback": "Correct. Multiplying powers of \\(2\\) adds the indices, \\(2 + 4 = 6\\), so Step 3 should give \\(2^{6} = 64\\); it multiplied them, \\(2 × 4 = 8\\)."
      },
      {
        "text": "Step 2: \\((2^{2})^{2} = 2^{4}\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\((2^{2})^{2} = 2^{4}\\). Multiplied the outer \\(2\\) into the base, \\(2 × 2^{2} = 8\\), so \\(2^{4}\\) looked too small; but \\((2^{2})^{2} = 2^{2} × 2^{2} = 2^{4}\\), since \\(2 × 2 = 4\\).",
        "misconceptionId": "G7-INDEX:r2-C"
      },
      {
        "text": "Step 4: \\(2^{8} = 256\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(2^{8} = 256\\). Mistook \\(2^{8}\\) for \\(2 × 8 = 16\\) and rejected the \\(256\\); yet \\(2^{8} = 256\\) holds, so Step 4 only repeats the index Step 3 produced.",
        "misconceptionId": "G7-STEP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting a wrong step in index-law working; extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:r2-A",
        "description": "Chose Step 1: \\(6^{2} ÷ 3^{2} = 2^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Divided the indices as well as the bases, \\(2 − 2 = 0\\), so a bare \\(2\\) looked expected; but with equal indices only the bases divide, \\(6 ÷ 3 = 2\\), and \\(36 ÷ 9 = 4 = 2^{2}\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:r2-C",
        "description": "Chose Step 2: \\((2^{2})^{2} = 2^{4}\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the outer \\(2\\) into the base, \\(2 × 2^{2} = 8\\), so \\(2^{4}\\) looked too small; but \\((2^{2})^{2} = 2^{2} × 2^{2} = 2^{4}\\), since \\(2 × 2 = 4\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-STEP:r2-D",
        "description": "Chose Step 4: \\(2^{8} = 256\\)",
        "rootCause": "Error Location Misidentified — Mistook \\(2^{8}\\) for \\(2 × 8 = 16\\) and rejected the \\(256\\); yet \\(2^{8} = 256\\) holds, so Step 4 only repeats the index Step 3 produced.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "The HCF of \\(28\\) and ☐ is \\(4\\); their LCM is \\(252\\). Find ☐.",
    "options": [
      {
        "text": "☐ = \\(63\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(63\\). Divided the LCM by the HCF, \\(252 ÷ 4 = 63\\), but \\(28\\) and \\(63\\) share \\(7\\), so their HCF is \\(7\\) and not \\(4\\).",
        "misconceptionId": "G7-HCFLCM:r3-A"
      },
      {
        "text": "☐ = \\(24\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(24\\). Read the \\(3^{2}\\) of the LCM as \\(3 × 2 = 6\\) and multiplied by the HCF, so \\(4 × 6 = 24\\), but \\(3^{2} = 9\\) and \\(4 × 9 = 36\\).",
        "misconceptionId": "G7-HCFLCM:r3-B"
      },
      {
        "text": "☐ = \\(36\\)",
        "correct": true,
        "feedback": "Correct. \\(28 = 2^{2} × 7\\) and \\(252 = 2^{2} × 3^{2} × 7\\). The missing number holds the HCF \\(2^{2}\\) and the \\(3^{2}\\) that \\(28\\) lacks, but no \\(7\\), so \\(2^{2} × 3^{2} = 36\\)."
      },
      {
        "text": "☐ = \\(28\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(28\\). Repeated the \\(28\\) printed in the stem as the answer, which would make the pair \\(28\\) and \\(28\\), but then the LCM is \\(28\\) and not \\(252\\).",
        "misconceptionId": "G7-HCFLCM:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing number from an HCF and an LCM.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:r3-A",
        "description": "Chose ☐ = \\(63\\)",
        "rootCause": "HCF and LCM Confused — Divided the LCM by the HCF, \\(252 ÷ 4 = 63\\), but \\(28\\) and \\(63\\) share \\(7\\), so their HCF is \\(7\\) and not \\(4\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:r3-B",
        "description": "Chose ☐ = \\(24\\)",
        "rootCause": "HCF and LCM Confused — Read the \\(3^{2}\\) of the LCM as \\(3 × 2 = 6\\) and multiplied by the HCF, so \\(4 × 6 = 24\\), but \\(3^{2} = 9\\) and \\(4 × 9 = 36\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:r3-D",
        "description": "Chose ☐ = \\(28\\)",
        "rootCause": "HCF and LCM Confused — Repeated the \\(28\\) printed in the stem as the answer, which would make the pair \\(28\\) and \\(28\\), but then the LCM is \\(28\\) and not \\(252\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Which is larger, \\(3 × (4 + \\sqrt[3]{64}) − 5\\) or \\(44 − 7 × (−2)^{2}\\), and by how much?",
    "options": [
      {
        "text": "\\(3 × (4 + \\sqrt[3]{64}) − 5\\), by \\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × (4 + 4) − 5 = 3 × 8 − 5 = 19\\) and \\(44 − 7 × 4 = 44 − 28 = 16\\), so the first is larger by \\(19 − 16 = 3\\)."
      },
      {
        "text": "\\(44 − 7 × (−2)^{2}\\), by \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(44 − 7 × (−2)^{2}\\), by \\(5\\). Ignored the bracket in the first expression, so \\(3 × 4 = 12\\) and \\(12 + 4 − 5 = 11\\) with \\(\\sqrt[3]{64} = 4\\), and \\(16 − 11 = 5\\). With the bracket, \\(3 × 8 − 5 = 19\\).",
        "misconceptionId": "G7-OPORDER:r4-B"
      },
      {
        "text": "\\(3 × (4 + \\sqrt[3]{64}) − 5\\), by \\(15\\)",
        "correct": false,
        "feedback": "Chose \\(3 × (4 + \\sqrt[3]{64}) − 5\\), by \\(15\\). Read \\(\\sqrt[3]{64}\\) as the square root \\(8\\), so \\(3 × (4 + 8) − 5 = 31\\), and \\(31 − 16 = 15\\). The cube root is \\(4\\), since \\(4 × 4 × 4 = 64\\).",
        "misconceptionId": "G7-ROOT:r4-C"
      },
      {
        "text": "\\(44 − 7 × (−2)^{2}\\), by \\(53\\)",
        "correct": false,
        "feedback": "Chose \\(44 − 7 × (−2)^{2}\\), by \\(53\\). Read \\((−2)^{2}\\) as \\(−4\\), so \\(44 − 7 × (−4) = 44 + 28 = 72\\), and \\(72 − 19 = 53\\). The square of \\(−2\\) is positive: \\((−2)^{2} = 4\\).",
        "misconceptionId": "G7-ROOT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two expressions with brackets, a root and a power.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:r4-B",
        "description": "Chose \\(44 − 7 × (−2)^{2}\\), by \\(5\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Ignored the bracket in the first expression, so \\(3 × 4 = 12\\) and \\(12 + 4 − 5 = 11\\) with \\(\\sqrt[3]{64} = 4\\), and \\(16 − 11 = 5\\).",
        "remediation": "With the bracket, \\(3 × 8 − 5 = 19\\)."
      },
      {
        "misconceptionId": "G7-ROOT:r4-C",
        "description": "Chose \\(3 × (4 + \\sqrt[3]{64}) − 5\\), by \\(15\\)",
        "rootCause": "Square and Cube Roots Confused — Read \\(\\sqrt[3]{64}\\) as the square root \\(8\\), so \\(3 × (4 + 8) − 5 = 31\\), and \\(31 − 16 = 15\\).",
        "remediation": "The cube root is \\(4\\), since \\(4 × 4 × 4 = 64\\)."
      },
      {
        "misconceptionId": "G7-ROOT:r4-D",
        "description": "Chose \\(44 − 7 × (−2)^{2}\\), by \\(53\\)",
        "rootCause": "Square and Cube Roots Confused — Read \\((−2)^{2}\\) as \\(−4\\), so \\(44 − 7 × (−4) = 44 + 28 = 72\\), and \\(72 − 19 = 53\\).",
        "remediation": "The square of \\(−2\\) is positive: \\((−2)^{2} = 4\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "Which two consecutive integers enclose \\(4^{2} + \\sqrt[3]{−30}\\)?",
    "options": [
      {
        "text": "\\(12\\) and \\(13\\)",
        "correct": true,
        "feedback": "Correct. \\((−4)^{3} = −64\\) is below \\(−30\\) and \\((−3)^{3} = −27\\) is above it, so \\(\\sqrt[3]{−30}\\) lies between \\(−4\\) and \\(−3\\). Adding \\(4^{2} = 16\\) gives \\(12\\) and \\(13\\)."
      },
      {
        "text": "\\(−4\\) and \\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\) and \\(−3\\). Bracketed \\(\\sqrt[3]{−30}\\) on its own, since \\((−4)^{3} = −64\\) and \\((−3)^{3} = −27\\) enclose \\(−30\\), and never added the square. Adding \\(16\\) gives \\(16 + (−4) = 12\\) and \\(16 + (−3) = 13\\).",
        "misconceptionId": "G7-ROOT:r5-B"
      },
      {
        "text": "\\(60\\) and \\(61\\)",
        "correct": false,
        "feedback": "Chose \\(60\\) and \\(61\\). Cubed \\(4\\) instead of squaring it, \\(4 × 4 × 4 = 64\\), then added \\(64 + (−4) = 60\\) and \\(64 + (−3) = 61\\). The square is \\(4 × 4 = 16\\), so the sums are \\(12\\) and \\(13\\).",
        "misconceptionId": "G7-OPSWAP:r5-C"
      },
      {
        "text": "\\(11\\) and \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(11\\) and \\(12\\). Moved the bracket one place further from zero to \\(−5\\) and \\(−4\\), so \\(16 + (−5) = 11\\) and \\(16 + (−4) = 12\\). But \\(−30\\) is above \\((−4)^{3} = −64\\), so the root lies between \\(−4\\) and \\(−3\\).",
        "misconceptionId": "G7-OPORDER:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing a root between two integers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:r5-B",
        "description": "Chose \\(−4\\) and \\(−3\\)",
        "rootCause": "Square and Cube Roots Confused — Bracketed \\(\\sqrt[3]{−30}\\) on its own, since \\((−4)^{3} = −64\\) and \\((−3)^{3} = −27\\) enclose \\(−30\\), and never added the square.",
        "remediation": "Adding \\(16\\) gives \\(16 + (−4) = 12\\) and \\(16 + (−3) = 13\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r5-C",
        "description": "Chose \\(60\\) and \\(61\\)",
        "rootCause": "Wrong Operation Substituted — Cubed \\(4\\) instead of squaring it, \\(4 × 4 × 4 = 64\\), then added \\(64 + (−4) = 60\\) and \\(64 + (−3) = 61\\).",
        "remediation": "The square is \\(4 × 4 = 16\\), so the sums are \\(12\\) and \\(13\\)."
      },
      {
        "misconceptionId": "G7-OPORDER:r5-D",
        "description": "Chose \\(11\\) and \\(12\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Moved the bracket one place further from zero to \\(−5\\) and \\(−4\\), so \\(16 + (−5) = 11\\) and \\(16 + (−4) = 12\\).",
        "remediation": "But \\(−30\\) is above \\((−4)^{3} = −64\\), so the root lies between \\(−4\\) and \\(−3\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Claim: HCF and LCM of \\(24\\) and \\(54\\) are both cubes. Which is right?",
    "options": [
      {
        "text": "True",
        "correct": false,
        "feedback": "Chose True. Took the higher index of each prime for the HCF as well, so both became \\(2^{3} × 3^{3} = 216\\), but the HCF takes the lower indices, \\(2 × 3 = 6\\).",
        "misconceptionId": "G7-HCFLCM:r6-A"
      },
      {
        "text": "False; the LCM is a cube but the HCF is not",
        "correct": true,
        "feedback": "Correct. \\(24 = 2^{3} × 3\\) and \\(54 = 2 × 3^{3}\\), so the HCF is \\(2 × 3 = 6\\), which is not a cube, and the LCM is \\(2^{3} × 3^{3} = 216 = 6^{3}\\), a cube."
      },
      {
        "text": "False; the HCF is a cube but the LCM is not",
        "correct": false,
        "feedback": "Chose False; the HCF is a cube but the LCM is not. Mixed up the names, so the HCF became \\(216 = 6^{3}\\) and the LCM became \\(6\\), but \\(6\\) is the HCF and \\(216\\) is the LCM.",
        "misconceptionId": "G7-HCFLCM:r6-C"
      },
      {
        "text": "False; neither is a cube",
        "correct": false,
        "feedback": "Chose False; neither is a cube. Handed back the smaller number \\(24\\) as the HCF and multiplied the two numbers to get the LCM, so neither looked like a cube, but \\(6\\) is the HCF and \\(216\\) is the LCM.",
        "misconceptionId": "G7-HCFLCM:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about an HCF and an LCM.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HCFLCM:r6-A",
        "description": "Chose True",
        "rootCause": "HCF and LCM Confused — Took the higher index of each prime for the HCF as well, so both became \\(2^{3} × 3^{3} = 216\\), but the HCF takes the lower indices, \\(2 × 3 = 6\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:r6-C",
        "description": "Chose False; the HCF is a cube but the LCM is not",
        "rootCause": "HCF and LCM Confused — Mixed up the names, so the HCF became \\(216 = 6^{3}\\) and the LCM became \\(6\\), but \\(6\\) is the HCF and \\(216\\) is the LCM.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G7-HCFLCM:r6-D",
        "description": "Chose False; neither is a cube",
        "rootCause": "HCF and LCM Confused — Handed back the smaller number \\(24\\) as the HCF and multiplied the two numbers to get the LCM, so neither looked like a cube, but \\(6\\) is the HCF and \\(216\\) is the LCM.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Integer operations, estimation and context",
    "question": "Which step is first wrong when finding \\(12 − 20 + (−8) + 5\\)? Step 1: \\(12 − 20 = −8\\). Step 2: \\(−8 + (−8) = 0\\). Step 3: \\(0 + 5 = 5\\).",
    "options": [
      {
        "text": "Step 1: \\(12 − 20 = −8\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(12 − 20 = −8\\). Picked the line where a bigger number is taken from a smaller one, expecting trouble there, but \\(20 − 12 = 8\\) with a minus sign makes \\(−8\\) correct.",
        "misconceptionId": "G7-SIGNRULE:r7-A"
      },
      {
        "text": "Step 3: \\(0 + 5 = 5\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(0 + 5 = 5\\). Checked the last line, where \\(0 + 5 = 5\\) is right for the number carried in, and stopped looking before the line that produced the \\(0\\).",
        "misconceptionId": "G7-CARRY:r7-B"
      },
      {
        "text": "Step 2: \\(−8 + (−8) = 0\\)",
        "correct": true,
        "feedback": "Correct. Two minus numbers add to a minus number, so \\(−8 + (−8) = −16\\), not \\(0\\); Step 2 is first wrong, and the answer should be \\(−16 + 5 = −11\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked that \\(12 − 20 = −8\\) and \\(0 + 5 = 5\\) hold, and accepted \\(−8 + (−8) = 0\\) without testing it, though two minus numbers add to a minus number.",
        "misconceptionId": "G7-SIGN:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong step in a signed sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGNRULE:r7-A",
        "description": "Chose Step 1: \\(12 − 20 = −8\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Picked the line where a bigger number is taken from a smaller one, expecting trouble there, but \\(20 − 12 = 8\\) with a minus sign makes \\(−8\\) correct.",
        "remediation": "Count the negative factors: an even number gives a positive result, an odd number a negative one; a factor of 0 gives 0."
      },
      {
        "misconceptionId": "G7-CARRY:r7-B",
        "description": "Chose Step 3: \\(0 + 5 = 5\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Checked the last line, where \\(0 + 5 = 5\\) is right for the number carried in, and stopped looking before the line that produced the \\(0\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G7-SIGN:r7-D",
        "description": "Chose No step is wrong",
        "rootCause": "Sign Error (Negative Numbers) — Checked that \\(12 − 20 = −8\\) and \\(0 + 5 = 5\\) hold, and accepted \\(−8 + (−8) = 0\\) without testing it, though two minus numbers add to a minus number.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices and index laws",
    "question": "Find the exponent: \\(3^{3} ÷ 3^{\\square} × 3^{4} = 3^{6}\\).",
    "options": [
      {
        "text": "the exponent is \\(5\\)",
        "correct": false,
        "feedback": "Chose the exponent is \\(5\\). Treated the missing index as the dividend and worked back from \\(6\\) by adding \\(3\\) and taking away \\(4\\): \\(6 + 3 − 4 = 5\\).",
        "misconceptionId": "G7-INDEX:r8-A"
      },
      {
        "text": "the exponent is \\(7\\)",
        "correct": false,
        "feedback": "Chose the exponent is \\(7\\). Balanced the missing index plus \\(3\\) against \\(6\\) plus \\(4\\), which gives \\(6 + 4 − 3 = 7\\).",
        "misconceptionId": "G7-INDEX:r8-B"
      },
      {
        "text": "the exponent is \\(2\\)",
        "correct": false,
        "feedback": "Chose the exponent is \\(2\\). Ignored the \\(3^{3}\\) and solved the missing index plus \\(4\\) equals \\(6\\), which gives \\(6 − 4 = 2\\).",
        "misconceptionId": "G7-INDEX:r8-C"
      },
      {
        "text": "the exponent is \\(1\\)",
        "correct": true,
        "feedback": "Correct. The indices satisfy \\(3\\) minus the missing index plus \\(4\\) equals \\(6\\), so the missing index is \\(3 + 4 − 6 = 1\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing exponent with two laws.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INDEX:r8-A",
        "description": "Chose the exponent is \\(5\\)",
        "rootCause": "Power Worked as Base Times Index — Treated the missing index as the dividend and worked back from \\(6\\) by adding \\(3\\) and taking away \\(4\\): \\(6 + 3 − 4 = 5\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:r8-B",
        "description": "Chose the exponent is \\(7\\)",
        "rootCause": "Power Worked as Base Times Index — Balanced the missing index plus \\(3\\) against \\(6\\) plus \\(4\\), which gives \\(6 + 4 − 3 = 7\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G7-INDEX:r8-C",
        "description": "Chose the exponent is \\(2\\)",
        "rootCause": "Power Worked as Base Times Index — Ignored the \\(3^{3}\\) and solved the missing index plus \\(4\\) equals \\(6\\), which gives \\(6 − 4 = 2\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, multiples, primes and HCF/LCM",
    "question": "Which statement about \\(119\\) is correct?",
    "options": [
      {
        "text": "\\(119\\) is composite, because \\(119 = 7 × 17\\)",
        "correct": true,
        "feedback": "Correct. \\(119\\) is odd, does not end in \\(0\\) or \\(5\\), and \\(1 + 1 + 9 = 11\\) is not a multiple of \\(3\\), but \\(7 × 17 = 119\\), a factor besides \\(1\\) and \\(119\\), so \\(119\\) is composite."
      },
      {
        "text": "\\(119\\) is prime, because it is not in the \\(10 × 10\\) table",
        "correct": false,
        "feedback": "Chose \\(119\\) is prime, because it is not in the \\(10 × 10\\) table. Looked for \\(119\\) only among products of numbers up to \\(10\\), but \\(17\\) lies outside that table, so \\(7 × 17 = 119\\) was missed.",
        "misconceptionId": "G7-MULTIPLES:r9-B"
      },
      {
        "text": "\\(119\\) is prime, because \\(2\\), \\(3\\) and \\(5\\) do not divide it",
        "correct": false,
        "feedback": "Chose \\(119\\) is prime, because \\(2\\), \\(3\\) and \\(5\\) do not divide it. Tested the first three primes and stopped there, but \\(7\\) also divides \\(119\\) because \\(7 × 17 = 119\\).",
        "misconceptionId": "G7-PRIME:r9-C"
      },
      {
        "text": "\\(119\\) is composite, because \\(1 + 1 + 9 = 11\\) is not a multiple of \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(119\\) is composite, because \\(1 + 1 + 9 = 11\\) is not a multiple of \\(3\\). Used the digit sum the wrong way round: a sum that is not a multiple of \\(3\\) only shows that \\(3\\) does not divide \\(119\\), and \\(119\\) is composite because \\(7 × 17 = 119\\).",
        "misconceptionId": "G7-DIVRULE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether a number is prime.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTIPLES:r9-B",
        "description": "Chose \\(119\\) is prime, because it is not in the \\(10 × 10\\) table",
        "rootCause": "Multiple Missed When Counting in a Table — Looked for \\(119\\) only among products of numbers up to \\(10\\), but \\(17\\) lies outside that table, so \\(7 × 17 = 119\\) was missed.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-PRIME:r9-C",
        "description": "Chose \\(119\\) is prime, because \\(2\\), \\(3\\) and \\(5\\) do not divide it",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Tested the first three primes and stopped there, but \\(7\\) also divides \\(119\\) because \\(7 × 17 = 119\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G7-DIVRULE:r9-D",
        "description": "Chose \\(119\\) is composite, because \\(1 + 1 + 9 = 11\\) is not a multiple of \\(3\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Used the digit sum the wrong way round: a sum that is not a multiple of \\(3\\) only shows that \\(3\\) does not divide \\(119\\), and \\(119\\) is composite because \\(7 × 17 = 119\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Order of operations and number types",
    "question": "Judge: every integer is natural; a difference of natural numbers is an integer.",
    "options": [
      {
        "text": "Both are true, since integers are natural numbers",
        "correct": false,
        "feedback": "Chose Both are true, since integers are natural numbers. Took the integers to be the natural numbers, so \\(−2\\) would be natural. The natural numbers start at \\(1\\), so \\(−2\\) is an integer but not natural.",
        "misconceptionId": "G7-OTHER:r10-A"
      },
      {
        "text": "Only the first is true; \\(4 − 9 = −5\\) is not an integer",
        "correct": false,
        "feedback": "Chose Only the first is true; \\(4 − 9 = −5\\) is not an integer. Treated a negative result as outside the integers, and so rejected the second claim. The number \\(−5\\) is an integer, so the second claim holds and \\(−2\\) breaks the first.",
        "misconceptionId": "G7-COUNTEREX:r10-B"
      },
      {
        "text": "Only the second is true; \\(−2\\) is an integer but not natural",
        "correct": true,
        "feedback": "Correct. The first fails, since \\(−2\\) is an integer but not natural. The second holds, since a difference such as \\(4 − 9 = −5\\) is always an integer."
      },
      {
        "text": "Both are false; \\(4 − 9 = −5\\) is not natural",
        "correct": false,
        "feedback": "Chose Both are false; \\(4 − 9 = −5\\) is not natural. Used \\(4 − 9 = −5\\) against the second claim, which only says the difference is an integer. The number \\(−5\\) is an integer, so only the first claim is false.",
        "misconceptionId": "G7-COUNTEREX:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging claims about natural numbers and integers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r10-A",
        "description": "Chose Both are true, since integers are natural numbers",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the integers to be the natural numbers, so \\(−2\\) would be natural.",
        "remediation": "The natural numbers start at \\(1\\), so \\(−2\\) is an integer but not natural."
      },
      {
        "misconceptionId": "G7-COUNTEREX:r10-B",
        "description": "Chose Only the first is true; \\(4 − 9 = −5\\) is not an integer",
        "rootCause": "Claim Accepted Without Checking It — Treated a negative result as outside the integers, and so rejected the second claim.",
        "remediation": "The number \\(−5\\) is an integer, so the second claim holds and \\(−2\\) breaks the first."
      },
      {
        "misconceptionId": "G7-COUNTEREX:r10-D",
        "description": "Chose Both are false; \\(4 − 9 = −5\\) is not natural",
        "rootCause": "Claim Accepted Without Checking It — Used \\(4 − 9 = −5\\) against the second claim, which only says the difference is an integer.",
        "remediation": "The number \\(−5\\) is an integer, so only the first claim is false."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Squares, cubes and roots",
    "question": "How many integers ☐ satisfy \\(−800\\) \\(&lt;\\) ☐³ \\(&lt;\\) \\(−20\\) with ☐³ odd?",
    "options": [
      {
        "text": "\\(7\\) integers",
        "correct": false,
        "feedback": "Chose \\(7\\) integers. Counted every integer ☐ from \\(−9\\) to \\(−3\\) without testing whether ☐³ is odd. Only ☐ = \\(−9\\), \\(−7\\), \\(−5\\) and \\(−3\\) give odd cubes.",
        "misconceptionId": "G7-PARITY:r11-A"
      },
      {
        "text": "\\(4\\) integers",
        "correct": true,
        "feedback": "Correct. ☐ = \\(−9\\) to \\(−3\\) give cubes from \\(−729\\) to \\(−27\\), all inside the range, and an odd cube needs an odd ☐. So ☐ = \\(−9\\), \\(−7\\), \\(−5\\) and \\(−3\\) give \\(4\\)."
      },
      {
        "text": "\\(3\\) integers",
        "correct": false,
        "feedback": "Chose \\(3\\) integers. Counted the even ☐ = \\(−8\\), \\(−6\\) and \\(−4\\), whose cubes \\(−512\\), \\(−216\\) and \\(−64\\) are even. An odd cube needs an odd ☐, so the count is for \\(−9\\), \\(−7\\), \\(−5\\) and \\(−3\\).",
        "misconceptionId": "G7-ROOT:r11-C"
      },
      {
        "text": "\\(2\\) integers",
        "correct": false,
        "feedback": "Chose \\(2\\) integers. Counted only the odd numbers strictly between \\(−9\\) and \\(−3\\), which are \\(−7\\) and \\(−5\\). But \\((−9)^{3} = −729\\) and \\((−3)^{3} = −27\\) are inside the range and odd, so both ends count too.",
        "misconceptionId": "G7-SIGNRULE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting cube numbers in a range.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARITY:r11-A",
        "description": "Chose \\(7\\) integers",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Counted every integer ☐ from \\(−9\\) to \\(−3\\) without testing whether ☐³ is odd.",
        "remediation": "Only ☐ = \\(−9\\), \\(−7\\), \\(−5\\) and \\(−3\\) give odd cubes."
      },
      {
        "misconceptionId": "G7-ROOT:r11-C",
        "description": "Chose \\(3\\) integers",
        "rootCause": "Square and Cube Roots Confused — Counted the even ☐ = \\(−8\\), \\(−6\\) and \\(−4\\), whose cubes \\(−512\\), \\(−216\\) and \\(−64\\) are even.",
        "remediation": "An odd cube needs an odd ☐, so the count is for \\(−9\\), \\(−7\\), \\(−5\\) and \\(−3\\)."
      },
      {
        "misconceptionId": "G7-SIGNRULE:r11-D",
        "description": "Chose \\(2\\) integers",
        "rootCause": "Sign Rule for Products and Quotients Confused — Counted only the odd numbers strictly between \\(−9\\) and \\(−3\\), which are \\(−7\\) and \\(−5\\).",
        "remediation": "But \\((−9)^{3} = −729\\) and \\((−3)^{3} = −27\\) are inside the range and odd, so both ends count too."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "How many cubes below \\(800\\) are multiples of \\(4\\)?",
    "options": [
      {
        "text": "\\(9\\) cubes",
        "correct": false,
        "feedback": "Chose \\(9\\) cubes. Listed every cube below \\(800\\), from \\(1^{3}\\) to \\(9^{3}\\), and never tested divisibility by \\(4\\).",
        "misconceptionId": "G7-ROOT:r12-A"
      },
      {
        "text": "\\(3\\) cubes",
        "correct": false,
        "feedback": "Chose \\(3\\) cubes. Tested \\(216\\) by its last digit \\(6\\) alone and dropped it, but \\(216\\) ends in \\(16\\) and \\(16 = 4 × 4\\), so \\(216\\) is a multiple of \\(4\\).",
        "misconceptionId": "G7-DIVRULE:r12-B"
      },
      {
        "text": "\\(2\\) cubes",
        "correct": false,
        "feedback": "Chose \\(2\\) cubes. Kept only \\(64\\) and \\(512\\), the powers of \\(2\\) above \\(8\\), but \\(8 = 4 × 2\\) and \\(216 = 4 × 54\\) are multiples of \\(4\\) too.",
        "misconceptionId": "G7-INDEX:r12-C"
      },
      {
        "text": "\\(4\\) cubes",
        "correct": true,
        "feedback": "Correct. The cubes below \\(800\\) are \\(1\\), \\(8\\), \\(27\\), \\(64\\), \\(125\\), \\(216\\), \\(343\\), \\(512\\) and \\(729\\), and \\(8\\), \\(64\\), \\(216\\) and \\(512\\) are multiples of \\(4\\), which is \\(4\\) cubes."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding every square that meets a divisibility condition.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROOT:r12-A",
        "description": "Chose \\(9\\) cubes",
        "rootCause": "Square and Cube Roots Confused — Listed every cube below \\(800\\), from \\(1^{3}\\) to \\(9^{3}\\), and never tested divisibility by \\(4\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G7-DIVRULE:r12-B",
        "description": "Chose \\(3\\) cubes",
        "rootCause": "Divisibility Test Chosen Wrongly — Tested \\(216\\) by its last digit \\(6\\) alone and dropped it, but \\(216\\) ends in \\(16\\) and \\(16 = 4 × 4\\), so \\(216\\) is a multiple of \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G7-INDEX:r12-C",
        "description": "Chose \\(2\\) cubes",
        "rootCause": "Power Worked as Base Times Index — Kept only \\(64\\) and \\(512\\), the powers of \\(2\\) above \\(8\\), but \\(8 = 4 × 2\\) and \\(216 = 4 × 54\\) are multiples of \\(4\\) too.",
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
  title: "Integers, Powers and Roots — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Integer operations, estimation and context, factors, multiples, primes, HCF and LCM, squares, cubes and roots, indices and the index laws, order of operations and number types, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from an answer to the number it came from, finding every number that fits a condition, judging whether a statement holds for any such number, and finding the first wrong step in someone's working. Many join two, so write your working before you choose. It is untimed. In this chapter a power is written like 2⁴, a square root like √49 and a cube root like ∛27. Multiplication is written × and division ÷. Every number here is an integer; a minus sign shows a negative one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
