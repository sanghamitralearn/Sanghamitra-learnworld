// Factors, Primes, Indices and Roots — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-factors-primes-indices-roots-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch3FactorsPrimesIndicesRootsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-3-factors-primes-indices-roots";
const CHAPTER_NAME = "Factors, Primes, Indices and Roots";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Divisibility tests",
  "C2": "Factors, primes and prime factorisation",
  "C3": "HCF and LCM",
  "C4": "Indices",
  "C5": "Squares, cubes and roots",
  "C6": "Patterns and synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "tier": "H",
    "question": "What is the smallest number to subtract from \\(614\\) so \\(3\\) divides it?",
    "options": [
      {
        "text": "Subtract \\(2\\)",
        "correct": true,
        "feedback": "Correct. The digit sum \\(6 + 1 + 4 = 11\\) is \\(2\\) more than \\(9\\), so take away \\(2\\): \\(614 − 2 = 612 = 3 × 204\\)."
      },
      {
        "text": "Subtract \\(4\\)",
        "correct": false,
        "feedback": "Chose Subtract \\(4\\). Took away the last digit \\(4\\), so \\(614 − 4 = 610\\), whose digit sum \\(7\\) is not a multiple of \\(3\\).",
        "misconceptionId": "G6-DIVRULE:w1-B"
      },
      {
        "text": "Subtract \\(1\\)",
        "correct": false,
        "feedback": "Chose Subtract \\(1\\). Used the rule for adding, \\(3 − 2 = 1\\), which finds the gap up to the next multiple; taking away needs the remainder itself. \\(614 − 1 = 613\\) has digit sum \\(10\\).",
        "misconceptionId": "G6-REMAINDER:w1-C"
      },
      {
        "text": "Subtract \\(3\\)",
        "correct": false,
        "feedback": "Chose Subtract \\(3\\). Took away the divisor itself, so \\(614 − 3 = 611\\), whose digit sum \\(8\\) is not a multiple of \\(3\\).",
        "misconceptionId": "G6-DIVRULE:w1-D"
      }
    ],
    "retryHint": "Find what the digit sum leaves over when divided by \\(3\\).",
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:w1-B",
        "description": "Chose Subtract \\(4\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Took away the last digit \\(4\\), so \\(614 − 4 = 610\\), whose digit sum \\(7\\) is not a multiple of \\(3\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-REMAINDER:w1-C",
        "description": "Chose Subtract \\(1\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Used the rule for adding, \\(3 − 2 = 1\\), which finds the gap up to the next multiple; taking away needs the remainder itself.",
        "remediation": "\\(614 − 1 = 613\\) has digit sum \\(10\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:w1-D",
        "description": "Chose Subtract \\(3\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Took away the divisor itself, so \\(614 − 3 = 611\\), whose digit sum \\(8\\) is not a multiple of \\(3\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices",
    "tier": "H",
    "question": "Which equation is true?",
    "options": [
      {
        "text": "\\(2 × 3^{2} = 36\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3^{2} = 36\\). Squared the whole product, \\((2 × 3)^{2} = 36\\), though the index belongs to the \\(3\\) only. \\(2 × 3^{2} = 2 × 9 = 18\\).",
        "misconceptionId": "G6-INDEX:w2-A"
      },
      {
        "text": "\\((2 + 4)^{2} = 36\\)",
        "correct": true,
        "feedback": "Correct. \\((2 + 4)^{2} = 6^{2} = 36\\), so this equation is true."
      },
      {
        "text": "\\((1 + 3)^{2} = 1^{2} + 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((1 + 3)^{2} = 1^{2} + 3^{2}\\). Squared each term separately, \\(1^{2} + 3^{2} = 10\\), instead of squaring the total. The bracket gives \\((1 + 3)^{2} = 4^{2} = 16\\).",
        "misconceptionId": "G6-ROOT:w2-C"
      },
      {
        "text": "\\(5^{2} − 3^{2} = 4\\)",
        "correct": false,
        "feedback": "Chose \\(5^{2} − 3^{2} = 4\\). Subtracted before squaring, \\((5 − 3)^{2} = 4\\). Each power comes first: \\(5^{2} − 3^{2} = 25 − 9 = 16\\).",
        "misconceptionId": "G6-OPORDER:w2-D"
      }
    ],
    "retryHint": "Work out both sides of every equation in full before comparing them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:w2-A",
        "description": "Chose \\(2 × 3^{2} = 36\\)",
        "rootCause": "Power Worked as Base Times Index — Squared the whole product, \\((2 × 3)^{2} = 36\\), though the index belongs to the \\(3\\) only.",
        "remediation": "\\(2 × 3^{2} = 2 × 9 = 18\\)."
      },
      {
        "misconceptionId": "G6-ROOT:w2-C",
        "description": "Chose \\((1 + 3)^{2} = 1^{2} + 3^{2}\\)",
        "rootCause": "Square and Cube Roots Confused — Squared each term separately, \\(1^{2} + 3^{2} = 10\\), instead of squaring the total.",
        "remediation": "The bracket gives \\((1 + 3)^{2} = 4^{2} = 16\\)."
      },
      {
        "misconceptionId": "G6-OPORDER:w2-D",
        "description": "Chose \\(5^{2} − 3^{2} = 4\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Subtracted before squaring, \\((5 − 3)^{2} = 4\\).",
        "remediation": "Each power comes first: \\(5^{2} − 3^{2} = 25 − 9 = 16\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "tier": "H",
    "question": "Repeated division uses divisors \\(2\\); \\(3\\); \\(5\\); \\(5\\). Which is \\(150\\) in index form?",
    "options": [
      {
        "text": "\\(2 × 3 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3 × 5\\). Wrote the repeated \\(5\\) once; \\(2 × 3 × 5 = 30\\), not \\(150\\).",
        "misconceptionId": "G6-OTHER:w3-A"
      },
      {
        "text": "\\(2 × 3^{2} × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3^{2} × 5\\). Put the square on the \\(3\\) instead of the repeated \\(5\\); \\(2 × 3^{2} × 5 = 90\\), not \\(150\\).",
        "misconceptionId": "G6-ROOT:w3-B"
      },
      {
        "text": "\\(2 × 3 × 5^{2}\\)",
        "correct": true,
        "feedback": "Correct. The divisors \\(2\\), \\(3\\), \\(5\\) and \\(5\\) multiply to \\(150\\), and the repeated \\(5\\) is written \\(5^{2}\\), giving \\(2 × 3 × 5^{2}\\)."
      },
      {
        "text": "\\(2^{3} × 5^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 5^{2}\\). Used the divisor \\(3\\) as the index of \\(2\\); \\(2^{3} × 5^{2} = 200\\), not \\(150\\).",
        "misconceptionId": "G6-INDEX:w3-D"
      }
    ],
    "retryHint": "Collect equal divisors together and count how many times each one appears.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w3-A",
        "description": "Chose \\(2 × 3 × 5\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote the repeated \\(5\\) once; \\(2 × 3 × 5 = 30\\), not \\(150\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-ROOT:w3-B",
        "description": "Chose \\(2 × 3^{2} × 5\\)",
        "rootCause": "Square and Cube Roots Confused — Put the square on the \\(3\\) instead of the repeated \\(5\\); \\(2 × 3^{2} × 5 = 90\\), not \\(150\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-INDEX:w3-D",
        "description": "Chose \\(2^{3} × 5^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Used the divisor \\(3\\) as the index of \\(2\\); \\(2^{3} × 5^{2} = 200\\), not \\(150\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "tier": "H",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(\\sqrt{196} − \\sqrt[3]{343}\\) is smaller than \\(\\sqrt[3]{512} + 1\\), by \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{196} − \\sqrt[3]{343}\\) is smaller than \\(\\sqrt[3]{512} + 1\\), by \\(1\\). Dropped the + \\(1\\), so \\(\\sqrt[3]{512}\\) alone is \\(8\\) and \\(8 − 7 = 1\\); with the + \\(1\\) the right side is \\(9\\) and \\(9 − 7 = 2\\).",
        "misconceptionId": "G6-COMPARE:w4-A"
      },
      {
        "text": "\\(\\sqrt[3]{512} + 1\\) is smaller than \\(\\sqrt{196} − \\sqrt[3]{343}\\), by \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{512} + 1\\) is smaller than \\(\\sqrt{196} − \\sqrt[3]{343}\\), by \\(2\\). Compared the sides the wrong way round, though the left side \\(14 − 7 = 7\\) is below the right side \\(8 + 1 = 9\\); the gap is \\(9 − 7 = 2\\).",
        "misconceptionId": "G6-RULE:w4-B"
      },
      {
        "text": "\\(\\sqrt[3]{512} + 1\\) is smaller than \\(\\sqrt{196} − \\sqrt[3]{343}\\), by \\(82\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{512} + 1\\) is smaller than \\(\\sqrt{196} − \\sqrt[3]{343}\\), by \\(82\\). Halved \\(196\\) to get \\(98\\) instead of taking a root, so \\(98 − 7 = 91\\) and \\(91 − 9 = 82\\); but \\(\\sqrt{196} = 14\\) and the left side is \\(7\\).",
        "misconceptionId": "G6-ROOT:w4-C"
      },
      {
        "text": "\\(\\sqrt{196} − \\sqrt[3]{343}\\) is smaller than \\(\\sqrt[3]{512} + 1\\), by \\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{196} = 14\\) and \\(\\sqrt[3]{343} = 7\\) give \\(14 − 7 = 7\\); \\(\\sqrt[3]{512} = 8\\) gives \\(8 + 1 = 9\\); and \\(9 − 7 = 2\\)."
      }
    ],
    "retryHint": "Work out each side on its own first, then subtract the smaller from the larger.",
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:w4-A",
        "description": "Chose \\(\\sqrt{196} − \\sqrt[3]{343}\\) is smaller than \\(\\sqrt[3]{512} + 1\\), by \\(1\\)",
        "rootCause": "Values Not Actually Compared — Dropped the + \\(1\\), so \\(\\sqrt[3]{512}\\) alone is \\(8\\) and \\(8 − 7 = 1\\); with the + \\(1\\) the right side is \\(9\\) and \\(9 − 7 = 2\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-RULE:w4-B",
        "description": "Chose \\(\\sqrt[3]{512} + 1\\) is smaller than \\(\\sqrt{196} − \\sqrt[3]{343}\\), by \\(2\\)",
        "rootCause": "Sequence Rule Misread — Compared the sides the wrong way round, though the left side \\(14 − 7 = 7\\) is below the right side \\(8 + 1 = 9\\); the gap is \\(9 − 7 = 2\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-ROOT:w4-C",
        "description": "Chose \\(\\sqrt[3]{512} + 1\\) is smaller than \\(\\sqrt{196} − \\sqrt[3]{343}\\), by \\(82\\)",
        "rootCause": "Square and Cube Roots Confused — Halved \\(196\\) to get \\(98\\) instead of taking a root, so \\(98 − 7 = 91\\) and \\(91 − 9 = 82\\); but \\(\\sqrt{196} = 14\\) and the left side is \\(7\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "tier": "H",
    "question": "HCF \\(4\\) and LCM \\(60\\). One number is \\(12\\). Find the other.",
    "options": [
      {
        "text": "other = \\(5\\)",
        "correct": false,
        "feedback": "Chose other = \\(5\\). Divided the LCM by the known number, \\(60 ÷ 12 = 5\\), without using the HCF.",
        "misconceptionId": "G6-HCFLCM:w5-A"
      },
      {
        "text": "other = \\(240\\)",
        "correct": false,
        "feedback": "Chose other = \\(240\\). Multiplied \\(4 × 60 = 240\\) but never divided by \\(12\\), so gave \\(240\\).",
        "misconceptionId": "G6-OTHER:w5-B"
      },
      {
        "text": "other = \\(16\\)",
        "correct": false,
        "feedback": "Chose other = \\(16\\). Added the HCF to the known number, \\(12 + 4 = 16\\), instead of using HCF × LCM.",
        "misconceptionId": "G6-HCFLCM:w5-C"
      },
      {
        "text": "other = \\(20\\)",
        "correct": true,
        "feedback": "Correct. HCF × LCM = \\(4 × 60 = 240 = 12\\) × other, so other = \\(240 ÷ 12 = 20\\)."
      }
    ],
    "retryHint": "Multiply the HCF by the LCM first; that equals the product of the two numbers.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:w5-A",
        "description": "Chose other = \\(5\\)",
        "rootCause": "HCF and LCM Confused — Divided the LCM by the known number, \\(60 ÷ 12 = 5\\), without using the HCF.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-OTHER:w5-B",
        "description": "Chose other = \\(240\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(4 × 60 = 240\\) but never divided by \\(12\\), so gave \\(240\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-HCFLCM:w5-C",
        "description": "Chose other = \\(16\\)",
        "rootCause": "HCF and LCM Confused — Added the HCF to the known number, \\(12 + 4 = 16\\), instead of using HCF × LCM.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "tier": "C",
    "question": "Which of \\(14\\); \\(16\\); \\(21\\); \\(25\\); \\(27\\); \\(35\\) have exactly four factors?",
    "options": [
      {
        "text": "\\(14\\), \\(21\\), \\(35\\)",
        "correct": false,
        "feedback": "Chose \\(14\\), \\(21\\), \\(35\\). Listed the factors of \\(27\\) as \\(1\\), \\(3\\) and \\(27\\), missing \\(9\\), so counted three and left it out.",
        "misconceptionId": "G6-FACTORS:w6-A"
      },
      {
        "text": "\\(14\\), \\(21\\), \\(27\\), \\(35\\)",
        "correct": true,
        "feedback": "Correct. \\(14\\), \\(21\\), \\(27\\) and \\(35\\) each have four factors, such as \\(27\\) with \\(1\\), \\(3\\), \\(9\\) and \\(27\\), while \\(16\\) has five and \\(25\\) has three."
      },
      {
        "text": "\\(14\\), \\(16\\), \\(21\\), \\(27\\), \\(35\\)",
        "correct": false,
        "feedback": "Chose \\(14\\), \\(16\\), \\(21\\), \\(27\\), \\(35\\). Listed the factors of \\(16\\) as \\(1\\), \\(2\\), \\(8\\) and \\(16\\), missing \\(4\\), so counted four, but \\(16\\) has five.",
        "misconceptionId": "G6-FACTORS:w6-C"
      },
      {
        "text": "\\(14\\), \\(21\\), \\(25\\), \\(27\\), \\(35\\)",
        "correct": false,
        "feedback": "Chose \\(14\\), \\(21\\), \\(25\\), \\(27\\), \\(35\\). Listed the factors of \\(25\\) as \\(1\\), \\(5\\), \\(5\\) and \\(25\\), writing \\(5\\) twice, so counted four, but \\(25\\) has three.",
        "misconceptionId": "G6-FACTORS:w6-D"
      }
    ],
    "retryHint": "Write the factor pairs of each number in the list and count the factors.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:w6-A",
        "description": "Chose \\(14\\), \\(21\\), \\(35\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed the factors of \\(27\\) as \\(1\\), \\(3\\) and \\(27\\), missing \\(9\\), so counted three and left it out.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:w6-C",
        "description": "Chose \\(14\\), \\(16\\), \\(21\\), \\(27\\), \\(35\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed the factors of \\(16\\) as \\(1\\), \\(2\\), \\(8\\) and \\(16\\), missing \\(4\\), so counted four, but \\(16\\) has five.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:w6-D",
        "description": "Chose \\(14\\), \\(21\\), \\(25\\), \\(27\\), \\(35\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed the factors of \\(25\\) as \\(1\\), \\(5\\), \\(5\\) and \\(25\\), writing \\(5\\) twice, so counted four, but \\(25\\) has three.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "tier": "C",
    "question": "\\(9\\)☐\\(4\\) is divisible by \\(11\\). Which digit is ☐?",
    "options": [
      {
        "text": "☐ = \\(2\\)",
        "correct": true,
        "feedback": "Correct. The alternating sum \\(9\\) − ☐ + \\(4\\) must be \\(0\\) or a multiple of \\(11\\): \\(13 − 2 = 11\\), so ☐ = \\(2\\) and \\(924 ÷ 11 = 84\\)."
      },
      {
        "text": "☐ = \\(9\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(9\\). Added the digits \\(9 + 9 + 4 = 22\\), a multiple of \\(11\\), but \\(11\\) needs the alternating sum: \\(9 − 9 + 4 = 4\\).",
        "misconceptionId": "G6-DIVRULE:w7-B"
      },
      {
        "text": "☐ = \\(1\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(1\\). Put the digit \\(1\\) in the box because the divisor is \\(11\\), giving \\(9 − 1 + 4 = 12\\), which \\(11\\) does not divide.",
        "misconceptionId": "G6-OTHER:w7-C"
      },
      {
        "text": "☐ = \\(5\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(5\\). Used the digit-sum test for \\(9\\), \\(9 + 5 + 4 = 18\\), but \\(11\\) needs the alternating sum: \\(9 − 5 + 4 = 8\\).",
        "misconceptionId": "G6-DIVRULE:w7-D"
      }
    ],
    "retryHint": "Alternate the signs of the digits as you work along the number.",
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:w7-B",
        "description": "Chose ☐ = \\(9\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits \\(9 + 9 + 4 = 22\\), a multiple of \\(11\\), but \\(11\\) needs the alternating sum: \\(9 − 9 + 4 = 4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-OTHER:w7-C",
        "description": "Chose ☐ = \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Put the digit \\(1\\) in the box because the divisor is \\(11\\), giving \\(9 − 1 + 4 = 12\\), which \\(11\\) does not divide.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-DIVRULE:w7-D",
        "description": "Chose ☐ = \\(5\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Used the digit-sum test for \\(9\\), \\(9 + 5 + 4 = 18\\), but \\(11\\) needs the alternating sum: \\(9 − 5 + 4 = 8\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "tier": "C",
    "question": "Two numbers have HCF \\(4\\) and LCM \\(60\\). One is \\(12\\); what is the other?",
    "options": [
      {
        "text": "The other is \\(5\\)",
        "correct": false,
        "feedback": "Chose The other is \\(5\\). Divided the LCM by the known number, \\(60 ÷ 12 = 5\\), but the HCF of \\(12\\) and \\(5\\) is \\(1\\), not \\(4\\).",
        "misconceptionId": "G6-HCFLCM:w8-A"
      },
      {
        "text": "The other is \\(15\\)",
        "correct": false,
        "feedback": "Chose The other is \\(15\\). Divided the LCM by the HCF, \\(60 ÷ 4 = 15\\), but the HCF of \\(12\\) and \\(15\\) is \\(3\\), not \\(4\\).",
        "misconceptionId": "G6-HCFLCM:w8-B"
      },
      {
        "text": "The other is \\(20\\)",
        "correct": true,
        "feedback": "Correct. HCF × LCM = \\(4 × 60 = 240\\), and \\(240 ÷ 12 = 20\\); the HCF of \\(12\\) and \\(20\\) is \\(4\\) and their LCM is \\(60\\)."
      },
      {
        "text": "The other is \\(48\\)",
        "correct": false,
        "feedback": "Chose The other is \\(48\\). Multiplied the known number by the HCF, \\(12 × 4 = 48\\), but the HCF of \\(12\\) and \\(48\\) is \\(12\\), not \\(4\\).",
        "misconceptionId": "G6-HCFLCM:w8-D"
      }
    ],
    "retryHint": "Multiply the two given values together, then divide by the number you already know.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:w8-A",
        "description": "Chose The other is \\(5\\)",
        "rootCause": "HCF and LCM Confused — Divided the LCM by the known number, \\(60 ÷ 12 = 5\\), but the HCF of \\(12\\) and \\(5\\) is \\(1\\), not \\(4\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:w8-B",
        "description": "Chose The other is \\(15\\)",
        "rootCause": "HCF and LCM Confused — Divided the LCM by the HCF, \\(60 ÷ 4 = 15\\), but the HCF of \\(12\\) and \\(15\\) is \\(3\\), not \\(4\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:w8-D",
        "description": "Chose The other is \\(48\\)",
        "rootCause": "HCF and LCM Confused — Multiplied the known number by the HCF, \\(12 × 4 = 48\\), but the HCF of \\(12\\) and \\(48\\) is \\(12\\), not \\(4\\).",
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
    "clusterName": "Divisibility tests",
    "tier": "S",
    "question": "Which single check settles divisibility by \\(25\\)?",
    "options": [
      {
        "text": "The last digit is \\(0\\) or \\(5\\)",
        "correct": false,
        "feedback": "Chose The last digit is \\(0\\) or \\(5\\). Used the test for \\(5\\), which \\(35\\) passes although \\(35 ÷ 25\\) leaves remainder \\(10\\). \\(25\\) needs the last two digits.",
        "misconceptionId": "G6-DIVTEST:d1-A"
      },
      {
        "text": "The digit sum is a multiple of \\(25\\)",
        "correct": false,
        "feedback": "Chose The digit sum is a multiple of \\(25\\). Added the digits, which is the test for \\(3\\) and \\(9\\). \\(25\\) itself is a digit sum for \\(997\\), which \\(25\\) does not divide: \\(997 ÷ 25\\) leaves remainder \\(22\\).",
        "misconceptionId": "G6-DIVRULE:d1-B"
      },
      {
        "text": "The last digit is \\(5\\)",
        "correct": false,
        "feedback": "Chose The last digit is \\(5\\). Looked only at an ending of \\(5\\), which misses \\(50\\): \\(50 ÷ 25 = 2\\), and \\(35\\) ends in \\(5\\) yet \\(35 ÷ 25\\) leaves remainder \\(10\\).",
        "misconceptionId": "G6-REMAINDER:d1-C"
      },
      {
        "text": "The last two digits are \\(00\\), \\(25\\), \\(50\\) or \\(75\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\) divides \\(100\\), so only the last two digits matter and they must be \\(00\\), \\(25\\), \\(50\\) or \\(75\\): for example \\(375 ÷ 25 = 15\\)."
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVTEST:d1-A",
        "description": "Chose The last digit is \\(0\\) or \\(5\\)",
        "rootCause": "Divisibility Test Misapplied — Used the test for \\(5\\), which \\(35\\) passes although \\(35 ÷ 25\\) leaves remainder \\(10\\).",
        "remediation": "\\(25\\) needs the last two digits."
      },
      {
        "misconceptionId": "G6-DIVRULE:d1-B",
        "description": "Chose The digit sum is a multiple of \\(25\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits, which is the test for \\(3\\) and \\(9\\).",
        "remediation": "\\(25\\) itself is a digit sum for \\(997\\), which \\(25\\) does not divide: \\(997 ÷ 25\\) leaves remainder \\(22\\)."
      },
      {
        "misconceptionId": "G6-REMAINDER:d1-C",
        "description": "Chose The last digit is \\(5\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Looked only at an ending of \\(5\\), which misses \\(50\\): \\(50 ÷ 25 = 2\\), and \\(35\\) ends in \\(5\\) yet \\(35 ÷ 25\\) leaves remainder \\(10\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices",
    "tier": "S",
    "question": "☐⁴ = \\(81\\). Which number is ☐?",
    "options": [
      {
        "text": "☐ = \\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 3 × 3 × 3 = 9 × 9 = 81\\), so ☐ = \\(3\\)."
      },
      {
        "text": "☐ = \\(4\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(4\\). Handed back the index \\(4\\) from the stem as the base. \\(4^{4} = 256\\), not \\(81\\).",
        "misconceptionId": "G6-INDEX:d2-B"
      },
      {
        "text": "☐ = \\(20\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(20\\). Divided \\(81\\) by the index \\(4\\) and gave the whole-number part, \\(20\\). An index does not divide: \\(3^{4} = 81\\).",
        "misconceptionId": "G6-INDEX:d2-C"
      },
      {
        "text": "☐ = \\(9\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(9\\). Took one square root, \\(\\sqrt{81} = 9\\), and stopped there. \\(9 × 9 = 81\\) uses only two factors, but the index \\(4\\) needs four 3s.",
        "misconceptionId": "G6-ROOT:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no index notation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d2-B",
        "description": "Chose ☐ = \\(4\\)",
        "rootCause": "Power Worked as Base Times Index — Handed back the index \\(4\\) from the stem as the base.",
        "remediation": "\\(4^{4} = 256\\), not \\(81\\)."
      },
      {
        "misconceptionId": "G6-INDEX:d2-C",
        "description": "Chose ☐ = \\(20\\)",
        "rootCause": "Power Worked as Base Times Index — Divided \\(81\\) by the index \\(4\\) and gave the whole-number part, \\(20\\).",
        "remediation": "An index does not divide: \\(3^{4} = 81\\)."
      },
      {
        "misconceptionId": "G6-ROOT:d2-D",
        "description": "Chose ☐ = \\(9\\)",
        "rootCause": "Square and Cube Roots Confused — Took one square root, \\(\\sqrt{81} = 9\\), and stopped there.",
        "remediation": "\\(9 × 9 = 81\\) uses only two factors, but the index \\(4\\) needs four 3s."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "tier": "T",
    "question": "\\(324\\) = ☐. Which product of primes, in index form, fills ☐?",
    "options": [
      {
        "text": "\\(2 × 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3^{2}\\). Factorised \\(18\\), the square root of \\(324\\), instead of \\(324\\) itself; \\(2 × 3^{2} = 18\\).",
        "misconceptionId": "G6-ROOT:d3-A"
      },
      {
        "text": "\\(2^{2} × 3^{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(324 = 4 × 81 = 2 × 2 × 3 × 3 × 3 × 3\\), so \\(2^{2} × 3^{4}\\)."
      },
      {
        "text": "\\(2^{2} × 3^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 3^{3}\\). Divided \\(324\\) by \\(4\\) to get \\(81\\) but counted only three 3s in it; \\(2^{2} × 3^{3} = 108\\), not \\(324\\).",
        "misconceptionId": "G6-COUNT:d3-C"
      },
      {
        "text": "\\(4 × 3^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 3^{4}\\). Left the \\(4\\) unsplit; \\(4 × 3^{4} = 324\\), but \\(4\\) is not prime and equals \\(2^{2}\\).",
        "misconceptionId": "G6-PRIME:d3-D"
      }
    ],
    "backward": "Prime numbers to \\(100\\), from Stage 6, extended here beyond recognising primes to writing a number as a product of primes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d3-A",
        "description": "Chose \\(2 × 3^{2}\\)",
        "rootCause": "Square and Cube Roots Confused — Factorised \\(18\\), the square root of \\(324\\), instead of \\(324\\) itself; \\(2 × 3^{2} = 18\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-COUNT:d3-C",
        "description": "Chose \\(2^{2} × 3^{3}\\)",
        "rootCause": "Counting Off-By-One — Divided \\(324\\) by \\(4\\) to get \\(81\\) but counted only three 3s in it; \\(2^{2} × 3^{3} = 108\\), not \\(324\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-PRIME:d3-D",
        "description": "Chose \\(4 × 3^{4}\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Left the \\(4\\) unsplit; \\(4 × 3^{4} = 324\\), but \\(4\\) is not prime and equals \\(2^{2}\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "tier": "H",
    "question": "Which is larger, \\(\\sqrt{324}\\) or \\(2^{4} + 2^{2}\\), and by how much?",
    "options": [
      {
        "text": "\\(\\sqrt{324}\\) is larger, by \\(142\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{324}\\) is larger, by \\(142\\). Halved \\(324\\) to get \\(162\\) instead of finding a root, \\(162 − 20 = 142\\); but \\(\\sqrt{324} = 18\\), which is below \\(20\\).",
        "misconceptionId": "G6-ROOT:d4-A"
      },
      {
        "text": "\\(\\sqrt{324}\\) is larger, by \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{324}\\) is larger, by \\(6\\). Read \\(2^{4}\\) as \\(2 × 4 = 8\\), so \\(8 + 4 = 12\\) and \\(18 − 12 = 6\\); but \\(2^{4}\\) means \\(2 × 2 × 2 × 2 = 16\\).",
        "misconceptionId": "G6-COMPARE:d4-B"
      },
      {
        "text": "\\(2^{4} + 2^{2}\\) is larger, by \\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{324} = 18\\) since \\(18 × 18 = 324\\); \\(2^{4} + 2^{2} = 16 + 4 = 20\\); and \\(20 − 18 = 2\\)."
      },
      {
        "text": "\\(2^{4} + 2^{2}\\) is larger, by \\(46\\)",
        "correct": false,
        "feedback": "Chose \\(2^{4} + 2^{2}\\) is larger, by \\(46\\). Added the indices \\(4 + 2 = 6\\) and wrote \\(2^{4} + 2^{2}\\) as \\(2^{6} = 64\\), so \\(64 − 18 = 46\\); the terms are \\(16 + 4 = 20\\) and \\(20 − 18 = 2\\).",
        "misconceptionId": "G6-INDEX:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d4-A",
        "description": "Chose \\(\\sqrt{324}\\) is larger, by \\(142\\)",
        "rootCause": "Square and Cube Roots Confused — Halved \\(324\\) to get \\(162\\) instead of finding a root, \\(162 − 20 = 142\\); but \\(\\sqrt{324} = 18\\), which is below \\(20\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-COMPARE:d4-B",
        "description": "Chose \\(\\sqrt{324}\\) is larger, by \\(6\\)",
        "rootCause": "Values Not Actually Compared — Read \\(2^{4}\\) as \\(2 × 4 = 8\\), so \\(8 + 4 = 12\\) and \\(18 − 12 = 6\\); but \\(2^{4}\\) means \\(2 × 2 × 2 × 2 = 16\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-INDEX:d4-D",
        "description": "Chose \\(2^{4} + 2^{2}\\) is larger, by \\(46\\)",
        "rootCause": "Power Worked as Base Times Index — Added the indices \\(4 + 2 = 6\\) and wrote \\(2^{4} + 2^{2}\\) as \\(2^{6} = 64\\), so \\(64 − 18 = 46\\); the terms are \\(16 + 4 = 20\\) and \\(20 − 18 = 2\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "tier": "C",
    "question": "Find the LCM of \\(5 × 7\\) and \\(5 × 11\\).",
    "options": [
      {
        "text": "\\(5 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(5 × 7\\). Handed back the first number, \\(5 × 7\\), which is not a multiple of \\(5 × 11\\).",
        "misconceptionId": "G6-MULTIPLES:d5-A"
      },
      {
        "text": "\\(5 × 7 × 11\\)",
        "correct": true,
        "feedback": "Correct. Use the shared \\(5\\) once with the unshared \\(7\\) and \\(11\\), so the LCM is \\(5 × 7 × 11\\)."
      },
      {
        "text": "\\(7 × 11\\)",
        "correct": false,
        "feedback": "Chose \\(7 × 11\\). Kept only the primes not shared, \\(7\\) and \\(11\\), and dropped the shared \\(5\\).",
        "misconceptionId": "G6-PRIME:d5-C"
      },
      {
        "text": "\\(5^{2} × 7 × 11\\)",
        "correct": false,
        "feedback": "Chose \\(5^{2} × 7 × 11\\). Multiplied the two products in full, \\(5 × 7 × 5 × 11\\), counting the shared \\(5\\) twice.",
        "misconceptionId": "G6-DOUBLE:d5-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:d5-A",
        "description": "Chose \\(5 × 7\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Handed back the first number, \\(5 × 7\\), which is not a multiple of \\(5 × 11\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-PRIME:d5-C",
        "description": "Chose \\(7 × 11\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Kept only the primes not shared, \\(7\\) and \\(11\\), and dropped the shared \\(5\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-DOUBLE:d5-D",
        "description": "Chose \\(5^{2} × 7 × 11\\)",
        "rootCause": "Number Counted Twice or Left Out — Multiplied the two products in full, \\(5 × 7 × 5 × 11\\), counting the shared \\(5\\) twice.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "tier": "T",
    "question": "The sum of two consecutive primes is never prime. True or false, and why?",
    "options": [
      {
        "text": "True: \\(3 + 5 = 8\\) and \\(5 + 7 = 12\\), and neither is prime",
        "correct": false,
        "feedback": "Chose True: \\(3 + 5 = 8\\) and \\(5 + 7 = 12\\), and neither is prime. Tested two pairs of odd primes and called the claim true, but the first pair of primes, \\(2\\) and \\(3\\), was never tried.",
        "misconceptionId": "G6-PRIME:d6-A"
      },
      {
        "text": "True: every prime is odd, so the sum of two is even",
        "correct": false,
        "feedback": "Chose True: every prime is odd, so the sum of two is even. Treated every prime as odd, but \\(2\\) is an even prime, so \\(2 + 3\\) gives an odd sum.",
        "misconceptionId": "G6-PRIME:d6-B"
      },
      {
        "text": "False: \\(1 + 2 = 3\\), which is prime",
        "correct": false,
        "feedback": "Chose False: \\(1 + 2 = 3\\), which is prime. Counted \\(1\\) as the first prime and added it to \\(2\\), but \\(1\\) is not prime, so the first two primes are \\(2\\) and \\(3\\).",
        "misconceptionId": "G6-PRIME:d6-C"
      },
      {
        "text": "False: \\(2 + 3 = 5\\), which is prime",
        "correct": true,
        "feedback": "Correct. The consecutive primes \\(2\\) and \\(3\\) add to \\(5\\), which is prime, so the claim is false."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:d6-A",
        "description": "Chose True: \\(3 + 5 = 8\\) and \\(5 + 7 = 12\\), and neither is prime",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Tested two pairs of odd primes and called the claim true, but the first pair of primes, \\(2\\) and \\(3\\), was never tried.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d6-B",
        "description": "Chose True: every prime is odd, so the sum of two is even",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Treated every prime as odd, but \\(2\\) is an even prime, so \\(2 + 3\\) gives an odd sum.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d6-C",
        "description": "Chose False: \\(1 + 2 = 3\\), which is prime",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(1\\) as the first prime and added it to \\(2\\), but \\(1\\) is not prime, so the first two primes are \\(2\\) and \\(3\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "tier": "S",
    "question": "Which statement about divisibility by \\(11\\) is true?",
    "options": [
      {
        "text": "\\(253\\) is divisible by \\(11\\)",
        "correct": true,
        "feedback": "Correct. Alternate the signs: \\(2 − 5 + 3 = 0\\), so \\(11\\) divides \\(253\\) \\((253 ÷ 11 = 23)\\)."
      },
      {
        "text": "\\(828\\) is divisible by \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(828\\) is divisible by \\(11\\). Saw that the first and last digits match and assumed that is enough, but \\(8 − 2 + 8 = 14\\), which \\(11\\) does not divide.",
        "misconceptionId": "G6-DIVRULE:d7-B"
      },
      {
        "text": "\\(335\\) is divisible by \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(335\\) is divisible by \\(11\\). Added the digits \\(3 + 3 + 5 = 11\\) and read the sum as a pass, but the test alternates signs: \\(3 − 3 + 5 = 5\\).",
        "misconceptionId": "G6-DIVRULE:d7-C"
      },
      {
        "text": "\\(529\\) is divisible by \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(529\\) is divisible by \\(11\\). Worked out \\(5 − 2 + 9 = 12\\) and accepted it as close enough to \\(11\\), but the sum must be exactly \\(0\\) or a multiple of \\(11\\).",
        "misconceptionId": "G6-MULTIPLES:d7-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d7-B",
        "description": "Chose \\(828\\) is divisible by \\(11\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Saw that the first and last digits match and assumed that is enough, but \\(8 − 2 + 8 = 14\\), which \\(11\\) does not divide.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-DIVRULE:d7-C",
        "description": "Chose \\(335\\) is divisible by \\(11\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits \\(3 + 3 + 5 = 11\\) and read the sum as a pass, but the test alternates signs: \\(3 − 3 + 5 = 5\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d7-D",
        "description": "Chose \\(529\\) is divisible by \\(11\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Worked out \\(5 − 2 + 9 = 12\\) and accepted it as close enough to \\(11\\), but the sum must be exactly \\(0\\) or a multiple of \\(11\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices",
    "tier": "C",
    "question": "\\(2^{\\square} = 3^{2} + 7\\). Which value of ☐ makes this true?",
    "options": [
      {
        "text": "index \\(8\\)",
        "correct": false,
        "feedback": "Chose index \\(8\\). Divided \\(16\\) by the base \\(2\\) to get \\(8\\) and gave that as the index. \\(2^{8} = 256\\); the index counts the 2s, \\(2^{4} = 16\\).",
        "misconceptionId": "G6-INDEX:d8-A"
      },
      {
        "text": "index \\(5\\)",
        "correct": false,
        "feedback": "Chose index \\(5\\). Counted five numbers in \\(1\\); \\(2\\); \\(4\\); \\(8\\); \\(16\\), including the \\(1\\). The index counts the 2s multiplied, which is four.",
        "misconceptionId": "G6-COUNT:d8-B"
      },
      {
        "text": "index \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(3^{2} + 7 = 9 + 7 = 16\\), and \\(2^{4} = 16\\), so ☐ = \\(4\\)."
      },
      {
        "text": "index \\(16\\)",
        "correct": false,
        "feedback": "Chose index \\(16\\). Added \\(3^{2} + 7\\) to get \\(16\\) and gave that value as the index. \\(2\\) with index \\(16\\) is far too large; \\(2^{4} = 16\\) so the index is \\(4\\).",
        "misconceptionId": "G6-INDEX:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no index notation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d8-A",
        "description": "Chose index \\(8\\)",
        "rootCause": "Power Worked as Base Times Index — Divided \\(16\\) by the base \\(2\\) to get \\(8\\) and gave that as the index.",
        "remediation": "\\(2^{8} = 256\\); the index counts the 2s, \\(2^{4} = 16\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d8-B",
        "description": "Chose index \\(5\\)",
        "rootCause": "Counting Off-By-One — Counted five numbers in \\(1\\); \\(2\\); \\(4\\); \\(8\\); \\(16\\), including the \\(1\\).",
        "remediation": "The index counts the 2s multiplied, which is four."
      },
      {
        "misconceptionId": "G6-INDEX:d8-D",
        "description": "Chose index \\(16\\)",
        "rootCause": "Power Worked as Base Times Index — Added \\(3^{2} + 7\\) to get \\(16\\) and gave that value as the index.",
        "remediation": "\\(2\\) with index \\(16\\) is far too large; \\(2^{4} = 16\\) so the index is \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "tier": "H",
    "question": "Find the first wrong step in this factor tree for \\(432\\). Working: Step 1: \\(432 = 16 × 27\\) | Step 2: \\(16 = 2^{4}\\) and \\(27 = 3 × 9\\) | Step 3: \\(9 = 3^{2}\\), so \\(27 = 3 × 3^{2} = 3^{2}\\) | Step 4: \\(432 = 2^{4} × 3^{2}\\)",
    "options": [
      {
        "text": "Step 1, splitting \\(432\\) as \\(16 × 27\\)",
        "correct": false,
        "feedback": "Chose Step 1, splitting \\(432\\) as \\(16 × 27\\). Multiplied \\(16 × 27\\) and got \\(422\\) instead of \\(432\\); \\(16 × 27 = 432\\), so Step 1 is right.",
        "misconceptionId": "G6-STEP:d9-A"
      },
      {
        "text": "Step 3, rewriting \\(27\\) with \\(3^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 3^{2} = 3 × 9 = 27 = 3^{3}\\), not \\(3^{2}\\); Steps \\(1\\) and \\(2\\) are right since \\(16 × 27 = 432\\) and \\(2^{4} = 16\\)."
      },
      {
        "text": "Step 2, writing \\(16\\) and \\(27\\) as products",
        "correct": false,
        "feedback": "Chose Step 2, writing \\(16\\) and \\(27\\) as products. Read \\(2^{4}\\) as \\(2 × 4 = 8\\) and decided it did not equal \\(16\\); but \\(2^{4} = 2 × 2 × 2 × 2 = 16\\).",
        "misconceptionId": "G6-STEP:d9-C"
      },
      {
        "text": "Step 4, the final index form",
        "correct": false,
        "feedback": "Chose Step 4, the final index form. Multiplied \\(2^{4} × 3^{2} = 144\\), saw it was not \\(432\\) and blamed the last line; it is wrong, but it only repeats the slip in Step 3.",
        "misconceptionId": "G6-STEP:d9-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEP:d9-A",
        "description": "Chose Step 1, splitting \\(432\\) as \\(16 × 27\\)",
        "rootCause": "Error Location Misidentified — Multiplied \\(16 × 27\\) and got \\(422\\) instead of \\(432\\); \\(16 × 27 = 432\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:d9-C",
        "description": "Chose Step 2, writing \\(16\\) and \\(27\\) as products",
        "rootCause": "Error Location Misidentified — Read \\(2^{4}\\) as \\(2 × 4 = 8\\) and decided it did not equal \\(16\\); but \\(2^{4} = 2 × 2 × 2 × 2 = 16\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:d9-D",
        "description": "Chose Step 4, the final index form",
        "rootCause": "Error Location Misidentified — Multiplied \\(2^{4} × 3^{2} = 144\\), saw it was not \\(432\\) and blamed the last line; it is wrong, but it only repeats the slip in Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "tier": "T",
    "question": "Between which two whole numbers does \\(\\sqrt[3]{200}\\) lie?",
    "options": [
      {
        "text": "between \\(5\\) and \\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 5 × 5 = 125\\) is below \\(200\\) and \\(6 × 6 × 6 = 216\\) is above it."
      },
      {
        "text": "between \\(14\\) and \\(15\\)",
        "correct": false,
        "feedback": "Chose between \\(14\\) and \\(15\\). Took the square root instead of the cube root; \\(\\sqrt{200}\\) lies between \\(14 × 14 = 196\\) and \\(15 × 15 = 225\\), but the cube root needs cubes.",
        "misconceptionId": "G6-ROOT:d10-B"
      },
      {
        "text": "between \\(6\\) and \\(7\\)",
        "correct": false,
        "feedback": "Chose between \\(6\\) and \\(7\\). Saw that \\(200\\) is close to \\(6 × 6 × 6 = 216\\) and took the pair starting at \\(6\\), but \\(200\\) is below \\(216\\); \\(5 × 5 × 5 = 125\\) is the cube under it.",
        "misconceptionId": "G6-ROOT:d10-C"
      },
      {
        "text": "between \\(66\\) and \\(67\\)",
        "correct": false,
        "feedback": "Chose between \\(66\\) and \\(67\\). Divided \\(200\\) by \\(3\\), which lies between \\(66\\) and \\(67\\) since \\(66 × 3 = 198\\) and \\(67 × 3 = 201\\), as if a cube root were a third; the cubes round \\(200\\) are \\(125\\) and \\(216\\).",
        "misconceptionId": "G6-ROOT:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d10-B",
        "description": "Chose between \\(14\\) and \\(15\\)",
        "rootCause": "Square and Cube Roots Confused — Took the square root instead of the cube root; \\(\\sqrt{200}\\) lies between \\(14 × 14 = 196\\) and \\(15 × 15 = 225\\), but the cube root needs cubes.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d10-C",
        "description": "Chose between \\(6\\) and \\(7\\)",
        "rootCause": "Square and Cube Roots Confused — Saw that \\(200\\) is close to \\(6 × 6 × 6 = 216\\) and took the pair starting at \\(6\\), but \\(200\\) is below \\(216\\); \\(5 × 5 × 5 = 125\\) is the cube under it.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d10-D",
        "description": "Chose between \\(66\\) and \\(67\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(200\\) by \\(3\\), which lies between \\(66\\) and \\(67\\) since \\(66 × 3 = 198\\) and \\(67 × 3 = 201\\), as if a cube root were a third; the cubes round \\(200\\) are \\(125\\) and \\(216\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "tier": "C",
    "question": "Find the HCF of \\(60\\); \\(90\\) and \\(72\\).",
    "options": [
      {
        "text": "HCF = \\(30\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(30\\). Found the HCF of \\(60\\) and \\(90\\) only, \\(30\\), and never tested it on \\(72\\): \\(30 × 2 = 60\\) and \\(30 × 3 = 90\\), but \\(72 ÷ 30\\) is not whole.",
        "misconceptionId": "G6-HCFLCM:d11-A"
      },
      {
        "text": "HCF = \\(60\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(60\\). Handed back the smallest number, but \\(60 × 1 = 60\\) and \\(60 × 2 = 120\\), so \\(60\\) does not divide \\(72\\).",
        "misconceptionId": "G6-HCFLCM:d11-B"
      },
      {
        "text": "HCF = \\(3\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(3\\). Kept the odd common factor \\(3\\), missing that \\(2\\) also divides \\(60\\), \\(90\\) and \\(72\\), so \\(2 × 3 = 6\\) does too.",
        "misconceptionId": "G6-HCFLCM:d11-C"
      },
      {
        "text": "HCF = \\(6\\)",
        "correct": true,
        "feedback": "Correct. HCF of \\(60\\) and \\(90\\) is \\(30\\); HCF of \\(30\\) and \\(72\\) is \\(6\\), so \\(6\\) divides all three."
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6, extended here beyond finding factors to the highest one common to three numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d11-A",
        "description": "Chose HCF = \\(30\\)",
        "rootCause": "HCF and LCM Confused — Found the HCF of \\(60\\) and \\(90\\) only, \\(30\\), and never tested it on \\(72\\): \\(30 × 2 = 60\\) and \\(30 × 3 = 90\\), but \\(72 ÷ 30\\) is not whole.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d11-B",
        "description": "Chose HCF = \\(60\\)",
        "rootCause": "HCF and LCM Confused — Handed back the smallest number, but \\(60 × 1 = 60\\) and \\(60 × 2 = 120\\), so \\(60\\) does not divide \\(72\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d11-C",
        "description": "Chose HCF = \\(3\\)",
        "rootCause": "HCF and LCM Confused — Kept the odd common factor \\(3\\), missing that \\(2\\) also divides \\(60\\), \\(90\\) and \\(72\\), so \\(2 × 3 = 6\\) does too.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "tier": "S",
    "question": "Which numbers below \\(100\\) are odd squares divisible by \\(3\\)?",
    "options": [
      {
        "text": "\\(9\\), \\(36\\), \\(81\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), \\(36\\), \\(81\\). Kept \\(36 = 6 × 6\\), which is divisible by \\(3\\) but even, so it fails the odd clue.",
        "misconceptionId": "G6-DIVTEST:d12-A"
      },
      {
        "text": "\\(1\\), \\(9\\), \\(25\\), \\(49\\), \\(81\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(9\\), \\(25\\), \\(49\\), \\(81\\). Listed all the odd squares and skipped the divisible-by-\\(3\\) clue, but \\(25 ÷ 3\\) leaves a remainder.",
        "misconceptionId": "G6-ROOT:d12-B"
      },
      {
        "text": "\\(9\\), \\(81\\)",
        "correct": true,
        "feedback": "Correct. The odd squares below \\(100\\) are \\(1\\), \\(9\\), \\(25\\), \\(49\\) and \\(81\\), and only \\(9 = 3 × 3\\) and \\(81 = 3 × 27\\) are divisible by \\(3\\)."
      },
      {
        "text": "\\(9\\), \\(27\\), \\(81\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), \\(27\\), \\(81\\). Listed the powers of \\(3\\), but \\(27 = 3 × 3 × 3\\) is not a square, since \\(5 × 5 = 25\\) and \\(6 × 6 = 36\\) skip it.",
        "misconceptionId": "G6-INDEX:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVTEST:d12-A",
        "description": "Chose \\(9\\), \\(36\\), \\(81\\)",
        "rootCause": "Divisibility Test Misapplied — Kept \\(36 = 6 × 6\\), which is divisible by \\(3\\) but even, so it fails the odd clue.",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G6-ROOT:d12-B",
        "description": "Chose \\(1\\), \\(9\\), \\(25\\), \\(49\\), \\(81\\)",
        "rootCause": "Square and Cube Roots Confused — Listed all the odd squares and skipped the divisible-by-\\(3\\) clue, but \\(25 ÷ 3\\) leaves a remainder.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-INDEX:d12-D",
        "description": "Chose \\(9\\), \\(27\\), \\(81\\)",
        "rootCause": "Power Worked as Base Times Index — Listed the powers of \\(3\\), but \\(27 = 3 × 3 × 3\\) is not a square, since \\(5 × 5 = 25\\) and \\(6 × 6 = 36\\) skip it.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "tier": "H",
    "question": "\\(n\\) passes the tests for \\(4\\) and for \\(6\\). Which is certain?",
    "options": [
      {
        "text": "\\(n\\) is divisible by \\(24\\)",
        "correct": false,
        "feedback": "Chose \\(n\\) is divisible by \\(24\\). Multiplied the two divisors, \\(4 × 6 = 24\\), but they share the factor \\(2\\): \\(12\\) passes both tests and \\(24\\) does not divide \\(12\\).",
        "misconceptionId": "G6-FACTORS:d13-A"
      },
      {
        "text": "\\(n\\) is divisible by \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(n\\) is divisible by \\(10\\). Added the two divisors, \\(4 + 6 = 10\\), but \\(12\\) passes both tests and \\(10\\) does not divide \\(12\\).",
        "misconceptionId": "G6-DIVTEST:d13-B"
      },
      {
        "text": "\\(n\\) is divisible by \\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(4 = 2 × 2\\) and \\(6 = 2 × 3\\), so \\(n\\) needs \\(2 × 2 × 3 = 12\\), and \\(12\\) is the smallest number both tests allow."
      },
      {
        "text": "\\(n\\) is divisible by \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(n\\) is divisible by \\(8\\). Doubled \\(4\\) to cover the \\(2\\) hidden in \\(6\\), \\(4 × 2 = 8\\), but \\(12\\) passes both tests and \\(12 ÷ 8\\) leaves remainder \\(4\\).",
        "misconceptionId": "G6-REMAINDER:d13-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:d13-A",
        "description": "Chose \\(n\\) is divisible by \\(24\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied the two divisors, \\(4 × 6 = 24\\), but they share the factor \\(2\\): \\(12\\) passes both tests and \\(24\\) does not divide \\(12\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-DIVTEST:d13-B",
        "description": "Chose \\(n\\) is divisible by \\(10\\)",
        "rootCause": "Divisibility Test Misapplied — Added the two divisors, \\(4 + 6 = 10\\), but \\(12\\) passes both tests and \\(10\\) does not divide \\(12\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G6-REMAINDER:d13-D",
        "description": "Chose \\(n\\) is divisible by \\(8\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Doubled \\(4\\) to cover the \\(2\\) hidden in \\(6\\), \\(4 × 2 = 8\\), but \\(12\\) passes both tests and \\(12 ÷ 8\\) leaves remainder \\(4\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Indices",
    "tier": "T",
    "question": "Work out \\(7^{2} − 3^{2} + (7 − 3)^{2}\\).",
    "options": [
      {
        "text": "\\(7^{2} − 3^{2} + (7 − 3)^{2} = 56\\)",
        "correct": true,
        "feedback": "Correct. \\(7^{2} − 3^{2} = 49 − 9 = 40\\) and \\((7 − 3)^{2} = 4^{2} = 16\\), so \\(40 + 16 = 56\\)."
      },
      {
        "text": "\\(7^{2} − 3^{2} + (7 − 3)^{2} = 16\\)",
        "correct": false,
        "feedback": "Chose \\(7^{2} − 3^{2} + (7 − 3)^{2} = 16\\). Read each square as doubling, \\(14 − 6 + 8 = 16\\). A square multiplies the number by itself: \\(49 − 9 + 16 = 56\\).",
        "misconceptionId": "G6-ROOT:d14-B"
      },
      {
        "text": "\\(7^{2} − 3^{2} + (7 − 3)^{2} = 32\\)",
        "correct": false,
        "feedback": "Chose \\(7^{2} − 3^{2} + (7 − 3)^{2} = 32\\). Treated \\(7^{2} − 3^{2}\\) as \\((7 − 3)^{2} = 16\\), then added another \\(16\\) to get \\(32\\). The first part is \\(49 − 9 = 40\\).",
        "misconceptionId": "G6-OTHER:d14-C"
      },
      {
        "text": "\\(7^{2} − 3^{2} + (7 − 3)^{2} = 80\\)",
        "correct": false,
        "feedback": "Chose \\(7^{2} − 3^{2} + (7 − 3)^{2} = 80\\). Treated \\((7 − 3)^{2}\\) as \\(7^{2} − 3^{2} = 40\\), then added \\(40 + 40\\) to get \\(80\\). The bracket is \\(7 − 3 = 4\\), and \\(4^{2} = 16\\).",
        "misconceptionId": "G6-OPORDER:d14-D"
      }
    ],
    "backward": "The laws of arithmetic, from Stage 6, extended here beyond the order of operations with brackets, to indices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d14-B",
        "description": "Chose \\(7^{2} − 3^{2} + (7 − 3)^{2} = 16\\)",
        "rootCause": "Square and Cube Roots Confused — Read each square as doubling, \\(14 − 6 + 8 = 16\\).",
        "remediation": "A square multiplies the number by itself: \\(49 − 9 + 16 = 56\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d14-C",
        "description": "Chose \\(7^{2} − 3^{2} + (7 − 3)^{2} = 32\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Treated \\(7^{2} − 3^{2}\\) as \\((7 − 3)^{2} = 16\\), then added another \\(16\\) to get \\(32\\).",
        "remediation": "The first part is \\(49 − 9 = 40\\)."
      },
      {
        "misconceptionId": "G6-OPORDER:d14-D",
        "description": "Chose \\(7^{2} − 3^{2} + (7 − 3)^{2} = 80\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Treated \\((7 − 3)^{2}\\) as \\(7^{2} − 3^{2} = 40\\), then added \\(40 + 40\\) to get \\(80\\).",
        "remediation": "The bracket is \\(7 − 3 = 4\\), and \\(4^{2} = 16\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "tier": "C",
    "question": "\\(540 = 2^{2} × 3^{2} × 5\\) has one wrong power. Which fixes it?",
    "options": [
      {
        "text": "\\(2^{2} × 3^{4} × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 3^{4} × 5\\). Doubled the \\(3\\)'s index from \\(2\\) to \\(4\\) instead of adding one; \\(2^{2} × 3^{4} × 5 = 4 × 81 × 5 = 1620\\), not \\(540\\).",
        "misconceptionId": "G6-INDEX:d15-A"
      },
      {
        "text": "\\(2^{3} × 3^{2} × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 3^{2} × 5\\). Raised the first power; \\(2^{3} × 3^{2} × 5 = 8 × 9 × 5 = 360\\), not \\(540\\).",
        "misconceptionId": "G6-INDEX:d15-B"
      },
      {
        "text": "\\(2^{2} × 3^{2} × 5^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 3^{2} × 5^{2}\\). Raised the last power; \\(2^{2} × 3^{2} × 5^{2} = 4 × 9 × 25 = 900\\), not \\(540\\).",
        "misconceptionId": "G6-INDEX:d15-C"
      },
      {
        "text": "\\(2^{2} × 3^{3} × 5\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{2} × 3^{2} × 5 = 180\\) and \\(540 ÷ 180 = 3\\), so one more \\(3\\) is needed: \\(2^{2} × 3^{3} × 5 = 4 × 27 × 5 = 540\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d15-A",
        "description": "Chose \\(2^{2} × 3^{4} × 5\\)",
        "rootCause": "Power Worked as Base Times Index — Doubled the \\(3\\)'s index from \\(2\\) to \\(4\\) instead of adding one; \\(2^{2} × 3^{4} × 5 = 4 × 81 × 5 = 1620\\), not \\(540\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G6-INDEX:d15-B",
        "description": "Chose \\(2^{3} × 3^{2} × 5\\)",
        "rootCause": "Power Worked as Base Times Index — Raised the first power; \\(2^{3} × 3^{2} × 5 = 8 × 9 × 5 = 360\\), not \\(540\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G6-INDEX:d15-C",
        "description": "Chose \\(2^{2} × 3^{2} × 5^{2}\\)",
        "rootCause": "Power Worked as Base Times Index — Raised the last power; \\(2^{2} × 3^{2} × 5^{2} = 4 × 9 × 25 = 900\\), not \\(540\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "tier": "S",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(216\\) is a square number",
        "correct": false,
        "feedback": "Chose \\(216\\) is a square number. Took \\(6 × 6 × 6 = 216\\), three sixes, for a square; \\(14 × 14 = 196\\) and \\(15 × 15 = 225\\) skip \\(216\\).",
        "misconceptionId": "G6-ROOT:d16-A"
      },
      {
        "text": "\\(64\\) is a square number and a cube number",
        "correct": true,
        "feedback": "Correct. \\(8 × 8 = 64\\) and \\(4 × 4 × 4 = 64\\)."
      },
      {
        "text": "\\(400\\) is a cube number",
        "correct": false,
        "feedback": "Chose \\(400\\) is a cube number. Took \\(20 × 20 = 400\\), a square, for a cube; \\(7 × 7 × 7 = 343\\) and \\(8 × 8 × 8 = 512\\) skip \\(400\\).",
        "misconceptionId": "G6-ROOT:d16-C"
      },
      {
        "text": "\\(250\\) is a square number",
        "correct": false,
        "feedback": "Chose \\(250\\) is a square number. Wrote \\(250\\) after seeing \\(5 × 5 = 25\\) and adding a \\(0\\); but \\(15 × 15 = 225\\) and \\(16 × 16 = 256\\) skip \\(250\\).",
        "misconceptionId": "G6-ROOT:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d16-A",
        "description": "Chose \\(216\\) is a square number",
        "rootCause": "Square and Cube Roots Confused — Took \\(6 × 6 × 6 = 216\\), three sixes, for a square; \\(14 × 14 = 196\\) and \\(15 × 15 = 225\\) skip \\(216\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d16-C",
        "description": "Chose \\(400\\) is a cube number",
        "rootCause": "Square and Cube Roots Confused — Took \\(20 × 20 = 400\\), a square, for a cube; \\(7 × 7 × 7 = 343\\) and \\(8 × 8 × 8 = 512\\) skip \\(400\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d16-D",
        "description": "Chose \\(250\\) is a square number",
        "rootCause": "Square and Cube Roots Confused — Wrote \\(250\\) after seeing \\(5 × 5 = 25\\) and adding a \\(0\\); but \\(15 × 15 = 225\\) and \\(16 × 16 = 256\\) skip \\(250\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "tier": "H",
    "question": "Buses leave a stop every \\(12\\); \\(18\\) and \\(24\\) minutes. All leave at \\(8{:}00\\) am. When do all next leave together?",
    "options": [
      {
        "text": "\\(9{:}12\\) am",
        "correct": true,
        "feedback": "Correct. LCM of \\(12\\), \\(18\\) and \\(24\\) is \\(72\\) minutes, which is \\(1\\) hour \\(12\\) minutes after \\(8{:}00\\), so \\(9{:}12\\) am."
      },
      {
        "text": "\\(8{:}24\\) am",
        "correct": false,
        "feedback": "Chose \\(8{:}24\\) am. Used the largest interval, \\(24\\) minutes, as the time all meet; but \\(18\\) does not divide \\(24\\) exactly.",
        "misconceptionId": "G6-TIME:d17-B"
      },
      {
        "text": "\\(8{:}06\\) am",
        "correct": false,
        "feedback": "Chose \\(8{:}06\\) am. Used the HCF, \\(6\\) minutes, instead of the LCM; the buses meet at a multiple of the intervals.",
        "misconceptionId": "G6-HCFLCM:d17-C"
      },
      {
        "text": "\\(8{:}36\\) am",
        "correct": false,
        "feedback": "Chose \\(8{:}36\\) am. Found the LCM of \\(12\\) and \\(18\\) only, \\(36\\) minutes, and forgot the \\(24\\)-minute bus; \\(36 ÷ 24\\) is not whole.",
        "misconceptionId": "G6-HCFLCM:d17-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TIME:d17-B",
        "description": "Chose \\(8{:}24\\) am",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used the largest interval, \\(24\\) minutes, as the time all meet; but \\(18\\) does not divide \\(24\\) exactly.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G6-HCFLCM:d17-C",
        "description": "Chose \\(8{:}06\\) am",
        "rootCause": "HCF and LCM Confused — Used the HCF, \\(6\\) minutes, instead of the LCM; the buses meet at a multiple of the intervals.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d17-D",
        "description": "Chose \\(8{:}36\\) am",
        "rootCause": "HCF and LCM Confused — Found the LCM of \\(12\\) and \\(18\\) only, \\(36\\) minutes, and forgot the \\(24\\)-minute bus; \\(36 ÷ 24\\) is not whole.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "tier": "H",
    "question": "Which step is first wrong in finding the LCM of \\(72\\) and \\(120\\)? Step 1: \\(72 = 2^{3} × 3^{2}\\). Step 2: \\(120 = 2^{2} × 3 × 5\\). Step 3: LCM = \\(2^{3} × 3^{2} × 5\\). Step 4: \\(8 × 9 × 5 = 360\\).",
    "options": [
      {
        "text": "Step 1: \\(72 = 2^{3} × 3^{2}\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(72 = 2^{3} × 3^{2}\\). Read \\(2^{3}\\) as \\(2 × 3 = 6\\) and \\(6 × 9 = 54\\), so judged the step wrong, but \\(2^{3} = 2 × 2 × 2 = 8\\) and \\(8 × 9 = 72\\).",
        "misconceptionId": "G6-STEPCOUNT:d18-A"
      },
      {
        "text": "Step 3: LCM = \\(2^{3} × 3^{2} × 5\\)",
        "correct": false,
        "feedback": "Chose Step 3: LCM = \\(2^{3} × 3^{2} × 5\\). Took the lowest index of each prime, which is the HCF rule, but the LCM needs each prime at its highest index.",
        "misconceptionId": "G6-HCFLCM:d18-B"
      },
      {
        "text": "Step 2: \\(120 = 2^{2} × 3 × 5\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{2} × 3 × 5 = 4 × 3 × 5 = 60\\), not \\(120\\), since \\(120 = 2^{3} × 3 × 5\\); the final \\(360\\) is still right only because \\(2^{3}\\) also comes from \\(72\\)."
      },
      {
        "text": "Step 4: \\(8 × 9 × 5 = 360\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(8 × 9 × 5 = 360\\). Added \\(8 + 9 + 5 = 22\\) and judged \\(360\\) wrong, but \\(8 × 9 = 72\\) and \\(72 × 5 = 360\\).",
        "misconceptionId": "G6-STEP:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:d18-A",
        "description": "Chose Step 1: \\(72 = 2^{3} × 3^{2}\\)",
        "rootCause": "Counting Pattern Step Misapplied — Read \\(2^{3}\\) as \\(2 × 3 = 6\\) and \\(6 × 9 = 54\\), so judged the step wrong, but \\(2^{3} = 2 × 2 × 2 = 8\\) and \\(8 × 9 = 72\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-HCFLCM:d18-B",
        "description": "Chose Step 3: LCM = \\(2^{3} × 3^{2} × 5\\)",
        "rootCause": "HCF and LCM Confused — Took the lowest index of each prime, which is the HCF rule, but the LCM needs each prime at its highest index.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-STEP:d18-D",
        "description": "Chose Step 4: \\(8 × 9 × 5 = 360\\)",
        "rootCause": "Error Location Misidentified — Added \\(8 + 9 + 5 = 22\\) and judged \\(360\\) wrong, but \\(8 × 9 = 72\\) and \\(72 × 5 = 360\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "tier": "H",
    "question": "Which number below \\(100\\) is a multiple of \\(12\\) with exactly eight factors?",
    "options": [
      {
        "text": "\\(n = 36\\)",
        "correct": false,
        "feedback": "Chose \\(n = 36\\). Listed \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(9\\), \\(12\\), \\(18\\) and \\(36\\), leaving out \\(6\\); \\(6 × 6 = 36\\) makes \\(6\\) a factor, so \\(36\\) has nine.",
        "misconceptionId": "G6-FACTORS:d19-A"
      },
      {
        "text": "\\(n = 48\\)",
        "correct": false,
        "feedback": "Chose \\(n = 48\\). Listed \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\) and \\(24\\), leaving out \\(16\\) and \\(48\\); \\(48\\) has ten factors.",
        "misconceptionId": "G6-FACTORS:d19-B"
      },
      {
        "text": "\\(n = 72\\)",
        "correct": false,
        "feedback": "Chose \\(n = 72\\). Listed only the first eight factors \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(9\\) and \\(12\\) and stopped; \\(72\\) has twelve.",
        "misconceptionId": "G6-FACTORS:d19-C"
      },
      {
        "text": "\\(n = 24\\)",
        "correct": true,
        "feedback": "Correct. \\(24\\) has the factors \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\) and \\(24\\), eight in all; the other multiples of \\(12\\) below \\(100\\) have \\(6\\), \\(9\\), \\(10\\) or \\(12\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:d19-A",
        "description": "Chose \\(n = 36\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(9\\), \\(12\\), \\(18\\) and \\(36\\), leaving out \\(6\\); \\(6 × 6 = 36\\) makes \\(6\\) a factor, so \\(36\\) has nine.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:d19-B",
        "description": "Chose \\(n = 48\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\) and \\(24\\), leaving out \\(16\\) and \\(48\\); \\(48\\) has ten factors.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:d19-C",
        "description": "Chose \\(n = 72\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed only the first eight factors \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(9\\) and \\(12\\) and stopped; \\(72\\) has twelve.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "tier": "H",
    "question": "How many numbers between \\(30\\) and \\(410\\) are squares, cubes or both?",
    "options": [
      {
        "text": "\\(15\\) numbers",
        "correct": false,
        "feedback": "Chose \\(15\\) numbers. Counted only the squares, roots \\(6\\) to \\(20\\), and left out the cubes that are not squares; the cubes \\(125\\); \\(216\\) and \\(343\\) add \\(3\\) more numbers.",
        "misconceptionId": "G6-ROOT:d20-A"
      },
      {
        "text": "\\(18\\) numbers",
        "correct": true,
        "feedback": "Correct. Squares: \\(6 × 6 = 36\\) to \\(20 × 20 = 400\\) gives \\(15\\); cubes: \\(64\\); \\(125\\); \\(216\\) and \\(343\\) give \\(4\\); \\(64 = 8 × 8\\) is in both, so \\(15 + 4 − 1 = 18\\)."
      },
      {
        "text": "\\(17\\) numbers",
        "correct": false,
        "feedback": "Chose \\(17\\) numbers. Took \\(15 + 4 = 19\\) and subtracted \\(2\\) for the number that is both, giving \\(17\\); only \\(64\\) is both, so only \\(1\\) is taken away.",
        "misconceptionId": "G6-INCOMPLETE:d20-C"
      },
      {
        "text": "\\(19\\) numbers",
        "correct": false,
        "feedback": "Chose \\(19\\) numbers. Added \\(15 + 4 = 19\\) without removing \\(64\\), which is both a square and a cube and was counted twice; \\(19 − 1 = 18\\).",
        "misconceptionId": "G6-ROOT:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d20-A",
        "description": "Chose \\(15\\) numbers",
        "rootCause": "Square and Cube Roots Confused — Counted only the squares, roots \\(6\\) to \\(20\\), and left out the cubes that are not squares; the cubes \\(125\\); \\(216\\) and \\(343\\) add \\(3\\) more numbers.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d20-C",
        "description": "Chose \\(17\\) numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(15 + 4 = 19\\) and subtracted \\(2\\) for the number that is both, giving \\(17\\); only \\(64\\) is both, so only \\(1\\) is taken away.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-ROOT:d20-D",
        "description": "Chose \\(19\\) numbers",
        "rootCause": "Square and Cube Roots Confused — Added \\(15 + 4 = 19\\) without removing \\(64\\), which is both a square and a cube and was counted twice; \\(19 − 1 = 18\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Alarms ring every \\(20\\); \\(30\\) and \\(45\\) minutes. All ring at \\(6{:}00\\) am. When do all ring together next?",
    "options": [
      {
        "text": "\\(4{:}00\\) pm",
        "correct": false,
        "feedback": "Chose \\(4{:}00\\) pm. Multiplied \\(20 × 30 = 600\\) minutes, which is \\(10\\) hours, as if the alarms met at the product of two intervals; \\(600 ÷ 45\\) is not whole.",
        "misconceptionId": "G6-TIME:r1-A"
      },
      {
        "text": "\\(7{:}35\\) am",
        "correct": false,
        "feedback": "Chose \\(7{:}35\\) am. Added \\(20 + 30 + 45 = 95\\) minutes, as if the intervals combined, instead of finding a multiple of each.",
        "misconceptionId": "G6-MULTIPLES:r1-B"
      },
      {
        "text": "\\(9{:}00\\) am",
        "correct": true,
        "feedback": "Correct. LCM of \\(20\\), \\(30\\) and \\(45\\) is \\(180\\) minutes, which is \\(3\\) hours after \\(6{:}00\\), so \\(9{:}00\\) am."
      },
      {
        "text": "\\(6{:}05\\) am",
        "correct": false,
        "feedback": "Chose \\(6{:}05\\) am. Used the HCF, \\(5\\) minutes, instead of the LCM; the alarms ring together at a multiple of the intervals.",
        "misconceptionId": "G6-HCFLCM:r1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TIME:r1-A",
        "description": "Chose \\(4{:}00\\) pm",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Multiplied \\(20 × 30 = 600\\) minutes, which is \\(10\\) hours, as if the alarms met at the product of two intervals; \\(600 ÷ 45\\) is not whole.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G6-MULTIPLES:r1-B",
        "description": "Chose \\(7{:}35\\) am",
        "rootCause": "Multiple Missed When Counting in a Table — Added \\(20 + 30 + 45 = 95\\) minutes, as if the intervals combined, instead of finding a multiple of each.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-HCFLCM:r1-D",
        "description": "Chose \\(6{:}05\\) am",
        "rootCause": "HCF and LCM Confused — Used the HCF, \\(5\\) minutes, instead of the LCM; the alarms ring together at a multiple of the intervals.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Which step is first wrong in finding the LCM of \\(20\\) and \\(28\\)? Step 1: \\(20 = 2^{2} × 5\\). Step 2: \\(28 = 2^{2} × 7\\). Step 3: LCM = \\(2^{2} × 2^{2} × 5 × 7\\). Step 4: \\(4 × 4 × 5 × 7 = 560\\).",
    "options": [
      {
        "text": "Step 1: \\(20 = 2^{2} × 5\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(20 = 2^{2} × 5\\). Expected the split \\(20 = 2 × 10\\) and judged the step wrong, but \\(10\\) is not prime, and \\(2^{2} × 5 = 4 × 5 = 20\\) is the full prime form.",
        "misconceptionId": "G6-PRIME:r2-A"
      },
      {
        "text": "Step 2: \\(28 = 2^{2} × 7\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(28 = 2^{2} × 7\\). Tried to split the \\(7\\) further, but \\(7\\) is prime, and \\(2^{2} × 7 = 4 × 7 = 28\\).",
        "misconceptionId": "G6-PRIME:r2-B"
      },
      {
        "text": "Step 4: \\(4 × 4 × 5 × 7 = 560\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(4 × 4 × 5 × 7 = 560\\). Compared \\(560\\) with \\(20\\) and \\(28\\) and judged it too big to check, but \\(4 × 4 = 16\\), \\(16 × 5 = 80\\) and \\(80 × 7 = 560\\) is correct arithmetic.",
        "misconceptionId": "G6-COMPARE:r2-C"
      },
      {
        "text": "Step 3: LCM = \\(2^{2} × 2^{2} × 5 × 7\\)",
        "correct": true,
        "feedback": "Correct. Writing every prime from both numbers counts the shared \\(2^{2}\\) twice; the LCM uses each prime once, \\(2^{2} × 5 × 7 = 140\\), while \\(560 = 20 × 28\\) is only the product."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in an LCM working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:r2-A",
        "description": "Chose Step 1: \\(20 = 2^{2} × 5\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Expected the split \\(20 = 2 × 10\\) and judged the step wrong, but \\(10\\) is not prime, and \\(2^{2} × 5 = 4 × 5 = 20\\) is the full prime form.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:r2-B",
        "description": "Chose Step 2: \\(28 = 2^{2} × 7\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Tried to split the \\(7\\) further, but \\(7\\) is prime, and \\(2^{2} × 7 = 4 × 7 = 28\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-COMPARE:r2-C",
        "description": "Chose Step 4: \\(4 × 4 × 5 × 7 = 560\\)",
        "rootCause": "Values Not Actually Compared — Compared \\(560\\) with \\(20\\) and \\(28\\) and judged it too big to check, but \\(4 × 4 = 16\\), \\(16 × 5 = 80\\) and \\(80 × 7 = 560\\) is correct arithmetic.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which number below \\(100\\) has \\(13\\) as a factor and exactly six factors?",
    "options": [
      {
        "text": "\\(n = 52\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(13\\) below \\(100\\) are \\(13\\), \\(26\\), \\(39\\), \\(52\\), \\(65\\), \\(78\\) and \\(91\\), with \\(2\\), \\(4\\), \\(4\\), \\(6\\), \\(4\\), \\(8\\) and \\(4\\) factors; only \\(52\\) has six: \\(1\\), \\(2\\), \\(4\\), \\(13\\), \\(26\\) and \\(52\\)."
      },
      {
        "text": "\\(n = 78\\)",
        "correct": false,
        "feedback": "Chose \\(n = 78\\). Listed \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(13\\) and \\(78\\) and missed \\(26\\) and \\(39\\); \\(78\\) has eight factors.",
        "misconceptionId": "G6-FACTORS:r3-B"
      },
      {
        "text": "\\(n = 39\\)",
        "correct": false,
        "feedback": "Chose \\(n = 39\\). Wrote \\(1\\), \\(3\\), \\(13\\) and \\(39\\), then counted \\(1\\) and \\(39\\) again to reach six; \\(39\\) has only four factors.",
        "misconceptionId": "G6-FACTORS:r3-C"
      },
      {
        "text": "\\(n = 91\\)",
        "correct": false,
        "feedback": "Chose \\(n = 91\\). Took \\(91\\), the largest multiple of \\(13\\) below \\(100\\) since \\(13 × 7 = 91\\), without counting; its factors \\(1\\), \\(7\\), \\(13\\) and \\(91\\) are four.",
        "misconceptionId": "G6-MULTIPLES:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number from clues about its factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:r3-B",
        "description": "Chose \\(n = 78\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(13\\) and \\(78\\) and missed \\(26\\) and \\(39\\); \\(78\\) has eight factors.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:r3-C",
        "description": "Chose \\(n = 39\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Wrote \\(1\\), \\(3\\), \\(13\\) and \\(39\\), then counted \\(1\\) and \\(39\\) again to reach six; \\(39\\) has only four factors.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-MULTIPLES:r3-D",
        "description": "Chose \\(n = 91\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took \\(91\\), the largest multiple of \\(13\\) below \\(100\\) since \\(13 × 7 = 91\\), without counting; its factors \\(1\\), \\(7\\), \\(13\\) and \\(91\\) are four.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "\\(400 = 20 × 20\\) = ☐. Which product of primes fills ☐?",
    "options": [
      {
        "text": "\\(2^{2} × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 5\\). Factorised only one \\(20\\), since \\(20 = 2^{2} × 5\\), and stopped; \\(2^{2} × 5 = 20\\), not \\(400\\).",
        "misconceptionId": "G6-PARTIAL:r4-A"
      },
      {
        "text": "\\(2^{4} × 5^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(20 = 2 × 2 × 5\\), so \\(20 × 20 = 2^{4} × 5^{2}\\) and \\(16 × 25 = 400\\)."
      },
      {
        "text": "\\(2^{2} × 5^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 5^{2}\\). Squared only the \\(5\\) and kept \\(2^{2}\\); \\(2^{2} × 5^{2} = 100\\), not \\(400\\).",
        "misconceptionId": "G6-ROOT:r4-C"
      },
      {
        "text": "\\(4^{2} × 5^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{2} × 5^{2}\\). Squared \\(4\\) and \\(5\\) without splitting the \\(4\\); \\(4^{2} × 5^{2} = 400\\), but \\(4\\) is not prime.",
        "misconceptionId": "G6-PRIME:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a number as a product of primes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:r4-A",
        "description": "Chose \\(2^{2} × 5\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Factorised only one \\(20\\), since \\(20 = 2^{2} × 5\\), and stopped; \\(2^{2} × 5 = 20\\), not \\(400\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-ROOT:r4-C",
        "description": "Chose \\(2^{2} × 5^{2}\\)",
        "rootCause": "Square and Cube Roots Confused — Squared only the \\(5\\) and kept \\(2^{2}\\); \\(2^{2} × 5^{2} = 100\\), not \\(400\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-PRIME:r4-D",
        "description": "Chose \\(4^{2} × 5^{2}\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Squared \\(4\\) and \\(5\\) without splitting the \\(4\\); \\(4^{2} × 5^{2} = 400\\), but \\(4\\) is not prime.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(\\sqrt{400}\\) is larger than \\(3^{3} − 2^{2}\\), by \\(177\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{400}\\) is larger than \\(3^{3} − 2^{2}\\), by \\(177\\). Halved \\(400\\) to get \\(200\\) instead of taking a root, \\(200 − 23 = 177\\); but \\(\\sqrt{400} = 20\\) since \\(20 × 20 = 400\\).",
        "misconceptionId": "G6-ROOT:r5-A"
      },
      {
        "text": "\\(3^{3} − 2^{2}\\) is larger than \\(\\sqrt{400}\\), by \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(3^{3} − 2^{2}\\) is larger than \\(\\sqrt{400}\\), by \\(7\\). Dropped the − \\(2^{2}\\), comparing \\(3^{3} = 27\\) with \\(20\\) and finding \\(27 − 20 = 7\\); with the subtraction \\(27 − 4 = 23\\).",
        "misconceptionId": "G6-COMPARE:r5-B"
      },
      {
        "text": "\\(\\sqrt{400}\\) is larger than \\(3^{3} − 2^{2}\\), by \\(19\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{400}\\) is larger than \\(3^{3} − 2^{2}\\), by \\(19\\). Grouped \\(3^{3} − 2^{2}\\) as \\((3 − 2)^{3} = 1^{3} = 1\\), then \\(20 − 1 = 19\\); but \\(3^{3} = 27\\), \\(2^{2} = 4\\) and \\(27 − 4 = 23\\).",
        "misconceptionId": "G6-COMPARE:r5-C"
      },
      {
        "text": "\\(3^{3} − 2^{2}\\) is larger than \\(\\sqrt{400}\\), by \\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{400} = 20\\) since \\(20 × 20 = 400\\); \\(3^{3} − 2^{2} = 27 − 4 = 23\\); and \\(23 − 20 = 3\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing a root with a power expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:r5-A",
        "description": "Chose \\(\\sqrt{400}\\) is larger than \\(3^{3} − 2^{2}\\), by \\(177\\)",
        "rootCause": "Square and Cube Roots Confused — Halved \\(400\\) to get \\(200\\) instead of taking a root, \\(200 − 23 = 177\\); but \\(\\sqrt{400} = 20\\) since \\(20 × 20 = 400\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-COMPARE:r5-B",
        "description": "Chose \\(3^{3} − 2^{2}\\) is larger than \\(\\sqrt{400}\\), by \\(7\\)",
        "rootCause": "Values Not Actually Compared — Dropped the − \\(2^{2}\\), comparing \\(3^{3} = 27\\) with \\(20\\) and finding \\(27 − 20 = 7\\); with the subtraction \\(27 − 4 = 23\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:r5-C",
        "description": "Chose \\(\\sqrt{400}\\) is larger than \\(3^{3} − 2^{2}\\), by \\(19\\)",
        "rootCause": "Values Not Actually Compared — Grouped \\(3^{3} − 2^{2}\\) as \\((3 − 2)^{3} = 1^{3} = 1\\), then \\(20 − 1 = 19\\); but \\(3^{3} = 27\\), \\(2^{2} = 4\\) and \\(27 − 4 = 23\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "The HCF of two different numbers is smaller than both. True or false, and why?",
    "options": [
      {
        "text": "True: the HCF of \\(8\\) and \\(12\\) is \\(4\\), which is smaller than both",
        "correct": false,
        "feedback": "Chose True: the HCF of \\(8\\) and \\(12\\) is \\(4\\), which is smaller than both. Used one pair that agrees and called the claim true, but one pair cannot prove it for all pairs.",
        "misconceptionId": "G6-COUNTEREX:r6-A"
      },
      {
        "text": "False: the HCF of \\(6\\) and \\(12\\) is \\(6\\), which is not smaller than \\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\) is a factor of \\(12\\), so the common factors of \\(6\\) and \\(12\\) are \\(1\\), \\(2\\), \\(3\\) and \\(6\\), and the highest, \\(6\\), is not smaller than \\(6\\)."
      },
      {
        "text": "False: the HCF of \\(6\\) and \\(12\\) is \\(12\\), which is not smaller than \\(12\\)",
        "correct": false,
        "feedback": "Chose False: the HCF of \\(6\\) and \\(12\\) is \\(12\\), which is not smaller than \\(12\\). Gave the LCM, \\(12\\), as the HCF of \\(6\\) and \\(12\\), but the HCF is \\(6\\).",
        "misconceptionId": "G6-HCFLCM:r6-C"
      },
      {
        "text": "True: a factor is smaller than its number, so the HCF is smaller than both",
        "correct": false,
        "feedback": "Chose True: a factor is smaller than its number, so the HCF is smaller than both. Forgot that a number is a factor of itself, so when one number divides the other the HCF equals the smaller number.",
        "misconceptionId": "G6-HCFLCM:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a claim and correcting it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNTEREX:r6-A",
        "description": "Chose True: the HCF of \\(8\\) and \\(12\\) is \\(4\\), which is smaller than both",
        "rootCause": "Claim Accepted Without Checking It — Used one pair that agrees and called the claim true, but one pair cannot prove it for all pairs.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-HCFLCM:r6-C",
        "description": "Chose False: the HCF of \\(6\\) and \\(12\\) is \\(12\\), which is not smaller than \\(12\\)",
        "rootCause": "HCF and LCM Confused — Gave the LCM, \\(12\\), as the HCF of \\(6\\) and \\(12\\), but the HCF is \\(6\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:r6-D",
        "description": "Chose True: a factor is smaller than its number, so the HCF is smaller than both",
        "rootCause": "HCF and LCM Confused — Forgot that a number is a factor of itself, so when one number divides the other the HCF equals the smaller number.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Find the first wrong step in this repeated division of \\(504\\). Working: Step 1: \\(504 ÷ 2 = 252\\) | Step 2: \\(252 ÷ 2 = 126\\) | Step 3: \\(126 ÷ 2 = 63\\) | Step 4: \\(63 = 3^{2} × 7\\), so \\(504 = 2^{3} × 3 × 7^{2}\\)",
    "options": [
      {
        "text": "Step 4, collecting the primes",
        "correct": true,
        "feedback": "Correct. \\(63 = 3^{2} × 7\\) gives \\(504 = 2^{3} × 3^{2} × 7\\), because \\(8 × 9 × 7 = 504\\); the written product is far larger than \\(504\\)."
      },
      {
        "text": "Step 2, dividing \\(252\\) by \\(2\\)",
        "correct": false,
        "feedback": "Chose Step 2, dividing \\(252\\) by \\(2\\). Thought the same divisor could not be used twice in a row and wanted a new prime; but \\(252 ÷ 2 = 126\\) is correct and repeats are normal.",
        "misconceptionId": "G6-PRIME:r7-B"
      },
      {
        "text": "Step 3, dividing \\(126\\) by \\(2\\)",
        "correct": false,
        "feedback": "Chose Step 3, dividing \\(126\\) by \\(2\\). Checked \\(2 × 63\\) and got \\(136\\) instead of \\(126\\); \\(2 × 63 = 126\\), so Step 3 is right.",
        "misconceptionId": "G6-STEP:r7-C"
      },
      {
        "text": "Step 1, dividing \\(504\\) by \\(2\\)",
        "correct": false,
        "feedback": "Chose Step 1, dividing \\(504\\) by \\(2\\). Halved \\(504\\) and got \\(242\\) instead of \\(252\\); \\(504 ÷ 2 = 252\\), so Step 1 is right.",
        "misconceptionId": "G6-STEP:r7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:r7-B",
        "description": "Chose Step 2, dividing \\(252\\) by \\(2\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Thought the same divisor could not be used twice in a row and wanted a new prime; but \\(252 ÷ 2 = 126\\) is correct and repeats are normal.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-STEP:r7-C",
        "description": "Chose Step 3, dividing \\(126\\) by \\(2\\)",
        "rootCause": "Error Location Misidentified — Checked \\(2 × 63\\) and got \\(136\\) instead of \\(126\\); \\(2 × 63 = 126\\), so Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:r7-D",
        "description": "Chose Step 1, dividing \\(504\\) by \\(2\\)",
        "rootCause": "Error Location Misidentified — Halved \\(504\\) and got \\(242\\) instead of \\(252\\); \\(504 ÷ 2 = 252\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "Between which two whole numbers does \\(\\sqrt{300}\\) lie?",
    "options": [
      {
        "text": "between \\(6\\) and \\(7\\)",
        "correct": false,
        "feedback": "Chose between \\(6\\) and \\(7\\). Took the cube root instead of the square root; \\(\\sqrt[3]{300}\\) lies between \\(6 × 6 × 6 = 216\\) and \\(7 × 7 × 7 = 343\\), but the square root needs squares.",
        "misconceptionId": "G6-ROOT:r8-A"
      },
      {
        "text": "between \\(16\\) and \\(17\\)",
        "correct": false,
        "feedback": "Chose between \\(16\\) and \\(17\\). Used \\(16 × 16 = 256\\) as the lower square and took the next whole number, but \\(17 × 17 = 289\\) is also below \\(300\\).",
        "misconceptionId": "G6-ROOT:r8-B"
      },
      {
        "text": "between \\(17\\) and \\(18\\)",
        "correct": true,
        "feedback": "Correct. \\(17 × 17 = 289\\) is below \\(300\\) and \\(18 × 18 = 324\\) is above it."
      },
      {
        "text": "between \\(18\\) and \\(19\\)",
        "correct": false,
        "feedback": "Chose between \\(18\\) and \\(19\\). Took \\(18 × 18 = 324\\), the first square above \\(300\\), as the lower end of the pair; \\(289\\) and \\(324\\) are the squares round \\(300\\).",
        "misconceptionId": "G6-ROOT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing a non-exact root between two whole numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:r8-A",
        "description": "Chose between \\(6\\) and \\(7\\)",
        "rootCause": "Square and Cube Roots Confused — Took the cube root instead of the square root; \\(\\sqrt[3]{300}\\) lies between \\(6 × 6 × 6 = 216\\) and \\(7 × 7 × 7 = 343\\), but the square root needs squares.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r8-B",
        "description": "Chose between \\(16\\) and \\(17\\)",
        "rootCause": "Square and Cube Roots Confused — Used \\(16 × 16 = 256\\) as the lower square and took the next whole number, but \\(17 × 17 = 289\\) is also below \\(300\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r8-D",
        "description": "Chose between \\(18\\) and \\(19\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(18 × 18 = 324\\), the first square above \\(300\\), as the lower end of the pair; \\(289\\) and \\(324\\) are the squares round \\(300\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Ria finds that \\(6\\) and \\(9\\) both divide \\(n\\). What is certain?",
    "options": [
      {
        "text": "\\(n\\) is divisible by \\(54\\)",
        "correct": false,
        "feedback": "Chose \\(n\\) is divisible by \\(54\\). Multiplied the two divisors, \\(6 × 9 = 54\\), but they share the factor \\(3\\): \\(18\\) passes both and \\(54\\) does not divide \\(18\\).",
        "misconceptionId": "G6-FACTORS:r9-A"
      },
      {
        "text": "\\(n\\) is divisible by \\(18\\)",
        "correct": true,
        "feedback": "Correct. \\(6 = 2 × 3\\) and \\(9 = 3 × 3\\), so \\(n\\) needs \\(2 × 3 × 3 = 18\\): \\(18 ÷ 6 = 3\\) and \\(18 ÷ 9 = 2\\)."
      },
      {
        "text": "\\(n\\) is divisible by \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(n\\) is divisible by \\(36\\). Multiplied \\(6 × 6 = 36\\), using \\(6\\) twice instead of combining \\(6\\) with \\(9\\), but \\(18\\) passes both and \\(36\\) does not divide \\(18\\).",
        "misconceptionId": "G6-DOUBLE:r9-C"
      },
      {
        "text": "\\(n\\) is divisible by \\(27\\)",
        "correct": false,
        "feedback": "Chose \\(n\\) is divisible by \\(27\\). Multiplied the \\(9\\) by the \\(3\\) inside \\(6\\), \\(9 × 3 = 27\\), but \\(18\\) passes both and \\(27\\) does not divide \\(18\\).",
        "misconceptionId": "G6-DIVTEST:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for combining the tests for \\(4\\) and \\(6\\) into \\(12\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:r9-A",
        "description": "Chose \\(n\\) is divisible by \\(54\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied the two divisors, \\(6 × 9 = 54\\), but they share the factor \\(3\\): \\(18\\) passes both and \\(54\\) does not divide \\(18\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-DOUBLE:r9-C",
        "description": "Chose \\(n\\) is divisible by \\(36\\)",
        "rootCause": "Number Counted Twice or Left Out — Multiplied \\(6 × 6 = 36\\), using \\(6\\) twice instead of combining \\(6\\) with \\(9\\), but \\(18\\) passes both and \\(36\\) does not divide \\(18\\).",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G6-DIVTEST:r9-D",
        "description": "Chose \\(n\\) is divisible by \\(27\\)",
        "rootCause": "Divisibility Test Misapplied — Multiplied the \\(9\\) by the \\(3\\) inside \\(6\\), \\(9 × 3 = 27\\), but \\(18\\) passes both and \\(27\\) does not divide \\(18\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "What is \\((4 + 3)^{2} − 4^{2} + 3^{2}\\) equal to?",
    "options": [
      {
        "text": "\\((4 + 3)^{2} − 4^{2} + 3^{2} = 6\\)",
        "correct": false,
        "feedback": "Chose \\((4 + 3)^{2} − 4^{2} + 3^{2} = 6\\). Squared only the \\(3\\) in the bracket, \\(4 + 3^{2} = 13\\), and then \\(13 − 16 + 9 = 6\\). The square covers the whole bracket: \\(7^{2} = 49\\).",
        "misconceptionId": "G6-ROOT:r10-A"
      },
      {
        "text": "\\((4 + 3)^{2} − 4^{2} + 3^{2} = 12\\)",
        "correct": false,
        "feedback": "Chose \\((4 + 3)^{2} − 4^{2} + 3^{2} = 12\\). Read each square as doubling, \\(14 − 8 + 6 = 12\\). A square multiplies the number by itself: \\(49 − 16 + 9 = 42\\).",
        "misconceptionId": "G6-ROOT:r10-B"
      },
      {
        "text": "\\((4 + 3)^{2} − 4^{2} + 3^{2} = 42\\)",
        "correct": true,
        "feedback": "Correct. \\((4 + 3)^{2} = 7^{2} = 49\\), \\(4^{2} = 16\\) and \\(3^{2} = 9\\), so \\(49 − 16 + 9 = 42\\)."
      },
      {
        "text": "\\((4 + 3)^{2} − 4^{2} + 3^{2} = 18\\)",
        "correct": false,
        "feedback": "Chose \\((4 + 3)^{2} − 4^{2} + 3^{2} = 18\\). Squared each term of the bracket separately, \\(4^{2} + 3^{2} = 25\\), instead of squaring the total \\(7\\). Then \\(25 − 16 + 9 = 18\\); the bracket gives \\(49\\).",
        "misconceptionId": "G6-ROOT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working an expression whose squares and brackets compete.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:r10-A",
        "description": "Chose \\((4 + 3)^{2} − 4^{2} + 3^{2} = 6\\)",
        "rootCause": "Square and Cube Roots Confused — Squared only the \\(3\\) in the bracket, \\(4 + 3^{2} = 13\\), and then \\(13 − 16 + 9 = 6\\).",
        "remediation": "The square covers the whole bracket: \\(7^{2} = 49\\)."
      },
      {
        "misconceptionId": "G6-ROOT:r10-B",
        "description": "Chose \\((4 + 3)^{2} − 4^{2} + 3^{2} = 12\\)",
        "rootCause": "Square and Cube Roots Confused — Read each square as doubling, \\(14 − 8 + 6 = 12\\).",
        "remediation": "A square multiplies the number by itself: \\(49 − 16 + 9 = 42\\)."
      },
      {
        "misconceptionId": "G6-ROOT:r10-D",
        "description": "Chose \\((4 + 3)^{2} − 4^{2} + 3^{2} = 18\\)",
        "rootCause": "Square and Cube Roots Confused — Squared each term of the bracket separately, \\(4^{2} + 3^{2} = 25\\), instead of squaring the total \\(7\\).",
        "remediation": "Then \\(25 − 16 + 9 = 18\\); the bracket gives \\(49\\)."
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
  title: "Factors, Primes, Indices and Roots — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every factors, primes, indices and roots cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
