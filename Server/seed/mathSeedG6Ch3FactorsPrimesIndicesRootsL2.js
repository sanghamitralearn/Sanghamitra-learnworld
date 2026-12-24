// Factors, Primes, Indices and Roots — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-factors-primes-indices-roots-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch3FactorsPrimesIndicesRootsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-3-factors-primes-indices-roots";
const CHAPTER_NAME = "Factors, Primes, Indices and Roots";
const LEVEL = 2;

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
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(322\\) is a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(322\\) is a multiple of \\(4\\). Checked only that \\(322\\) is even, which is the test for \\(2\\). The last two digits give \\(22 ÷ 4 = 5\\) remainder \\(2\\).",
        "misconceptionId": "G6-DIVTEST:w1-A"
      },
      {
        "text": "\\(358\\) is a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(358\\) is a multiple of \\(4\\). Checked the last digit \\(8\\), which \\(4\\) divides, and ignored the tens digit. The last two digits give \\(58 ÷ 4 = 14\\) remainder \\(2\\).",
        "misconceptionId": "G6-DIVRULE:w1-B"
      },
      {
        "text": "\\(316\\) is a multiple of \\(4\\)",
        "correct": true,
        "feedback": "Correct. The last two digits \\(16\\) are \\(4 × 4\\), so \\(4\\) divides \\(316\\): \\(316 ÷ 4 = 79\\)."
      },
      {
        "text": "\\(735\\) is a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(735\\) is a multiple of \\(4\\). Added the last two digits \\(3 + 5 = 8\\) and checked that \\(4\\) divides \\(8\\), but the test reads them as the number \\(35\\). \\(35 ÷ 4 = 8\\) remainder \\(3\\).",
        "misconceptionId": "G6-DIVRULE:w1-D"
      }
    ],
    "retryHint": "Look at the number made by the last two digits, not the digits added.",
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVTEST:w1-A",
        "description": "Chose \\(322\\) is a multiple of \\(4\\)",
        "rootCause": "Divisibility Test Misapplied — Checked only that \\(322\\) is even, which is the test for \\(2\\).",
        "remediation": "The last two digits give \\(22 ÷ 4 = 5\\) remainder \\(2\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:w1-B",
        "description": "Chose \\(358\\) is a multiple of \\(4\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Checked the last digit \\(8\\), which \\(4\\) divides, and ignored the tens digit.",
        "remediation": "The last two digits give \\(58 ÷ 4 = 14\\) remainder \\(2\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:w1-D",
        "description": "Chose \\(735\\) is a multiple of \\(4\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the last two digits \\(3 + 5 = 8\\) and checked that \\(4\\) divides \\(8\\), but the test reads them as the number \\(35\\).",
        "remediation": "\\(35 ÷ 4 = 8\\) remainder \\(3\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Write four 9s multiplied together as a power.",
    "options": [
      {
        "text": "\\(9^{4}\\)",
        "correct": true,
        "feedback": "Correct. Four 9s multiplied together make \\(9 × 9 × 9 × 9\\), which is \\(9^{4}\\)."
      },
      {
        "text": "\\(9^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(9^{3}\\). Counted the three × signs between the four 9s and used \\(3\\) as the index. Four 9s need the index \\(4\\).",
        "misconceptionId": "G6-INDEX:w2-B"
      },
      {
        "text": "\\(36^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(36^{4}\\). Added the four 9s, \\(9 + 9 + 9 + 9 = 36\\), then kept \\(4\\) as the index. The \\(9\\) itself is the base, giving \\(9^{4}\\).",
        "misconceptionId": "G6-INDEX:w2-C"
      },
      {
        "text": "\\(4^{9}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{9}\\). Swapped base and index, putting the count of 9s as the base. The repeated number \\(9\\) is the base, so it is \\(9^{4}\\), not \\(4^{9}\\).",
        "misconceptionId": "G6-INDEX:w2-D"
      }
    ],
    "retryHint": "Decide which number is repeated and count how many times it appears, not the signs.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:w2-B",
        "description": "Chose \\(9^{3}\\)",
        "rootCause": "Power Worked as Base Times Index — Counted the three × signs between the four 9s and used \\(3\\) as the index.",
        "remediation": "Four 9s need the index \\(4\\)."
      },
      {
        "misconceptionId": "G6-INDEX:w2-C",
        "description": "Chose \\(36^{4}\\)",
        "rootCause": "Power Worked as Base Times Index — Added the four 9s, \\(9 + 9 + 9 + 9 = 36\\), then kept \\(4\\) as the index.",
        "remediation": "The \\(9\\) itself is the base, giving \\(9^{4}\\)."
      },
      {
        "misconceptionId": "G6-INDEX:w2-D",
        "description": "Chose \\(4^{9}\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped base and index, putting the count of 9s as the base.",
        "remediation": "The repeated number \\(9\\) is the base, so it is \\(9^{4}\\), not \\(4^{9}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which list contains only primes?",
    "options": [
      {
        "text": "\\(11\\), \\(13\\), \\(17\\), \\(91\\)",
        "correct": false,
        "feedback": "Chose \\(11\\), \\(13\\), \\(17\\), \\(91\\). Tested \\(91\\) against \\(2\\), \\(3\\) and \\(5\\) only; but \\(7 × 13 = 91\\), so it is composite.",
        "misconceptionId": "G6-PRIME:w3-A"
      },
      {
        "text": "\\(11\\), \\(13\\), \\(15\\), \\(17\\)",
        "correct": false,
        "feedback": "Chose \\(11\\), \\(13\\), \\(15\\), \\(17\\). Kept \\(15\\) because it is odd; but \\(3 × 5 = 15\\) gives it factors \\(3\\) and \\(5\\).",
        "misconceptionId": "G6-PARITY:w3-B"
      },
      {
        "text": "\\(1\\), \\(11\\), \\(13\\), \\(17\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(11\\), \\(13\\), \\(17\\). Counted \\(1\\) as prime; but \\(1\\) has only one factor, and a prime has exactly two.",
        "misconceptionId": "G6-PRIME:w3-C"
      },
      {
        "text": "\\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "correct": true,
        "feedback": "Correct. Each of \\(11\\), \\(13\\), \\(17\\) and \\(19\\) has no factor other than \\(1\\) and itself."
      }
    ],
    "retryHint": "Look for a factor other than \\(1\\) and the number itself in each list entry.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:w3-A",
        "description": "Chose \\(11\\), \\(13\\), \\(17\\), \\(91\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Tested \\(91\\) against \\(2\\), \\(3\\) and \\(5\\) only; but \\(7 × 13 = 91\\), so it is composite.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PARITY:w3-B",
        "description": "Chose \\(11\\), \\(13\\), \\(15\\), \\(17\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Kept \\(15\\) because it is odd; but \\(3 × 5 = 15\\) gives it factors \\(3\\) and \\(5\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G6-PRIME:w3-C",
        "description": "Chose \\(1\\), \\(11\\), \\(13\\), \\(17\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(1\\) as prime; but \\(1\\) has only one factor, and a prime has exactly two.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "Which describes \\(225\\)?",
    "options": [
      {
        "text": "a cube number",
        "correct": false,
        "feedback": "Chose a cube number. Saw that \\(225\\) ends in \\(5\\) like \\(5 × 5 × 5 = 125\\) and took \\(225\\) as a cube; but \\(6 × 6 × 6 = 216\\) and \\(7 × 7 × 7 = 343\\) skip \\(225\\).",
        "misconceptionId": "G6-ROOT:w4-A"
      },
      {
        "text": "a square number",
        "correct": true,
        "feedback": "Correct. \\(15 × 15 = 225\\), and the cubes \\(216\\) and \\(343\\) skip \\(225\\)."
      },
      {
        "text": "both a square and a cube number",
        "correct": false,
        "feedback": "Chose both a square and a cube number. Took \\(225\\) as a square and also a cube because it ends in \\(5\\) like both \\(25\\) and \\(125\\); but the cubes \\(6 × 6 × 6 = 216\\) and \\(7 × 7 × 7 = 343\\) skip \\(225\\).",
        "misconceptionId": "G6-ROOT:w4-C"
      },
      {
        "text": "neither a square nor a cube number",
        "correct": false,
        "feedback": "Chose neither a square nor a cube number. Tried \\(14 × 14 = 196\\) and \\(16 × 16 = 256\\) and skipped \\(15\\), so missed \\(15 × 15 = 225\\).",
        "misconceptionId": "G6-ROOT:w4-D"
      }
    ],
    "retryHint": "Multiply whole numbers by themselves, trying ones between \\(10\\) and \\(20\\).",
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:w4-A",
        "description": "Chose a cube number",
        "rootCause": "Square and Cube Roots Confused — Saw that \\(225\\) ends in \\(5\\) like \\(5 × 5 × 5 = 125\\) and took \\(225\\) as a cube; but \\(6 × 6 × 6 = 216\\) and \\(7 × 7 × 7 = 343\\) skip \\(225\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:w4-C",
        "description": "Chose both a square and a cube number",
        "rootCause": "Square and Cube Roots Confused — Took \\(225\\) as a square and also a cube because it ends in \\(5\\) like both \\(25\\) and \\(125\\); but the cubes \\(6 × 6 × 6 = 216\\) and \\(7 × 7 × 7 = 343\\) skip \\(225\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:w4-D",
        "description": "Chose neither a square nor a cube number",
        "rootCause": "Square and Cube Roots Confused — Tried \\(14 × 14 = 196\\) and \\(16 × 16 = 256\\) and skipped \\(15\\), so missed \\(15 × 15 = 225\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Which common factor of \\(30\\) and \\(45\\) is the highest?",
    "options": [
      {
        "text": "HCF = \\(5\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(5\\). Listed the factors of \\(30\\) and \\(45\\) and stopped at \\(5\\), though \\(15\\) divides both: \\(15 × 2 = 30\\) and \\(15 × 3 = 45\\).",
        "misconceptionId": "G6-FACTORS:w5-A"
      },
      {
        "text": "HCF = \\(90\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(90\\). Found the lowest common multiple, \\(30\\), \\(60\\), \\(90\\) and \\(45\\), \\(90\\), instead of the highest common factor.",
        "misconceptionId": "G6-HCFLCM:w5-B"
      },
      {
        "text": "HCF = \\(30\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(30\\). Handed back the smaller number, but \\(30 × 1 = 30\\) and \\(30 × 2 = 60\\), so \\(30\\) does not divide \\(45\\).",
        "misconceptionId": "G6-COMPARE:w5-C"
      },
      {
        "text": "HCF = \\(15\\)",
        "correct": true,
        "feedback": "Correct. Factors of \\(30\\) include \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\), \\(30\\) and of \\(45\\) are \\(1\\), \\(3\\), \\(5\\), \\(9\\), \\(15\\), \\(45\\); the highest in both is \\(15\\)."
      }
    ],
    "retryHint": "List the factors of \\(30\\) and of \\(45\\) in order, then compare the two lists from the top.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:w5-A",
        "description": "Chose HCF = \\(5\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed the factors of \\(30\\) and \\(45\\) and stopped at \\(5\\), though \\(15\\) divides both: \\(15 × 2 = 30\\) and \\(15 × 3 = 45\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-HCFLCM:w5-B",
        "description": "Chose HCF = \\(90\\)",
        "rootCause": "HCF and LCM Confused — Found the lowest common multiple, \\(30\\), \\(60\\), \\(90\\) and \\(45\\), \\(90\\), instead of the highest common factor.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-COMPARE:w5-C",
        "description": "Chose HCF = \\(30\\)",
        "rootCause": "Values Not Actually Compared — Handed back the smaller number, but \\(30 × 1 = 30\\) and \\(30 × 2 = 60\\), so \\(30\\) does not divide \\(45\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which statement about factors is false?",
    "options": [
      {
        "text": "\\(1\\) is a factor of every whole number",
        "correct": false,
        "feedback": "Chose \\(1\\) is a factor of every whole number. Doubted that \\(1\\) counts as a factor, but \\(1 × n = n\\) for every \\(n\\), so \\(1\\) divides everything.",
        "misconceptionId": "G6-FACTORS:w6-A"
      },
      {
        "text": "Every number is a factor of itself",
        "correct": false,
        "feedback": "Chose Every number is a factor of itself. Thought a number cannot divide itself, but \\(n × 1 = n\\) makes \\(n\\) a factor of \\(n\\).",
        "misconceptionId": "G6-FACTORS:w6-B"
      },
      {
        "text": "Every factor of \\(12\\) is even",
        "correct": true,
        "feedback": "Correct. \\(3\\) is a factor of \\(12\\) and \\(3\\) is odd, so not every factor of \\(12\\) is even."
      },
      {
        "text": "\\(12\\) has more factors than \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(12\\) has more factors than \\(11\\). Assumed \\(11\\) and \\(12\\) have equal numbers of factors because they are close, but \\(11\\) has only \\(1\\) and \\(11\\) while \\(12\\) has six.",
        "misconceptionId": "G6-FACTORS:w6-D"
      }
    ],
    "retryHint": "List the factors of \\(12\\) and of \\(11\\) before judging each statement.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:w6-A",
        "description": "Chose \\(1\\) is a factor of every whole number",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Doubted that \\(1\\) counts as a factor, but \\(1 × n = n\\) for every \\(n\\), so \\(1\\) divides everything.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:w6-B",
        "description": "Chose Every number is a factor of itself",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Thought a number cannot divide itself, but \\(n × 1 = n\\) makes \\(n\\) a factor of \\(n\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:w6-D",
        "description": "Chose \\(12\\) has more factors than \\(11\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Assumed \\(11\\) and \\(12\\) have equal numbers of factors because they are close, but \\(11\\) has only \\(1\\) and \\(11\\) while \\(12\\) has six.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which list shows every factor of \\(30\\)?",
    "options": [
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\), \\(30\\)",
        "correct": true,
        "feedback": "Correct. The pairs \\(1 × 30\\), \\(2 × 15\\), \\(3 × 10\\) and \\(5 × 6\\) give \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\) and \\(30\\)."
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(10\\), \\(15\\), \\(30\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(10\\), \\(15\\), \\(30\\). Wrote \\(6\\) from the pair \\(5 × 6\\) but not its partner \\(5\\); \\(5 × 6 = 30\\), so \\(5\\) is a factor too.",
        "misconceptionId": "G6-FACTORS:w7-B"
      },
      {
        "text": "\\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\). Listed only the factors between \\(1\\) and \\(30\\); but \\(1 × 30 = 30\\), so \\(1\\) and \\(30\\) are factors as well.",
        "misconceptionId": "G6-FACTORS:w7-C"
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\). Stopped listing at \\(15\\), half of \\(30\\), and left out \\(30\\); but \\(1 × 30 = 30\\), so \\(30\\) is a factor of itself.",
        "misconceptionId": "G6-FACTORS:w7-D"
      }
    ],
    "retryHint": "Write the factor pairs of \\(30\\) in order, then read the list from the pairs.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:w7-B",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(10\\), \\(15\\), \\(30\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Wrote \\(6\\) from the pair \\(5 × 6\\) but not its partner \\(5\\); \\(5 × 6 = 30\\), so \\(5\\) is a factor too.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:w7-C",
        "description": "Chose \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed only the factors between \\(1\\) and \\(30\\); but \\(1 × 30 = 30\\), so \\(1\\) and \\(30\\) are factors as well.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:w7-D",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Stopped listing at \\(15\\), half of \\(30\\), and left out \\(30\\); but \\(1 × 30 = 30\\), so \\(30\\) is a factor of itself.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "☐² = \\(256\\)",
    "options": [
      {
        "text": "☐ = \\(128\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(128\\). Read ☐² as ☐ × \\(2\\) and halved \\(256\\); \\(256 ÷ 2 = 128\\), but \\(16 × 16 = 256\\).",
        "misconceptionId": "G6-OTHER:w8-A"
      },
      {
        "text": "☐ = \\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(16 × 16 = 256\\)."
      },
      {
        "text": "☐ = \\(4\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(4\\). Took the square root twice, \\(16\\) and then \\(4\\), though one root is enough; \\(16 × 16 = 256\\).",
        "misconceptionId": "G6-ROOT:w8-C"
      },
      {
        "text": "☐ = \\(15\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(15\\). Stopped at \\(15 × 15 = 225\\), which falls short of \\(256\\), without testing the next whole number; \\(16 × 16 = 256\\).",
        "misconceptionId": "G6-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Try whole numbers multiplied by themselves, starting near \\(15\\).",
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w8-A",
        "description": "Chose ☐ = \\(128\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read ☐² as ☐ × \\(2\\) and halved \\(256\\); \\(256 ÷ 2 = 128\\), but \\(16 × 16 = 256\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-ROOT:w8-C",
        "description": "Chose ☐ = \\(4\\)",
        "rootCause": "Square and Cube Roots Confused — Took the square root twice, \\(16\\) and then \\(4\\), though one root is enough; \\(16 × 16 = 256\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w8-D",
        "description": "Chose ☐ = \\(15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped at \\(15 × 15 = 225\\), which falls short of \\(256\\), without testing the next whole number; \\(16 × 16 = 256\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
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
    "question": "Which of \\(3\\); \\(4\\); \\(6\\); \\(9\\) divide \\(438\\)?",
    "options": [
      {
        "text": "\\(3\\), \\(4\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), \\(4\\) and \\(6\\). Judged \\(4\\) from the fact that \\(438\\) is even, but \\(4\\) needs the last two digits: \\(38 ÷ 4 = 9\\) remainder \\(2\\).",
        "misconceptionId": "G6-DIVRULE:d1-A"
      },
      {
        "text": "\\(3\\), \\(6\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), \\(6\\) and \\(9\\). Added the digits to \\(15\\) and counted that as passing \\(9\\), but \\(9\\) must divide the sum: \\(15 ÷ 9 = 1\\) remainder \\(6\\).",
        "misconceptionId": "G6-DIVRULE:d1-B"
      },
      {
        "text": "\\(3\\) and \\(6\\)",
        "correct": true,
        "feedback": "Correct. The digit sum \\(4 + 3 + 8 = 15\\) is divisible by \\(3\\) but not \\(9\\), \\(438\\) is even so \\(6\\) works too, and \\(38 ÷ 4\\) leaves remainder \\(2\\)."
      },
      {
        "text": "\\(3\\) only",
        "correct": false,
        "feedback": "Chose \\(3\\) only. Looked at the last digit \\(8\\) for \\(6\\) and found \\(8 ÷ 6\\) leaves remainder \\(2\\), but \\(6\\) needs an even number with digit sum divisible by \\(3\\): \\(438 ÷ 6 = 73\\).",
        "misconceptionId": "G6-DIVRULE:d1-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d1-A",
        "description": "Chose \\(3\\), \\(4\\) and \\(6\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Judged \\(4\\) from the fact that \\(438\\) is even, but \\(4\\) needs the last two digits: \\(38 ÷ 4 = 9\\) remainder \\(2\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-DIVRULE:d1-B",
        "description": "Chose \\(3\\), \\(6\\) and \\(9\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits to \\(15\\) and counted that as passing \\(9\\), but \\(9\\) must divide the sum: \\(15 ÷ 9 = 1\\) remainder \\(6\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-DIVRULE:d1-D",
        "description": "Chose \\(3\\) only",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked at the last digit \\(8\\) for \\(6\\) and found \\(8 ÷ 6\\) leaves remainder \\(2\\), but \\(6\\) needs an even number with digit sum divisible by \\(3\\): \\(438 ÷ 6 = 73\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Which is true about \\(3^{4}\\) and \\(4^{3}\\)?",
    "options": [
      {
        "text": "\\(4^{3}\\) is larger",
        "correct": false,
        "feedback": "Chose \\(4^{3}\\) is larger. Compared the bases only, \\(4 &gt; 3\\), without working out either power. \\(3^{4} = 81\\) but \\(4^{3} = 64\\).",
        "misconceptionId": "G6-INDEX:d2-A"
      },
      {
        "text": "\\(3^{4}\\) is larger",
        "correct": true,
        "feedback": "Correct. \\(3^{4} = 3 × 3 × 3 × 3 = 81\\) and \\(4^{3} = 4 × 4 × 4 = 64\\), and \\(81 &gt; 64\\), so \\(3^{4}\\) is larger."
      },
      {
        "text": "\\(3^{4}\\) is larger by \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(3^{4}\\) is larger by \\(1\\). Subtracted the indices, \\(4 − 3 = 1\\), to get the gap. The powers are \\(81\\) and \\(64\\), so \\(3^{4}\\) is larger by \\(17\\).",
        "misconceptionId": "G6-INDEX:d2-C"
      },
      {
        "text": "They are equal",
        "correct": false,
        "feedback": "Chose They are equal. Multiplied base by index for each power, \\(3 × 4 = 12\\) and \\(4 × 3 = 12\\), so called them equal. The powers are \\(81\\) and \\(64\\).",
        "misconceptionId": "G6-INDEX:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no index notation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d2-A",
        "description": "Chose \\(4^{3}\\) is larger",
        "rootCause": "Power Worked as Base Times Index — Compared the bases only, \\(4 &gt; 3\\), without working out either power.",
        "remediation": "\\(3^{4} = 81\\) but \\(4^{3} = 64\\)."
      },
      {
        "misconceptionId": "G6-INDEX:d2-C",
        "description": "Chose \\(3^{4}\\) is larger by \\(1\\)",
        "rootCause": "Power Worked as Base Times Index — Subtracted the indices, \\(4 − 3 = 1\\), to get the gap.",
        "remediation": "The powers are \\(81\\) and \\(64\\), so \\(3^{4}\\) is larger by \\(17\\)."
      },
      {
        "misconceptionId": "G6-INDEX:d2-D",
        "description": "Chose They are equal",
        "rootCause": "Power Worked as Base Times Index — Multiplied base by index for each power, \\(3 × 4 = 12\\) and \\(4 × 3 = 12\\), so called them equal.",
        "remediation": "The powers are \\(81\\) and \\(64\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which list shows every factor of \\(36\\)?",
    "options": [
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\). Wrote the two numbers of each pair but treated \\(6 × 6\\) as no pair; \\(6 × 6 = 36\\), so \\(6\\) is a factor and is missing.",
        "misconceptionId": "G6-FACTORS:d3-A"
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\), \\(72\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\), \\(72\\). Added \\(72 = 36 × 2\\) to the list; \\(72\\) is a multiple of \\(36\\), not a factor.",
        "misconceptionId": "G6-MULTIPLES:d3-B"
      },
      {
        "text": "\\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\). Listed only the factors between \\(1\\) and \\(36\\); but \\(1 × 36 = 36\\), so \\(1\\) and \\(36\\) are factors as well.",
        "misconceptionId": "G6-FACTORS:d3-C"
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\)",
        "correct": true,
        "feedback": "Correct. The pairs \\(1 × 36\\), \\(2 × 18\\), \\(3 × 12\\), \\(4 × 9\\) and \\(6 × 6\\) give \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\) and \\(36\\)."
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:d3-A",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Wrote the two numbers of each pair but treated \\(6 × 6\\) as no pair; \\(6 × 6 = 36\\), so \\(6\\) is a factor and is missing.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d3-B",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\), \\(72\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added \\(72 = 36 × 2\\) to the list; \\(72\\) is a multiple of \\(36\\), not a factor.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-FACTORS:d3-C",
        "description": "Chose \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed only the factors between \\(1\\) and \\(36\\); but \\(1 × 36 = 36\\), so \\(1\\) and \\(36\\) are factors as well.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "\\(\\sqrt{25} + \\sqrt{36}\\) = ☐",
    "options": [
      {
        "text": "☐ = \\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{25} = 5\\) and \\(\\sqrt{36} = 6\\), and \\(5 + 6 = 11\\)."
      },
      {
        "text": "☐ = \\(61\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(61\\). Added \\(25 + 36 = 61\\) without taking either root; \\(\\sqrt{25} = 5\\) and \\(\\sqrt{36} = 6\\) give \\(5 + 6 = 11\\).",
        "misconceptionId": "G6-ROOT:d4-B"
      },
      {
        "text": "☐ = \\(30\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(30\\). Multiplied the roots, \\(5 × 6 = 30\\), instead of adding them; \\(5 + 6 = 11\\).",
        "misconceptionId": "G6-ROOT:d4-C"
      },
      {
        "text": "☐ = \\(41\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(41\\). Rooted only the \\(25\\), giving \\(5 + 36 = 41\\), and left \\(36\\) unrooted; \\(\\sqrt{36} = 6\\), so \\(5 + 6 = 11\\).",
        "misconceptionId": "G6-INCOMPLETE:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d4-B",
        "description": "Chose ☐ = \\(61\\)",
        "rootCause": "Square and Cube Roots Confused — Added \\(25 + 36 = 61\\) without taking either root; \\(\\sqrt{25} = 5\\) and \\(\\sqrt{36} = 6\\) give \\(5 + 6 = 11\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d4-C",
        "description": "Chose ☐ = \\(30\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied the roots, \\(5 × 6 = 30\\), instead of adding them; \\(5 + 6 = 11\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-D",
        "description": "Chose ☐ = \\(41\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Rooted only the \\(25\\), giving \\(5 + 36 = 41\\), and left \\(36\\) unrooted; \\(\\sqrt{36} = 6\\), so \\(5 + 6 = 11\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Which list shows all the common factors of \\(24\\) and \\(36\\)?",
    "options": [
      {
        "text": "\\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(12\\). Left out \\(1\\), though \\(24 ÷ 1\\) and \\(36 ÷ 1\\) are exact; \\(1\\) is a common factor of every pair.",
        "misconceptionId": "G6-HCFLCM:d5-A"
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(12\\). Dropped \\(4\\) after thinking it does not divide \\(36\\), but \\(4 × 9 = 36\\) and \\(4 × 6 = 24\\), so \\(4\\) is common.",
        "misconceptionId": "G6-OTHER:d5-B"
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(12\\)",
        "correct": true,
        "feedback": "Correct. Factors of \\(24\\) are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\), \\(24\\) and of \\(36\\) are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\), \\(36\\); those in both are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(12\\)."
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\). Kept \\(8\\) because \\(8 × 3 = 24\\), without testing it on \\(36\\): \\(8 × 4 = 32\\) and \\(8 × 5 = 40\\), so \\(8\\) does not divide \\(36\\).",
        "misconceptionId": "G6-INCOMPLETE:d5-D"
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6, extended here beyond listing factors to finding those common to two numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d5-A",
        "description": "Chose \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(12\\)",
        "rootCause": "HCF and LCM Confused — Left out \\(1\\), though \\(24 ÷ 1\\) and \\(36 ÷ 1\\) are exact; \\(1\\) is a common factor of every pair.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-OTHER:d5-B",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(12\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Dropped \\(4\\) after thinking it does not divide \\(36\\), but \\(4 × 9 = 36\\) and \\(4 × 6 = 24\\), so \\(4\\) is common.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d5-D",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Kept \\(8\\) because \\(8 × 3 = 24\\), without testing it on \\(36\\): \\(8 × 4 = 32\\) and \\(8 × 5 = 40\\), so \\(8\\) does not divide \\(36\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Which numbers below \\(50\\) have exactly three factors?",
    "options": [
      {
        "text": "\\(4\\), \\(9\\), \\(16\\), \\(25\\), \\(36\\), \\(49\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), \\(9\\), \\(16\\), \\(25\\), \\(36\\), \\(49\\). Listed every square number below \\(50\\), but \\(16\\) has five factors (\\(1\\), \\(2\\), \\(4\\), \\(8\\), \\(16\\)) and \\(36\\) has nine.",
        "misconceptionId": "G6-ROOT:d6-A"
      },
      {
        "text": "\\(4\\), \\(9\\), \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), \\(9\\), \\(25\\). Stopped at \\(5^{2} = 25\\) and missed \\(7^{2} = 49\\), which is still below \\(50\\).",
        "misconceptionId": "G6-OTHER:d6-B"
      },
      {
        "text": "\\(8\\), \\(27\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), \\(27\\). Read three as an index and cubed the primes, \\(2^{3} = 8\\) and \\(3^{3} = 27\\), but each of these has four factors.",
        "misconceptionId": "G6-PRIME:d6-C"
      },
      {
        "text": "\\(4\\), \\(9\\), \\(25\\), \\(49\\)",
        "correct": true,
        "feedback": "Correct. Exactly three factors means the square of a prime: \\(2^{2} = 4\\), \\(3^{2} = 9\\), \\(5^{2} = 25\\) and \\(7^{2} = 49\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d6-A",
        "description": "Chose \\(4\\), \\(9\\), \\(16\\), \\(25\\), \\(36\\), \\(49\\)",
        "rootCause": "Square and Cube Roots Confused — Listed every square number below \\(50\\), but \\(16\\) has five factors (\\(1\\), \\(2\\), \\(4\\), \\(8\\), \\(16\\)) and \\(36\\) has nine.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-OTHER:d6-B",
        "description": "Chose \\(4\\), \\(9\\), \\(25\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Stopped at \\(5^{2} = 25\\) and missed \\(7^{2} = 49\\), which is still below \\(50\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PRIME:d6-C",
        "description": "Chose \\(8\\), \\(27\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Read three as an index and cubed the primes, \\(2^{3} = 8\\) and \\(3^{3} = 27\\), but each of these has four factors.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Which statement about \\(744\\) is true?",
    "options": [
      {
        "text": "\\(8\\) is a factor of \\(744\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\) divides \\(1000\\), so test the last three digits: \\(744 ÷ 8 = 93\\) exactly, so \\(8\\) is a factor."
      },
      {
        "text": "\\(9\\) is a factor of \\(744\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) is a factor of \\(744\\). Added the digits to \\(7 + 4 + 4 = 15\\) and accepted any sum above \\(9\\), but \\(9\\) must divide the sum: \\(15 ÷ 9 = 1\\) remainder \\(6\\).",
        "misconceptionId": "G6-DIVRULE:d7-B"
      },
      {
        "text": "\\(5\\) is a factor of \\(744\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) is a factor of \\(744\\). Added the digits to \\(7 + 4 + 4 = 15\\) and used the multiple of \\(5\\) as a pass, but \\(5\\) needs a last digit of \\(0\\) or \\(5\\). \\(744\\) ends in \\(4\\).",
        "misconceptionId": "G6-DIVRULE:d7-C"
      },
      {
        "text": "\\(11\\) is a factor of \\(744\\)",
        "correct": false,
        "feedback": "Chose \\(11\\) is a factor of \\(744\\). Added the first two digits \\(7 + 4 = 11\\) and read the \\(11\\) as a pass, but the test alternates signs: \\(7 − 4 + 4 = 7\\), which \\(11\\) does not divide.",
        "misconceptionId": "G6-DIVRULE:d7-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d7-B",
        "description": "Chose \\(9\\) is a factor of \\(744\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits to \\(7 + 4 + 4 = 15\\) and accepted any sum above \\(9\\), but \\(9\\) must divide the sum: \\(15 ÷ 9 = 1\\) remainder \\(6\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-DIVRULE:d7-C",
        "description": "Chose \\(5\\) is a factor of \\(744\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits to \\(7 + 4 + 4 = 15\\) and used the multiple of \\(5\\) as a pass, but \\(5\\) needs a last digit of \\(0\\) or \\(5\\).",
        "remediation": "\\(744\\) ends in \\(4\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:d7-D",
        "description": "Chose \\(11\\) is a factor of \\(744\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the first two digits \\(7 + 4 = 11\\) and read the \\(11\\) as a pass, but the test alternates signs: \\(7 − 4 + 4 = 7\\), which \\(11\\) does not divide.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Write \\(2 × 2 × 2 × 3 × 3 × 5\\) using powers.",
    "options": [
      {
        "text": "\\(2^{2} × 3^{3} × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 3^{3} × 5\\). Gave each prime the other prime's count, the 2s the index \\(2\\) and the 3s the index \\(3\\). There are three 2s and two 3s, so \\(2^{3} × 3^{2} × 5\\).",
        "misconceptionId": "G6-PRIME:d8-A"
      },
      {
        "text": "\\(2^{3} × 3^{2} × 5\\)",
        "correct": true,
        "feedback": "Correct. Three 2s give \\(2^{3}\\), two 3s give \\(3^{2}\\), and \\(5\\) appears once: \\(2^{3} × 3^{2} × 5\\)."
      },
      {
        "text": "\\(6 × 6 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(6 × 6 × 5\\). Multiplied each base by its count, \\(2 × 3 = 6\\) and \\(3 × 2 = 6\\), instead of writing indices. Three 2s are \\(2^{3}\\) and two 3s are \\(3^{2}\\).",
        "misconceptionId": "G6-INDEX:d8-C"
      },
      {
        "text": "\\(2^{2} × 3 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 3 × 5\\). Counted the × signs between the repeated numbers, two for the 2s and one for the 3s, instead of counting factors. Three 2s give \\(2^{3}\\) and two 3s give \\(3^{2}\\).",
        "misconceptionId": "G6-FACTORS:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no index notation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:d8-A",
        "description": "Chose \\(2^{2} × 3^{3} × 5\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Gave each prime the other prime's count, the 2s the index \\(2\\) and the 3s the index \\(3\\).",
        "remediation": "There are three 2s and two 3s, so \\(2^{3} × 3^{2} × 5\\)."
      },
      {
        "misconceptionId": "G6-INDEX:d8-C",
        "description": "Chose \\(6 × 6 × 5\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied each base by its count, \\(2 × 3 = 6\\) and \\(3 × 2 = 6\\), instead of writing indices.",
        "remediation": "Three 2s are \\(2^{3}\\) and two 3s are \\(3^{2}\\)."
      },
      {
        "misconceptionId": "G6-FACTORS:d8-D",
        "description": "Chose \\(2^{2} × 3 × 5\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Counted the × signs between the repeated numbers, two for the 2s and one for the 3s, instead of counting factors.",
        "remediation": "Three 2s give \\(2^{3}\\) and two 3s give \\(3^{2}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "How many primes lie between \\(30\\) and \\(50\\)?",
    "options": [
      {
        "text": "\\(5\\) primes",
        "correct": true,
        "feedback": "Correct. Of the odd numbers \\(31\\) to \\(49\\) only \\(31\\), \\(37\\), \\(41\\), \\(43\\) and \\(47\\) are prime, which is \\(5\\) primes."
      },
      {
        "text": "\\(4\\) primes",
        "correct": false,
        "feedback": "Chose \\(4\\) primes. Counted \\(31\\), \\(37\\), \\(41\\) and \\(43\\) and stopped at \\(45\\), missing \\(47\\); the primes run on to \\(47\\).",
        "misconceptionId": "G6-PRIME:d9-B"
      },
      {
        "text": "\\(6\\) primes",
        "correct": false,
        "feedback": "Chose \\(6\\) primes. Counted \\(49\\) as prime along with \\(31\\), \\(37\\), \\(41\\), \\(43\\) and \\(47\\); but \\(7 × 7 = 49\\), so it is not prime.",
        "misconceptionId": "G6-PRIME:d9-C"
      },
      {
        "text": "\\(10\\) primes",
        "correct": false,
        "feedback": "Chose \\(10\\) primes. Counted every odd number from \\(31\\) to \\(49\\) as prime; but \\(33 = 3 × 11\\), so many of them are composite.",
        "misconceptionId": "G6-PRIME:d9-D"
      }
    ],
    "backward": "Prime numbers to \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:d9-B",
        "description": "Chose \\(4\\) primes",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(31\\), \\(37\\), \\(41\\) and \\(43\\) and stopped at \\(45\\), missing \\(47\\); the primes run on to \\(47\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d9-C",
        "description": "Chose \\(6\\) primes",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(49\\) as prime along with \\(31\\), \\(37\\), \\(41\\), \\(43\\) and \\(47\\); but \\(7 × 7 = 49\\), so it is not prime.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d9-D",
        "description": "Chose \\(10\\) primes",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted every odd number from \\(31\\) to \\(49\\) as prime; but \\(33 = 3 × 11\\), so many of them are composite.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "\\(\\sqrt[3]{343} − \\sqrt[3]{8}\\) = ☐",
    "options": [
      {
        "text": "☐ = \\(335\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(335\\). Subtracted \\(343 − 8 = 335\\) without taking either cube root; \\(\\sqrt[3]{343} = 7\\) and \\(\\sqrt[3]{8} = 2\\) give \\(7 − 2 = 5\\).",
        "misconceptionId": "G6-ROOT:d10-A"
      },
      {
        "text": "☐ = \\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt[3]{343} = 7\\) and \\(\\sqrt[3]{8} = 2\\), and \\(7 − 2 = 5\\)."
      },
      {
        "text": "☐ = \\(9\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(9\\). Added the roots, \\(7 + 2 = 9\\), instead of subtracting; \\(7 − 2 = 5\\).",
        "misconceptionId": "G6-ROOT:d10-C"
      },
      {
        "text": "☐ = \\(14\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(14\\). Multiplied the roots, \\(7 × 2 = 14\\), instead of subtracting; \\(7 − 2 = 5\\).",
        "misconceptionId": "G6-ROOT:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d10-A",
        "description": "Chose ☐ = \\(335\\)",
        "rootCause": "Square and Cube Roots Confused — Subtracted \\(343 − 8 = 335\\) without taking either cube root; \\(\\sqrt[3]{343} = 7\\) and \\(\\sqrt[3]{8} = 2\\) give \\(7 − 2 = 5\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d10-C",
        "description": "Chose ☐ = \\(9\\)",
        "rootCause": "Square and Cube Roots Confused — Added the roots, \\(7 + 2 = 9\\), instead of subtracting; \\(7 − 2 = 5\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d10-D",
        "description": "Chose ☐ = \\(14\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied the roots, \\(7 × 2 = 14\\), instead of subtracting; \\(7 − 2 = 5\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Use prime factors to find the HCF of \\(48\\) and \\(72\\).",
    "options": [
      {
        "text": "HCF = \\(144\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(144\\). Took the higher power of each prime, \\(2^{4} × 3^{2} = 144\\), which is the LCM; the HCF needs the lower power.",
        "misconceptionId": "G6-HCFLCM:d11-A"
      },
      {
        "text": "HCF = \\(16\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(16\\). Kept only the prime \\(2\\) at its higher power, \\(2^{4} = 16\\), and dropped the \\(3\\) that both numbers share.",
        "misconceptionId": "G6-PRIME:d11-B"
      },
      {
        "text": "HCF = \\(48\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(48\\). Handed back the smaller number, but \\(48 × 1 = 48\\) and \\(48 × 2 = 96\\), so \\(48\\) does not divide \\(72\\).",
        "misconceptionId": "G6-COMPARE:d11-C"
      },
      {
        "text": "HCF = \\(24\\)",
        "correct": true,
        "feedback": "Correct. \\(48 = 2^{4} × 3\\) and \\(72 = 2^{3} × 3^{2}\\); taking the lower power of each prime gives \\(2^{3} × 3 = 24\\)."
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6, extended here beyond finding factors to prime factorisation and taking the lower power of each shared prime.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d11-A",
        "description": "Chose HCF = \\(144\\)",
        "rootCause": "HCF and LCM Confused — Took the higher power of each prime, \\(2^{4} × 3^{2} = 144\\), which is the LCM; the HCF needs the lower power.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-PRIME:d11-B",
        "description": "Chose HCF = \\(16\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Kept only the prime \\(2\\) at its higher power, \\(2^{4} = 16\\), and dropped the \\(3\\) that both numbers share.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-COMPARE:d11-C",
        "description": "Chose HCF = \\(48\\)",
        "rootCause": "Values Not Actually Compared — Handed back the smaller number, but \\(48 × 1 = 48\\) and \\(48 × 2 = 96\\), so \\(48\\) does not divide \\(72\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Divisible by \\(4\\) and \\(6\\) means divisible by \\(24\\): which number disproves this?",
    "options": [
      {
        "text": "\\(n = 72\\)",
        "correct": false,
        "feedback": "Chose \\(n = 72\\). Checked \\(72 ÷ 4 = 18\\), \\(72 ÷ 6 = 12\\) and \\(72 ÷ 24 = 3\\), all whole, so \\(72\\) agrees with the claim and cannot disprove it.",
        "misconceptionId": "G6-COUNTEREX:d12-A"
      },
      {
        "text": "\\(n = 40\\)",
        "correct": false,
        "feedback": "Chose \\(n = 40\\). Tested \\(40 ÷ 24\\), which is not whole, and stopped, but \\(40\\) is not a multiple of \\(6\\), so the claim never covered it.",
        "misconceptionId": "G6-COUNTEREX:d12-B"
      },
      {
        "text": "\\(n = 60\\)",
        "correct": true,
        "feedback": "Correct. \\(60 ÷ 4 = 15\\) and \\(60 ÷ 6 = 10\\) are whole, but \\(60 ÷ 24\\) leaves remainder \\(12\\), so it is not whole."
      },
      {
        "text": "\\(n = 18\\)",
        "correct": false,
        "feedback": "Chose \\(n = 18\\). Found \\(18\\) is a multiple of \\(6\\) and that \\(24\\) does not divide it, but \\(4\\) does not divide \\(18\\) either, so it is outside the claim.",
        "misconceptionId": "G6-COUNTEREX:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNTEREX:d12-A",
        "description": "Chose \\(n = 72\\)",
        "rootCause": "Claim Accepted Without Checking It — Checked \\(72 ÷ 4 = 18\\), \\(72 ÷ 6 = 12\\) and \\(72 ÷ 24 = 3\\), all whole, so \\(72\\) agrees with the claim and cannot disprove it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d12-B",
        "description": "Chose \\(n = 40\\)",
        "rootCause": "Claim Accepted Without Checking It — Tested \\(40 ÷ 24\\), which is not whole, and stopped, but \\(40\\) is not a multiple of \\(6\\), so the claim never covered it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d12-D",
        "description": "Chose \\(n = 18\\)",
        "rootCause": "Claim Accepted Without Checking It — Found \\(18\\) is a multiple of \\(6\\) and that \\(24\\) does not divide it, but \\(4\\) does not divide \\(18\\) either, so it is outside the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "\\(47\\)☐ is divisible by \\(9\\). Which digit is ☐?",
    "options": [
      {
        "text": "☐ = \\(2\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(2\\). Subtracted \\(9\\) from the known sum \\(4 + 7 = 11\\) to get \\(2\\), but the full digit sum must reach a multiple of \\(9\\): \\(11 + 2 = 13\\).",
        "misconceptionId": "G6-DIVRULE:d13-A"
      },
      {
        "text": "☐ = \\(9\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(9\\). Put the digit \\(9\\) in the box because the divisor is \\(9\\), giving \\(4 + 7 + 9 = 20\\), which \\(9\\) does not divide.",
        "misconceptionId": "G6-OTHER:d13-B"
      },
      {
        "text": "☐ = \\(0\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(0\\). Put \\(0\\) in the units place as if the number had to end in \\(0\\), giving \\(4 + 7 + 0 = 11\\), which \\(9\\) does not divide.",
        "misconceptionId": "G6-OTHER:d13-C"
      },
      {
        "text": "☐ = \\(7\\)",
        "correct": true,
        "feedback": "Correct. The digits must sum to a multiple of \\(9\\): \\(4 + 7 = 11\\), and \\(11 + 7 = 18\\), so ☐ = \\(7\\) and \\(477 ÷ 9 = 53\\)."
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d13-A",
        "description": "Chose ☐ = \\(2\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Subtracted \\(9\\) from the known sum \\(4 + 7 = 11\\) to get \\(2\\), but the full digit sum must reach a multiple of \\(9\\): \\(11 + 2 = 13\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-OTHER:d13-B",
        "description": "Chose ☐ = \\(9\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Put the digit \\(9\\) in the box because the divisor is \\(9\\), giving \\(4 + 7 + 9 = 20\\), which \\(9\\) does not divide.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:d13-C",
        "description": "Chose ☐ = \\(0\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Put \\(0\\) in the units place as if the number had to end in \\(0\\), giving \\(4 + 7 + 0 = 11\\), which \\(9\\) does not divide.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "\\(3^{\\square} = 243\\). Which value of ☐ makes this true?",
    "options": [
      {
        "text": "index \\(81\\)",
        "correct": false,
        "feedback": "Chose index \\(81\\). Divided \\(243\\) by \\(3\\) to get \\(81\\) and gave that quotient as the index. An index of \\(81\\) is far too large; the index is the number of 3s, \\(5\\).",
        "misconceptionId": "G6-INDEX:d14-A"
      },
      {
        "text": "index \\(6\\)",
        "correct": false,
        "feedback": "Chose index \\(6\\). Counted six numbers in \\(1\\); \\(3\\); \\(9\\); \\(27\\); \\(81\\); \\(243\\), including the \\(1\\). The index counts the 3s multiplied, which is five.",
        "misconceptionId": "G6-COUNT:d14-B"
      },
      {
        "text": "index \\(5\\)",
        "correct": true,
        "feedback": "Correct. Powers of \\(3\\) run \\(3\\); \\(9\\); \\(27\\); \\(81\\); \\(243\\), so \\(3^{5} = 243\\) and ☐ = \\(5\\)."
      },
      {
        "text": "index \\(4\\)",
        "correct": false,
        "feedback": "Chose index \\(4\\). Listed \\(3\\); \\(9\\); \\(27\\); \\(81\\) and stopped, counting four powers. \\(3^{4} = 81\\) is not yet \\(243\\); one more power gives \\(3^{5} = 243\\).",
        "misconceptionId": "G6-INDEX:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no index notation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d14-A",
        "description": "Chose index \\(81\\)",
        "rootCause": "Power Worked as Base Times Index — Divided \\(243\\) by \\(3\\) to get \\(81\\) and gave that quotient as the index.",
        "remediation": "An index of \\(81\\) is far too large; the index is the number of 3s, \\(5\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d14-B",
        "description": "Chose index \\(6\\)",
        "rootCause": "Counting Off-By-One — Counted six numbers in \\(1\\); \\(3\\); \\(9\\); \\(27\\); \\(81\\); \\(243\\), including the \\(1\\).",
        "remediation": "The index counts the 3s multiplied, which is five."
      },
      {
        "misconceptionId": "G6-INDEX:d14-D",
        "description": "Chose index \\(4\\)",
        "rootCause": "Power Worked as Base Times Index — Listed \\(3\\); \\(9\\); \\(27\\); \\(81\\) and stopped, counting four powers.",
        "remediation": "\\(3^{4} = 81\\) is not yet \\(243\\); one more power gives \\(3^{5} = 243\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which equation about \\(2^{3} × 3^{2} × 7\\) is true?",
    "options": [
      {
        "text": "\\(2^{3} × 3^{2} × 7 = 504\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{3} = 8\\) and \\(3^{2} = 9\\), so \\(8 × 9 × 7 = 72 × 7 = 504\\)."
      },
      {
        "text": "\\(2^{3} × 3^{2} × 7 = 336\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 3^{2} × 7 = 336\\). Read \\(3^{2}\\) as \\(3 × 2 = 6\\), then \\(8 × 6 × 7 = 336\\); but \\(3^{2} = 3 × 3 = 9\\).",
        "misconceptionId": "G6-OTHER:d15-B"
      },
      {
        "text": "\\(2^{3} × 3^{2} × 7 = 378\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 3^{2} × 7 = 378\\). Read \\(2^{3}\\) as \\(2 × 3 = 6\\), then \\(6 × 9 × 7 = 378\\); but \\(2^{3} = 2 × 2 × 2 = 8\\).",
        "misconceptionId": "G6-OTHER:d15-C"
      },
      {
        "text": "\\(2^{3} × 3^{2} × 7 = 42\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 3^{2} × 7 = 42\\). Ignored both indices and multiplied the bases, \\(2 × 3 × 7 = 42\\); the indices say \\(2 × 2 × 2\\) and \\(3 × 3\\).",
        "misconceptionId": "G6-INDEX:d15-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d15-B",
        "description": "Chose \\(2^{3} × 3^{2} × 7 = 336\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(3^{2}\\) as \\(3 × 2 = 6\\), then \\(8 × 6 × 7 = 336\\); but \\(3^{2} = 3 × 3 = 9\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:d15-C",
        "description": "Chose \\(2^{3} × 3^{2} × 7 = 378\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(2^{3}\\) as \\(2 × 3 = 6\\), then \\(6 × 9 × 7 = 378\\); but \\(2^{3} = 2 × 2 × 2 = 8\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INDEX:d15-D",
        "description": "Chose \\(2^{3} × 3^{2} × 7 = 42\\)",
        "rootCause": "Power Worked as Base Times Index — Ignored both indices and multiplied the bases, \\(2 × 3 × 7 = 42\\); the indices say \\(2 × 2 × 2\\) and \\(3 × 3\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "Which is larger, \\(\\sqrt{144}\\) or \\(13\\), and by how much?",
    "options": [
      {
        "text": "\\(\\sqrt{144}\\) is larger, by \\(59\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{144}\\) is larger, by \\(59\\). Halved \\(144\\) to get \\(72\\) and found \\(72 − 13 = 59\\); but \\(\\sqrt{144} = 12\\), which is below \\(13\\).",
        "misconceptionId": "G6-COMPARE:d16-A"
      },
      {
        "text": "\\(13\\) is larger, by \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{144} = 12\\) since \\(12 × 12 = 144\\), and \\(13 − 12 = 1\\)."
      },
      {
        "text": "\\(13\\) is larger, by \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(13\\) is larger, by \\(2\\). Took \\(\\sqrt{144}\\) as \\(11\\), because \\(11 × 11 = 121\\) is below \\(144\\), and found \\(13 − 11 = 2\\); \\(12 × 12 = 144\\), so \\(\\sqrt{144} = 12\\).",
        "misconceptionId": "G6-COMPARE:d16-C"
      },
      {
        "text": "\\(\\sqrt{144}\\) is larger, by \\(131\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{144}\\) is larger, by \\(131\\). Compared \\(144\\) itself with \\(13\\) without rooting, \\(144 − 13 = 131\\); \\(\\sqrt{144} = 12\\) and \\(13 − 12 = 1\\).",
        "misconceptionId": "G6-ROOT:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d16-A",
        "description": "Chose \\(\\sqrt{144}\\) is larger, by \\(59\\)",
        "rootCause": "Values Not Actually Compared — Halved \\(144\\) to get \\(72\\) and found \\(72 − 13 = 59\\); but \\(\\sqrt{144} = 12\\), which is below \\(13\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:d16-C",
        "description": "Chose \\(13\\) is larger, by \\(2\\)",
        "rootCause": "Values Not Actually Compared — Took \\(\\sqrt{144}\\) as \\(11\\), because \\(11 × 11 = 121\\) is below \\(144\\), and found \\(13 − 11 = 2\\); \\(12 × 12 = 144\\), so \\(\\sqrt{144} = 12\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-ROOT:d16-D",
        "description": "Chose \\(\\sqrt{144}\\) is larger, by \\(131\\)",
        "rootCause": "Square and Cube Roots Confused — Compared \\(144\\) itself with \\(13\\) without rooting, \\(144 − 13 = 131\\); \\(\\sqrt{144} = 12\\) and \\(13 − 12 = 1\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Use prime factors to find the LCM of \\(12\\) and \\(18\\).",
    "options": [
      {
        "text": "LCM = \\(6\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(6\\). Took the lower power of each prime, \\(2 × 3 = 6\\), which is the HCF; the LCM needs the higher power.",
        "misconceptionId": "G6-HCFLCM:d17-A"
      },
      {
        "text": "LCM = \\(108\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(108\\). Added the powers of \\(3\\), \\(1 + 2 = 3\\), to get \\(2^{2} × 3^{3} = 108\\) instead of keeping the higher power, \\(3^{2}\\).",
        "misconceptionId": "G6-INDEX:d17-B"
      },
      {
        "text": "LCM = \\(30\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(30\\). Added \\(12 + 18 = 30\\) as if joining the numbers gave a common multiple; but \\(12 × 2 = 24\\) and \\(12 × 3 = 36\\), so \\(30\\) is not a multiple of \\(12\\).",
        "misconceptionId": "G6-HCFLCM:d17-C"
      },
      {
        "text": "LCM = \\(36\\)",
        "correct": true,
        "feedback": "Correct. \\(12 = 2^{2} × 3\\) and \\(18 = 2 × 3^{2}\\); taking the higher power of each prime gives \\(2^{2} × 3^{2} = 36\\)."
      }
    ],
    "backward": "Common multiples, from Stage 6, extended here beyond finding common multiples to prime factorisation and taking the higher power of each prime.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d17-A",
        "description": "Chose LCM = \\(6\\)",
        "rootCause": "HCF and LCM Confused — Took the lower power of each prime, \\(2 × 3 = 6\\), which is the HCF; the LCM needs the higher power.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-INDEX:d17-B",
        "description": "Chose LCM = \\(108\\)",
        "rootCause": "Power Worked as Base Times Index — Added the powers of \\(3\\), \\(1 + 2 = 3\\), to get \\(2^{2} × 3^{3} = 108\\) instead of keeping the higher power, \\(3^{2}\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G6-HCFLCM:d17-C",
        "description": "Chose LCM = \\(30\\)",
        "rootCause": "HCF and LCM Confused — Added \\(12 + 18 = 30\\) as if joining the numbers gave a common multiple; but \\(12 × 2 = 24\\) and \\(12 × 3 = 36\\), so \\(30\\) is not a multiple of \\(12\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Find the HCF of \\(2^{3} × 3^{2}\\) and \\(2^{2} × 3^{2} × 5\\).",
    "options": [
      {
        "text": "HCF = \\(360\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(360\\). Took every prime at its highest index, \\(2^{3} × 3^{2} × 5 = 8 × 9 × 5 = 360\\), which is the LCM, not the HCF.",
        "misconceptionId": "G6-HCFLCM:d18-A"
      },
      {
        "text": "HCF = \\(36\\)",
        "correct": true,
        "feedback": "Correct. Take each common prime at its lowest index: \\(2^{2} × 3^{2} = 4 × 9 = 36\\)."
      },
      {
        "text": "HCF = \\(72\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(72\\). Took the higher index of each common prime, \\(2^{3} × 3^{2} = 8 × 9 = 72\\), instead of the lower.",
        "misconceptionId": "G6-PRIME:d18-C"
      },
      {
        "text": "HCF = \\(6\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(6\\). Multiplied the common primes \\(2 × 3 = 6\\) once each and ignored their indices, but \\(2^{2} × 3^{2}\\) keeps both indices.",
        "misconceptionId": "G6-PRIME:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d18-A",
        "description": "Chose HCF = \\(360\\)",
        "rootCause": "HCF and LCM Confused — Took every prime at its highest index, \\(2^{3} × 3^{2} × 5 = 8 × 9 × 5 = 360\\), which is the LCM, not the HCF.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-PRIME:d18-C",
        "description": "Chose HCF = \\(72\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Took the higher index of each common prime, \\(2^{3} × 3^{2} = 8 × 9 = 72\\), instead of the lower.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d18-D",
        "description": "Chose HCF = \\(6\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied the common primes \\(2 × 3 = 6\\) once each and ignored their indices, but \\(2^{2} × 3^{2}\\) keeps both indices.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Is \\(756\\) divisible by \\(12\\), and why?",
    "options": [
      {
        "text": "Yes, because \\(756\\) passes the tests for \\(3\\) and \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(12 = 3 × 4\\) with \\(3\\) and \\(4\\) sharing no factor: \\(7 + 5 + 6 = 18\\) passes for \\(3\\), and \\(56 ÷ 4 = 14\\) passes for \\(4\\), so \\(12\\) divides \\(756\\) \\((756 ÷ 12 = 63)\\)."
      },
      {
        "text": "No, because \\(7 + 5 + 6 = 18\\), which \\(12\\) does not divide",
        "correct": false,
        "feedback": "Chose No, because \\(7 + 5 + 6 = 18\\), which \\(12\\) does not divide. Applied the digit-sum test to \\(12\\) itself, but that test only suits \\(3\\) and \\(9\\). Split \\(12 = 3 × 4\\) instead.",
        "misconceptionId": "G6-INCOMPLETE:d19-B"
      },
      {
        "text": "Yes, because \\(756\\) passes the tests for \\(2\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose Yes, because \\(756\\) passes the tests for \\(2\\) and \\(6\\). Used a pair of tests that share the factor \\(2\\), so passing both does not guarantee \\(12\\) (\\(6\\) itself passes both). \\(3\\) and \\(4\\) share no factor.",
        "misconceptionId": "G6-FACTORS:d19-C"
      },
      {
        "text": "No, because \\(756\\) does not end in \\(12\\)",
        "correct": false,
        "feedback": "Chose No, because \\(756\\) does not end in \\(12\\). Looked for the divisor's own digits at the end, as if \\(12\\) were a last-digits test, but \\(12\\) is settled by the tests for \\(3\\) and \\(4\\).",
        "misconceptionId": "G6-DIVRULE:d19-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d19-B",
        "description": "Chose No, because \\(7 + 5 + 6 = 18\\), which \\(12\\) does not divide",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Applied the digit-sum test to \\(12\\) itself, but that test only suits \\(3\\) and \\(9\\).",
        "remediation": "Split \\(12 = 3 × 4\\) instead."
      },
      {
        "misconceptionId": "G6-FACTORS:d19-C",
        "description": "Chose Yes, because \\(756\\) passes the tests for \\(2\\) and \\(6\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Used a pair of tests that share the factor \\(2\\), so passing both does not guarantee \\(12\\) (\\(6\\) itself passes both).",
        "remediation": "\\(3\\) and \\(4\\) share no factor."
      },
      {
        "misconceptionId": "G6-DIVRULE:d19-D",
        "description": "Chose No, because \\(756\\) does not end in \\(12\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked for the divisor's own digits at the end, as if \\(12\\) were a last-digits test, but \\(12\\) is settled by the tests for \\(3\\) and \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Work out \\(5 + 3 × 2^{3}\\).",
    "options": [
      {
        "text": "\\(5 + 3 × 2^{3} = 221\\)",
        "correct": false,
        "feedback": "Chose \\(5 + 3 × 2^{3} = 221\\). Multiplied \\(3 × 2 = 6\\) first, then cubed it, \\(6^{3} = 216\\), and added \\(5\\) to get \\(221\\). The index belongs to the \\(2\\) alone: \\(2^{3} = 8\\).",
        "misconceptionId": "G6-INDEX:d20-A"
      },
      {
        "text": "\\(5 + 3 × 2^{3} = 23\\)",
        "correct": false,
        "feedback": "Chose \\(5 + 3 × 2^{3} = 23\\). Read \\(2^{3}\\) as \\(2 × 3 = 6\\), then worked \\(3 × 6 = 18\\) and \\(5 + 18 = 23\\). \\(2^{3}\\) means \\(2 × 2 × 2 = 8\\).",
        "misconceptionId": "G6-OTHER:d20-B"
      },
      {
        "text": "\\(5 + 3 × 2^{3} = 29\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{3} = 8\\), then \\(3 × 8 = 24\\), then \\(5 + 24 = 29\\)."
      },
      {
        "text": "\\(5 + 3 × 2^{3} = 64\\)",
        "correct": false,
        "feedback": "Chose \\(5 + 3 × 2^{3} = 64\\). Added \\(5 + 3 = 8\\) first, then multiplied by \\(2^{3} = 8\\) to get \\(64\\). Multiplication comes before addition: \\(3 × 8 = 24\\), then \\(5 + 24 = 29\\).",
        "misconceptionId": "G6-OTHER:d20-D"
      }
    ],
    "backward": "The laws of arithmetic, from Stage 6, extended here beyond the order of operations with brackets, to indices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d20-A",
        "description": "Chose \\(5 + 3 × 2^{3} = 221\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied \\(3 × 2 = 6\\) first, then cubed it, \\(6^{3} = 216\\), and added \\(5\\) to get \\(221\\).",
        "remediation": "The index belongs to the \\(2\\) alone: \\(2^{3} = 8\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d20-B",
        "description": "Chose \\(5 + 3 × 2^{3} = 23\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(2^{3}\\) as \\(2 × 3 = 6\\), then worked \\(3 × 6 = 18\\) and \\(5 + 18 = 23\\).",
        "remediation": "\\(2^{3}\\) means \\(2 × 2 × 2 = 8\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d20-D",
        "description": "Chose \\(5 + 3 × 2^{3} = 64\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added \\(5 + 3 = 8\\) first, then multiplied by \\(2^{3} = 8\\) to get \\(64\\).",
        "remediation": "Multiplication comes before addition: \\(3 × 8 = 24\\), then \\(5 + 24 = 29\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which number is odd, between \\(20\\) and \\(26\\), with exactly four factors?",
    "options": [
      {
        "text": "\\(n = 22\\)",
        "correct": false,
        "feedback": "Chose \\(n = 22\\). Counted the factors \\(1\\), \\(2\\), \\(11\\) and \\(22\\), four in all, but missed that \\(22\\) is even.",
        "misconceptionId": "G6-PARITY:d21-A"
      },
      {
        "text": "\\(n = 23\\)",
        "correct": false,
        "feedback": "Chose \\(n = 23\\). Checked that \\(23\\) is odd and between \\(20\\) and \\(26\\) but never counted its factors; \\(1\\) and \\(23\\) are the only two.",
        "misconceptionId": "G6-PARITY:d21-B"
      },
      {
        "text": "\\(n = 25\\)",
        "correct": false,
        "feedback": "Chose \\(n = 25\\). Listed \\(1\\), \\(5\\), \\(5\\) and \\(25\\) and counted the \\(5\\) twice, getting four; the factors are \\(1\\), \\(5\\) and \\(25\\), only three.",
        "misconceptionId": "G6-FACTORS:d21-C"
      },
      {
        "text": "\\(n = 21\\)",
        "correct": true,
        "feedback": "Correct. The odd numbers between \\(20\\) and \\(26\\) are \\(21\\), \\(23\\) and \\(25\\); \\(21\\) has factors \\(1\\), \\(3\\), \\(7\\) and \\(21\\), which is four."
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARITY:d21-A",
        "description": "Chose \\(n = 22\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Counted the factors \\(1\\), \\(2\\), \\(11\\) and \\(22\\), four in all, but missed that \\(22\\) is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G6-PARITY:d21-B",
        "description": "Chose \\(n = 23\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Checked that \\(23\\) is odd and between \\(20\\) and \\(26\\) but never counted its factors; \\(1\\) and \\(23\\) are the only two.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G6-FACTORS:d21-C",
        "description": "Chose \\(n = 25\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed \\(1\\), \\(5\\), \\(5\\) and \\(25\\) and counted the \\(5\\) twice, getting four; the factors are \\(1\\), \\(5\\) and \\(25\\), only three.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "How many cube numbers lie between \\(20\\) and \\(400\\)?",
    "options": [
      {
        "text": "\\(6\\) cube numbers",
        "correct": false,
        "feedback": "Chose \\(6\\) cube numbers. Counted from \\(2 × 2 × 2 = 8\\), forgetting that \\(8\\) is below \\(20\\); the cubes in range are \\(27\\); \\(64\\); \\(125\\); \\(216\\) and \\(343\\).",
        "misconceptionId": "G6-ROOT:d22-A"
      },
      {
        "text": "\\(7\\) cube numbers",
        "correct": false,
        "feedback": "Chose \\(7\\) cube numbers. Counted every cube from \\(1 × 1 × 1\\) up to \\(343\\), including \\(1\\) and \\(8\\), which are below \\(20\\); the first cube above \\(20\\) is \\(27\\).",
        "misconceptionId": "G6-ROOT:d22-B"
      },
      {
        "text": "\\(5\\) cube numbers",
        "correct": true,
        "feedback": "Correct. \\(3 × 3 × 3 = 27\\) is the first cube above \\(20\\) and \\(7 × 7 × 7 = 343\\) the last below \\(400\\), since \\(8 × 8 × 8 = 512\\); roots \\(3\\) to \\(7\\) give \\(5\\) cubes."
      },
      {
        "text": "\\(4\\) cube numbers",
        "correct": false,
        "feedback": "Chose \\(4\\) cube numbers. Subtracted the roots, \\(7 − 3 = 4\\), instead of counting both ends; the roots \\(3\\); \\(4\\); \\(5\\); \\(6\\) and \\(7\\) make \\(5\\) cubes.",
        "misconceptionId": "G6-ROOT:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d22-A",
        "description": "Chose \\(6\\) cube numbers",
        "rootCause": "Square and Cube Roots Confused — Counted from \\(2 × 2 × 2 = 8\\), forgetting that \\(8\\) is below \\(20\\); the cubes in range are \\(27\\); \\(64\\); \\(125\\); \\(216\\) and \\(343\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d22-B",
        "description": "Chose \\(7\\) cube numbers",
        "rootCause": "Square and Cube Roots Confused — Counted every cube from \\(1 × 1 × 1\\) up to \\(343\\), including \\(1\\) and \\(8\\), which are below \\(20\\); the first cube above \\(20\\) is \\(27\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d22-D",
        "description": "Chose \\(4\\) cube numbers",
        "rootCause": "Square and Cube Roots Confused — Subtracted the roots, \\(7 − 3 = 4\\), instead of counting both ends; the roots \\(3\\); \\(4\\); \\(5\\); \\(6\\) and \\(7\\) make \\(5\\) cubes.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Which list shows all common multiples of \\(6\\) and \\(9\\) below \\(60\\)?",
    "options": [
      {
        "text": "\\(18\\), \\(36\\), \\(54\\)",
        "correct": true,
        "feedback": "Correct. Multiples of \\(6\\) and \\(9\\) first meet at \\(18\\), so the common multiples below \\(60\\) are \\(18\\), \\(36\\), \\(54\\)."
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Took \\(6 × 9 = 54\\) as the only common multiple, but \\(18\\) is the lowest one and \\(36\\) is also common.",
        "misconceptionId": "G6-HCFLCM:d23-B"
      },
      {
        "text": "\\(9\\), \\(18\\), \\(27\\), \\(36\\), \\(45\\), \\(54\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), \\(18\\), \\(27\\), \\(36\\), \\(45\\), \\(54\\). Listed every multiple of \\(9\\) below \\(60\\) without testing \\(6\\); \\(9\\), \\(27\\) and \\(45\\) are not multiples of \\(6\\).",
        "misconceptionId": "G6-MULTIPLES:d23-C"
      },
      {
        "text": "\\(18\\), \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(18\\), \\(36\\). Listed the common multiples \\(18\\) and \\(36\\) and stopped before \\(54\\), though \\(54 = 18 × 3\\) is also below \\(60\\).",
        "misconceptionId": "G6-HCFLCM:d23-D"
      }
    ],
    "backward": "Common multiples, from Stage 6, extended here beyond finding common multiples to listing all of them below a limit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d23-B",
        "description": "Chose \\(54\\)",
        "rootCause": "HCF and LCM Confused — Took \\(6 × 9 = 54\\) as the only common multiple, but \\(18\\) is the lowest one and \\(36\\) is also common.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d23-C",
        "description": "Chose \\(9\\), \\(18\\), \\(27\\), \\(36\\), \\(45\\), \\(54\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Listed every multiple of \\(9\\) below \\(60\\) without testing \\(6\\); \\(9\\), \\(27\\) and \\(45\\) are not multiples of \\(6\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-HCFLCM:d23-D",
        "description": "Chose \\(18\\), \\(36\\)",
        "rootCause": "HCF and LCM Confused — Listed the common multiples \\(18\\) and \\(36\\) and stopped before \\(54\\), though \\(54 = 18 × 3\\) is also below \\(60\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "\\(n^{2}\\) divisible by \\(4\\) means \\(n\\) divisible by \\(4\\). True or false, and why?",
    "options": [
      {
        "text": "True: \\(4^{2} = 16\\), and both \\(4\\) and \\(16\\) are divisible by \\(4\\)",
        "correct": false,
        "feedback": "Chose True: \\(4^{2} = 16\\), and both \\(4\\) and \\(16\\) are divisible by \\(4\\). Tried one example that agrees and called the claim true, but one agreeing example cannot prove it for every \\(n\\).",
        "misconceptionId": "G6-COUNTEREX:d24-A"
      },
      {
        "text": "False: \\(6^{2} = 36\\) is divisible by \\(4\\), but \\(6\\) is not",
        "correct": true,
        "feedback": "Correct. \\(6^{2} = 36 = 4 × 9\\) is divisible by \\(4\\), but \\(6 ÷ 4\\) is not whole, so the claim fails for \\(n = 6\\)."
      },
      {
        "text": "False: \\(12^{2} = 144\\) is divisible by \\(4\\), but \\(12\\) is not",
        "correct": false,
        "feedback": "Chose False: \\(12^{2} = 144\\) is divisible by \\(4\\), but \\(12\\) is not. Judged \\(12\\) not divisible by \\(4\\) by looking for a last digit of \\(4\\) or \\(8\\), but \\(12 = 4 × 3\\).",
        "misconceptionId": "G6-DIVRULE:d24-C"
      },
      {
        "text": "True: \\(n^{2} = 4 × k\\), so \\(n = 4 × k\\) as well",
        "correct": false,
        "feedback": "Chose True: \\(n^{2} = 4 × k\\), so \\(n = 4 × k\\) as well. Treated squaring as if it left the multiple of \\(4\\) unchanged, but \\(6^{2} = 36 = 4 × 9\\) while \\(6\\) is not a multiple of \\(4\\).",
        "misconceptionId": "G6-MULTIPLES:d24-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNTEREX:d24-A",
        "description": "Chose True: \\(4^{2} = 16\\), and both \\(4\\) and \\(16\\) are divisible by \\(4\\)",
        "rootCause": "Claim Accepted Without Checking It — Tried one example that agrees and called the claim true, but one agreeing example cannot prove it for every \\(n\\).",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-DIVRULE:d24-C",
        "description": "Chose False: \\(12^{2} = 144\\) is divisible by \\(4\\), but \\(12\\) is not",
        "rootCause": "Divisibility Test Chosen Wrongly — Judged \\(12\\) not divisible by \\(4\\) by looking for a last digit of \\(4\\) or \\(8\\), but \\(12 = 4 × 3\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d24-D",
        "description": "Chose True: \\(n^{2} = 4 × k\\), so \\(n = 4 × k\\) as well",
        "rootCause": "Multiple Missed When Counting in a Table — Treated squaring as if it left the multiple of \\(4\\) unchanged, but \\(6^{2} = 36 = 4 × 9\\) while \\(6\\) is not a multiple of \\(4\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Is \\(924\\) divisible by \\(15\\), and why?",
    "options": [
      {
        "text": "Yes, because \\(9 + 2 + 4 = 15\\)",
        "correct": false,
        "feedback": "Chose Yes, because \\(9 + 2 + 4 = 15\\). Added the digits and matched the sum to the divisor \\(15\\), but the sum only tests for \\(3\\) and \\(9\\). \\(15 = 3 × 5\\), so \\(5\\) must be tested too.",
        "misconceptionId": "G6-DIVRULE:r1-A"
      },
      {
        "text": "No, because \\(924\\) fails the test for \\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(15 = 3 × 5\\): \\(9 + 2 + 4 = 15\\) passes for \\(3\\), but \\(924\\) ends in \\(4\\), so it fails for \\(5\\) and \\(15\\) does not divide \\(924\\)."
      },
      {
        "text": "Yes, because \\(924\\) passes the tests for \\(2\\) and \\(3\\)",
        "correct": false,
        "feedback": "Chose Yes, because \\(924\\) passes the tests for \\(2\\) and \\(3\\). Paired the tests for \\(2\\) and \\(3\\), which settle \\(6\\) rather than \\(15\\). For \\(15\\) the pair is \\(3\\) and \\(5\\).",
        "misconceptionId": "G6-DIVRULE:r1-C"
      },
      {
        "text": "No, because \\(9 + 2 + 4 = 15\\), which \\(9\\) does not divide",
        "correct": false,
        "feedback": "Chose No, because \\(9 + 2 + 4 = 15\\), which \\(9\\) does not divide. Applied the test for \\(9\\) to a divisor of \\(15\\), which is not \\(9\\). Split \\(15 = 3 × 5\\) and test each.",
        "misconceptionId": "G6-DIVTEST:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for settling \\(12\\) with the tests for \\(3\\) and \\(4\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:r1-A",
        "description": "Chose Yes, because \\(9 + 2 + 4 = 15\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits and matched the sum to the divisor \\(15\\), but the sum only tests for \\(3\\) and \\(9\\).",
        "remediation": "\\(15 = 3 × 5\\), so \\(5\\) must be tested too."
      },
      {
        "misconceptionId": "G6-DIVRULE:r1-C",
        "description": "Chose Yes, because \\(924\\) passes the tests for \\(2\\) and \\(3\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Paired the tests for \\(2\\) and \\(3\\), which settle \\(6\\) rather than \\(15\\).",
        "remediation": "For \\(15\\) the pair is \\(3\\) and \\(5\\)."
      },
      {
        "misconceptionId": "G6-DIVTEST:r1-D",
        "description": "Chose No, because \\(9 + 2 + 4 = 15\\), which \\(9\\) does not divide",
        "rootCause": "Divisibility Test Misapplied — Applied the test for \\(9\\) to a divisor of \\(15\\), which is not \\(9\\).",
        "remediation": "Split \\(15 = 3 × 5\\) and test each."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "What is the value of \\(2^{4} + 3 × 6\\)?",
    "options": [
      {
        "text": "\\(2^{4} + 3 × 6 = 114\\)",
        "correct": false,
        "feedback": "Chose \\(2^{4} + 3 × 6 = 114\\). Added \\(16 + 3 = 19\\) first, then multiplied by \\(6\\) to get \\(114\\). The multiplication comes first: \\(3 × 6 = 18\\), so \\(16 + 18 = 34\\).",
        "misconceptionId": "G6-OPORDER:r2-A"
      },
      {
        "text": "\\(2^{4} + 3 × 6 = 24\\)",
        "correct": false,
        "feedback": "Chose \\(2^{4} + 3 × 6 = 24\\). Added the base and index, \\(2 + 4 = 6\\), in place of finding \\(2^{4}\\), then added \\(18\\) to get \\(24\\). \\(2^{4} = 2 × 2 × 2 × 2 = 16\\).",
        "misconceptionId": "G6-INDEX:r2-B"
      },
      {
        "text": "\\(2^{4} + 3 × 6 = 26\\)",
        "correct": false,
        "feedback": "Chose \\(2^{4} + 3 × 6 = 26\\). Multiplied only three 2s, \\(2 × 2 × 2 = 8\\), one factor too few, then added \\(18\\) to get \\(26\\). Four 2s make \\(16\\).",
        "misconceptionId": "G6-FACTORS:r2-C"
      },
      {
        "text": "\\(2^{4} + 3 × 6 = 34\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{4} = 16\\) and \\(3 × 6 = 18\\), then \\(16 + 18 = 34\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working an expression with a power and a multiplication.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPORDER:r2-A",
        "description": "Chose \\(2^{4} + 3 × 6 = 114\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Added \\(16 + 3 = 19\\) first, then multiplied by \\(6\\) to get \\(114\\).",
        "remediation": "The multiplication comes first: \\(3 × 6 = 18\\), so \\(16 + 18 = 34\\)."
      },
      {
        "misconceptionId": "G6-INDEX:r2-B",
        "description": "Chose \\(2^{4} + 3 × 6 = 24\\)",
        "rootCause": "Power Worked as Base Times Index — Added the base and index, \\(2 + 4 = 6\\), in place of finding \\(2^{4}\\), then added \\(18\\) to get \\(24\\).",
        "remediation": "\\(2^{4} = 2 × 2 × 2 × 2 = 16\\)."
      },
      {
        "misconceptionId": "G6-FACTORS:r2-C",
        "description": "Chose \\(2^{4} + 3 × 6 = 26\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied only three 2s, \\(2 × 2 × 2 = 8\\), one factor too few, then added \\(18\\) to get \\(26\\).",
        "remediation": "Four 2s make \\(16\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which multiple of \\(3\\) between \\(40\\) and \\(50\\) has exactly six factors?",
    "options": [
      {
        "text": "\\(n = 44\\)",
        "correct": false,
        "feedback": "Chose \\(n = 44\\). Counted the six factors \\(1\\), \\(2\\), \\(4\\), \\(11\\), \\(22\\) and \\(44\\) but missed that \\(44\\) is not a multiple of \\(3\\), since \\(3 × 14 = 42\\) and \\(3 × 15 = 45\\).",
        "misconceptionId": "G6-MULTIPLES:r3-A"
      },
      {
        "text": "\\(n = 42\\)",
        "correct": false,
        "feedback": "Chose \\(n = 42\\). Listed \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(7\\) and \\(42\\), six in all, but missed \\(14\\) and \\(21\\); \\(42\\) has eight factors.",
        "misconceptionId": "G6-FACTORS:r3-B"
      },
      {
        "text": "\\(n = 45\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(3\\) between \\(40\\) and \\(50\\) are \\(42\\), \\(45\\) and \\(48\\), and only \\(45\\) has six factors: \\(1\\), \\(3\\), \\(5\\), \\(9\\), \\(15\\) and \\(45\\)."
      },
      {
        "text": "\\(n = 48\\)",
        "correct": false,
        "feedback": "Chose \\(n = 48\\). Listed \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\) and \\(48\\) and jumped over \\(8\\), \\(12\\), \\(16\\) and \\(24\\); \\(48\\) has ten factors.",
        "misconceptionId": "G6-FACTORS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number from clues about its factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:r3-A",
        "description": "Chose \\(n = 44\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted the six factors \\(1\\), \\(2\\), \\(4\\), \\(11\\), \\(22\\) and \\(44\\) but missed that \\(44\\) is not a multiple of \\(3\\), since \\(3 × 14 = 42\\) and \\(3 × 15 = 45\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-FACTORS:r3-B",
        "description": "Chose \\(n = 42\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(7\\) and \\(42\\), six in all, but missed \\(14\\) and \\(21\\); \\(42\\) has eight factors.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:r3-D",
        "description": "Chose \\(n = 48\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\) and \\(48\\) and jumped over \\(8\\), \\(12\\), \\(16\\) and \\(24\\); \\(48\\) has ten factors.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "\\(105\\) \\(&lt;\\) ☐² \\(&lt;\\) \\(300\\). How many whole numbers could ☐ be?",
    "options": [
      {
        "text": "\\(7\\) whole numbers",
        "correct": true,
        "feedback": "Correct. \\(10 × 10 = 100\\) is below \\(105\\) and \\(11 × 11 = 121\\) is above it, and \\(17 × 17 = 289\\) is below \\(300\\) and \\(18 × 18 = 324\\) is above it, so ☐ is \\(11\\) to \\(17\\), which is \\(7\\)."
      },
      {
        "text": "\\(5\\) whole numbers",
        "correct": false,
        "feedback": "Chose \\(5\\) whole numbers. Listed the squares \\(121\\); \\(144\\); \\(169\\); \\(196\\) and \\(225\\) and stopped, missing \\(256\\) and \\(289\\), which are also below \\(300\\).",
        "misconceptionId": "G6-ROOT:r4-B"
      },
      {
        "text": "\\(6\\) whole numbers",
        "correct": false,
        "feedback": "Chose \\(6\\) whole numbers. Subtracted \\(17 − 11 = 6\\) instead of counting both ends; the roots \\(11\\); \\(12\\); \\(13\\); \\(14\\); \\(15\\); \\(16\\) and \\(17\\) make \\(7\\).",
        "misconceptionId": "G6-ROOT:r4-C"
      },
      {
        "text": "\\(8\\) whole numbers",
        "correct": false,
        "feedback": "Chose \\(8\\) whole numbers. Counted \\(11\\) to \\(18\\), taking \\(18\\) because \\(\\sqrt{300}\\) is just over \\(17\\), but \\(18 × 18 = 324\\) is above \\(300\\).",
        "misconceptionId": "G6-COUNT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the cube numbers in a range.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:r4-B",
        "description": "Chose \\(5\\) whole numbers",
        "rootCause": "Square and Cube Roots Confused — Listed the squares \\(121\\); \\(144\\); \\(169\\); \\(196\\) and \\(225\\) and stopped, missing \\(256\\) and \\(289\\), which are also below \\(300\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r4-C",
        "description": "Chose \\(6\\) whole numbers",
        "rootCause": "Square and Cube Roots Confused — Subtracted \\(17 − 11 = 6\\) instead of counting both ends; the roots \\(11\\); \\(12\\); \\(13\\); \\(14\\); \\(15\\); \\(16\\) and \\(17\\) make \\(7\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-COUNT:r4-D",
        "description": "Chose \\(8\\) whole numbers",
        "rootCause": "Counting Off-By-One — Counted \\(11\\) to \\(18\\), taking \\(18\\) because \\(\\sqrt{300}\\) is just over \\(17\\), but \\(18 × 18 = 324\\) is above \\(300\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Which numbers up to \\(100\\) are multiples of both \\(4\\) and \\(10\\)?",
    "options": [
      {
        "text": "\\(20\\), \\(40\\), \\(60\\), \\(80\\)",
        "correct": false,
        "feedback": "Chose \\(20\\), \\(40\\), \\(60\\), \\(80\\). Listed the common multiples and left out \\(100\\), reading \"up to \\(100\\)\" as \"below \\(100\\)\", though \\(100 = 4 × 25 = 10 × 10\\).",
        "misconceptionId": "G6-HCFLCM:r5-A"
      },
      {
        "text": "\\(20\\), \\(40\\), \\(60\\), \\(80\\), \\(100\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) and \\(10\\) first meet at \\(20\\), so the common multiples up to \\(100\\) are \\(20\\), \\(40\\), \\(60\\), \\(80\\), \\(100\\)."
      },
      {
        "text": "\\(20\\), \\(40\\), \\(60\\), \\(80\\), \\(100\\), \\(120\\)",
        "correct": false,
        "feedback": "Chose \\(20\\), \\(40\\), \\(60\\), \\(80\\), \\(100\\), \\(120\\). Kept listing common multiples past the limit; \\(120\\) is above \\(100\\).",
        "misconceptionId": "G6-HCFLCM:r5-C"
      },
      {
        "text": "\\(40\\), \\(80\\)",
        "correct": false,
        "feedback": "Chose \\(40\\), \\(80\\). Took \\(4 × 10 = 40\\) as the lowest common multiple, so listed only \\(40\\) and \\(80\\) and missed \\(20 = 4 × 5 = 10 × 2\\).",
        "misconceptionId": "G6-HCFLCM:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for listing all the common multiples of two numbers below a limit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:r5-A",
        "description": "Chose \\(20\\), \\(40\\), \\(60\\), \\(80\\)",
        "rootCause": "HCF and LCM Confused — Listed the common multiples and left out \\(100\\), reading \"up to \\(100\\)\" as \"below \\(100\\)\", though \\(100 = 4 × 25 = 10 × 10\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:r5-C",
        "description": "Chose \\(20\\), \\(40\\), \\(60\\), \\(80\\), \\(100\\), \\(120\\)",
        "rootCause": "HCF and LCM Confused — Kept listing common multiples past the limit; \\(120\\) is above \\(100\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:r5-D",
        "description": "Chose \\(40\\), \\(80\\)",
        "rootCause": "HCF and LCM Confused — Took \\(4 × 10 = 40\\) as the lowest common multiple, so listed only \\(40\\) and \\(80\\) and missed \\(20 = 4 × 5 = 10 × 2\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "HCF of two numbers is \\(1\\), so one is prime. True or false, and why?",
    "options": [
      {
        "text": "False: the HCF of \\(8\\) and \\(9\\) is \\(1\\), and neither is prime",
        "correct": true,
        "feedback": "Correct. \\(8 = 2 × 2 × 2\\) and \\(9 = 3 × 3\\) share no prime, so their HCF is \\(1\\), yet neither \\(8\\) nor \\(9\\) is prime."
      },
      {
        "text": "True: the HCF of \\(3\\) and \\(5\\) is \\(1\\), and both are prime",
        "correct": false,
        "feedback": "Chose True: the HCF of \\(3\\) and \\(5\\) is \\(1\\), and both are prime. Used one pair that agrees and called the claim true, but one agreeing pair cannot prove it for all pairs.",
        "misconceptionId": "G6-COUNTEREX:r6-B"
      },
      {
        "text": "False: the HCF of \\(4\\) and \\(6\\) is \\(1\\), and neither is prime",
        "correct": false,
        "feedback": "Chose False: the HCF of \\(4\\) and \\(6\\) is \\(1\\), and neither is prime. Took \\(1\\), a factor of every number, as the HCF of \\(4\\) and \\(6\\), but \\(2\\) divides both, so their HCF is \\(2\\).",
        "misconceptionId": "G6-HCFLCM:r6-C"
      },
      {
        "text": "True: both share the factor \\(1\\), and \\(1\\) is prime",
        "correct": false,
        "feedback": "Chose True: both share the factor \\(1\\), and \\(1\\) is prime. Counted \\(1\\) as a prime, but \\(1\\) has only one factor while a prime has exactly two.",
        "misconceptionId": "G6-PRIME:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a claim and correcting it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNTEREX:r6-B",
        "description": "Chose True: the HCF of \\(3\\) and \\(5\\) is \\(1\\), and both are prime",
        "rootCause": "Claim Accepted Without Checking It — Used one pair that agrees and called the claim true, but one agreeing pair cannot prove it for all pairs.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-HCFLCM:r6-C",
        "description": "Chose False: the HCF of \\(4\\) and \\(6\\) is \\(1\\), and neither is prime",
        "rootCause": "HCF and LCM Confused — Took \\(1\\), a factor of every number, as the HCF of \\(4\\) and \\(6\\), but \\(2\\) divides both, so their HCF is \\(2\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-PRIME:r6-D",
        "description": "Chose True: both share the factor \\(1\\), and \\(1\\) is prime",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(1\\) as a prime, but \\(1\\) has only one factor while a prime has exactly two.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Which line about \\(858\\) is true?",
    "options": [
      {
        "text": "\\(4\\) is a factor of \\(858\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) is a factor of \\(858\\). Looked at the last digit \\(8\\) only, but \\(4\\) needs the last two digits: \\(58 ÷ 4 = 14\\) remainder \\(2\\).",
        "misconceptionId": "G6-DIVRULE:r7-A"
      },
      {
        "text": "\\(9\\) is a factor of \\(858\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) is a factor of \\(858\\). Added the digits to \\(8 + 5 + 8 = 21\\) and read that \\(3\\) divides it as a pass for \\(9\\), but \\(21 ÷ 9 = 2\\) remainder \\(3\\).",
        "misconceptionId": "G6-DIVRULE:r7-B"
      },
      {
        "text": "\\(12\\) is a factor of \\(858\\)",
        "correct": false,
        "feedback": "Chose \\(12\\) is a factor of \\(858\\). Checked \\(2\\) and \\(3\\) separately instead of \\(3\\) and \\(4\\), so the pair never tested \\(4\\). \\(58 ÷ 4\\) leaves remainder \\(2\\).",
        "misconceptionId": "G6-PAIRS:r7-C"
      },
      {
        "text": "\\(11\\) is a factor of \\(858\\)",
        "correct": true,
        "feedback": "Correct. Alternate the signs: \\(8 − 5 + 8 = 11\\), which \\(11\\) divides, so \\(11\\) is a factor \\((858 ÷ 11 = 78)\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a factor of \\(744\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:r7-A",
        "description": "Chose \\(4\\) is a factor of \\(858\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked at the last digit \\(8\\) only, but \\(4\\) needs the last two digits: \\(58 ÷ 4 = 14\\) remainder \\(2\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-DIVRULE:r7-B",
        "description": "Chose \\(9\\) is a factor of \\(858\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits to \\(8 + 5 + 8 = 21\\) and read that \\(3\\) divides it as a pass for \\(9\\), but \\(21 ÷ 9 = 2\\) remainder \\(3\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-PAIRS:r7-C",
        "description": "Chose \\(12\\) is a factor of \\(858\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Checked \\(2\\) and \\(3\\) separately instead of \\(3\\) and \\(4\\), so the pair never tested \\(4\\).",
        "remediation": "\\(58 ÷ 4\\) leaves remainder \\(2\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Index form of \\(2\\); \\(2\\); \\(3\\); \\(3\\); \\(3\\) and \\(7\\) multiplied together?",
    "options": [
      {
        "text": "\\(2^{2} + 3^{3} + 7\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} + 3^{3} + 7\\). Found \\(2^{2}\\) and \\(3^{3}\\) correctly but joined the parts with + instead of ×. The factors multiply, so the form is \\(2^{2} × 3^{3} × 7\\).",
        "misconceptionId": "G6-WRONGOP:r8-A"
      },
      {
        "text": "\\(2 × 3^{2} × 7\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3^{2} × 7\\). Counted the × signs between the repeated numbers, one for the 2s and two for the 3s, instead of counting factors. Two 2s are \\(2^{2}\\) and three 3s are \\(3^{3}\\).",
        "misconceptionId": "G6-FACTORS:r8-B"
      },
      {
        "text": "\\(2^{2} × 3^{3} × 7\\)",
        "correct": true,
        "feedback": "Correct. Two 2s give \\(2^{2}\\), three 3s give \\(3^{3}\\), and \\(7\\) appears once: \\(2^{2} × 3^{3} × 7\\)."
      },
      {
        "text": "\\(2 × 3 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3 × 7\\). Listed each different prime once and dropped the repeats. The repeats are the point of index form: \\(2^{2} × 3^{3} × 7\\).",
        "misconceptionId": "G6-PRIME:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing repeated prime factors in index form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r8-A",
        "description": "Chose \\(2^{2} + 3^{3} + 7\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(2^{2}\\) and \\(3^{3}\\) correctly but joined the parts with + instead of ×.",
        "remediation": "The factors multiply, so the form is \\(2^{2} × 3^{3} × 7\\)."
      },
      {
        "misconceptionId": "G6-FACTORS:r8-B",
        "description": "Chose \\(2 × 3^{2} × 7\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Counted the × signs between the repeated numbers, one for the 2s and two for the 3s, instead of counting factors.",
        "remediation": "Two 2s are \\(2^{2}\\) and three 3s are \\(3^{3}\\)."
      },
      {
        "misconceptionId": "G6-PRIME:r8-D",
        "description": "Chose \\(2 × 3 × 7\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Listed each different prime once and dropped the repeats.",
        "remediation": "The repeats are the point of index form: \\(2^{2} × 3^{3} × 7\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which list names every prime between \\(53\\) and \\(71\\)?",
    "options": [
      {
        "text": "\\(53\\), \\(59\\), \\(61\\), \\(67\\), \\(71\\)",
        "correct": false,
        "feedback": "Chose \\(53\\), \\(59\\), \\(61\\), \\(67\\), \\(71\\). Included the end numbers \\(53\\) and \\(71\\) although the question says between them; only \\(59\\), \\(61\\) and \\(67\\) lie strictly between.",
        "misconceptionId": "G6-ORDER:r9-A"
      },
      {
        "text": "\\(59\\), \\(61\\), \\(63\\), \\(67\\)",
        "correct": false,
        "feedback": "Chose \\(59\\), \\(61\\), \\(63\\), \\(67\\). Kept \\(63\\) because it is odd; but \\(7 × 9 = 63\\), so \\(63\\) is composite.",
        "misconceptionId": "G6-PRIME:r9-B"
      },
      {
        "text": "\\(61\\), \\(67\\)",
        "correct": false,
        "feedback": "Chose \\(61\\), \\(67\\). Started the list at \\(60\\) instead of just above \\(53\\), so left out \\(59\\), which is prime.",
        "misconceptionId": "G6-PRIME:r9-C"
      },
      {
        "text": "\\(59\\), \\(61\\), \\(67\\)",
        "correct": true,
        "feedback": "Correct. Between \\(53\\) and \\(71\\) the primes are \\(59\\), \\(61\\) and \\(67\\); the ends \\(53\\) and \\(71\\) are not between."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the primes in a range.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDER:r9-A",
        "description": "Chose \\(53\\), \\(59\\), \\(61\\), \\(67\\), \\(71\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Included the end numbers \\(53\\) and \\(71\\) although the question says between them; only \\(59\\), \\(61\\) and \\(67\\) lie strictly between.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G6-PRIME:r9-B",
        "description": "Chose \\(59\\), \\(61\\), \\(63\\), \\(67\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Kept \\(63\\) because it is odd; but \\(7 × 9 = 63\\), so \\(63\\) is composite.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:r9-C",
        "description": "Chose \\(61\\), \\(67\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Started the list at \\(60\\) instead of just above \\(53\\), so left out \\(59\\), which is prime.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "Find the difference between \\(\\sqrt[3]{512}\\) and \\(\\sqrt[3]{125}\\).",
    "options": [
      {
        "text": "difference = \\(507\\)",
        "correct": false,
        "feedback": "Chose difference = \\(507\\). Rooted only \\(\\sqrt[3]{125} = 5\\) and subtracted it from \\(512\\), giving \\(512 − 5 = 507\\), leaving \\(\\sqrt[3]{512}\\) unrooted; \\(8 − 5 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:r10-A"
      },
      {
        "text": "difference = \\(129\\)",
        "correct": false,
        "feedback": "Chose difference = \\(129\\). Subtracted \\(512 − 125 = 387\\) and then divided by \\(3\\) as if a cube root were a third; \\(387 ÷ 3 = 129\\), but \\(\\sqrt[3]{512} = 8\\) and \\(\\sqrt[3]{125} = 5\\).",
        "misconceptionId": "G6-ROOT:r10-B"
      },
      {
        "text": "difference = \\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 8 × 8 = 512\\) and \\(5 × 5 × 5 = 125\\), so the roots are \\(8\\) and \\(5\\) and \\(8 − 5 = 3\\)."
      },
      {
        "text": "difference = \\(387\\)",
        "correct": false,
        "feedback": "Chose difference = \\(387\\). Subtracted \\(512 − 125 = 387\\) without taking either cube root; \\(8 − 5 = 3\\).",
        "misconceptionId": "G6-ROOT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting cube roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r10-A",
        "description": "Chose difference = \\(507\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Rooted only \\(\\sqrt[3]{125} = 5\\) and subtracted it from \\(512\\), giving \\(512 − 5 = 507\\), leaving \\(\\sqrt[3]{512}\\) unrooted; \\(8 − 5 = 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-ROOT:r10-B",
        "description": "Chose difference = \\(129\\)",
        "rootCause": "Square and Cube Roots Confused — Subtracted \\(512 − 125 = 387\\) and then divided by \\(3\\) as if a cube root were a third; \\(387 ÷ 3 = 129\\), but \\(\\sqrt[3]{512} = 8\\) and \\(\\sqrt[3]{125} = 5\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r10-D",
        "description": "Chose difference = \\(387\\)",
        "rootCause": "Square and Cube Roots Confused — Subtracted \\(512 − 125 = 387\\) without taking either cube root; \\(8 − 5 = 3\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "What is the largest number that divides both \\(60\\) and \\(84\\)?",
    "options": [
      {
        "text": "HCF = \\(420\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(420\\). Took every prime of both numbers, \\(2^{2} × 3 × 5 × 7 = 420\\), which is the LCM; the largest common divisor uses shared primes only.",
        "misconceptionId": "G6-HCFLCM:r11-A"
      },
      {
        "text": "HCF = \\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(60 = 2^{2} × 3 × 5\\) and \\(84 = 2^{2} × 3 × 7\\); the shared part is \\(2^{2} × 3 = 12\\)."
      },
      {
        "text": "HCF = \\(6\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(6\\). Multiplied the shared primes once each, \\(2 × 3 = 6\\), ignoring that \\(2^{2}\\) is shared too.",
        "misconceptionId": "G6-PRIME:r11-C"
      },
      {
        "text": "HCF = \\(35\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(35\\). Multiplied the primes the numbers do not share, \\(5 × 7 = 35\\), instead of the ones they share.",
        "misconceptionId": "G6-PRIME:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the highest common factor by prime factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:r11-A",
        "description": "Chose HCF = \\(420\\)",
        "rootCause": "HCF and LCM Confused — Took every prime of both numbers, \\(2^{2} × 3 × 5 × 7 = 420\\), which is the LCM; the largest common divisor uses shared primes only.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-PRIME:r11-C",
        "description": "Chose HCF = \\(6\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied the shared primes once each, \\(2 × 3 = 6\\), ignoring that \\(2^{2}\\) is shared too.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:r11-D",
        "description": "Chose HCF = \\(35\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied the primes the numbers do not share, \\(5 × 7 = 35\\), instead of the ones they share.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "A product of two primes has exactly four factors: which number disproves this?",
    "options": [
      {
        "text": "\\(n = 49\\)",
        "correct": true,
        "feedback": "Correct. \\(49 = 7 × 7\\) is a product of two primes, but its only factors are \\(1\\), \\(7\\) and \\(49\\)."
      },
      {
        "text": "\\(n = 30\\)",
        "correct": false,
        "feedback": "Chose \\(n = 30\\). Counted eight factors, not four, but \\(30 = 2 × 3 × 5\\) is a product of three primes, so the claim does not cover it.",
        "misconceptionId": "G6-PRIME:r12-B"
      },
      {
        "text": "\\(n = 55\\)",
        "correct": false,
        "feedback": "Chose \\(n = 55\\). Found \\(55 = 5 × 11\\) has factors \\(1\\), \\(5\\), \\(11\\) and \\(55\\), which is four, so it agrees with the claim.",
        "misconceptionId": "G6-COUNTEREX:r12-C"
      },
      {
        "text": "\\(n = 16\\)",
        "correct": false,
        "feedback": "Chose \\(n = 16\\). Picked another square number like \\(49\\), but \\(16 = 2 × 2 × 2 × 2\\) is a product of four primes, so the claim does not cover it.",
        "misconceptionId": "G6-PRIME:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number that breaks a claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:r12-B",
        "description": "Chose \\(n = 30\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted eight factors, not four, but \\(30 = 2 × 3 × 5\\) is a product of three primes, so the claim does not cover it.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-COUNTEREX:r12-C",
        "description": "Chose \\(n = 55\\)",
        "rootCause": "Claim Accepted Without Checking It — Found \\(55 = 5 × 11\\) has factors \\(1\\), \\(5\\), \\(11\\) and \\(55\\), which is four, so it agrees with the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-PRIME:r12-D",
        "description": "Chose \\(n = 16\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Picked another square number like \\(49\\), but \\(16 = 2 × 2 × 2 × 2\\) is a product of four primes, so the claim does not cover it.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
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
  title: "Factors, Primes, Indices and Roots — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Divisibility tests, factors, primes and prime factorisation, HCF and LCM, indices, squares, cubes and roots, and patterns and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter a power is written like 2⁴, a square root like √49 and a cube root like ∛27. Multiplication is written × and division ÷. Every number here is a whole number.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
