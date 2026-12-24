// Factors, Primes, Indices and Roots — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-factors-primes-indices-roots-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch3FactorsPrimesIndicesRootsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-3-factors-primes-indices-roots";
const CHAPTER_NAME = "Factors, Primes, Indices and Roots";
const LEVEL = 3;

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
    "question": "Which of \\(4\\); \\(5\\); \\(9\\); \\(11\\) divide both \\(540\\) and \\(495\\)?",
    "options": [
      {
        "text": "\\(4\\) and \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(5\\). Tested \\(4\\) on \\(540\\) only and never on \\(495\\), where \\(95 ÷ 4\\) leaves remainder \\(3\\). \\(4\\) divides \\(540\\) but not \\(495\\).",
        "misconceptionId": "G6-REMAINDER:w1-A"
      },
      {
        "text": "\\(4\\) and \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(11\\). Matched one divisor to each number, \\(4\\) for \\(540\\) and \\(11\\) for \\(495\\), instead of testing both numbers with each. \\(4\\) fails \\(495\\) and \\(11\\) fails \\(540\\).",
        "misconceptionId": "G6-WRONGOP:w1-B"
      },
      {
        "text": "\\(5\\) and \\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(540\\) passes \\(5\\) and \\(9\\) \\((5 + 4 + 0 = 9)\\), and \\(495\\) passes \\(5\\) and \\(9\\) \\((4 + 9 + 5 = 18)\\), so \\(5\\) and \\(9\\) divide both."
      },
      {
        "text": "\\(9\\) and \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) and \\(11\\). Tested \\(11\\) on \\(495\\) only, where \\(4 − 9 + 5 = 0\\) passes, and skipped \\(540\\), where \\(5 − 4 + 0 = 1\\) fails. \\(11\\) does not divide \\(540\\).",
        "misconceptionId": "G6-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "Run each test on both numbers before keeping a divisor.",
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REMAINDER:w1-A",
        "description": "Chose \\(4\\) and \\(5\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Tested \\(4\\) on \\(540\\) only and never on \\(495\\), where \\(95 ÷ 4\\) leaves remainder \\(3\\).",
        "remediation": "\\(4\\) divides \\(540\\) but not \\(495\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w1-B",
        "description": "Chose \\(4\\) and \\(11\\)",
        "rootCause": "Wrong Operation Substituted — Matched one divisor to each number, \\(4\\) for \\(540\\) and \\(11\\) for \\(495\\), instead of testing both numbers with each.",
        "remediation": "\\(4\\) fails \\(495\\) and \\(11\\) fails \\(540\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w1-D",
        "description": "Chose \\(9\\) and \\(11\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested \\(11\\) on \\(495\\) only, where \\(4 − 9 + 5 = 0\\) passes, and skipped \\(540\\), where \\(5 − 4 + 0 = 1\\) fails.",
        "remediation": "\\(11\\) does not divide \\(540\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(4^{3} &gt; 70\\)",
        "correct": false,
        "feedback": "Chose \\(4^{3} &gt; 70\\). Swapped base and index, reading \\(4^{3}\\) as \\(3^{4} = 81\\), which is more than \\(70\\). But \\(4^{3} = 64\\), which is less than \\(70\\).",
        "misconceptionId": "G6-INDEX:w2-A"
      },
      {
        "text": "\\(3^{4} &lt; 80\\)",
        "correct": false,
        "feedback": "Chose \\(3^{4} &lt; 80\\). Multiplied \\(3 × 4 = 12\\) for \\(3^{4}\\) and found \\(12 &lt; 80\\). But \\(3^{4} = 81\\), which is not below \\(80\\).",
        "misconceptionId": "G6-OTHER:w2-B"
      },
      {
        "text": "\\(6^{2} &gt; 40\\)",
        "correct": false,
        "feedback": "Chose \\(6^{2} &gt; 40\\). Read \\(6^{2}\\) as the numeral \\(62\\) and found \\(62 &gt; 40\\). But \\(6^{2} = 36\\), which is less than \\(40\\).",
        "misconceptionId": "G6-OTHER:w2-C"
      },
      {
        "text": "\\(2^{6} &gt; 60\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{6} = 64\\) and \\(64 &gt; 60\\), so this statement is true."
      }
    ],
    "retryHint": "Work out each power in full before comparing it with the number.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:w2-A",
        "description": "Chose \\(4^{3} &gt; 70\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped base and index, reading \\(4^{3}\\) as \\(3^{4} = 81\\), which is more than \\(70\\).",
        "remediation": "But \\(4^{3} = 64\\), which is less than \\(70\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w2-B",
        "description": "Chose \\(3^{4} &lt; 80\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(3 × 4 = 12\\) for \\(3^{4}\\) and found \\(12 &lt; 80\\).",
        "remediation": "But \\(3^{4} = 81\\), which is not below \\(80\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w2-C",
        "description": "Chose \\(6^{2} &gt; 40\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(6^{2}\\) as the numeral \\(62\\) and found \\(62 &gt; 40\\).",
        "remediation": "But \\(6^{2} = 36\\), which is less than \\(40\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which shows every factor pair of \\(48\\)?",
    "options": [
      {
        "text": "\\(1 × 48\\), \\(2 × 24\\), \\(3 × 16\\), \\(4 × 12\\), \\(6 × 8\\)",
        "correct": true,
        "feedback": "Correct. Testing \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(6\\) in turn gives the pairs \\(1 × 48\\), \\(2 × 24\\), \\(3 × 16\\), \\(4 × 12\\) and \\(6 × 8\\), each product being \\(48\\)."
      },
      {
        "text": "\\(1 × 48\\), \\(2 × 24\\), \\(4 × 12\\), \\(6 × 8\\)",
        "correct": false,
        "feedback": "Chose \\(1 × 48\\), \\(2 × 24\\), \\(4 × 12\\), \\(6 × 8\\). Tried \\(1\\), \\(2\\), \\(4\\) and \\(6\\) as divisors and jumped over \\(3\\); \\(3 × 16 = 48\\), so \\(3 × 16\\) is a pair too.",
        "misconceptionId": "G6-PAIRS:w3-B"
      },
      {
        "text": "\\(2 × 24\\), \\(3 × 16\\), \\(4 × 12\\), \\(6 × 8\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 24\\), \\(3 × 16\\), \\(4 × 12\\), \\(6 × 8\\). Left out the pair with \\(1\\); \\(1 × 48 = 48\\), so \\(1 × 48\\) is a pair as well.",
        "misconceptionId": "G6-PAIRS:w3-C"
      },
      {
        "text": "\\(1 × 48\\), \\(2 × 24\\), \\(3 × 16\\), \\(4 × 12\\), \\(6 × 8\\), \\(8 × 6\\)",
        "correct": false,
        "feedback": "Chose \\(1 × 48\\), \\(2 × 24\\), \\(3 × 16\\), \\(4 × 12\\), \\(6 × 8\\), \\(8 × 6\\). Wrote \\(6 × 8\\) a second time as \\(8 × 6\\); but \\(8 × 6\\) is the same pair, so \\(48\\) has five pairs, not six.",
        "misconceptionId": "G6-PAIRS:w3-D"
      }
    ],
    "retryHint": "Divide \\(48\\) by \\(1\\), \\(2\\), \\(3\\) and so on in order, and stop when the partner is smaller than the divisor.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRS:w3-B",
        "description": "Chose \\(1 × 48\\), \\(2 × 24\\), \\(4 × 12\\), \\(6 × 8\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Tried \\(1\\), \\(2\\), \\(4\\) and \\(6\\) as divisors and jumped over \\(3\\); \\(3 × 16 = 48\\), so \\(3 × 16\\) is a pair too.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-PAIRS:w3-C",
        "description": "Chose \\(2 × 24\\), \\(3 × 16\\), \\(4 × 12\\), \\(6 × 8\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Left out the pair with \\(1\\); \\(1 × 48 = 48\\), so \\(1 × 48\\) is a pair as well.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-PAIRS:w3-D",
        "description": "Chose \\(1 × 48\\), \\(2 × 24\\), \\(3 × 16\\), \\(4 × 12\\), \\(6 × 8\\), \\(8 × 6\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Wrote \\(6 × 8\\) a second time as \\(8 × 6\\); but \\(8 × 6\\) is the same pair, so \\(48\\) has five pairs, not six.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "What is the sum of \\(\\sqrt{49}\\) and \\(\\sqrt{81}\\)?",
    "options": [
      {
        "text": "sum = \\(130\\)",
        "correct": false,
        "feedback": "Chose sum = \\(130\\). Added \\(49 + 81 = 130\\) without taking either root; \\(\\sqrt{49} = 7\\) and \\(\\sqrt{81} = 9\\) give \\(7 + 9 = 16\\).",
        "misconceptionId": "G6-ROOT:w4-A"
      },
      {
        "text": "sum = \\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{49} = 7\\) and \\(\\sqrt{81} = 9\\), and \\(7 + 9 = 16\\)."
      },
      {
        "text": "sum = \\(63\\)",
        "correct": false,
        "feedback": "Chose sum = \\(63\\). Multiplied the roots, \\(7 × 9 = 63\\), instead of adding them; \\(7 + 9 = 16\\).",
        "misconceptionId": "G6-ROOT:w4-C"
      },
      {
        "text": "sum = \\(8\\)",
        "correct": false,
        "feedback": "Chose sum = \\(8\\). Halved the total, \\(16 ÷ 2 = 8\\), treating the sum as an average; \\(7 + 9 = 16\\).",
        "misconceptionId": "G6-OTHER:w4-D"
      }
    ],
    "retryHint": "Find each root on its own first, then combine the two answers.",
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:w4-A",
        "description": "Chose sum = \\(130\\)",
        "rootCause": "Square and Cube Roots Confused — Added \\(49 + 81 = 130\\) without taking either root; \\(\\sqrt{49} = 7\\) and \\(\\sqrt{81} = 9\\) give \\(7 + 9 = 16\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:w4-C",
        "description": "Chose sum = \\(63\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied the roots, \\(7 × 9 = 63\\), instead of adding them; \\(7 + 9 = 16\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-OTHER:w4-D",
        "description": "Chose sum = \\(8\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Halved the total, \\(16 ÷ 2 = 8\\), treating the sum as an average; \\(7 + 9 = 16\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Which of \\(2\\); \\(3\\); \\(6\\); \\(9\\) are common factors of \\(18\\) and \\(30\\)?",
    "options": [
      {
        "text": "\\(2\\), \\(3\\), \\(6\\), \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(3\\), \\(6\\), \\(9\\). Tested each number against \\(18\\) only; \\(9 × 2 = 18\\), but \\(9 × 3 = 27\\) and \\(9 × 4 = 36\\) so \\(9\\) does not divide \\(30\\).",
        "misconceptionId": "G6-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(3\\), \\(6\\), \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), \\(6\\), \\(9\\). Dropped \\(2\\) after thinking it does not divide \\(30\\), but \\(2 × 15 = 30\\) and \\(2 × 9 = 18\\), so \\(2\\) is common.",
        "misconceptionId": "G6-OTHER:w5-B"
      },
      {
        "text": "\\(2\\), \\(3\\), \\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\), \\(3\\) and \\(6\\) divide both: \\(2 × 9 = 18\\) and \\(2 × 15 = 30\\), \\(3 × 6 = 18\\) and \\(3 × 10 = 30\\), \\(6 × 3 = 18\\) and \\(6 × 5 = 30\\); \\(9\\) does not divide \\(30\\)."
      },
      {
        "text": "\\(2\\), \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(6\\). Kept the even numbers only, missing \\(3\\), which divides both: \\(3 × 6 = 18\\) and \\(3 × 10 = 30\\).",
        "misconceptionId": "G6-PARITY:w5-D"
      }
    ],
    "retryHint": "Divide \\(18\\) and then \\(30\\) by each number in turn; keep a number only if both divisions are exact.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w5-A",
        "description": "Chose \\(2\\), \\(3\\), \\(6\\), \\(9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested each number against \\(18\\) only; \\(9 × 2 = 18\\), but \\(9 × 3 = 27\\) and \\(9 × 4 = 36\\) so \\(9\\) does not divide \\(30\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:w5-B",
        "description": "Chose \\(3\\), \\(6\\), \\(9\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Dropped \\(2\\) after thinking it does not divide \\(30\\), but \\(2 × 15 = 30\\) and \\(2 × 9 = 18\\), so \\(2\\) is common.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PARITY:w5-D",
        "description": "Chose \\(2\\), \\(6\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Kept the even numbers only, missing \\(3\\), which divides both: \\(3 × 6 = 18\\) and \\(3 × 10 = 30\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Which number below \\(130\\) with exactly three factors is missing from \\(4\\); \\(9\\); \\(25\\); \\(49\\)?",
    "options": [
      {
        "text": "\\(n = 100\\)",
        "correct": false,
        "feedback": "Chose \\(n = 100\\). Saw that \\(100 = 10 × 10\\) is a square and assumed squares have three factors, but \\(100\\) has nine factors.",
        "misconceptionId": "G6-ROOT:w6-A"
      },
      {
        "text": "\\(n = 125\\)",
        "correct": false,
        "feedback": "Chose \\(n = 125\\). Read three as an index and used \\(5^{3} = 125\\), but \\(125\\) has four factors: \\(1\\), \\(5\\), \\(25\\) and \\(125\\).",
        "misconceptionId": "G6-INDEX:w6-B"
      },
      {
        "text": "\\(n = 81\\)",
        "correct": false,
        "feedback": "Chose \\(n = 81\\). Used \\(9 × 9 = 81\\) as the next square, but \\(9\\) is not prime, so \\(81\\) has five factors: \\(1\\), \\(3\\), \\(9\\), \\(27\\) and \\(81\\).",
        "misconceptionId": "G6-PRIME:w6-C"
      },
      {
        "text": "\\(n = 121\\)",
        "correct": true,
        "feedback": "Correct. \\(121 = 11 × 11\\), so its only factors are \\(1\\), \\(11\\) and \\(121\\)."
      }
    ],
    "retryHint": "Write the factor pairs of each number and count how many factors there are.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:w6-A",
        "description": "Chose \\(n = 100\\)",
        "rootCause": "Square and Cube Roots Confused — Saw that \\(100 = 10 × 10\\) is a square and assumed squares have three factors, but \\(100\\) has nine factors.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-INDEX:w6-B",
        "description": "Chose \\(n = 125\\)",
        "rootCause": "Power Worked as Base Times Index — Read three as an index and used \\(5^{3} = 125\\), but \\(125\\) has four factors: \\(1\\), \\(5\\), \\(25\\) and \\(125\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G6-PRIME:w6-C",
        "description": "Chose \\(n = 81\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Used \\(9 × 9 = 81\\) as the next square, but \\(9\\) is not prime, so \\(81\\) has five factors: \\(1\\), \\(3\\), \\(9\\), \\(27\\) and \\(81\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "\\(22 = 2 × 11\\) and \\(33 = 3 × 11\\). Which gives their LCM?",
    "options": [
      {
        "text": "\\(2 × 3 × 11\\)",
        "correct": true,
        "feedback": "Correct. Every prime appears once: \\(2\\), \\(3\\) and \\(11\\), so the LCM is \\(2 × 3 × 11 = 66\\)."
      },
      {
        "text": "\\(2 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3\\). Kept only the primes the numbers do not share, \\(2\\) and \\(3\\), and dropped the shared \\(11\\).",
        "misconceptionId": "G6-PRIME:w7-B"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Kept only the shared prime \\(11\\), which gives the HCF, not the LCM.",
        "misconceptionId": "G6-HCFLCM:w7-C"
      },
      {
        "text": "\\(2 × 3 × 11 × 11\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3 × 11 × 11\\). Multiplied the two factorisations in full, \\(2 × 11 × 3 × 11\\), counting \\(11\\) twice though both numbers share it.",
        "misconceptionId": "G6-DOUBLE:w7-D"
      }
    ],
    "retryHint": "Write down every prime that appears in either number, using each shared prime only once.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:w7-B",
        "description": "Chose \\(2 × 3\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Kept only the primes the numbers do not share, \\(2\\) and \\(3\\), and dropped the shared \\(11\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-HCFLCM:w7-C",
        "description": "Chose \\(11\\)",
        "rootCause": "HCF and LCM Confused — Kept only the shared prime \\(11\\), which gives the HCF, not the LCM.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-DOUBLE:w7-D",
        "description": "Chose \\(2 × 3 × 11 × 11\\)",
        "rootCause": "Number Counted Twice or Left Out — Multiplied the two factorisations in full, \\(2 × 11 × 3 × 11\\), counting \\(11\\) twice though both numbers share it.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Use prime factors to find the HCF of \\(36\\) and \\(90\\).",
    "options": [
      {
        "text": "HCF = \\(180\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(180\\). Took every prime at its highest index, \\(2^{2} × 3^{2} × 5 = 180\\), which is the LCM, not the HCF.",
        "misconceptionId": "G6-HCFLCM:w8-A"
      },
      {
        "text": "HCF = \\(18\\)",
        "correct": true,
        "feedback": "Correct. \\(36 = 2^{2} × 3^{2}\\) and \\(90 = 2 × 3^{2} × 5\\), so the lowest indices give \\(2 × 3^{2} = 18\\)."
      },
      {
        "text": "HCF = \\(36\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(36\\). Took the higher index of each common prime, \\(2^{2} × 3^{2} = 36\\), instead of the lower.",
        "misconceptionId": "G6-PRIME:w8-C"
      },
      {
        "text": "HCF = \\(6\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(6\\). Multiplied the common primes \\(2 × 3 = 6\\) once each and ignored the index \\(2\\) on the \\(3\\).",
        "misconceptionId": "G6-PRIME:w8-D"
      }
    ],
    "retryHint": "Write each number as a product of primes, then compare the indices of the primes they share.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:w8-A",
        "description": "Chose HCF = \\(180\\)",
        "rootCause": "HCF and LCM Confused — Took every prime at its highest index, \\(2^{2} × 3^{2} × 5 = 180\\), which is the LCM, not the HCF.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-PRIME:w8-C",
        "description": "Chose HCF = \\(36\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Took the higher index of each common prime, \\(2^{2} × 3^{2} = 36\\), instead of the lower.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:w8-D",
        "description": "Chose HCF = \\(6\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied the common primes \\(2 × 3 = 6\\) once each and ignored the index \\(2\\) on the \\(3\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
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
    "question": "Smallest number to add to \\(842\\) so \\(4\\) and \\(9\\) both divide it?",
    "options": [
      {
        "text": "Add \\(14\\)",
        "correct": false,
        "feedback": "Chose Add \\(14\\). Added the digit sum itself to \\(842\\), so \\(842 + 14 = 856\\), whose digit sum is \\(19\\), not a multiple of \\(9\\).",
        "misconceptionId": "G6-DIVRULE:d1-A"
      },
      {
        "text": "Add \\(22\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) and \\(9\\) both dividing means \\(36\\) divides it, and \\(842 = 36 × 23 + 14\\), so \\(36 − 14 = 22\\) more reaches the next multiple: \\(842 + 22 = 864 = 36 × 24\\)."
      },
      {
        "text": "Add \\(4\\)",
        "correct": false,
        "feedback": "Chose Add \\(4\\). Fixed only the test for \\(9\\): \\(842 + 4 = 846\\) has digit sum \\(18\\), but \\(46\\) is not divisible by \\(4\\).",
        "misconceptionId": "G6-DIVRULE:d1-C"
      },
      {
        "text": "Add \\(2\\)",
        "correct": false,
        "feedback": "Chose Add \\(2\\). Fixed only the test for \\(4\\): \\(842 + 2 = 844\\) ends in \\(44\\), which \\(4\\) divides, but its digit sum \\(16\\) is not a multiple of \\(9\\).",
        "misconceptionId": "G6-DIVRULE:d1-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d1-A",
        "description": "Chose Add \\(14\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digit sum itself to \\(842\\), so \\(842 + 14 = 856\\), whose digit sum is \\(19\\), not a multiple of \\(9\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-DIVRULE:d1-C",
        "description": "Chose Add \\(4\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Fixed only the test for \\(9\\): \\(842 + 4 = 846\\) has digit sum \\(18\\), but \\(46\\) is not divisible by \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-DIVRULE:d1-D",
        "description": "Chose Add \\(2\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Fixed only the test for \\(4\\): \\(842 + 2 = 844\\) ends in \\(44\\), which \\(4\\) divides, but its digit sum \\(16\\) is not a multiple of \\(9\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Work out \\((5 + 2)^{2} − 2 × 3^{2}\\).",
    "options": [
      {
        "text": "\\((5 + 2)^{2} − 2 × 3^{2} = 31\\)",
        "correct": true,
        "feedback": "Correct. \\((5 + 2)^{2} = 49\\) and \\(3^{2} = 9\\), so \\(49 − 2 × 9 = 49 − 18 = 31\\)."
      },
      {
        "text": "\\((5 + 2)^{2} − 2 × 3^{2} = 423\\)",
        "correct": false,
        "feedback": "Chose \\((5 + 2)^{2} − 2 × 3^{2} = 423\\). Subtracted before multiplying, \\(49 − 2 = 47\\), then multiplied by \\(3^{2} = 9\\) to get \\(423\\). Multiplication comes before subtraction: \\(2 × 9 = 18\\), then \\(49 − 18 = 31\\).",
        "misconceptionId": "G6-OPORDER:d2-B"
      },
      {
        "text": "\\((5 + 2)^{2} − 2 × 3^{2} = 11\\)",
        "correct": false,
        "feedback": "Chose \\((5 + 2)^{2} − 2 × 3^{2} = 11\\). Squared the \\(5\\) and the \\(2\\) separately, \\(5^{2} + 2^{2} = 29\\), instead of squaring the bracket's total \\(7\\). Then \\(29 − 18 = 11\\); the bracket gives \\(7^{2} = 49\\) and \\(49 − 18 = 31\\).",
        "misconceptionId": "G6-ROOT:d2-C"
      },
      {
        "text": "\\((5 + 2)^{2} − 2 × 3^{2} = 37\\)",
        "correct": false,
        "feedback": "Chose \\((5 + 2)^{2} − 2 × 3^{2} = 37\\). Read \\(3^{2}\\) as \\(3 × 2 = 6\\), so \\(2 × 6 = 12\\) and \\(49 − 12 = 37\\). \\(3^{2}\\) means \\(3 × 3 = 9\\), so \\(2 × 9 = 18\\).",
        "misconceptionId": "G6-OTHER:d2-D"
      }
    ],
    "backward": "The laws of arithmetic, from Stage 6, extended here beyond the order of operations with brackets, to indices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPORDER:d2-B",
        "description": "Chose \\((5 + 2)^{2} − 2 × 3^{2} = 423\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Subtracted before multiplying, \\(49 − 2 = 47\\), then multiplied by \\(3^{2} = 9\\) to get \\(423\\).",
        "remediation": "Multiplication comes before subtraction: \\(2 × 9 = 18\\), then \\(49 − 18 = 31\\)."
      },
      {
        "misconceptionId": "G6-ROOT:d2-C",
        "description": "Chose \\((5 + 2)^{2} − 2 × 3^{2} = 11\\)",
        "rootCause": "Square and Cube Roots Confused — Squared the \\(5\\) and the \\(2\\) separately, \\(5^{2} + 2^{2} = 29\\), instead of squaring the bracket's total \\(7\\).",
        "remediation": "Then \\(29 − 18 = 11\\); the bracket gives \\(7^{2} = 49\\) and \\(49 − 18 = 31\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d2-D",
        "description": "Chose \\((5 + 2)^{2} − 2 × 3^{2} = 37\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(3^{2}\\) as \\(3 × 2 = 6\\), so \\(2 × 6 = 12\\) and \\(49 − 12 = 37\\).",
        "remediation": "\\(3^{2}\\) means \\(3 × 3 = 9\\), so \\(2 × 9 = 18\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "\\(252\\) = ☐. Which index form of primes fills ☐?",
    "options": [
      {
        "text": "\\(2 × 3 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3 × 7\\). Wrote each prime once and ignored the repeats; \\(2 × 3 × 7 = 42\\), not \\(252\\).",
        "misconceptionId": "G6-PRIME:d3-A"
      },
      {
        "text": "\\(2^{2} × 3 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(2^{2} × 3 × 7\\). Divided out the \\(3\\) only once; \\(2^{2} × 3 × 7 = 84\\), not \\(252\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(4 × 3^{2} × 7\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 3^{2} × 7\\). Left the \\(4\\) unsplit; \\(4 × 3^{2} × 7 = 252\\), but \\(4\\) is not prime and equals \\(2^{2}\\).",
        "misconceptionId": "G6-PRIME:d3-C"
      },
      {
        "text": "\\(2^{2} × 3^{2} × 7\\)",
        "correct": true,
        "feedback": "Correct. \\(252 = 2 × 126 = 2 × 2 × 63 = 2 × 2 × 3 × 21 = 2 × 2 × 3 × 3 × 7\\), so \\(2^{2} × 3^{2} × 7\\); check \\(4 × 9 × 7 = 252\\)."
      }
    ],
    "backward": "Prime numbers to \\(100\\), from Stage 6, extended here beyond recognising primes to writing a number as a product of primes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:d3-A",
        "description": "Chose \\(2 × 3 × 7\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Wrote each prime once and ignored the repeats; \\(2 × 3 × 7 = 42\\), not \\(252\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-B",
        "description": "Chose \\(2^{2} × 3 × 7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided out the \\(3\\) only once; \\(2^{2} × 3 × 7 = 84\\), not \\(252\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-PRIME:d3-C",
        "description": "Chose \\(4 × 3^{2} × 7\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Left the \\(4\\) unsplit; \\(4 × 3^{2} × 7 = 252\\), but \\(4\\) is not prime and equals \\(2^{2}\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "Which is larger, \\(\\sqrt{144} − \\sqrt[3]{27}\\) or \\(\\sqrt[3]{125} + 3\\), and by how much?",
    "options": [
      {
        "text": "\\(\\sqrt[3]{125} + 3\\), by \\(19\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{125} + 3\\), by \\(19\\). Divided \\(125\\) by \\(5 = 25\\) for \\(\\sqrt[3]{125}\\), making the right side \\(25 + 3 = 28\\) against \\(9\\); but \\(\\sqrt[3]{125} = 5\\) and the right side is \\(8\\).",
        "misconceptionId": "G6-OTHER:d4-A"
      },
      {
        "text": "\\(\\sqrt[3]{125} + 3\\), by \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{125} + 3\\), by \\(5\\). Divided \\(27\\) by \\(3 = 9\\) as if \\(\\sqrt[3]{27}\\) were a third, making the left side \\(12 − 9 = 3\\) against \\(8\\); but \\(\\sqrt[3]{27} = 3\\) and the left side is \\(9\\).",
        "misconceptionId": "G6-OTHER:d4-B"
      },
      {
        "text": "\\(\\sqrt{144} − \\sqrt[3]{27}\\), by \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{144} = 12\\) and \\(\\sqrt[3]{27} = 3\\) give \\(12 − 3 = 9\\); \\(\\sqrt[3]{125} = 5\\) gives \\(5 + 3 = 8\\); and \\(9 − 8 = 1\\)."
      },
      {
        "text": "\\(\\sqrt{144} − \\sqrt[3]{27}\\), by \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{144} − \\sqrt[3]{27}\\), by \\(7\\). Added \\(\\sqrt[3]{27}\\) instead of subtracting it, \\(12 + 3 = 15\\), and found \\(15 − 8 = 7\\); the left side is \\(12 − 3 = 9\\).",
        "misconceptionId": "G6-OPSWAP:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d4-A",
        "description": "Chose \\(\\sqrt[3]{125} + 3\\), by \\(19\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided \\(125\\) by \\(5 = 25\\) for \\(\\sqrt[3]{125}\\), making the right side \\(25 + 3 = 28\\) against \\(9\\); but \\(\\sqrt[3]{125} = 5\\) and the right side is \\(8\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:d4-B",
        "description": "Chose \\(\\sqrt[3]{125} + 3\\), by \\(5\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided \\(27\\) by \\(3 = 9\\) as if \\(\\sqrt[3]{27}\\) were a third, making the left side \\(12 − 9 = 3\\) against \\(8\\); but \\(\\sqrt[3]{27} = 3\\) and the left side is \\(9\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OPSWAP:d4-D",
        "description": "Chose \\(\\sqrt{144} − \\sqrt[3]{27}\\), by \\(7\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(\\sqrt[3]{27}\\) instead of subtracting it, \\(12 + 3 = 15\\), and found \\(15 − 8 = 7\\); the left side is \\(12 − 3 = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Two numbers have HCF \\(6\\) and LCM \\(90\\). One is \\(18\\). Find their sum.",
    "options": [
      {
        "text": "Sum = \\(23\\)",
        "correct": false,
        "feedback": "Chose Sum = \\(23\\). Divided \\(90 ÷ 18 = 5\\) for the other number (LCM ÷ the known number), then added \\(18 + 5 = 23\\).",
        "misconceptionId": "G6-HCFLCM:d5-A"
      },
      {
        "text": "Sum = \\(558\\)",
        "correct": false,
        "feedback": "Chose Sum = \\(558\\). Multiplied \\(6 × 90 = 540\\) but never divided by \\(18\\), so took \\(540\\) as the other number: \\(18 + 540 = 558\\).",
        "misconceptionId": "G6-OTHER:d5-B"
      },
      {
        "text": "Sum = \\(48\\)",
        "correct": true,
        "feedback": "Correct. HCF × LCM = \\(6 × 90 = 540 = 18\\) × other, so other = \\(540 ÷ 18 = 30\\) and the sum is \\(18 + 30 = 48\\)."
      },
      {
        "text": "Sum = \\(42\\)",
        "correct": false,
        "feedback": "Chose Sum = \\(42\\). Took the other number as \\(18 + 6 = 24\\), adding the HCF to \\(18\\), then added \\(18 + 24 = 42\\).",
        "misconceptionId": "G6-HCFLCM:d5-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d5-A",
        "description": "Chose Sum = \\(23\\)",
        "rootCause": "HCF and LCM Confused — Divided \\(90 ÷ 18 = 5\\) for the other number (LCM ÷ the known number), then added \\(18 + 5 = 23\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-OTHER:d5-B",
        "description": "Chose Sum = \\(558\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(6 × 90 = 540\\) but never divided by \\(18\\), so took \\(540\\) as the other number: \\(18 + 540 = 558\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-HCFLCM:d5-D",
        "description": "Chose Sum = \\(42\\)",
        "rootCause": "HCF and LCM Confused — Took the other number as \\(18 + 6 = 24\\), adding the HCF to \\(18\\), then added \\(18 + 24 = 42\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Which list is every multiple of \\(3\\) below \\(40\\) with exactly four factors?",
    "options": [
      {
        "text": "\\(6\\), \\(15\\), \\(21\\), \\(27\\), \\(33\\), \\(39\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\), \\(15\\), \\(21\\), \\(27\\), \\(33\\) and \\(39\\) each have four factors, such as \\(27\\) with \\(1\\), \\(3\\), \\(9\\) and \\(27\\), while \\(9\\), \\(12\\), \\(18\\), \\(24\\), \\(30\\) and \\(36\\) have three, six, six, eight, eight and nine."
      },
      {
        "text": "\\(12\\), \\(24\\), \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(12\\), \\(24\\), \\(36\\). Read exactly four factors as also a multiple of \\(4\\) and kept the multiples of \\(3\\) that are multiples of \\(4\\), but \\(12\\) has six factors.",
        "misconceptionId": "G6-MULTIPLES:d6-B"
      },
      {
        "text": "\\(6\\), \\(15\\), \\(21\\), \\(33\\), \\(39\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), \\(15\\), \\(21\\), \\(33\\), \\(39\\). Listed the factors of \\(27\\) as \\(1\\), \\(3\\) and \\(27\\), missing \\(9\\), so counted three and dropped it, but \\(27\\) has four factors.",
        "misconceptionId": "G6-FACTORS:d6-C"
      },
      {
        "text": "\\(6\\), \\(9\\), \\(15\\), \\(21\\), \\(27\\), \\(33\\), \\(39\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), \\(9\\), \\(15\\), \\(21\\), \\(27\\), \\(33\\), \\(39\\). Counted the factors of \\(9\\) as \\(1\\), \\(3\\), \\(3\\) and \\(9\\), writing \\(3\\) twice, so counted four, but \\(9\\) has three.",
        "misconceptionId": "G6-FACTORS:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:d6-B",
        "description": "Chose \\(12\\), \\(24\\), \\(36\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Read exactly four factors as also a multiple of \\(4\\) and kept the multiples of \\(3\\) that are multiples of \\(4\\), but \\(12\\) has six factors.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-FACTORS:d6-C",
        "description": "Chose \\(6\\), \\(15\\), \\(21\\), \\(33\\), \\(39\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed the factors of \\(27\\) as \\(1\\), \\(3\\) and \\(27\\), missing \\(9\\), so counted three and dropped it, but \\(27\\) has four factors.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:d6-D",
        "description": "Chose \\(6\\), \\(9\\), \\(15\\), \\(21\\), \\(27\\), \\(33\\), \\(39\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Counted the factors of \\(9\\) as \\(1\\), \\(3\\), \\(3\\) and \\(9\\), writing \\(3\\) twice, so counted four, but \\(9\\) has three.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Pupil: \"divisible by \\(4\\) means divisible by \\(8\\).\" True or false?",
    "options": [
      {
        "text": "True: \\(8 = 4 × 2\\), so multiples of \\(4\\) are multiples of \\(8\\)",
        "correct": false,
        "feedback": "Chose True: \\(8 = 4 × 2\\), so multiples of \\(4\\) are multiples of \\(8\\). Multiplied \\(4\\) by \\(2\\) and assumed the link runs from \\(4\\) up to \\(8\\), but \\(12 = 4 × 3\\) and \\(12 ÷ 8\\) leaves remainder \\(4\\).",
        "misconceptionId": "G6-REMAINDER:d7-A"
      },
      {
        "text": "False: divisible by \\(8\\) means divisible by \\(4\\), not the reverse",
        "correct": true,
        "feedback": "Correct. \\(12 ÷ 4 = 3\\) but \\(12 ÷ 8\\) leaves remainder \\(4\\), so the claim is false; the link runs the other way, since \\(8 = 4 × 2\\)."
      },
      {
        "text": "False: it needs divisibility by \\(16\\)",
        "correct": false,
        "feedback": "Chose False: it needs divisibility by \\(16\\). Doubled the divisor again as the correction, but \\(8\\) does not need \\(16\\): \\(24 ÷ 8 = 3\\) while \\(24 ÷ 16\\) leaves remainder \\(8\\).",
        "misconceptionId": "G6-REMAINDER:d7-C"
      },
      {
        "text": "True: both \\(4\\) and \\(8\\) are even",
        "correct": false,
        "feedback": "Chose True: both \\(4\\) and \\(8\\) are even. Compared the parity of \\(4\\) and \\(8\\), but even only tests for \\(2\\): \\(12\\) is even and \\(4\\) divides it, yet \\(8\\) does not.",
        "misconceptionId": "G6-DIVRULE:d7-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REMAINDER:d7-A",
        "description": "Chose True: \\(8 = 4 × 2\\), so multiples of \\(4\\) are multiples of \\(8\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Multiplied \\(4\\) by \\(2\\) and assumed the link runs from \\(4\\) up to \\(8\\), but \\(12 = 4 × 3\\) and \\(12 ÷ 8\\) leaves remainder \\(4\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G6-REMAINDER:d7-C",
        "description": "Chose False: it needs divisibility by \\(16\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Doubled the divisor again as the correction, but \\(8\\) does not need \\(16\\): \\(24 ÷ 8 = 3\\) while \\(24 ÷ 16\\) leaves remainder \\(8\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G6-DIVRULE:d7-D",
        "description": "Chose True: both \\(4\\) and \\(8\\) are even",
        "rootCause": "Divisibility Test Chosen Wrongly — Compared the parity of \\(4\\) and \\(8\\), but even only tests for \\(2\\): \\(12\\) is even and \\(4\\) divides it, yet \\(8\\) does not.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Which step is the first wrong one? Working for \\(3 × (6 − 2)^{2} − 2^{3}\\): Step 1: \\(6 − 2 = 4\\), so \\(3 × 4^{2} − 2^{3}\\) Step 2: \\(2^{3} = 8\\), so \\(3 × 4^{2} − 8\\) Step 3: \\(3 × 4 = 12\\), so \\(12^{2} − 8\\) Step 4: \\(12^{2} = 144\\), so \\(144 − 8 = 136\\)",
    "options": [
      {
        "text": "Step 1: \\(6 − 2 = 4\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(6 − 2 = 4\\). Doubted the bracket step, believing powers must be done before brackets. Brackets come first, so \\(6 − 2 = 4\\) is right.",
        "misconceptionId": "G6-INDEX:d8-A"
      },
      {
        "text": "Step 4: \\(144 − 8 = 136\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(144 − 8 = 136\\). Blamed the last line because \\(136\\) looks too large. \\(144 − 8 = 136\\) is correct arithmetic; the error came earlier, in Step 3.",
        "misconceptionId": "G6-STEP:d8-B"
      },
      {
        "text": "Step 2: \\(2^{3} = 8\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(2^{3} = 8\\). Judged \\(2^{3} = 8\\) wrong because \\(2 × 3 = 6\\) seemed to be the value. \\(2^{3}\\) means \\(2 × 2 × 2 = 8\\), so this line is right.",
        "misconceptionId": "G6-STEP:d8-C"
      },
      {
        "text": "Step 3: \\(3 × 4 = 12\\)",
        "correct": true,
        "feedback": "Correct. Step 3 multiplies \\(3 × 4\\) before squaring, but the index belongs to the \\(4\\) alone: \\(3 × 4^{2} = 3 × 16 = 48\\), and \\(48 − 8 = 40\\)."
      }
    ],
    "backward": "The laws of arithmetic, from Stage 6, extended here beyond the order of operations with brackets, to indices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d8-A",
        "description": "Chose Step 1: \\(6 − 2 = 4\\)",
        "rootCause": "Power Worked as Base Times Index — Doubted the bracket step, believing powers must be done before brackets.",
        "remediation": "Brackets come first, so \\(6 − 2 = 4\\) is right."
      },
      {
        "misconceptionId": "G6-STEP:d8-B",
        "description": "Chose Step 4: \\(144 − 8 = 136\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line because \\(136\\) looks too large.",
        "remediation": "\\(144 − 8 = 136\\) is correct arithmetic; the error came earlier, in Step 3."
      },
      {
        "misconceptionId": "G6-STEP:d8-C",
        "description": "Chose Step 2: \\(2^{3} = 8\\)",
        "rootCause": "Error Location Misidentified — Judged \\(2^{3} = 8\\) wrong because \\(2 × 3 = 6\\) seemed to be the value.",
        "remediation": "\\(2^{3}\\) means \\(2 × 2 × 2 = 8\\), so this line is right."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Find the first wrong step in this factor tree for \\(540\\). Working: Step 1: \\(540 = 6 × 90\\) | Step 2: \\(6 = 2 × 3\\) and \\(90 = 9 × 10\\) | Step 3: \\(9\\) is prime and \\(10 = 2 × 5\\) | Step 4: \\(540 = 2 × 3 × 9 × 2 × 5\\)",
    "options": [
      {
        "text": "Step 1, splitting \\(540\\) as \\(6 × 90\\)",
        "correct": false,
        "feedback": "Chose Step 1, splitting \\(540\\) as \\(6 × 90\\). Multiplied \\(6 × 90\\) and got \\(450\\) instead of \\(540\\); \\(6 × 90 = 540\\), so Step 1 is right.",
        "misconceptionId": "G6-STEP:d9-A"
      },
      {
        "text": "Step 2, splitting \\(6\\) and \\(90\\)",
        "correct": false,
        "feedback": "Chose Step 2, splitting \\(6\\) and \\(90\\). Added \\(2 + 3 = 5\\) to check \\(6\\) and thought it did not match; but the split is a product, and \\(2 × 3 = 6\\) and \\(9 × 10 = 90\\).",
        "misconceptionId": "G6-SPLIT:d9-B"
      },
      {
        "text": "Step 4, the final line",
        "correct": false,
        "feedback": "Chose Step 4, the final line. Expected an index form on the last line and called it wrong; but \\(2 × 3 × 9 × 2 × 5 = 540\\) is a true product, and the first error came earlier.",
        "misconceptionId": "G6-STEP:d9-C"
      },
      {
        "text": "Step 3, splitting \\(9\\) and \\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(9 = 3 × 3\\), so calling \\(9\\) prime is the first mistake; Steps \\(1\\) and \\(2\\) are right because \\(6 × 90 = 540\\), \\(2 × 3 = 6\\) and \\(9 × 10 = 90\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEP:d9-A",
        "description": "Chose Step 1, splitting \\(540\\) as \\(6 × 90\\)",
        "rootCause": "Error Location Misidentified — Multiplied \\(6 × 90\\) and got \\(450\\) instead of \\(540\\); \\(6 × 90 = 540\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-SPLIT:d9-B",
        "description": "Chose Step 2, splitting \\(6\\) and \\(90\\)",
        "rootCause": "Partial Product Missed or Misplaced — Added \\(2 + 3 = 5\\) to check \\(6\\) and thought it did not match; but the split is a product, and \\(2 × 3 = 6\\) and \\(9 × 10 = 90\\).",
        "remediation": "Split the number by place, multiply every part, and add all the parts; the tens row ends in 0."
      },
      {
        "misconceptionId": "G6-STEP:d9-C",
        "description": "Chose Step 4, the final line",
        "rootCause": "Error Location Misidentified — Expected an index form on the last line and called it wrong; but \\(2 × 3 × 9 × 2 × 5 = 540\\) is a true product, and the first error came earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "\\(\\sqrt{6^{2} + 5^{2}}\\) lies between which two whole numbers?",
    "options": [
      {
        "text": "between \\(3\\) and \\(4\\)",
        "correct": false,
        "feedback": "Chose between \\(3\\) and \\(4\\). Added \\(6 + 5 = 11\\) without squaring and located \\(\\sqrt{11}\\), since \\(3 × 3 = 9\\) and \\(4 × 4 = 16\\); the number under the root is \\(36 + 25 = 61\\).",
        "misconceptionId": "G6-ROOT:d10-A"
      },
      {
        "text": "between \\(6\\) and \\(7\\)",
        "correct": false,
        "feedback": "Chose between \\(6\\) and \\(7\\). Squared only the \\(6\\), giving \\(36 + 5 = 41\\), and located \\(\\sqrt{41}\\) between \\(6 × 6 = 36\\) and \\(7 × 7 = 49\\); \\(6^{2} + 5^{2} = 61\\).",
        "misconceptionId": "G6-ROOT:d10-B"
      },
      {
        "text": "between \\(7\\) and \\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(6^{2} + 5^{2} = 36 + 25 = 61\\), and \\(7 × 7 = 49\\) is below \\(61\\) while \\(8 × 8 = 64\\) is above it."
      },
      {
        "text": "between \\(8\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose between \\(8\\) and \\(9\\). Took \\(8 × 8 = 64\\) as the square nearest to \\(61\\) and used the pair above it, but \\(61\\) is below \\(64\\); \\(7 × 7 = 49\\) is the square under it.",
        "misconceptionId": "G6-ROOT:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d10-A",
        "description": "Chose between \\(3\\) and \\(4\\)",
        "rootCause": "Square and Cube Roots Confused — Added \\(6 + 5 = 11\\) without squaring and located \\(\\sqrt{11}\\), since \\(3 × 3 = 9\\) and \\(4 × 4 = 16\\); the number under the root is \\(36 + 25 = 61\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d10-B",
        "description": "Chose between \\(6\\) and \\(7\\)",
        "rootCause": "Square and Cube Roots Confused — Squared only the \\(6\\), giving \\(36 + 5 = 41\\), and located \\(\\sqrt{41}\\) between \\(6 × 6 = 36\\) and \\(7 × 7 = 49\\); \\(6^{2} + 5^{2} = 61\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d10-D",
        "description": "Chose between \\(8\\) and \\(9\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(8 × 8 = 64\\) as the square nearest to \\(61\\) and used the pair above it, but \\(61\\) is below \\(64\\); \\(7 × 7 = 49\\) is the square under it.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "\\(1\\): largest equal groups of \\(24\\) and \\(36\\). \\(2\\): \\(24\\)- and \\(36\\)-day cycles coincide. Which?",
    "options": [
      {
        "text": "\\(1\\): HCF, \\(2\\): LCM",
        "correct": true,
        "feedback": "Correct. Group size must divide both \\(24\\) and \\(36\\), so \\(1\\) needs the HCF; cycles coincide at a multiple of both, so \\(2\\) needs the LCM."
      },
      {
        "text": "\\(1\\): LCM, \\(2\\): HCF",
        "correct": false,
        "feedback": "Chose \\(1\\): LCM, \\(2\\): HCF. Matched \"largest\" to the LCM and \"coincide\" to the HCF, swapping the two; groups need a divisor of both numbers and coinciding cycles need a multiple of both.",
        "misconceptionId": "G6-HCFLCM:d11-B"
      },
      {
        "text": "\\(1\\): HCF, \\(2\\): HCF",
        "correct": false,
        "feedback": "Chose \\(1\\): HCF, \\(2\\): HCF. Used the HCF for both, treating \"coincide\" as sharing a factor; cycles of \\(24\\) and \\(36\\) days meet at a multiple of both, such as \\(72\\).",
        "misconceptionId": "G6-HCFLCM:d11-C"
      },
      {
        "text": "\\(1\\): LCM, \\(2\\): LCM",
        "correct": false,
        "feedback": "Chose \\(1\\): LCM, \\(2\\): LCM. Used the LCM for both, treating \"equal groups\" as a multiple; a group size has to divide \\(24\\) and \\(36\\) exactly, and \\(72\\) does not.",
        "misconceptionId": "G6-HCFLCM:d11-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d11-B",
        "description": "Chose \\(1\\): LCM, \\(2\\): HCF",
        "rootCause": "HCF and LCM Confused — Matched \"largest\" to the LCM and \"coincide\" to the HCF, swapping the two; groups need a divisor of both numbers and coinciding cycles need a multiple of both.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d11-C",
        "description": "Chose \\(1\\): HCF, \\(2\\): HCF",
        "rootCause": "HCF and LCM Confused — Used the HCF for both, treating \"coincide\" as sharing a factor; cycles of \\(24\\) and \\(36\\) days meet at a multiple of both, such as \\(72\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d11-D",
        "description": "Chose \\(1\\): LCM, \\(2\\): LCM",
        "rootCause": "HCF and LCM Confused — Used the LCM for both, treating \"equal groups\" as a multiple; a group size has to divide \\(24\\) and \\(36\\) exactly, and \\(72\\) does not.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Two different prime factors means an even number of factors. Which number disproves this?",
    "options": [
      {
        "text": "\\(n = 30\\)",
        "correct": false,
        "feedback": "Chose \\(n = 30\\). Listed the factors \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\) and \\(30\\), which is eight, an even number, so \\(30\\) agrees with the claim.",
        "misconceptionId": "G6-COUNTEREX:d12-A"
      },
      {
        "text": "\\(n = 36\\)",
        "correct": true,
        "feedback": "Correct. \\(36 = 2^{2} × 3^{2}\\) has two different primes, but its factors \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(9\\), \\(12\\), \\(18\\) and \\(36\\) number nine, which is odd."
      },
      {
        "text": "\\(n = 16\\)",
        "correct": false,
        "feedback": "Chose \\(n = 16\\). Counted five factors, an odd number, but \\(16 = 2^{4}\\) has only one prime factor, so the claim does not cover it.",
        "misconceptionId": "G6-PRIME:d12-C"
      },
      {
        "text": "\\(n = 18\\)",
        "correct": false,
        "feedback": "Chose \\(n = 18\\). Left the factor \\(9\\) out of \\(1\\), \\(2\\), \\(3\\), \\(6\\) and \\(18\\), counting five, an odd number, but \\(18\\) has six factors, so it agrees with the claim.",
        "misconceptionId": "G6-COUNTEREX:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNTEREX:d12-A",
        "description": "Chose \\(n = 30\\)",
        "rootCause": "Claim Accepted Without Checking It — Listed the factors \\(1\\), \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(10\\), \\(15\\) and \\(30\\), which is eight, an even number, so \\(30\\) agrees with the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-PRIME:d12-C",
        "description": "Chose \\(n = 16\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted five factors, an odd number, but \\(16 = 2^{4}\\) has only one prime factor, so the claim does not cover it.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d12-D",
        "description": "Chose \\(n = 18\\)",
        "rootCause": "Claim Accepted Without Checking It — Left the factor \\(9\\) out of \\(1\\), \\(2\\), \\(3\\), \\(6\\) and \\(18\\), counting five, an odd number, but \\(18\\) has six factors, so it agrees with the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "\\(3\\)☐\\(6\\) is divisible by \\(36\\). Which digit is ☐?",
    "options": [
      {
        "text": "digit \\(3\\)",
        "correct": false,
        "feedback": "Chose digit \\(3\\). Used the test for \\(3\\) in place of the test for \\(9\\): \\(3 + 3 + 6 = 12\\) is a multiple of \\(3\\) but not of \\(9\\), so \\(336 ÷ 36\\) leaves remainder \\(12\\).",
        "misconceptionId": "G6-DIVTEST:d13-A"
      },
      {
        "text": "digit \\(0\\)",
        "correct": false,
        "feedback": "Chose digit \\(0\\). Fixed the test for \\(9\\), \\(3 + 0 + 6 = 9\\), but \\(06\\) is not divisible by \\(4\\): \\(306 ÷ 36\\) leaves remainder \\(18\\).",
        "misconceptionId": "G6-DIVTEST:d13-B"
      },
      {
        "text": "digit \\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(36 = 4 × 9\\), so both tests are needed: the last two digits ☐\\(6\\) divide by \\(4\\) only if ☐ is odd; the digit sum \\(9\\) + ☐ divides by \\(9\\) only if ☐ is \\(0\\) or \\(9\\); only \\(9\\) is odd, so \\(396 = 36 × 11\\)."
      },
      {
        "text": "digit \\(1\\)",
        "correct": false,
        "feedback": "Chose digit \\(1\\). Fixed the test for \\(4\\), since \\(16\\) is divisible by \\(4\\), but \\(3 + 1 + 6 = 10\\) is not divisible by \\(9\\): \\(316 ÷ 36\\) leaves remainder \\(28\\).",
        "misconceptionId": "G6-DIVTEST:d13-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVTEST:d13-A",
        "description": "Chose digit \\(3\\)",
        "rootCause": "Divisibility Test Misapplied — Used the test for \\(3\\) in place of the test for \\(9\\): \\(3 + 3 + 6 = 12\\) is a multiple of \\(3\\) but not of \\(9\\), so \\(336 ÷ 36\\) leaves remainder \\(12\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G6-DIVTEST:d13-B",
        "description": "Chose digit \\(0\\)",
        "rootCause": "Divisibility Test Misapplied — Fixed the test for \\(9\\), \\(3 + 0 + 6 = 9\\), but \\(06\\) is not divisible by \\(4\\): \\(306 ÷ 36\\) leaves remainder \\(18\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G6-DIVTEST:d13-D",
        "description": "Chose digit \\(1\\)",
        "rootCause": "Divisibility Test Misapplied — Fixed the test for \\(4\\), since \\(16\\) is divisible by \\(4\\), but \\(3 + 1 + 6 = 10\\) is not divisible by \\(9\\): \\(316 ÷ 36\\) leaves remainder \\(28\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "\\(3 × 2^{\\square} − 4 = 188\\). Which value of ☐ makes this true?",
    "options": [
      {
        "text": "☐ = \\(32\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(32\\). Halved \\(64\\) to get \\(32\\) and gave that as the index. An index of \\(32\\) is far too large; \\(2^{6} = 64\\).",
        "misconceptionId": "G6-INDEX:d14-A"
      },
      {
        "text": "☐ = \\(6\\)",
        "correct": true,
        "feedback": "Correct. Adding \\(4\\) gives \\(3 × 2^{\\square} = 192\\), dividing by \\(3\\) gives \\(2^{\\square} = 64\\), and \\(2^{6} = 64\\). (bw: extended here beyond Stage 6, which has no index notation)"
      },
      {
        "text": "☐ = \\(5\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(5\\). Counted the five doublings from \\(2\\) to \\(64\\), \\(2\\); \\(4\\); \\(8\\); \\(16\\); \\(32\\); \\(64\\), instead of the six 2s multiplied. \\(2^{6} = 64\\).",
        "misconceptionId": "G6-COUNT:d14-C"
      },
      {
        "text": "☐ = \\(7\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(7\\). Counted seven numbers in \\(1\\); \\(2\\); \\(4\\); \\(8\\); \\(16\\); \\(32\\); \\(64\\), including the \\(1\\). The index counts the 2s multiplied, which is six.",
        "misconceptionId": "G6-COUNT:d14-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d14-A",
        "description": "Chose ☐ = \\(32\\)",
        "rootCause": "Power Worked as Base Times Index — Halved \\(64\\) to get \\(32\\) and gave that as the index.",
        "remediation": "An index of \\(32\\) is far too large; \\(2^{6} = 64\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d14-C",
        "description": "Chose ☐ = \\(5\\)",
        "rootCause": "Counting Off-By-One — Counted the five doublings from \\(2\\) to \\(64\\), \\(2\\); \\(4\\); \\(8\\); \\(16\\); \\(32\\); \\(64\\), instead of the six 2s multiplied.",
        "remediation": "\\(2^{6} = 64\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d14-D",
        "description": "Chose ☐ = \\(7\\)",
        "rootCause": "Counting Off-By-One — Counted seven numbers in \\(1\\); \\(2\\); \\(4\\); \\(8\\); \\(16\\); \\(32\\); \\(64\\), including the \\(1\\).",
        "remediation": "The index counts the 2s multiplied, which is six."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "\\(a = 2^{3} × 5\\); \\(b = 3^{2} × 5\\). Find LCM − HCF of a and b.",
    "options": [
      {
        "text": "\\(355\\)",
        "correct": true,
        "feedback": "Correct. The HCF takes the shared prime at its lowest index, \\(5\\). The LCM takes every prime at its highest index, \\(2^{3} × 3^{2} × 5 = 360\\). Then \\(360 − 5 = 355\\)."
      },
      {
        "text": "\\(360\\)",
        "correct": false,
        "feedback": "Chose \\(360\\). Found the LCM, \\(2^{3} × 3^{2} × 5 = 8 × 9 × 5 = 360\\), but stopped before subtracting the HCF, \\(5\\).",
        "misconceptionId": "G6-HCFLCM:d15-B"
      },
      {
        "text": "\\(115\\)",
        "correct": false,
        "feedback": "Chose \\(115\\). Wrote \\(3^{2}\\) as \\(3\\) when building the LCM, so the LCM was \\(2^{3} × 3 × 5 = 120\\), and \\(120 − 5 = 115\\); the index \\(2\\) on the \\(3\\) must stay.",
        "misconceptionId": "G6-HCFLCM:d15-C"
      },
      {
        "text": "\\(365\\)",
        "correct": false,
        "feedback": "Chose \\(365\\). Found the LCM, \\(360\\), and the HCF, \\(5\\), but added instead of subtracting: \\(360 + 5 = 365\\).",
        "misconceptionId": "G6-HCFLCM:d15-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d15-B",
        "description": "Chose \\(360\\)",
        "rootCause": "HCF and LCM Confused — Found the LCM, \\(2^{3} × 3^{2} × 5 = 8 × 9 × 5 = 360\\), but stopped before subtracting the HCF, \\(5\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d15-C",
        "description": "Chose \\(115\\)",
        "rootCause": "HCF and LCM Confused — Wrote \\(3^{2}\\) as \\(3\\) when building the LCM, so the LCM was \\(2^{3} × 3 × 5 = 120\\), and \\(120 − 5 = 115\\); the index \\(2\\) on the \\(3\\) must stay.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d15-D",
        "description": "Chose \\(365\\)",
        "rootCause": "HCF and LCM Confused — Found the LCM, \\(360\\), and the HCF, \\(5\\), but added instead of subtracting: \\(360 + 5 = 365\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "\\(2 × \\sqrt{\\square} − 6 = 20\\). What is ☐?",
    "options": [
      {
        "text": "☐ = \\(49\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(49\\). Took away \\(6\\) instead of adding it back, \\(20 − 6 = 14\\), then halved to \\(7\\) and squared, \\(7 × 7 = 49\\); the first step is \\(20 + 6 = 26\\).",
        "misconceptionId": "G6-ROOT:d16-A"
      },
      {
        "text": "☐ = \\(26\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(26\\). Added \\(6\\) to \\(20\\), \\(20 + 6 = 26\\), and gave \\(26\\) as ☐ without halving or squaring; \\(26 ÷ 2 = 13\\) and \\(13 × 13 = 169\\).",
        "misconceptionId": "G6-INCOMPLETE:d16-B"
      },
      {
        "text": "☐ = \\(676\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(676\\). Added \\(6\\) to get \\(26\\) but never halved it, then squared it, \\(26 × 26 = 676\\); halving gives \\(13\\) and \\(13 × 13 = 169\\).",
        "misconceptionId": "G6-ROOT:d16-C"
      },
      {
        "text": "☐ = \\(169\\)",
        "correct": true,
        "feedback": "Correct. Undo the − \\(6\\) and the × \\(2\\) to get \\(\\sqrt{\\square} = 13\\), since \\(20 + 6 = 26\\) and \\(26 ÷ 2 = 13\\); then ☐ = \\(13 × 13 = 169\\). (bw: extended here beyond Stage 6, which has no squares, cubes or roots)"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d16-A",
        "description": "Chose ☐ = \\(49\\)",
        "rootCause": "Square and Cube Roots Confused — Took away \\(6\\) instead of adding it back, \\(20 − 6 = 14\\), then halved to \\(7\\) and squared, \\(7 × 7 = 49\\); the first step is \\(20 + 6 = 26\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d16-B",
        "description": "Chose ☐ = \\(26\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(6\\) to \\(20\\), \\(20 + 6 = 26\\), and gave \\(26\\) as ☐ without halving or squaring; \\(26 ÷ 2 = 13\\) and \\(13 × 13 = 169\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-ROOT:d16-C",
        "description": "Chose ☐ = \\(676\\)",
        "rootCause": "Square and Cube Roots Confused — Added \\(6\\) to get \\(26\\) but never halved it, then squared it, \\(26 × 26 = 676\\); halving gives \\(13\\) and \\(13 × 13 = 169\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Find the HCF of \\(2^{3} × 3 × 5\\) and \\(180\\).",
    "options": [
      {
        "text": "HCF = \\(60\\)",
        "correct": true,
        "feedback": "Correct. \\(180 = 2^{2} × 3^{2} × 5\\); the lower power of each shared prime is \\(2^{2}\\), \\(3\\) and \\(5\\), so the HCF is \\(4 × 3 × 5 = 60\\)."
      },
      {
        "text": "HCF = \\(120\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(120\\). Took the higher power of \\(2\\), \\(2^{3} = 8\\), instead of the lower power \\(2^{2}\\), although \\(180\\) has only two 2s: \\(180 = 2^{2} × 3^{2} × 5\\).",
        "misconceptionId": "G6-INDEX:d17-B"
      },
      {
        "text": "HCF = \\(360\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(360\\). Took the highest power of every prime, \\(2^{3} × 3^{2} × 5 = 8 × 9 × 5 = 360\\), which is the LCM, not the HCF.",
        "misconceptionId": "G6-HCFLCM:d17-C"
      },
      {
        "text": "HCF = \\(30\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(30\\). Counted each shared prime once, \\(2 × 3 × 5 = 30\\), ignoring that both numbers contain \\(2^{2}\\).",
        "misconceptionId": "G6-PRIME:d17-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d17-B",
        "description": "Chose HCF = \\(120\\)",
        "rootCause": "Power Worked as Base Times Index — Took the higher power of \\(2\\), \\(2^{3} = 8\\), instead of the lower power \\(2^{2}\\), although \\(180\\) has only two 2s: \\(180 = 2^{2} × 3^{2} × 5\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G6-HCFLCM:d17-C",
        "description": "Chose HCF = \\(360\\)",
        "rootCause": "HCF and LCM Confused — Took the highest power of every prime, \\(2^{3} × 3^{2} × 5 = 8 × 9 × 5 = 360\\), which is the LCM, not the HCF.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-PRIME:d17-D",
        "description": "Chose HCF = \\(30\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted each shared prime once, \\(2 × 3 × 5 = 30\\), ignoring that both numbers contain \\(2^{2}\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "HCF of \\(18\\) and \\(n\\) is \\(6\\); \\(8\\) divides \\(n\\). Which \\(n\\) works?",
    "options": [
      {
        "text": "\\(n = 72\\)",
        "correct": false,
        "feedback": "Chose \\(n = 72\\). Saw that \\(72 = 8 × 9\\) is a multiple of \\(8\\) and of \\(6\\), but \\(18\\) divides \\(72\\), so the HCF of \\(18\\) and \\(72\\) is \\(18\\), not \\(6\\).",
        "misconceptionId": "G6-HCFLCM:d18-A"
      },
      {
        "text": "\\(n = 16\\)",
        "correct": false,
        "feedback": "Chose \\(n = 16\\). Checked only that \\(8\\) divides \\(16\\), but the HCF of \\(18\\) and \\(16\\) is \\(2\\), not \\(6\\).",
        "misconceptionId": "G6-HCFLCM:d18-B"
      },
      {
        "text": "\\(n = 42\\)",
        "correct": false,
        "feedback": "Chose \\(n = 42\\). Checked only the HCF clue, since the HCF of \\(18\\) and \\(42\\) is \\(6\\), but \\(8\\) does not divide \\(42\\).",
        "misconceptionId": "G6-HCFLCM:d18-C"
      },
      {
        "text": "\\(n = 48\\)",
        "correct": true,
        "feedback": "Correct. \\(48 = 8 × 6\\), and the common factors of \\(18\\) and \\(48\\) are \\(1\\), \\(2\\), \\(3\\) and \\(6\\), so their HCF is \\(6\\). (fw: later in this grade the HCF is used to write a ratio in its simplest form.)"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d18-A",
        "description": "Chose \\(n = 72\\)",
        "rootCause": "HCF and LCM Confused — Saw that \\(72 = 8 × 9\\) is a multiple of \\(8\\) and of \\(6\\), but \\(18\\) divides \\(72\\), so the HCF of \\(18\\) and \\(72\\) is \\(18\\), not \\(6\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d18-B",
        "description": "Chose \\(n = 16\\)",
        "rootCause": "HCF and LCM Confused — Checked only that \\(8\\) divides \\(16\\), but the HCF of \\(18\\) and \\(16\\) is \\(2\\), not \\(6\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d18-C",
        "description": "Chose \\(n = 42\\)",
        "rootCause": "HCF and LCM Confused — Checked only the HCF clue, since the HCF of \\(18\\) and \\(42\\) is \\(6\\), but \\(8\\) does not divide \\(42\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "\\(n\\) is divisible by \\(4\\) and \\(9\\) but not by \\(8\\). Which is \\(n\\)?",
    "options": [
      {
        "text": "\\(n = 432\\)",
        "correct": false,
        "feedback": "Chose \\(n = 432\\). Tested \\(4\\) and \\(9\\) and passed both, but never tested \\(8\\): \\(432 ÷ 8 = 54\\) exactly, so it breaks the \"not by \\(8\\)\" condition.",
        "misconceptionId": "G6-OTHER:d19-A"
      },
      {
        "text": "\\(n = 324\\)",
        "correct": true,
        "feedback": "Correct. \\(24 ÷ 4 = 6\\) passes \\(4\\), \\(3 + 2 + 4 = 9\\) passes \\(9\\), and \\(324 ÷ 8 = 40\\) remainder \\(4\\) fails \\(8\\), so all three conditions hold."
      },
      {
        "text": "\\(n = 342\\)",
        "correct": false,
        "feedback": "Chose \\(n = 342\\). Read an even number as passing \\(4\\), but \\(42 ÷ 4\\) leaves remainder \\(2\\). Only \\(9\\) works here: \\(3 + 4 + 2 = 9\\).",
        "misconceptionId": "G6-PARITY:d19-C"
      },
      {
        "text": "\\(n = 444\\)",
        "correct": false,
        "feedback": "Chose \\(n = 444\\). Added the digits to \\(4 + 4 + 4 = 12\\) and counted that as passing \\(9\\), but \\(12 ÷ 9\\) leaves remainder \\(3\\). \\(444\\) passes \\(4\\) only.",
        "misconceptionId": "G6-DIVRULE:d19-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d19-A",
        "description": "Chose \\(n = 432\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Tested \\(4\\) and \\(9\\) and passed both, but never tested \\(8\\): \\(432 ÷ 8 = 54\\) exactly, so it breaks the \"not by \\(8\\)\" condition.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PARITY:d19-C",
        "description": "Chose \\(n = 342\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Read an even number as passing \\(4\\), but \\(42 ÷ 4\\) leaves remainder \\(2\\).",
        "remediation": "Only \\(9\\) works here: \\(3 + 4 + 2 = 9\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:d19-D",
        "description": "Chose \\(n = 444\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits to \\(4 + 4 + 4 = 12\\) and counted that as passing \\(9\\), but \\(12 ÷ 9\\) leaves remainder \\(3\\).",
        "remediation": "\\(444\\) passes \\(4\\) only."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Write \\(18 × 24\\) as a product of primes in index form.",
    "options": [
      {
        "text": "\\(2 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3\\). Took the smaller index of each prime, \\(1\\) for the 2s and \\(1\\) for the 3s, as if finding a common factor. For a product the indices are added: \\(2^{4} × 3^{3}\\).",
        "misconceptionId": "G6-HCFLCM:d20-A"
      },
      {
        "text": "\\(2^{4} × 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{4} × 3^{2}\\). Added the 2s correctly but left out the \\(3\\) in \\(24 = 2^{3} × 3\\). The 3s are \\(3^{2}\\) from \\(18\\) and \\(3\\) from \\(24\\), which add to \\(3^{3}\\).",
        "misconceptionId": "G6-INCOMPLETE:d20-B"
      },
      {
        "text": "\\(2^{4} × 3^{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(18 = 2 × 3^{2}\\) and \\(24 = 2^{3} × 3\\), so the 2s add \\(1 + 3 = 4\\) and the 3s add \\(2 + 1 = 3\\), giving \\(2^{4} × 3^{3}\\)."
      },
      {
        "text": "\\(2^{3} × 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 3^{2}\\). Took the larger index of each prime, \\(3\\) for the 2s and \\(2\\) for the 3s, as if finding a common multiple. For a product the indices are added: \\(2^{4} × 3^{3}\\).",
        "misconceptionId": "G6-HCFLCM:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no index notation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d20-A",
        "description": "Chose \\(2 × 3\\)",
        "rootCause": "HCF and LCM Confused — Took the smaller index of each prime, \\(1\\) for the 2s and \\(1\\) for the 3s, as if finding a common factor.",
        "remediation": "For a product the indices are added: \\(2^{4} × 3^{3}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d20-B",
        "description": "Chose \\(2^{4} × 3^{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the 2s correctly but left out the \\(3\\) in \\(24 = 2^{3} × 3\\).",
        "remediation": "The 3s are \\(3^{2}\\) from \\(18\\) and \\(3\\) from \\(24\\), which add to \\(3^{3}\\)."
      },
      {
        "misconceptionId": "G6-HCFLCM:d20-D",
        "description": "Chose \\(2^{3} × 3^{2}\\)",
        "rootCause": "HCF and LCM Confused — Took the larger index of each prime, \\(3\\) for the 2s and \\(2\\) for the 3s, as if finding a common multiple.",
        "remediation": "For a product the indices are added: \\(2^{4} × 3^{3}\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which number is odd, between \\(100\\) and \\(130\\), with exactly three different prime factors?",
    "options": [
      {
        "text": "\\(n = 110\\)",
        "correct": false,
        "feedback": "Chose \\(n = 110\\). Found three different primes \\(2\\), \\(5\\) and \\(11\\) in \\(110 = 2 × 5 × 11\\) but missed that \\(110\\) is even.",
        "misconceptionId": "G6-PRIME:d21-A"
      },
      {
        "text": "\\(n = 105\\)",
        "correct": true,
        "feedback": "Correct. \\(105 = 3 × 5 × 7\\) has three different primes and is odd and between \\(100\\) and \\(130\\); the other candidates fail one clue."
      },
      {
        "text": "\\(n = 117\\)",
        "correct": false,
        "feedback": "Chose \\(n = 117\\). Counted \\(3\\), \\(3\\) and \\(13\\) as three prime factors, repeating the \\(3\\); \\(117 = 3 × 3 × 13\\) has only two different primes.",
        "misconceptionId": "G6-PRIME:d21-C"
      },
      {
        "text": "\\(n = 119\\)",
        "correct": false,
        "feedback": "Chose \\(n = 119\\). Counted \\(1\\), \\(7\\) and \\(17\\) as three primes; \\(1\\) is not prime, and \\(7 × 17 = 119\\) has just two different primes.",
        "misconceptionId": "G6-PRIME:d21-D"
      }
    ],
    "backward": "Prime numbers to \\(100\\), from Stage 6, extended here beyond recognising primes to writing a number as a product of primes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:d21-A",
        "description": "Chose \\(n = 110\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Found three different primes \\(2\\), \\(5\\) and \\(11\\) in \\(110 = 2 × 5 × 11\\) but missed that \\(110\\) is even.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d21-C",
        "description": "Chose \\(n = 117\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(3\\), \\(3\\) and \\(13\\) as three prime factors, repeating the \\(3\\); \\(117 = 3 × 3 × 13\\) has only two different primes.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d21-D",
        "description": "Chose \\(n = 119\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(1\\), \\(7\\) and \\(17\\) as three primes; \\(1\\) is not prime, and \\(7 × 17 = 119\\) has just two different primes.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "How many even square numbers lie between \\(60\\) and \\(350\\)?",
    "options": [
      {
        "text": "\\(6\\) even squares",
        "correct": true,
        "feedback": "Correct. \\(7 × 7 = 49\\) is below \\(60\\) and \\(8 × 8 = 64\\) is above it, and \\(18 × 18 = 324\\) is below \\(350\\) and \\(19 × 19 = 361\\) is above it, so the roots run from \\(8\\) to \\(18\\); the even squares come from \\(8\\); \\(10\\); \\(12\\); \\(14\\); \\(16\\) and \\(18\\), which is \\(6\\)."
      },
      {
        "text": "\\(10\\) even squares",
        "correct": false,
        "feedback": "Chose \\(10\\) even squares. Subtracted the roots, \\(18 − 8 = 10\\), and so counted squares without checking they were even; the roots \\(8\\) to \\(18\\) give \\(11\\) squares, of which \\(6\\) are even.",
        "misconceptionId": "G6-ROOT:d22-B"
      },
      {
        "text": "\\(5\\) even squares",
        "correct": false,
        "feedback": "Chose \\(5\\) even squares. Counted the squares of the odd roots \\(9\\); \\(11\\); \\(13\\); \\(15\\) and \\(17\\) instead of the even roots; the even roots are \\(8\\); \\(10\\); \\(12\\); \\(14\\); \\(16\\) and \\(18\\).",
        "misconceptionId": "G6-ROOT:d22-C"
      },
      {
        "text": "\\(12\\) even squares",
        "correct": false,
        "feedback": "Chose \\(12\\) even squares. Began at \\(7 × 7 = 49\\), though it is below \\(60\\), and counted every square up to \\(18 × 18 = 324\\) without keeping only the even ones; \\(7\\) to \\(18\\) is \\(12\\) squares.",
        "misconceptionId": "G6-ROOT:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d22-B",
        "description": "Chose \\(10\\) even squares",
        "rootCause": "Square and Cube Roots Confused — Subtracted the roots, \\(18 − 8 = 10\\), and so counted squares without checking they were even; the roots \\(8\\) to \\(18\\) give \\(11\\) squares, of which \\(6\\) are even.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d22-C",
        "description": "Chose \\(5\\) even squares",
        "rootCause": "Square and Cube Roots Confused — Counted the squares of the odd roots \\(9\\); \\(11\\); \\(13\\); \\(15\\) and \\(17\\) instead of the even roots; the even roots are \\(8\\); \\(10\\); \\(12\\); \\(14\\); \\(16\\) and \\(18\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d22-D",
        "description": "Chose \\(12\\) even squares",
        "rootCause": "Square and Cube Roots Confused — Began at \\(7 × 7 = 49\\), though it is below \\(60\\), and counted every square up to \\(18 × 18 = 324\\) without keeping only the even ones; \\(7\\) to \\(18\\) is \\(12\\) squares.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "\\(n\\) and \\(2^{3} × 3\\) have HCF \\(3\\) and LCM \\(120\\). Find \\(n\\).",
    "options": [
      {
        "text": "\\(n = 20\\)",
        "correct": false,
        "feedback": "Chose \\(n = 20\\). Read \\(2^{3}\\) as \\(2 × 3 = 6\\), so took \\(2^{3} × 3\\) as \\(18\\); then \\(3 × 120 ÷ 18 = 20\\).",
        "misconceptionId": "G6-OTHER:d23-A"
      },
      {
        "text": "\\(n = 5\\)",
        "correct": false,
        "feedback": "Chose \\(n = 5\\). Divided the LCM by the other number, \\(120 ÷ 24 = 5\\), without using the HCF.",
        "misconceptionId": "G6-HCFLCM:d23-B"
      },
      {
        "text": "\\(n = 15\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{3} × 3 = 24\\) and HCF × LCM = \\(3 × 120 = 360 = 24 × n\\), so \\(n = 360 ÷ 24 = 15\\)."
      },
      {
        "text": "\\(n = 360\\)",
        "correct": false,
        "feedback": "Chose \\(n = 360\\). Multiplied \\(3 × 120 = 360\\) but never divided by \\(24\\), so took \\(360\\) as \\(n\\).",
        "misconceptionId": "G6-OTHER:d23-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d23-A",
        "description": "Chose \\(n = 20\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(2^{3}\\) as \\(2 × 3 = 6\\), so took \\(2^{3} × 3\\) as \\(18\\); then \\(3 × 120 ÷ 18 = 20\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-HCFLCM:d23-B",
        "description": "Chose \\(n = 5\\)",
        "rootCause": "HCF and LCM Confused — Divided the LCM by the other number, \\(120 ÷ 24 = 5\\), without using the HCF.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-OTHER:d23-D",
        "description": "Chose \\(n = 360\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(3 × 120 = 360\\) but never divided by \\(24\\), so took \\(360\\) as \\(n\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "LCM equals the product, so both numbers are prime. True or false, and why?",
    "options": [
      {
        "text": "True: the LCM of \\(3\\) and \\(5\\) is \\(15\\), their product, and both are prime",
        "correct": false,
        "feedback": "Chose True: the LCM of \\(3\\) and \\(5\\) is \\(15\\), their product, and both are prime. Found one pair that agrees and called the claim true, but one agreeing pair cannot prove a claim about all numbers.",
        "misconceptionId": "G6-COUNTEREX:d24-A"
      },
      {
        "text": "True: the LCM is the product only when the HCF is \\(1\\), and only primes have HCF \\(1\\)",
        "correct": false,
        "feedback": "Chose True: the LCM is the product only when the HCF is \\(1\\), and only primes have HCF \\(1\\). Took an HCF of \\(1\\) to mean prime, but \\(8\\) and \\(9\\) have HCF \\(1\\) and neither is prime.",
        "misconceptionId": "G6-HCFLCM:d24-B"
      },
      {
        "text": "False: the LCM of \\(4\\) and \\(6\\) is \\(24\\), their product, and neither is prime",
        "correct": false,
        "feedback": "Chose False: the LCM of \\(4\\) and \\(6\\) is \\(24\\), their product, and neither is prime. Used \\(4 × 6 = 24\\) as the LCM, but \\(12\\) is a multiple of both, so the LCM of \\(4\\) and \\(6\\) is \\(12\\).",
        "misconceptionId": "G6-HCFLCM:d24-C"
      },
      {
        "text": "False: the LCM of \\(8\\) and \\(9\\) is \\(72\\), their product, and neither is prime",
        "correct": true,
        "feedback": "Correct. \\(8\\) and \\(9\\) share no factor, so their LCM is \\(8 × 9 = 72\\), the product, yet neither number is prime."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNTEREX:d24-A",
        "description": "Chose True: the LCM of \\(3\\) and \\(5\\) is \\(15\\), their product, and both are prime",
        "rootCause": "Claim Accepted Without Checking It — Found one pair that agrees and called the claim true, but one agreeing pair cannot prove a claim about all numbers.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-HCFLCM:d24-B",
        "description": "Chose True: the LCM is the product only when the HCF is \\(1\\), and only primes have HCF \\(1\\)",
        "rootCause": "HCF and LCM Confused — Took an HCF of \\(1\\) to mean prime, but \\(8\\) and \\(9\\) have HCF \\(1\\) and neither is prime.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d24-C",
        "description": "Chose False: the LCM of \\(4\\) and \\(6\\) is \\(24\\), their product, and neither is prime",
        "rootCause": "HCF and LCM Confused — Used \\(4 × 6 = 24\\) as the LCM, but \\(12\\) is a multiple of both, so the LCM of \\(4\\) and \\(6\\) is \\(12\\).",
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
    "clusterName": "Divisibility tests",
    "question": "Which could \\(n\\) be, if \\(3\\) and \\(8\\) divide \\(n\\) but \\(9\\) does not?",
    "options": [
      {
        "text": "\\(n = 216\\)",
        "correct": false,
        "feedback": "Chose \\(n = 216\\). Passed \\(3\\) and \\(8\\) but never checked \\(9\\): \\(2 + 1 + 6 = 9\\), so \\(9\\) divides \\(216\\) and the \"does not\" condition fails.",
        "misconceptionId": "G6-WRONGOP:r1-A"
      },
      {
        "text": "\\(n = 420\\)",
        "correct": false,
        "feedback": "Chose \\(n = 420\\). Read \\(8\\) as two lots of \\(4\\), so the last two digits \\(20\\) passed, but \\(8\\) needs the last three digits: \\(420 ÷ 8\\) leaves remainder \\(4\\).",
        "misconceptionId": "G6-DIVRULE:r1-B"
      },
      {
        "text": "\\(n = 512\\)",
        "correct": false,
        "feedback": "Chose \\(n = 512\\). Spotted that the last digits \\(12\\) are a multiple of \\(3\\) and called \\(3\\) passed, but \\(5 + 1 + 2 = 8\\) is not divisible by \\(3\\).",
        "misconceptionId": "G6-DIVRULE:r1-C"
      },
      {
        "text": "\\(n = 408\\)",
        "correct": true,
        "feedback": "Correct. \\(408 ÷ 8 = 51\\) passes \\(8\\), \\(4 + 0 + 8 = 12\\) passes \\(3\\), and \\(12 ÷ 9\\) leaves remainder \\(3\\) so \\(9\\) fails, as needed."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for combining tests with a \"not\" condition.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r1-A",
        "description": "Chose \\(n = 216\\)",
        "rootCause": "Wrong Operation Substituted — Passed \\(3\\) and \\(8\\) but never checked \\(9\\): \\(2 + 1 + 6 = 9\\), so \\(9\\) divides \\(216\\) and the \"does not\" condition fails.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-DIVRULE:r1-B",
        "description": "Chose \\(n = 420\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Read \\(8\\) as two lots of \\(4\\), so the last two digits \\(20\\) passed, but \\(8\\) needs the last three digits: \\(420 ÷ 8\\) leaves remainder \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-DIVRULE:r1-C",
        "description": "Chose \\(n = 512\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Spotted that the last digits \\(12\\) are a multiple of \\(3\\) and called \\(3\\) passed, but \\(5 + 1 + 2 = 8\\) is not divisible by \\(3\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "N = \\(12 × 40\\). Write N as a product of prime powers.",
    "options": [
      {
        "text": "\\(2^{6} × 3 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2^{6} × 3 × 5\\). Multiplied the indices of the 2s, \\(2 × 3 = 6\\), in place of adding them. Multiplying powers of \\(2\\) adds the indices: \\(2^{2} × 2^{3} = 2^{5}\\).",
        "misconceptionId": "G6-INDEX:r2-A"
      },
      {
        "text": "\\(2^{5} × 3 × 5\\)",
        "correct": true,
        "feedback": "Correct. \\(12 = 2^{2} × 3\\) and \\(40 = 2^{3} × 5\\), so the 2s add \\(2 + 3 = 5\\), giving N = \\(2^{5} × 3 × 5\\)."
      },
      {
        "text": "\\(2^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{5}\\). Combined only the 2s, \\(2^{2} × 2^{3} = 2^{5}\\), and ignored the \\(3\\) and the \\(5\\). Every prime in \\(12\\) and \\(40\\) stays in the product: \\(2^{5} × 3 × 5\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(2^{3} × 3 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2^{3} × 3 × 5\\). Took the larger index of the 2s, \\(3\\), instead of adding \\(2\\) and \\(3\\). Two numbers multiplied add their indices: \\(2^{5}\\).",
        "misconceptionId": "G6-INDEX:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a product of numbers in index form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:r2-A",
        "description": "Chose \\(2^{6} × 3 × 5\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the indices of the 2s, \\(2 × 3 = 6\\), in place of adding them.",
        "remediation": "Multiplying powers of \\(2\\) adds the indices: \\(2^{2} × 2^{3} = 2^{5}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r2-C",
        "description": "Chose \\(2^{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Combined only the 2s, \\(2^{2} × 2^{3} = 2^{5}\\), and ignored the \\(3\\) and the \\(5\\).",
        "remediation": "Every prime in \\(12\\) and \\(40\\) stays in the product: \\(2^{5} × 3 × 5\\)."
      },
      {
        "misconceptionId": "G6-INDEX:r2-D",
        "description": "Chose \\(2^{3} × 3 × 5\\)",
        "rootCause": "Power Worked as Base Times Index — Took the larger index of the 2s, \\(3\\), instead of adding \\(2\\) and \\(3\\).",
        "remediation": "Two numbers multiplied add their indices: \\(2^{5}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which odd multiple of \\(7\\) between \\(150\\) and \\(250\\) has exactly three different prime factors?",
    "options": [
      {
        "text": "\\(n = 175\\)",
        "correct": false,
        "feedback": "Chose \\(n = 175\\). Counted \\(5\\), \\(5\\) and \\(7\\) as three prime factors, repeating the \\(5\\); \\(175 = 5 × 5 × 7\\) has only two different primes.",
        "misconceptionId": "G6-PRIME:r3-A"
      },
      {
        "text": "\\(n = 189\\)",
        "correct": false,
        "feedback": "Chose \\(n = 189\\). Read the index in \\(3^{3} × 7\\) as three prime factors; but \\(189 = 3 × 3 × 3 × 7\\) has two different primes, \\(3\\) and \\(7\\).",
        "misconceptionId": "G6-PRIME:r3-B"
      },
      {
        "text": "\\(n = 231\\)",
        "correct": true,
        "feedback": "Correct. \\(231 = 3 × 7 × 11\\) is odd, a multiple of \\(7\\) and has three different primes; the other odd multiples of \\(7\\) in range have two."
      },
      {
        "text": "\\(n = 245\\)",
        "correct": false,
        "feedback": "Chose \\(n = 245\\). Read the \\(2\\) in \\(5 × 7^{2}\\) as a third prime factor; but \\(245 = 5 × 7 × 7\\) has two different primes, \\(5\\) and \\(7\\).",
        "misconceptionId": "G6-PRIME:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number from clues about its prime factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:r3-A",
        "description": "Chose \\(n = 175\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(5\\), \\(5\\) and \\(7\\) as three prime factors, repeating the \\(5\\); \\(175 = 5 × 5 × 7\\) has only two different primes.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:r3-B",
        "description": "Chose \\(n = 189\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Read the index in \\(3^{3} × 7\\) as three prime factors; but \\(189 = 3 × 3 × 3 × 7\\) has two different primes, \\(3\\) and \\(7\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:r3-D",
        "description": "Chose \\(n = 245\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Read the \\(2\\) in \\(5 × 7^{2}\\) as a third prime factor; but \\(245 = 5 × 7 × 7\\) has two different primes, \\(5\\) and \\(7\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "How many odd cube numbers lie between \\(20\\) and \\(500\\)?",
    "options": [
      {
        "text": "\\(3\\) odd cubes",
        "correct": true,
        "feedback": "Correct. The cubes in range are \\(27\\); \\(64\\); \\(125\\); \\(216\\) and \\(343\\), since \\(8 × 8 × 8 = 512\\) is above \\(500\\), and the odd ones are \\(27\\); \\(125\\) and \\(343\\), which is \\(3\\)."
      },
      {
        "text": "\\(4\\) odd cubes",
        "correct": false,
        "feedback": "Chose \\(4\\) odd cubes. Included \\(1 × 1 × 1 = 1\\) as well, but \\(1\\) is below \\(20\\); the odd cubes in range are \\(27\\); \\(125\\) and \\(343\\).",
        "misconceptionId": "G6-ROOT:r4-B"
      },
      {
        "text": "\\(2\\) odd cubes",
        "correct": false,
        "feedback": "Chose \\(2\\) odd cubes. Counted the even cubes \\(64\\) and \\(216\\) instead of the odd ones; the odd cubes are \\(27\\); \\(125\\) and \\(343\\).",
        "misconceptionId": "G6-ROOT:r4-C"
      },
      {
        "text": "\\(5\\) odd cubes",
        "correct": false,
        "feedback": "Chose \\(5\\) odd cubes. Counted every cube from \\(27\\) to \\(343\\), \\(27\\); \\(64\\); \\(125\\); \\(216\\) and \\(343\\), without keeping only the odd ones; the odd ones are \\(27\\); \\(125\\) and \\(343\\).",
        "misconceptionId": "G6-ROOT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the even squares in a range.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:r4-B",
        "description": "Chose \\(4\\) odd cubes",
        "rootCause": "Square and Cube Roots Confused — Included \\(1 × 1 × 1 = 1\\) as well, but \\(1\\) is below \\(20\\); the odd cubes in range are \\(27\\); \\(125\\) and \\(343\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r4-C",
        "description": "Chose \\(2\\) odd cubes",
        "rootCause": "Square and Cube Roots Confused — Counted the even cubes \\(64\\) and \\(216\\) instead of the odd ones; the odd cubes are \\(27\\); \\(125\\) and \\(343\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r4-D",
        "description": "Chose \\(5\\) odd cubes",
        "rootCause": "Square and Cube Roots Confused — Counted every cube from \\(27\\) to \\(343\\), \\(27\\); \\(64\\); \\(125\\); \\(216\\) and \\(343\\), without keeping only the odd ones; the odd ones are \\(27\\); \\(125\\) and \\(343\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Given HCF \\(4\\) and LCM \\(60\\), one number is \\(2^{2} × 3\\). Find the other.",
    "options": [
      {
        "text": "\\(n = 20\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{2} × 3 = 12\\) and HCF × LCM = \\(4 × 60 = 240 = 12\\) × other, so the other number is \\(240 ÷ 12 = 20\\)."
      },
      {
        "text": "\\(n = 15\\)",
        "correct": false,
        "feedback": "Chose \\(n = 15\\). Divided the LCM by the HCF, \\(60 ÷ 4 = 15\\), and used it as the other number.",
        "misconceptionId": "G6-HCFLCM:r5-B"
      },
      {
        "text": "\\(n = 240\\)",
        "correct": false,
        "feedback": "Chose \\(n = 240\\). Multiplied \\(4 × 60 = 240\\) but never divided by the known number, so took \\(240\\) as \\(n\\).",
        "misconceptionId": "G6-OTHER:r5-C"
      },
      {
        "text": "\\(n = 80\\)",
        "correct": false,
        "feedback": "Chose \\(n = 80\\). Divided \\(240\\) by \\(3\\) only, as if the known number were just its prime \\(3\\), instead of by \\(2^{2} × 3 = 12\\).",
        "misconceptionId": "G6-PRIME:r5-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:r5-B",
        "description": "Chose \\(n = 15\\)",
        "rootCause": "HCF and LCM Confused — Divided the LCM by the HCF, \\(60 ÷ 4 = 15\\), and used it as the other number.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-OTHER:r5-C",
        "description": "Chose \\(n = 240\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(4 × 60 = 240\\) but never divided by the known number, so took \\(240\\) as \\(n\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PRIME:r5-D",
        "description": "Chose \\(n = 80\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Divided \\(240\\) by \\(3\\) only, as if the known number were just its prime \\(3\\), instead of by \\(2^{2} × 3 = 12\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Exactly four factors means a product of two different primes. True or false, and why?",
    "options": [
      {
        "text": "True: \\(6 = 2 × 3\\) and \\(15 = 3 × 5\\) each have four factors",
        "correct": false,
        "feedback": "Chose True: \\(6 = 2 × 3\\) and \\(15 = 3 × 5\\) each have four factors. Tried two prime pairs that agree and called the claim true, but agreeing examples do not rule out other numbers.",
        "misconceptionId": "G6-PRIME:r6-A"
      },
      {
        "text": "False: \\(8\\) has four factors, \\(1\\), \\(2\\), \\(4\\) and \\(8\\), but \\(8 = 2 × 2 × 2\\)",
        "correct": true,
        "feedback": "Correct. \\(8 = 2 × 2 × 2\\) has exactly four factors, \\(1\\), \\(2\\), \\(4\\) and \\(8\\), yet it is not a product of two different primes."
      },
      {
        "text": "False: \\(12\\) has four factors, \\(1\\), \\(2\\), \\(3\\) and \\(4\\), but \\(12 = 2 × 2 × 3\\)",
        "correct": false,
        "feedback": "Chose False: \\(12\\) has four factors, \\(1\\), \\(2\\), \\(3\\) and \\(4\\), but \\(12 = 2 × 2 × 3\\). Stopped the factor list of \\(12\\) at \\(4\\) and missed \\(6\\) and \\(12\\), so counted four, but \\(12\\) has six.",
        "misconceptionId": "G6-FACTORS:r6-C"
      },
      {
        "text": "True: factors come in pairs, so four factors means two different primes",
        "correct": false,
        "feedback": "Chose True: factors come in pairs, so four factors means two different primes. Counted two factor pairs and assumed each pair comes from a different prime, but \\(8\\) gives \\(1 × 8\\) and \\(2 × 4\\).",
        "misconceptionId": "G6-PRIME:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a claim and correcting it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:r6-A",
        "description": "Chose True: \\(6 = 2 × 3\\) and \\(15 = 3 × 5\\) each have four factors",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Tried two prime pairs that agree and called the claim true, but agreeing examples do not rule out other numbers.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-FACTORS:r6-C",
        "description": "Chose False: \\(12\\) has four factors, \\(1\\), \\(2\\), \\(3\\) and \\(4\\), but \\(12 = 2 × 2 × 3\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Stopped the factor list of \\(12\\) at \\(4\\) and missed \\(6\\) and \\(12\\), so counted four, but \\(12\\) has six.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-PRIME:r6-D",
        "description": "Chose True: factors come in pairs, so four factors means two different primes",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted two factor pairs and assumed each pair comes from a different prime, but \\(8\\) gives \\(1 × 8\\) and \\(2 × 4\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Pupil: \"digit sum \\(6\\) means divisible by \\(6\\).\" True or false?",
    "options": [
      {
        "text": "True: if \\(6\\) divides the digit sum, it divides the number",
        "correct": false,
        "feedback": "Chose True: if \\(6\\) divides the digit sum, it divides the number. Carried the digit-sum rule from \\(3\\) and \\(9\\) over to \\(6\\), but \\(33\\) has digit sum \\(3 + 3 = 6\\) and \\(33 ÷ 6\\) leaves remainder \\(3\\).",
        "misconceptionId": "G6-DIVRULE:r7-A"
      },
      {
        "text": "True: \\(6 = 3 + 3\\), so the sum passes the test for \\(3\\) twice",
        "correct": false,
        "feedback": "Chose True: \\(6 = 3 + 3\\), so the sum passes the test for \\(3\\) twice. Added \\(3 + 3\\) and read the sum as testing \\(6\\), but \\(33\\) passes the test for \\(3\\) once and is odd: \\(33 ÷ 6\\) leaves remainder \\(3\\).",
        "misconceptionId": "G6-DIVTEST:r7-B"
      },
      {
        "text": "False: \\(33\\) has digit sum \\(6\\) but is odd, so \\(6\\) does not divide it",
        "correct": true,
        "feedback": "Correct. \\(33\\) has digit sum \\(3 + 3 = 6\\), yet \\(33 ÷ 6 = 5\\) remainder \\(3\\) because \\(33\\) is odd; \\(6\\) needs an even number and a digit sum divisible by \\(3\\)."
      },
      {
        "text": "False: the digit sum must be \\(12\\) or more",
        "correct": false,
        "feedback": "Chose False: the digit sum must be \\(12\\) or more. Asked for a bigger sum than \\(6\\), but \\(24\\) has digit sum \\(2 + 4 = 6\\) and \\(24 ÷ 6 = 4\\). The failure is oddness, not size.",
        "misconceptionId": "G6-DIVRULE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging 'divisible by \\(4\\) means divisible by \\(8\\)'.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:r7-A",
        "description": "Chose True: if \\(6\\) divides the digit sum, it divides the number",
        "rootCause": "Divisibility Test Chosen Wrongly — Carried the digit-sum rule from \\(3\\) and \\(9\\) over to \\(6\\), but \\(33\\) has digit sum \\(3 + 3 = 6\\) and \\(33 ÷ 6\\) leaves remainder \\(3\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-DIVTEST:r7-B",
        "description": "Chose True: \\(6 = 3 + 3\\), so the sum passes the test for \\(3\\) twice",
        "rootCause": "Divisibility Test Misapplied — Added \\(3 + 3\\) and read the sum as testing \\(6\\), but \\(33\\) passes the test for \\(3\\) once and is odd: \\(33 ÷ 6\\) leaves remainder \\(3\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G6-DIVRULE:r7-D",
        "description": "Chose False: the digit sum must be \\(12\\) or more",
        "rootCause": "Divisibility Test Chosen Wrongly — Asked for a bigger sum than \\(6\\), but \\(24\\) has digit sum \\(2 + 4 = 6\\) and \\(24 ÷ 6 = 4\\).",
        "remediation": "The failure is oddness, not size."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Which step is the first wrong one? Working for \\(4 × 3^{2} + (9 − 7)^{3}\\): Step 1: \\(9 − 7 = 2\\), so \\(4 × 3^{2} + 2^{3}\\) Step 2: \\(3^{2} = 6\\), so \\(4 × 6 + 2^{3}\\) Step 3: \\(2^{3} = 8\\), so \\(4 × 6 + 8\\) Step 4: \\(4 × 6 = 24\\), so \\(24 + 8 = 32\\)",
    "options": [
      {
        "text": "Step 4: \\(24 + 8 = 32\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(24 + 8 = 32\\). Re-added \\(24 + 8\\) as \\(34\\) and blamed the last line. \\(24 + 8 = 32\\) is right; the error came earlier, in Step 2.",
        "misconceptionId": "G6-STEP:r8-A"
      },
      {
        "text": "Step 3: \\(2^{3} = 8\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(2^{3} = 8\\). Worked \\(2^{3}\\) as \\(2 + 3 = 5\\) and so doubted the line. \\(2 × 2 × 2 = 8\\), so this line is right.",
        "misconceptionId": "G6-STEP:r8-B"
      },
      {
        "text": "Step 1: \\(9 − 7 = 2\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(9 − 7 = 2\\). Re-subtracted \\(9 − 7\\) and counted \\(3\\), then called the bracket line wrong. \\(9 − 7 = 2\\) is correct.",
        "misconceptionId": "G6-OPORDER:r8-C"
      },
      {
        "text": "Step 2: \\(3^{2} = 6\\)",
        "correct": true,
        "feedback": "Correct. Step 2 gives \\(3^{2} = 6\\), but \\(3^{2} = 3 × 3 = 9\\), so \\(4 × 3^{2} = 36\\) and \\(36 + 8 = 44\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong step in an index evaluation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEP:r8-A",
        "description": "Chose Step 4: \\(24 + 8 = 32\\)",
        "rootCause": "Error Location Misidentified — Re-added \\(24 + 8\\) as \\(34\\) and blamed the last line.",
        "remediation": "\\(24 + 8 = 32\\) is right; the error came earlier, in Step 2."
      },
      {
        "misconceptionId": "G6-STEP:r8-B",
        "description": "Chose Step 3: \\(2^{3} = 8\\)",
        "rootCause": "Error Location Misidentified — Worked \\(2^{3}\\) as \\(2 + 3 = 5\\) and so doubted the line.",
        "remediation": "\\(2 × 2 × 2 = 8\\), so this line is right."
      },
      {
        "misconceptionId": "G6-OPORDER:r8-C",
        "description": "Chose Step 1: \\(9 − 7 = 2\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Re-subtracted \\(9 − 7\\) and counted \\(3\\), then called the bracket line wrong.",
        "remediation": "\\(9 − 7 = 2\\) is correct."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Find the first wrong step in this repeated division of \\(300\\). Working: Step 1: \\(300 ÷ 2 = 150\\) | Step 2: \\(150 ÷ 3 = 55\\) | Step 3: \\(55 ÷ 5 = 11\\) | Step 4: \\(300 = 2 × 3 × 5 × 11\\)",
    "options": [
      {
        "text": "Step 2, dividing \\(150\\) by \\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(150 ÷ 3 = 50\\), not \\(55\\), since \\(3 × 55 = 165\\); Step 1 is right and every later line inherits the slip."
      },
      {
        "text": "Step 1, dividing \\(300\\) by \\(2\\)",
        "correct": false,
        "feedback": "Chose Step 1, dividing \\(300\\) by \\(2\\). Halved \\(300\\) and got \\(130\\) instead of \\(150\\); \\(300 ÷ 2 = 150\\), so Step 1 is right.",
        "misconceptionId": "G6-STEP:r9-B"
      },
      {
        "text": "Step 3, dividing \\(55\\) by \\(5\\)",
        "correct": false,
        "feedback": "Chose Step 3, dividing \\(55\\) by \\(5\\). Divided \\(55\\) by \\(5\\) and got \\(10\\) instead of \\(11\\); \\(5 × 11 = 55\\), so Step 3 is right given Step 2's line.",
        "misconceptionId": "G6-STEP:r9-C"
      },
      {
        "text": "Step 4, the final line",
        "correct": false,
        "feedback": "Chose Step 4, the final line. Multiplied \\(2 × 3 × 5 × 11 = 330\\), saw it was not \\(300\\) and blamed the last line; it is wrong, but only because of the earlier slip.",
        "misconceptionId": "G6-INCOMPLETE:r9-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEP:r9-B",
        "description": "Chose Step 1, dividing \\(300\\) by \\(2\\)",
        "rootCause": "Error Location Misidentified — Halved \\(300\\) and got \\(130\\) instead of \\(150\\); \\(300 ÷ 2 = 150\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:r9-C",
        "description": "Chose Step 3, dividing \\(55\\) by \\(5\\)",
        "rootCause": "Error Location Misidentified — Divided \\(55\\) by \\(5\\) and got \\(10\\) instead of \\(11\\); \\(5 × 11 = 55\\), so Step 3 is right given Step 2's line.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r9-D",
        "description": "Chose Step 4, the final line",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(2 × 3 × 5 × 11 = 330\\), saw it was not \\(300\\) and blamed the last line; it is wrong, but only because of the earlier slip.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "\\(\\sqrt[3]{6^{3} + 3^{3}}\\) lies between which two whole numbers?",
    "options": [
      {
        "text": "between \\(3\\) and \\(4\\)",
        "correct": false,
        "feedback": "Chose between \\(3\\) and \\(4\\). Squared instead of cubing, \\(6 × 6 + 3 × 3 = 45\\), and located \\(\\sqrt[3]{45}\\) between \\(3 × 3 × 3 = 27\\) and \\(4 × 4 × 4 = 64\\); the cubes give \\(216 + 27 = 243\\).",
        "misconceptionId": "G6-ROOT:r10-A"
      },
      {
        "text": "between \\(9\\) and \\(10\\)",
        "correct": false,
        "feedback": "Chose between \\(9\\) and \\(10\\). Added the roots \\(6 + 3 = 9\\) and gave the pair starting at \\(9\\), instead of adding the cubes first; \\(216 + 27 = 243\\).",
        "misconceptionId": "G6-ROOT:r10-B"
      },
      {
        "text": "between \\(6\\) and \\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(6^{3} + 3^{3} = 216 + 27 = 243\\), and \\(6 × 6 × 6 = 216\\) is below \\(243\\) while \\(7 × 7 × 7 = 343\\) is above it."
      },
      {
        "text": "between \\(81\\) and \\(82\\)",
        "correct": false,
        "feedback": "Chose between \\(81\\) and \\(82\\). Divided \\(243\\) by \\(3 = 81\\), as if a cube root were a third, and gave \\(81\\) and the next whole number; \\(243\\) lies between the cubes \\(216\\) and \\(343\\).",
        "misconceptionId": "G6-ROOT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing a non-exact root between two whole numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:r10-A",
        "description": "Chose between \\(3\\) and \\(4\\)",
        "rootCause": "Square and Cube Roots Confused — Squared instead of cubing, \\(6 × 6 + 3 × 3 = 45\\), and located \\(\\sqrt[3]{45}\\) between \\(3 × 3 × 3 = 27\\) and \\(4 × 4 × 4 = 64\\); the cubes give \\(216 + 27 = 243\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r10-B",
        "description": "Chose between \\(9\\) and \\(10\\)",
        "rootCause": "Square and Cube Roots Confused — Added the roots \\(6 + 3 = 9\\) and gave the pair starting at \\(9\\), instead of adding the cubes first; \\(216 + 27 = 243\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r10-D",
        "description": "Chose between \\(81\\) and \\(82\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(243\\) by \\(3 = 81\\), as if a cube root were a third, and gave \\(81\\) and the next whole number; \\(243\\) lies between the cubes \\(216\\) and \\(343\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "\\(1\\): \\(15\\)- and \\(20\\)-step patterns first coincide. \\(2\\): largest tile edge for \\(15\\) by \\(20\\).",
    "options": [
      {
        "text": "\\(1\\): HCF, \\(2\\): LCM",
        "correct": false,
        "feedback": "Chose \\(1\\): HCF, \\(2\\): LCM. Gave \"coincide\" the HCF and the tile the LCM; a repeating pattern meets at a multiple of both, and a tile edge must divide both lengths.",
        "misconceptionId": "G6-HCFLCM:r11-A"
      },
      {
        "text": "\\(1\\): LCM, \\(2\\): HCF",
        "correct": true,
        "feedback": "Correct. Patterns first coincide at the lowest common multiple, so \\(1\\) needs the LCM; a tile edge must divide both lengths, so \\(2\\) needs the HCF."
      },
      {
        "text": "\\(1\\): HCF, \\(2\\): HCF",
        "correct": false,
        "feedback": "Chose \\(1\\): HCF, \\(2\\): HCF. Used the HCF for both, reading \"first coincide\" as sharing a factor, although patterns meet at \\(60\\), a multiple of \\(15\\) and \\(20\\).",
        "misconceptionId": "G6-HCFLCM:r11-C"
      },
      {
        "text": "Both need \\(15 × 20\\)",
        "correct": false,
        "feedback": "Chose Both need \\(15 × 20\\). Used the product \\(15 × 20 = 300\\) for both; it is a common multiple, but neither the lowest one nor a common divisor.",
        "misconceptionId": "G6-HCFLCM:r11-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:r11-A",
        "description": "Chose \\(1\\): HCF, \\(2\\): LCM",
        "rootCause": "HCF and LCM Confused — Gave \"coincide\" the HCF and the tile the LCM; a repeating pattern meets at a multiple of both, and a tile edge must divide both lengths.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:r11-C",
        "description": "Chose \\(1\\): HCF, \\(2\\): HCF",
        "rootCause": "HCF and LCM Confused — Used the HCF for both, reading \"first coincide\" as sharing a factor, although patterns meet at \\(60\\), a multiple of \\(15\\) and \\(20\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:r11-D",
        "description": "Chose Both need \\(15 × 20\\)",
        "rootCause": "HCF and LCM Confused — Used the product \\(15 × 20 = 300\\) for both; it is a common multiple, but neither the lowest one nor a common divisor.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "The sum of two odd primes is divisible by \\(4\\). Which pair disproves this?",
    "options": [
      {
        "text": "\\(11\\) and \\(13\\)",
        "correct": false,
        "feedback": "Chose \\(11\\) and \\(13\\). Added \\(11 + 13 = 24\\) and found \\(24 = 4 × 6\\), so this pair agrees with the claim.",
        "misconceptionId": "G6-COUNTEREX:r12-A"
      },
      {
        "text": "\\(2\\) and \\(17\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) and \\(17\\). Added \\(2 + 17 = 19\\), which \\(4\\) does not divide, but \\(2\\) is an even prime, so the pair is not covered by the claim.",
        "misconceptionId": "G6-PRIME:r12-B"
      },
      {
        "text": "\\(21\\) and \\(13\\)",
        "correct": false,
        "feedback": "Chose \\(21\\) and \\(13\\). Added \\(21 + 13 = 34\\), which \\(4\\) does not divide, but treated \\(21\\) as prime because it is odd, and \\(21 = 3 × 7\\).",
        "misconceptionId": "G6-PRIME:r12-C"
      },
      {
        "text": "\\(13\\) and \\(17\\)",
        "correct": true,
        "feedback": "Correct. \\(13\\) and \\(17\\) are both prime and \\(13 + 17 = 30\\), which is not a multiple of \\(4\\) since \\(4 × 7 = 28\\) and \\(4 × 8 = 32\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a pair that breaks a claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNTEREX:r12-A",
        "description": "Chose \\(11\\) and \\(13\\)",
        "rootCause": "Claim Accepted Without Checking It — Added \\(11 + 13 = 24\\) and found \\(24 = 4 × 6\\), so this pair agrees with the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-PRIME:r12-B",
        "description": "Chose \\(2\\) and \\(17\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Added \\(2 + 17 = 19\\), which \\(4\\) does not divide, but \\(2\\) is an even prime, so the pair is not covered by the claim.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:r12-C",
        "description": "Chose \\(21\\) and \\(13\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Added \\(21 + 13 = 34\\), which \\(4\\) does not divide, but treated \\(21\\) as prime because it is odd, and \\(21 = 3 × 7\\).",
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
  title: "Factors, Primes, Indices and Roots — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Divisibility tests, factors, primes and prime factorisation, HCF and LCM, indices, squares, cubes and roots, and patterns and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from an answer to the number it came from, finding every number that fits a condition, judging whether a statement holds for any such number, and finding the first wrong step in someone's working. Many join two, so write your working before you choose. It is untimed. In this chapter a power is written like 2⁴, a square root like √49 and a cube root like ∛27. Multiplication is written × and division ÷. Every number here is a whole number.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
