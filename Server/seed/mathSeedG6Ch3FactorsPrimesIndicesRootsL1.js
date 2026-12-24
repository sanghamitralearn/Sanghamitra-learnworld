// Factors, Primes, Indices and Roots — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-factors-primes-indices-roots-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch3FactorsPrimesIndicesRootsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-3-factors-primes-indices-roots";
const CHAPTER_NAME = "Factors, Primes, Indices and Roots";
const LEVEL = 1;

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
    "question": "Which list holds only multiples of \\(4\\)?",
    "options": [
      {
        "text": "\\(2\\); \\(4\\); \\(6\\); \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(2\\); \\(4\\); \\(6\\); \\(8\\). Counted up in 2s instead of 4s, which lists multiples of \\(2\\). Counting in 4s gives \\(4\\); \\(8\\); \\(12\\); \\(16\\).",
        "misconceptionId": "G6-MULTIPLES:w1-A"
      },
      {
        "text": "\\(1\\); \\(2\\); \\(4\\); \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(1\\); \\(2\\); \\(4\\); \\(8\\). Listed the factors of \\(8\\), the numbers that divide into \\(8\\), instead of its multiples. Multiples of \\(4\\) come from counting up in 4s.",
        "misconceptionId": "G6-FACTORS:w1-B"
      },
      {
        "text": "\\(4\\); \\(8\\); \\(12\\); \\(16\\)",
        "correct": true,
        "feedback": "Correct. Count up in 4s: \\(4\\), \\(8\\), \\(12\\), \\(16\\), each \\(4\\) more than the one before."
      },
      {
        "text": "\\(4\\); \\(14\\); \\(24\\); \\(34\\)",
        "correct": false,
        "feedback": "Chose \\(4\\); \\(14\\); \\(24\\); \\(34\\). Kept the last digit \\(4\\) and counted on in tens, which lists numbers ending in \\(4\\). Counting in 4s gives \\(4\\); \\(8\\); \\(12\\); \\(16\\).",
        "misconceptionId": "G6-DIVRULE:w1-D"
      }
    ],
    "retryHint": "Start at \\(4\\) and keep adding the same step each time.",
    "backward": "Multiples, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:w1-A",
        "description": "Chose \\(2\\); \\(4\\); \\(6\\); \\(8\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted up in 2s instead of 4s, which lists multiples of \\(2\\).",
        "remediation": "Counting in 4s gives \\(4\\); \\(8\\); \\(12\\); \\(16\\)."
      },
      {
        "misconceptionId": "G6-FACTORS:w1-B",
        "description": "Chose \\(1\\); \\(2\\); \\(4\\); \\(8\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed the factors of \\(8\\), the numbers that divide into \\(8\\), instead of its multiples.",
        "remediation": "Multiples of \\(4\\) come from counting up in 4s."
      },
      {
        "misconceptionId": "G6-DIVRULE:w1-D",
        "description": "Chose \\(4\\); \\(14\\); \\(24\\); \\(34\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Kept the last digit \\(4\\) and counted on in tens, which lists numbers ending in \\(4\\).",
        "remediation": "Counting in 4s gives \\(4\\); \\(8\\); \\(12\\); \\(16\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Count the 4s in \\(4 × 4 × 4 × 4\\).",
    "options": [
      {
        "text": "seven 4s",
        "correct": false,
        "feedback": "Chose seven 4s. Counted every symbol, four 4s and three × signs, \\(4 + 3 = 7\\). Only the 4s count, and there are four.",
        "misconceptionId": "G6-SIGN:w2-A"
      },
      {
        "text": "four 4s",
        "correct": true,
        "feedback": "Correct. Four 4s are joined by three × signs, and each \\(4\\) counts once, so there are four 4s."
      },
      {
        "text": "five 4s",
        "correct": false,
        "feedback": "Chose five 4s. Counted the \\(4\\) in the question as well as the four in the product, \\(1 + 4 = 5\\). Count only the product's 4s, which gives four.",
        "misconceptionId": "G6-COUNT:w2-C"
      },
      {
        "text": "three 4s",
        "correct": false,
        "feedback": "Chose three 4s. Counted the three × signs between the 4s, not the 4s themselves. Four 4s are joined by three signs.",
        "misconceptionId": "G6-ORDER:w2-D"
      }
    ],
    "retryHint": "Point at each \\(4\\) in the product once and skip the signs.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:w2-A",
        "description": "Chose seven 4s",
        "rootCause": "Sign Error (Negative Numbers) — Counted every symbol, four 4s and three × signs, \\(4 + 3 = 7\\).",
        "remediation": "Only the 4s count, and there are four."
      },
      {
        "misconceptionId": "G6-COUNT:w2-C",
        "description": "Chose five 4s",
        "rootCause": "Counting Off-By-One — Counted the \\(4\\) in the question as well as the four in the product, \\(1 + 4 = 5\\).",
        "remediation": "Count only the product's 4s, which gives four."
      },
      {
        "misconceptionId": "G6-ORDER:w2-D",
        "description": "Chose three 4s",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Counted the three × signs between the 4s, not the 4s themselves.",
        "remediation": "Four 4s are joined by three signs."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which list shows only multiples of \\(7\\)?",
    "options": [
      {
        "text": "\\(7\\), \\(14\\), \\(21\\), \\(28\\)",
        "correct": true,
        "feedback": "Correct. Counting on in jumps of \\(7\\) gives \\(7\\), \\(14\\), \\(21\\) and \\(28\\), and each is \\(7\\) times a whole number."
      },
      {
        "text": "\\(1\\), \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(7\\). Listed the factors of \\(7\\) instead of its multiples; \\(1\\) and \\(7\\) divide \\(7\\), but the multiples of \\(7\\) are \\(7\\), \\(14\\), \\(21\\) and so on.",
        "misconceptionId": "G6-MULTIPLES:w3-B"
      },
      {
        "text": "\\(6\\), \\(12\\), \\(18\\), \\(24\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), \\(12\\), \\(18\\), \\(24\\). Counted on in jumps of \\(6\\) instead of \\(7\\), so these are multiples of \\(6\\); the multiples of \\(7\\) are \\(7\\), \\(14\\), \\(21\\) and \\(28\\).",
        "misconceptionId": "G6-MULTIPLES:w3-C"
      },
      {
        "text": "\\(7\\), \\(17\\), \\(27\\), \\(37\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), \\(17\\), \\(27\\), \\(37\\). Picked the numbers that end in \\(7\\) because \\(7\\) does; \\(17\\) is not a multiple of \\(7\\), since \\(7 × 2 = 14\\) and \\(7 × 3 = 21\\).",
        "misconceptionId": "G6-MULTIPLES:w3-D"
      }
    ],
    "retryHint": "Count on from \\(7\\) in equal jumps and compare each list with your count.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:w3-B",
        "description": "Chose \\(1\\), \\(7\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Listed the factors of \\(7\\) instead of its multiples; \\(1\\) and \\(7\\) divide \\(7\\), but the multiples of \\(7\\) are \\(7\\), \\(14\\), \\(21\\) and so on.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-MULTIPLES:w3-C",
        "description": "Chose \\(6\\), \\(12\\), \\(18\\), \\(24\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted on in jumps of \\(6\\) instead of \\(7\\), so these are multiples of \\(6\\); the multiples of \\(7\\) are \\(7\\), \\(14\\), \\(21\\) and \\(28\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-MULTIPLES:w3-D",
        "description": "Chose \\(7\\), \\(17\\), \\(27\\), \\(37\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Picked the numbers that end in \\(7\\) because \\(7\\) does; \\(17\\) is not a multiple of \\(7\\), since \\(7 × 2 = 14\\) and \\(7 × 3 = 21\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "What is \\(12 × 12\\)?",
    "options": [
      {
        "text": "product \\(24\\)",
        "correct": false,
        "feedback": "Chose product \\(24\\). Added \\(12 + 12\\) instead of multiplying; \\(12 + 12\\) is \\(24\\), but \\(12 × 12\\) is twelve groups of \\(12\\).",
        "misconceptionId": "G6-OPSWAP:w4-A"
      },
      {
        "text": "product \\(156\\)",
        "correct": false,
        "feedback": "Chose product \\(156\\). Multiplied \\(13 × 12\\), the row below in the table, instead of \\(12 × 12\\); \\(13 × 12 = 156\\) and \\(12 × 12 = 144\\).",
        "misconceptionId": "G6-MULTIPLES:w4-B"
      },
      {
        "text": "product \\(132\\)",
        "correct": false,
        "feedback": "Chose product \\(132\\). Multiplied \\(11 × 12\\), the row above in the table, instead of \\(12 × 12\\); \\(11 × 12 = 132\\) and \\(12 × 12 = 144\\).",
        "misconceptionId": "G6-MULTIPLES:w4-C"
      },
      {
        "text": "product \\(144\\)",
        "correct": true,
        "feedback": "Correct. \\(12 × 10 = 120\\) and \\(12 × 2 = 24\\), and \\(120 + 24 = 144\\)."
      }
    ],
    "retryHint": "Split one \\(12\\) into \\(10\\) and \\(2\\), multiply \\(12\\) by each part, then add.",
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w4-A",
        "description": "Chose product \\(24\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(12 + 12\\) instead of multiplying; \\(12 + 12\\) is \\(24\\), but \\(12 × 12\\) is twelve groups of \\(12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-MULTIPLES:w4-B",
        "description": "Chose product \\(156\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Multiplied \\(13 × 12\\), the row below in the table, instead of \\(12 × 12\\); \\(13 × 12 = 156\\) and \\(12 × 12 = 144\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-MULTIPLES:w4-C",
        "description": "Chose product \\(132\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Multiplied \\(11 × 12\\), the row above in the table, instead of \\(12 × 12\\); \\(11 × 12 = 132\\) and \\(12 × 12 = 144\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which list shows every factor of \\(45\\)?",
    "options": [
      {
        "text": "\\(3\\), \\(5\\), \\(9\\), \\(15\\), \\(45\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), \\(5\\), \\(9\\), \\(15\\), \\(45\\). Left out \\(1\\), though \\(45 ÷ 1 = 45\\) is exact. Every number has \\(1\\) as a factor.",
        "misconceptionId": "G6-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(1\\), \\(3\\), \\(5\\), \\(9\\), \\(15\\), \\(45\\)",
        "correct": true,
        "feedback": "Correct. Pairs that make \\(45\\) are \\(1 × 45\\), \\(3 × 15\\) and \\(5 × 9\\), so the factors are \\(1\\), \\(3\\), \\(5\\), \\(9\\), \\(15\\), \\(45\\)."
      },
      {
        "text": "\\(1\\), \\(3\\), \\(5\\), \\(9\\), \\(15\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(3\\), \\(5\\), \\(9\\), \\(15\\). Left out \\(45\\) itself, though \\(45 × 1 = 45\\) makes \\(45\\) a factor of itself.",
        "misconceptionId": "G6-FACTORS:w5-C"
      },
      {
        "text": "\\(1\\), \\(3\\), \\(9\\), \\(15\\), \\(45\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(3\\), \\(9\\), \\(15\\), \\(45\\). Paired \\(1 × 45\\) and \\(3 × 15\\), then wrote \\(9\\) and stopped without testing \\(5\\); but \\(5 × 9 = 45\\), so \\(5\\) is a factor.",
        "misconceptionId": "G6-FACTORS:w5-D"
      }
    ],
    "retryHint": "Test \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\) and so on in turn; each exact divisor pairs with another factor.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w5-A",
        "description": "Chose \\(3\\), \\(5\\), \\(9\\), \\(15\\), \\(45\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out \\(1\\), though \\(45 ÷ 1 = 45\\) is exact.",
        "remediation": "Every number has \\(1\\) as a factor."
      },
      {
        "misconceptionId": "G6-FACTORS:w5-C",
        "description": "Chose \\(1\\), \\(3\\), \\(5\\), \\(9\\), \\(15\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Left out \\(45\\) itself, though \\(45 × 1 = 45\\) makes \\(45\\) a factor of itself.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-FACTORS:w5-D",
        "description": "Chose \\(1\\), \\(3\\), \\(9\\), \\(15\\), \\(45\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Paired \\(1 × 45\\) and \\(3 × 15\\), then wrote \\(9\\) and stopped without testing \\(5\\); but \\(5 × 9 = 45\\), so \\(5\\) is a factor.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Which pair of numbers has \\(3\\) as a common factor?",
    "options": [
      {
        "text": "\\(8\\) and \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) and \\(10\\). Matched the factor \\(2\\) that both share and used it for the \\(3\\) asked, but \\(3\\) divides neither \\(8\\) nor \\(10\\).",
        "misconceptionId": "G6-FACTORS:w6-A"
      },
      {
        "text": "\\(14\\) and \\(20\\)",
        "correct": false,
        "feedback": "Chose \\(14\\) and \\(20\\). Subtracted \\(20 − 14 = 6\\), a multiple of \\(3\\), and treated the difference as the shared factor, but \\(3\\) divides neither number.",
        "misconceptionId": "G6-MULTIPLES:w6-B"
      },
      {
        "text": "\\(9\\) and \\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(9 = 3 × 3\\) and \\(12 = 3 × 4\\), so \\(3\\) divides both numbers."
      },
      {
        "text": "\\(5\\) and \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(16\\). Added \\(5 + 16 = 21\\), a multiple of \\(3\\), and tested the sum, but a common factor must divide each number and \\(3\\) divides neither.",
        "misconceptionId": "G6-HCFLCM:w6-D"
      }
    ],
    "retryHint": "Divide each number in a pair by \\(3\\) and see which pair leaves no remainder both times.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:w6-A",
        "description": "Chose \\(8\\) and \\(10\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Matched the factor \\(2\\) that both share and used it for the \\(3\\) asked, but \\(3\\) divides neither \\(8\\) nor \\(10\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-MULTIPLES:w6-B",
        "description": "Chose \\(14\\) and \\(20\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Subtracted \\(20 − 14 = 6\\), a multiple of \\(3\\), and treated the difference as the shared factor, but \\(3\\) divides neither number.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-HCFLCM:w6-D",
        "description": "Chose \\(5\\) and \\(16\\)",
        "rootCause": "HCF and LCM Confused — Added \\(5 + 16 = 21\\), a multiple of \\(3\\), and tested the sum, but a common factor must divide each number and \\(3\\) divides neither.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Which line shows the digits of \\(462\\) added?",
    "options": [
      {
        "text": "\\(4 × 6 × 2 = 48\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 6 × 2 = 48\\). Multiplied the digits together instead of adding them. Adding them gives \\(4 + 6 + 2 = 12\\).",
        "misconceptionId": "G6-OPSWAP:w7-A"
      },
      {
        "text": "\\(4 − 6 + 2 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(4 − 6 + 2 = 0\\). Subtracted the middle digit instead of adding every digit. Adding all three gives \\(4 + 6 + 2 = 12\\).",
        "misconceptionId": "G6-OPSWAP:w7-B"
      },
      {
        "text": "\\(4 + 62 = 66\\)",
        "correct": false,
        "feedback": "Chose \\(4 + 62 = 66\\). Joined the last two digits into \\(62\\) before adding, so the digits did not stay single. Keeping each digit alone gives \\(4 + 6 + 2 = 12\\).",
        "misconceptionId": "G6-DIVRULE:w7-C"
      },
      {
        "text": "\\(4 + 6 + 2 = 12\\)",
        "correct": true,
        "feedback": "Correct. Each digit stays on its own and they are added: \\(4 + 6 + 2 = 12\\)."
      }
    ],
    "retryHint": "Treat each digit as its own number and combine them all the same way.",
    "backward": "Odd and even numbers, from Stage 6, extended here to adding single digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w7-A",
        "description": "Chose \\(4 × 6 × 2 = 48\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the digits together instead of adding them.",
        "remediation": "Adding them gives \\(4 + 6 + 2 = 12\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:w7-B",
        "description": "Chose \\(4 − 6 + 2 = 0\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the middle digit instead of adding every digit.",
        "remediation": "Adding all three gives \\(4 + 6 + 2 = 12\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:w7-C",
        "description": "Chose \\(4 + 62 = 66\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Joined the last two digits into \\(62\\) before adding, so the digits did not stay single.",
        "remediation": "Keeping each digit alone gives \\(4 + 6 + 2 = 12\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Work out \\(3 × 3 × 3\\).",
    "options": [
      {
        "text": "\\(3 × 3 × 3 = 27\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 3 = 9\\), then \\(9 × 3 = 27\\)."
      },
      {
        "text": "\\(3 × 3 × 3 = 12\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 3 × 3 = 12\\). Multiplied the first two threes to get \\(9\\), then added the last \\(3\\) to make \\(12\\). Every sign is ×, so \\(9 × 3 = 27\\).",
        "misconceptionId": "G6-SIGN:w8-B"
      },
      {
        "text": "\\(3 × 3 × 3 = 9\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 3 × 3 = 9\\). Multiplied only the first two threes, \\(3 × 3 = 9\\), and stopped. The last \\(3\\) must also be multiplied: \\(9 × 3 = 27\\).",
        "misconceptionId": "G6-PARTIAL:w8-C"
      },
      {
        "text": "\\(3 × 3 × 3 = 18\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 3 × 3 = 18\\). Added the last two threes first, \\(3 + 3 = 6\\), then multiplied \\(3 × 6 = 18\\). There is no addition here: \\(3 × 3 × 3 = 27\\).",
        "misconceptionId": "G6-OTHER:w8-D"
      }
    ],
    "retryHint": "Multiply the first two threes, then multiply that result by the last three.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:w8-B",
        "description": "Chose \\(3 × 3 × 3 = 12\\)",
        "rootCause": "Sign Error (Negative Numbers) — Multiplied the first two threes to get \\(9\\), then added the last \\(3\\) to make \\(12\\).",
        "remediation": "Every sign is ×, so \\(9 × 3 = 27\\)."
      },
      {
        "misconceptionId": "G6-PARTIAL:w8-C",
        "description": "Chose \\(3 × 3 × 3 = 9\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first two threes, \\(3 × 3 = 9\\), and stopped.",
        "remediation": "The last \\(3\\) must also be multiplied: \\(9 × 3 = 27\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w8-D",
        "description": "Chose \\(3 × 3 × 3 = 18\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the last two threes first, \\(3 + 3 = 6\\), then multiplied \\(3 × 6 = 18\\).",
        "remediation": "There is no addition here: \\(3 × 3 × 3 = 27\\)."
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
    "question": "Is \\(748\\) divisible by \\(4\\), and why?",
    "options": [
      {
        "text": "Yes, because \\(748\\) is even",
        "correct": false,
        "feedback": "Chose Yes, because \\(748\\) is even. Used the test for \\(2\\) instead of the test for \\(4\\), so even was taken as enough. The test for \\(4\\) looks at the last two digits: \\(48 ÷ 4 = 12\\).",
        "misconceptionId": "G6-DIVTEST:d1-A"
      },
      {
        "text": "Yes, because \\(48\\) is divisible by \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) divides \\(100\\), so only the last two digits matter: \\(48 ÷ 4 = 12\\), so \\(748 ÷ 4 = 187\\)."
      },
      {
        "text": "No, because \\(7 + 4 + 8 = 19\\), which \\(4\\) does not divide",
        "correct": false,
        "feedback": "Chose No, because \\(7 + 4 + 8 = 19\\), which \\(4\\) does not divide. Added the digits to get \\(19\\), but that is the test for \\(3\\) and \\(9\\), not \\(4\\). The last two digits give \\(48 ÷ 4 = 12\\).",
        "misconceptionId": "G6-DIVRULE:d1-C"
      },
      {
        "text": "No, because \\(748\\) ends in \\(8\\), not \\(4\\)",
        "correct": false,
        "feedback": "Chose No, because \\(748\\) ends in \\(8\\), not \\(4\\). Looked at the last digit only and wanted it to be \\(4\\), but the test uses the last two digits: \\(48 ÷ 4 = 12\\).",
        "misconceptionId": "G6-DIVRULE:d1-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVTEST:d1-A",
        "description": "Chose Yes, because \\(748\\) is even",
        "rootCause": "Divisibility Test Misapplied — Used the test for \\(2\\) instead of the test for \\(4\\), so even was taken as enough.",
        "remediation": "The test for \\(4\\) looks at the last two digits: \\(48 ÷ 4 = 12\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:d1-C",
        "description": "Chose No, because \\(7 + 4 + 8 = 19\\), which \\(4\\) does not divide",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits to get \\(19\\), but that is the test for \\(3\\) and \\(9\\), not \\(4\\).",
        "remediation": "The last two digits give \\(48 ÷ 4 = 12\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:d1-D",
        "description": "Chose No, because \\(748\\) ends in \\(8\\), not \\(4\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked at the last digit only and wanted it to be \\(4\\), but the test uses the last two digits: \\(48 ÷ 4 = 12\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Write \\(5 × 5 × 5\\) as a power.",
    "options": [
      {
        "text": "\\(15^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(15^{3}\\). Added the three 5s to make \\(15\\), \\(5 + 5 + 5 = 15\\), then kept \\(3\\) as the index. A power repeats the base \\(5\\), so it is \\(5^{3}\\).",
        "misconceptionId": "G6-INDEX:d2-A"
      },
      {
        "text": "\\(3^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{5}\\). Swapped the base and the index, writing the number of 5s as the base. Three 5s is \\(5^{3}\\); \\(3^{5}\\) would mean \\(3 × 3 × 3 × 3 × 3\\).",
        "misconceptionId": "G6-INDEX:d2-B"
      },
      {
        "text": "\\(5^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{2}\\). Counted the two × signs instead of the three 5s. There are three 5s, so the index is \\(3\\).",
        "misconceptionId": "G6-SIGN:d2-C"
      },
      {
        "text": "\\(5^{3}\\)",
        "correct": true,
        "feedback": "Correct. Three 5s multiplied together are written \\(5^{3}\\), with base \\(5\\) and index \\(3\\)."
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no index notation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d2-A",
        "description": "Chose \\(15^{3}\\)",
        "rootCause": "Power Worked as Base Times Index — Added the three 5s to make \\(15\\), \\(5 + 5 + 5 = 15\\), then kept \\(3\\) as the index.",
        "remediation": "A power repeats the base \\(5\\), so it is \\(5^{3}\\)."
      },
      {
        "misconceptionId": "G6-INDEX:d2-B",
        "description": "Chose \\(3^{5}\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped the base and the index, writing the number of 5s as the base.",
        "remediation": "Three 5s is \\(5^{3}\\); \\(3^{5}\\) would mean \\(3 × 3 × 3 × 3 × 3\\)."
      },
      {
        "misconceptionId": "G6-SIGN:d2-C",
        "description": "Chose \\(5^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Counted the two × signs instead of the three 5s.",
        "remediation": "There are three 5s, so the index is \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which statement about primes is true?",
    "options": [
      {
        "text": "\\(91\\) is prime",
        "correct": false,
        "feedback": "Chose \\(91\\) is prime. Tested \\(91\\) against \\(2\\), \\(3\\) and \\(5\\) only and found none divides it; but \\(7 × 13 = 91\\), so it is not prime.",
        "misconceptionId": "G6-PRIME:d3-A"
      },
      {
        "text": "\\(49\\) is prime",
        "correct": false,
        "feedback": "Chose \\(49\\) is prime. Took \\(49\\) as prime because it is odd and ends in \\(9\\); but \\(7 × 7 = 49\\), so \\(7\\) is a factor.",
        "misconceptionId": "G6-PRIME:d3-B"
      },
      {
        "text": "\\(53\\) is prime",
        "correct": true,
        "feedback": "Correct. No prime up to \\(7\\) divides \\(53\\), and \\(8 × 8 = 64\\) is already above \\(53\\), so its only factors are \\(1\\) and \\(53\\)."
      },
      {
        "text": "\\(1\\) is prime",
        "correct": false,
        "feedback": "Chose \\(1\\) is prime. Counted \\(1\\) as prime because it has no smaller factor; but \\(1\\) has only one factor and a prime has exactly two.",
        "misconceptionId": "G6-PRIME:d3-D"
      }
    ],
    "backward": "Prime numbers to \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:d3-A",
        "description": "Chose \\(91\\) is prime",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Tested \\(91\\) against \\(2\\), \\(3\\) and \\(5\\) only and found none divides it; but \\(7 × 13 = 91\\), so it is not prime.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d3-B",
        "description": "Chose \\(49\\) is prime",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Took \\(49\\) as prime because it is odd and ends in \\(9\\); but \\(7 × 7 = 49\\), so \\(7\\) is a factor.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d3-D",
        "description": "Chose \\(1\\) is prime",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(1\\) as prime because it has no smaller factor; but \\(1\\) has only one factor and a prime has exactly two.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(121\\) is a square number",
        "correct": true,
        "feedback": "Correct. \\(11 × 11 = 121\\)."
      },
      {
        "text": "\\(75\\) is a square number",
        "correct": false,
        "feedback": "Chose \\(75\\) is a square number. Spotted \\(25\\) inside \\(75 = 25 × 3\\) and treated the \\(5 × 5\\) as making all of \\(75\\) a square; but \\(8 × 8 = 64\\) and \\(9 × 9 = 81\\) skip \\(75\\).",
        "misconceptionId": "G6-ROOT:d4-B"
      },
      {
        "text": "\\(120\\) is a square number",
        "correct": false,
        "feedback": "Chose \\(120\\) is a square number. Assumed a multiple of \\(10\\) is square because \\(10 × 10 = 100\\); but \\(10 × 10 = 100\\) and \\(11 × 11 = 121\\) skip \\(120\\).",
        "misconceptionId": "G6-ROOT:d4-C"
      },
      {
        "text": "\\(27\\) is a square number",
        "correct": false,
        "feedback": "Chose \\(27\\) is a square number. Took \\(3 × 3 × 3 = 27\\), a cube, for a square; \\(5 × 5 = 25\\) and \\(6 × 6 = 36\\) skip \\(27\\).",
        "misconceptionId": "G6-ROOT:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d4-B",
        "description": "Chose \\(75\\) is a square number",
        "rootCause": "Square and Cube Roots Confused — Spotted \\(25\\) inside \\(75 = 25 × 3\\) and treated the \\(5 × 5\\) as making all of \\(75\\) a square; but \\(8 × 8 = 64\\) and \\(9 × 9 = 81\\) skip \\(75\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d4-C",
        "description": "Chose \\(120\\) is a square number",
        "rootCause": "Square and Cube Roots Confused — Assumed a multiple of \\(10\\) is square because \\(10 × 10 = 100\\); but \\(10 × 10 = 100\\) and \\(11 × 11 = 121\\) skip \\(120\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d4-D",
        "description": "Chose \\(27\\) is a square number",
        "rootCause": "Square and Cube Roots Confused — Took \\(3 × 3 × 3 = 27\\), a cube, for a square; \\(5 × 5 = 25\\) and \\(6 × 6 = 36\\) skip \\(27\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Find the HCF of \\(28\\) and \\(42\\).",
    "options": [
      {
        "text": "HCF = \\(84\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(84\\). Found the lowest common multiple, \\(28\\), \\(56\\), \\(84\\) and \\(42\\), \\(84\\), instead of the highest common factor. The HCF is the biggest number dividing both.",
        "misconceptionId": "G6-HCFLCM:d5-A"
      },
      {
        "text": "HCF = \\(7\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(7\\). Picked the largest prime common factor and stopped, though \\(14\\) also divides both: \\(14 × 2 = 28\\) and \\(14 × 3 = 42\\).",
        "misconceptionId": "G6-HCFLCM:d5-B"
      },
      {
        "text": "HCF = \\(28\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(28\\). Handed back the smaller number, but \\(28 × 1 = 28\\) and \\(28 × 2 = 56\\), so \\(28\\) does not divide \\(42\\).",
        "misconceptionId": "G6-COMPARE:d5-C"
      },
      {
        "text": "HCF = \\(14\\)",
        "correct": true,
        "feedback": "Correct. Factors of \\(28\\) are \\(1\\), \\(2\\), \\(4\\), \\(7\\), \\(14\\), \\(28\\) and of \\(42\\) are \\(1\\), \\(2\\), \\(3\\), \\(6\\), \\(7\\), \\(14\\), \\(21\\), \\(42\\); the highest in both is \\(14\\)."
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6, extended here beyond listing factors to choosing the highest common one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d5-A",
        "description": "Chose HCF = \\(84\\)",
        "rootCause": "HCF and LCM Confused — Found the lowest common multiple, \\(28\\), \\(56\\), \\(84\\) and \\(42\\), \\(84\\), instead of the highest common factor.",
        "remediation": "The HCF is the biggest number dividing both."
      },
      {
        "misconceptionId": "G6-HCFLCM:d5-B",
        "description": "Chose HCF = \\(7\\)",
        "rootCause": "HCF and LCM Confused — Picked the largest prime common factor and stopped, though \\(14\\) also divides both: \\(14 × 2 = 28\\) and \\(14 × 3 = 42\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-COMPARE:d5-C",
        "description": "Chose HCF = \\(28\\)",
        "rootCause": "Values Not Actually Compared — Handed back the smaller number, but \\(28 × 1 = 28\\) and \\(28 × 2 = 56\\), so \\(28\\) does not divide \\(42\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Which statement about prime numbers is true?",
    "options": [
      {
        "text": "Every odd number is prime",
        "correct": false,
        "feedback": "Chose Every odd number is prime. Counted every odd number as prime, but \\(9 = 3 × 3\\) is odd and has the factor \\(3\\).",
        "misconceptionId": "G6-PRIME:d6-A"
      },
      {
        "text": "\\(2\\) is the only even prime number",
        "correct": true,
        "feedback": "Correct. \\(2\\) has exactly two factors, \\(1\\) and \\(2\\), and every other even number also has the factor \\(2\\), so it has more."
      },
      {
        "text": "\\(1\\) is the smallest prime number",
        "correct": false,
        "feedback": "Chose \\(1\\) is the smallest prime number. Counted \\(1\\) as the first prime, but \\(1\\) has only one factor and a prime has exactly two.",
        "misconceptionId": "G6-PRIME:d6-C"
      },
      {
        "text": "Every prime number is odd",
        "correct": false,
        "feedback": "Chose Every prime number is odd. Overlooked \\(2\\), which is even and prime, since its only factors are \\(1\\) and \\(2\\).",
        "misconceptionId": "G6-PRIME:d6-D"
      }
    ],
    "backward": "Prime numbers to \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:d6-A",
        "description": "Chose Every odd number is prime",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted every odd number as prime, but \\(9 = 3 × 3\\) is odd and has the factor \\(3\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d6-C",
        "description": "Chose \\(1\\) is the smallest prime number",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(1\\) as the first prime, but \\(1\\) has only one factor and a prime has exactly two.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d6-D",
        "description": "Chose Every prime number is odd",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Overlooked \\(2\\), which is even and prime, since its only factors are \\(1\\) and \\(2\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(340\\) is divisible by \\(10\\)",
        "correct": true,
        "feedback": "Correct. A number divisible by \\(10\\) ends in \\(0\\), and \\(340 ÷ 10 = 34\\)."
      },
      {
        "text": "\\(215\\) is divisible by \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(215\\) is divisible by \\(10\\). Checked for a last digit of \\(5\\), which is the test for \\(5\\), but \\(10\\) needs a last digit of \\(0\\). \\(215 ÷ 10 = 21\\) remainder \\(5\\).",
        "misconceptionId": "G6-DIVRULE:d7-B"
      },
      {
        "text": "\\(428\\) is divisible by \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(428\\) is divisible by \\(10\\). Checked for an even last digit, which is the test for \\(2\\), but \\(10\\) needs a last digit of \\(0\\). \\(428 ÷ 10 = 42\\) remainder \\(8\\).",
        "misconceptionId": "G6-DIVRULE:d7-C"
      },
      {
        "text": "\\(303\\) is divisible by \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(303\\) is divisible by \\(10\\). Spotted a \\(0\\) digit and picked it, but the \\(0\\) must be the last digit. \\(303 ÷ 10 = 30\\) remainder \\(3\\).",
        "misconceptionId": "G6-DIVRULE:d7-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d7-B",
        "description": "Chose \\(215\\) is divisible by \\(10\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Checked for a last digit of \\(5\\), which is the test for \\(5\\), but \\(10\\) needs a last digit of \\(0\\).",
        "remediation": "\\(215 ÷ 10 = 21\\) remainder \\(5\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:d7-C",
        "description": "Chose \\(428\\) is divisible by \\(10\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Checked for an even last digit, which is the test for \\(2\\), but \\(10\\) needs a last digit of \\(0\\).",
        "remediation": "\\(428 ÷ 10 = 42\\) remainder \\(8\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:d7-D",
        "description": "Chose \\(303\\) is divisible by \\(10\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Spotted a \\(0\\) digit and picked it, but the \\(0\\) must be the last digit.",
        "remediation": "\\(303 ÷ 10 = 30\\) remainder \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Find the value of \\(3^{4}\\).",
    "options": [
      {
        "text": "\\(3^{4} = 64\\)",
        "correct": false,
        "feedback": "Chose \\(3^{4} = 64\\). Swapped the base and index and worked \\(4^{3} = 4 × 4 × 4 = 64\\). The base is \\(3\\), used four times, so \\(3^{4} = 81\\).",
        "misconceptionId": "G6-INDEX:d8-A"
      },
      {
        "text": "\\(3^{4} = 27\\)",
        "correct": false,
        "feedback": "Chose \\(3^{4} = 27\\). Multiplied three 3s only, \\(3 × 3 × 3 = 27\\), one factor too few. The index \\(4\\) asks for four 3s, giving \\(81\\).",
        "misconceptionId": "G6-FACTORS:d8-B"
      },
      {
        "text": "\\(3^{4} = 81\\)",
        "correct": true,
        "feedback": "Correct. \\(3^{4}\\) means four 3s: \\(3 × 3 × 3 × 3 = 9 × 9 = 81\\)."
      },
      {
        "text": "\\(3^{4} = 12\\)",
        "correct": false,
        "feedback": "Chose \\(3^{4} = 12\\). Multiplied the base by the index, \\(3 × 4 = 12\\), instead of repeating the base four times. \\(3^{4} = 3 × 3 × 3 × 3 = 81\\).",
        "misconceptionId": "G6-INDEX:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no index notation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d8-A",
        "description": "Chose \\(3^{4} = 64\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped the base and index and worked \\(4^{3} = 4 × 4 × 4 = 64\\).",
        "remediation": "The base is \\(3\\), used four times, so \\(3^{4} = 81\\)."
      },
      {
        "misconceptionId": "G6-FACTORS:d8-B",
        "description": "Chose \\(3^{4} = 27\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied three 3s only, \\(3 × 3 × 3 = 27\\), one factor too few.",
        "remediation": "The index \\(4\\) asks for four 3s, giving \\(81\\)."
      },
      {
        "misconceptionId": "G6-INDEX:d8-D",
        "description": "Chose \\(3^{4} = 12\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the index, \\(3 × 4 = 12\\), instead of repeating the base four times.",
        "remediation": "\\(3^{4} = 3 × 3 × 3 × 3 = 81\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "\\(72 = 6\\) × ☐. Which equation completes it?",
    "options": [
      {
        "text": "\\(72 = 6 × 11\\)",
        "correct": false,
        "feedback": "Chose \\(72 = 6 × 11\\). Counted up in 6s and stopped one multiple early, at \\(66\\); \\(6 × 11 = 66\\), not \\(72\\).",
        "misconceptionId": "G6-COUNT:d9-A"
      },
      {
        "text": "\\(72 = 6 × 6\\)",
        "correct": false,
        "feedback": "Chose \\(72 = 6 × 6\\). Copied the \\(6\\) into the blank as if the partner equalled the factor; \\(6 × 6 = 36\\), not \\(72\\).",
        "misconceptionId": "G6-FACTORS:d9-B"
      },
      {
        "text": "\\(72 = 6 × 12\\)",
        "correct": true,
        "feedback": "Correct. \\(72 ÷ 6 = 12\\), so \\(6 × 12 = 72\\)."
      },
      {
        "text": "\\(72 = 6 × 9\\)",
        "correct": false,
        "feedback": "Chose \\(72 = 6 × 9\\). Borrowed the \\(9\\) from \\(8 × 9 = 72\\) and kept the \\(6\\); but \\(6 × 9 = 54\\), not \\(72\\).",
        "misconceptionId": "G6-BORROW:d9-D"
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d9-A",
        "description": "Chose \\(72 = 6 × 11\\)",
        "rootCause": "Counting Off-By-One — Counted up in 6s and stopped one multiple early, at \\(66\\); \\(6 × 11 = 66\\), not \\(72\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-FACTORS:d9-B",
        "description": "Chose \\(72 = 6 × 6\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Copied the \\(6\\) into the blank as if the partner equalled the factor; \\(6 × 6 = 36\\), not \\(72\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G6-BORROW:d9-D",
        "description": "Chose \\(72 = 6 × 9\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed the \\(9\\) from \\(8 × 9 = 72\\) and kept the \\(6\\); but \\(6 × 9 = 54\\), not \\(72\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(15\\) is a cube number",
        "correct": false,
        "feedback": "Chose \\(15\\) is a cube number. Multiplied \\(5 × 3 = 15\\), using the \\(3\\) of the cube as a multiplier instead of using \\(5\\) three times; \\(5 × 5 × 5 = 125\\).",
        "misconceptionId": "G6-ROOT:d10-A"
      },
      {
        "text": "\\(25\\) is a cube number",
        "correct": false,
        "feedback": "Chose \\(25\\) is a cube number. Multiplied \\(5 × 5 = 25\\) and stopped after two fives, which makes a square; a cube needs \\(5 × 5 × 5 = 125\\).",
        "misconceptionId": "G6-ROOT:d10-B"
      },
      {
        "text": "\\(75\\) is a cube number",
        "correct": false,
        "feedback": "Chose \\(75\\) is a cube number. Multiplied \\(5 × 5 = 25\\) and then \\(25 × 3 = 75\\) instead of \\(25 × 5\\); \\(5 × 5 × 5 = 125\\).",
        "misconceptionId": "G6-WRONGOP:d10-C"
      },
      {
        "text": "\\(125\\) is a cube number",
        "correct": true,
        "feedback": "Correct. \\(5 × 5 × 5 = 125\\)."
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d10-A",
        "description": "Chose \\(15\\) is a cube number",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(5 × 3 = 15\\), using the \\(3\\) of the cube as a multiplier instead of using \\(5\\) three times; \\(5 × 5 × 5 = 125\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d10-B",
        "description": "Chose \\(25\\) is a cube number",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(5 × 5 = 25\\) and stopped after two fives, which makes a square; a cube needs \\(5 × 5 × 5 = 125\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-WRONGOP:d10-C",
        "description": "Chose \\(75\\) is a cube number",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(5 × 5 = 25\\) and then \\(25 × 3 = 75\\) instead of \\(25 × 5\\); \\(5 × 5 × 5 = 125\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Find the LCM of \\(15\\) and \\(20\\).",
    "options": [
      {
        "text": "LCM = \\(300\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(300\\). Multiplied \\(15 × 20 = 300\\), a common multiple but not the lowest, because \\(15\\) and \\(20\\) share the factor \\(5\\).",
        "misconceptionId": "G6-HCFLCM:d11-A"
      },
      {
        "text": "LCM = \\(60\\)",
        "correct": true,
        "feedback": "Correct. Multiples of \\(15\\) are \\(15\\), \\(30\\), \\(45\\), \\(60\\) and of \\(20\\) are \\(20\\), \\(40\\), \\(60\\); the lowest in both is \\(60\\)."
      },
      {
        "text": "LCM = \\(5\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(5\\). Found the highest common factor (\\(1\\), \\(3\\), \\(5\\), \\(15\\) and \\(1\\), \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(20\\) share \\(5\\)) instead of the lowest common multiple.",
        "misconceptionId": "G6-HCFLCM:d11-C"
      },
      {
        "text": "LCM = \\(45\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(45\\). Listed multiples of \\(15\\) (\\(15\\), \\(30\\), \\(45\\)) and stopped at \\(45\\) without testing \\(20\\): \\(20 × 2 = 40\\) and \\(20 × 3 = 60\\), so \\(45\\) is not one.",
        "misconceptionId": "G6-MULTIPLES:d11-D"
      }
    ],
    "backward": "Common multiples, from Stage 6, extended here beyond finding common multiples to choosing the lowest one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d11-A",
        "description": "Chose LCM = \\(300\\)",
        "rootCause": "HCF and LCM Confused — Multiplied \\(15 × 20 = 300\\), a common multiple but not the lowest, because \\(15\\) and \\(20\\) share the factor \\(5\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d11-C",
        "description": "Chose LCM = \\(5\\)",
        "rootCause": "HCF and LCM Confused — Found the highest common factor (\\(1\\), \\(3\\), \\(5\\), \\(15\\) and \\(1\\), \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(20\\) share \\(5\\)) instead of the lowest common multiple.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d11-D",
        "description": "Chose LCM = \\(45\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Listed multiples of \\(15\\) (\\(15\\), \\(30\\), \\(45\\)) and stopped at \\(45\\) without testing \\(20\\): \\(20 × 2 = 40\\) and \\(20 × 3 = 60\\), so \\(45\\) is not one.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Every even number is a multiple of \\(4\\): which disproves it?",
    "options": [
      {
        "text": "\\(n = 18\\)",
        "correct": true,
        "feedback": "Correct. \\(18\\) is even, but \\(4 × 4 = 16\\) and \\(4 × 5 = 20\\) skip it, so \\(18\\) is not a multiple of \\(4\\)."
      },
      {
        "text": "\\(n = 12\\)",
        "correct": false,
        "feedback": "Chose \\(n = 12\\). Tested \\(12 ÷ 4 = 3\\) exactly, so \\(12\\) is an even multiple of \\(4\\) that agrees with the claim, and an agreeing example cannot disprove it.",
        "misconceptionId": "G6-COUNTEREX:d12-B"
      },
      {
        "text": "\\(n = 9\\)",
        "correct": false,
        "feedback": "Chose \\(n = 9\\). Picked a number that is not a multiple of \\(4\\), but \\(9\\) is odd, so a claim about even numbers says nothing about it.",
        "misconceptionId": "G6-COUNTEREX:d12-C"
      },
      {
        "text": "\\(n = 4\\)",
        "correct": false,
        "feedback": "Chose \\(n = 4\\). Decided \\(4\\) is not a multiple of \\(4\\) because it is the divisor itself, but \\(4 × 1 = 4\\) makes it one.",
        "misconceptionId": "G6-FACTFAMILY:d12-D"
      }
    ],
    "backward": "Multiples, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNTEREX:d12-B",
        "description": "Chose \\(n = 12\\)",
        "rootCause": "Claim Accepted Without Checking It — Tested \\(12 ÷ 4 = 3\\) exactly, so \\(12\\) is an even multiple of \\(4\\) that agrees with the claim, and an agreeing example cannot disprove it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d12-C",
        "description": "Chose \\(n = 9\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a number that is not a multiple of \\(4\\), but \\(9\\) is odd, so a claim about even numbers says nothing about it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-FACTFAMILY:d12-D",
        "description": "Chose \\(n = 4\\)",
        "rootCause": "Wrong Inverse Fact Used (Fact Family) — Decided \\(4\\) is not a multiple of \\(4\\) because it is the divisor itself, but \\(4 × 1 = 4\\) makes it one.",
        "remediation": "A fact family keeps the same three numbers: 3 × 7 = 21, 21 ÷ 3 = 7, 21 ÷ 7 = 3. Read the fact backwards to divide."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(343\\) is divisible by \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(343\\) is divisible by \\(3\\). Looked at the last digit \\(3\\) and stopped, but the test adds all the digits: \\(3 + 4 + 3 = 10\\), and \\(3\\) does not divide \\(10\\).",
        "misconceptionId": "G6-DIVRULE:d13-A"
      },
      {
        "text": "\\(295\\) is divisible by \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(295\\) is divisible by \\(3\\). Checked for a last digit of \\(5\\), which is the test for \\(5\\). Adding the digits gives \\(2 + 9 + 5 = 16\\), and \\(3\\) does not divide \\(16\\).",
        "misconceptionId": "G6-DIVRULE:d13-B"
      },
      {
        "text": "\\(478\\) is divisible by \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(478\\) is divisible by \\(3\\). Checked that it is even, which is the test for \\(2\\). Adding the digits gives \\(4 + 7 + 8 = 19\\), and \\(3\\) does not divide \\(19\\).",
        "misconceptionId": "G6-DIVTEST:d13-C"
      },
      {
        "text": "\\(462\\) is divisible by \\(3\\)",
        "correct": true,
        "feedback": "Correct. Add the digits: \\(4 + 6 + 2 = 12\\), and \\(3\\) divides \\(12\\), so \\(3\\) divides \\(462\\)."
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d13-A",
        "description": "Chose \\(343\\) is divisible by \\(3\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked at the last digit \\(3\\) and stopped, but the test adds all the digits: \\(3 + 4 + 3 = 10\\), and \\(3\\) does not divide \\(10\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-DIVRULE:d13-B",
        "description": "Chose \\(295\\) is divisible by \\(3\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Checked for a last digit of \\(5\\), which is the test for \\(5\\).",
        "remediation": "Adding the digits gives \\(2 + 9 + 5 = 16\\), and \\(3\\) does not divide \\(16\\)."
      },
      {
        "misconceptionId": "G6-DIVTEST:d13-C",
        "description": "Chose \\(478\\) is divisible by \\(3\\)",
        "rootCause": "Divisibility Test Misapplied — Checked that it is even, which is the test for \\(2\\).",
        "remediation": "Adding the digits gives \\(4 + 7 + 8 = 19\\), and \\(3\\) does not divide \\(19\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Which is \\(2^{5}\\) written as a product?",
    "options": [
      {
        "text": "\\(2 × 2 × 2 × 2\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 2 × 2 × 2\\). Wrote four 2s, one fewer than the index \\(5\\), by counting the four × signs. \\(2^{5}\\) needs five 2s.",
        "misconceptionId": "G6-INDEX:d14-A"
      },
      {
        "text": "\\(2 × 2 × 2 × 2 × 2\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{5}\\) repeats the base \\(2\\) five times: \\(2 × 2 × 2 × 2 × 2 = 32\\)."
      },
      {
        "text": "\\(2 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 5\\). Multiplied the base by the index, \\(2 × 5 = 10\\), instead of repeating the base. \\(2^{5}\\) uses five 2s.",
        "misconceptionId": "G6-INDEX:d14-C"
      },
      {
        "text": "\\(5 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(5 × 5\\). Swapped base and index, reading \\(2^{5}\\) as \\(5^{2}\\), which is \\(5 × 5 = 25\\). The base \\(2\\) is the repeated number, written five times.",
        "misconceptionId": "G6-INDEX:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no index notation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:d14-A",
        "description": "Chose \\(2 × 2 × 2 × 2\\)",
        "rootCause": "Power Worked as Base Times Index — Wrote four 2s, one fewer than the index \\(5\\), by counting the four × signs.",
        "remediation": "\\(2^{5}\\) needs five 2s."
      },
      {
        "misconceptionId": "G6-INDEX:d14-C",
        "description": "Chose \\(2 × 5\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the index, \\(2 × 5 = 10\\), instead of repeating the base.",
        "remediation": "\\(2^{5}\\) uses five 2s."
      },
      {
        "misconceptionId": "G6-INDEX:d14-D",
        "description": "Chose \\(5 × 5\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped base and index, reading \\(2^{5}\\) as \\(5^{2}\\), which is \\(5 × 5 = 25\\).",
        "remediation": "The base \\(2\\) is the repeated number, written five times."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "One factor of \\(12\\) is missing: \\(1\\); \\(2\\); \\(3\\); \\(6\\); \\(12\\). Which?",
    "options": [
      {
        "text": "Missing factor: \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 4 = 12\\), so \\(4\\) pairs with \\(3\\) and completes the list \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(12\\)."
      },
      {
        "text": "Missing factor: \\(9\\)",
        "correct": false,
        "feedback": "Chose Missing factor: \\(9\\). Subtracted \\(12 − 3 = 9\\) to find a partner for \\(3\\); but \\(12 ÷ 9\\) leaves remainder \\(3\\), so \\(9\\) is not a factor.",
        "misconceptionId": "G6-REMAINDER:d15-B"
      },
      {
        "text": "Missing factor: \\(5\\)",
        "correct": false,
        "feedback": "Chose Missing factor: \\(5\\). Saw gaps at \\(4\\) and \\(5\\) in the run from \\(1\\) to \\(6\\) and picked the later one; but \\(12 ÷ 5\\) leaves remainder \\(2\\).",
        "misconceptionId": "G6-REMAINDER:d15-C"
      },
      {
        "text": "Missing factor: \\(7\\)",
        "correct": false,
        "feedback": "Chose Missing factor: \\(7\\). Counted on one past \\(6\\) as the next number in the list; but \\(12 ÷ 7\\) leaves remainder \\(5\\).",
        "misconceptionId": "G6-REMAINDER:d15-D"
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REMAINDER:d15-B",
        "description": "Chose Missing factor: \\(9\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Subtracted \\(12 − 3 = 9\\) to find a partner for \\(3\\); but \\(12 ÷ 9\\) leaves remainder \\(3\\), so \\(9\\) is not a factor.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G6-REMAINDER:d15-C",
        "description": "Chose Missing factor: \\(5\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Saw gaps at \\(4\\) and \\(5\\) in the run from \\(1\\) to \\(6\\) and picked the later one; but \\(12 ÷ 5\\) leaves remainder \\(2\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G6-REMAINDER:d15-D",
        "description": "Chose Missing factor: \\(7\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Counted on one past \\(6\\) as the next number in the list; but \\(12 ÷ 7\\) leaves remainder \\(5\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "What is \\(\\sqrt{196}\\)?",
    "options": [
      {
        "text": "\\(\\sqrt{196} = 13\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{196} = 13\\). Stopped at \\(13 × 13 = 169\\), which falls short of \\(196\\), without testing the next whole number; \\(14 × 14 = 196\\).",
        "misconceptionId": "G6-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(\\sqrt{196} = 98\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{196} = 98\\). Halved \\(196\\) instead of finding the number that multiplies by itself to give \\(196\\); \\(196 ÷ 2 = 98\\), but \\(14 × 14 = 196\\).",
        "misconceptionId": "G6-WRONGOP:d16-B"
      },
      {
        "text": "\\(\\sqrt{196} = 14\\)",
        "correct": true,
        "feedback": "Correct. \\(14 × 14 = 196\\)."
      },
      {
        "text": "\\(\\sqrt{196} = 392\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{196} = 392\\). Doubled \\(196\\) instead of taking a root; \\(196 × 2 = 392\\), but \\(14 × 14 = 196\\).",
        "misconceptionId": "G6-ROOT:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d16-A",
        "description": "Chose \\(\\sqrt{196} = 13\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped at \\(13 × 13 = 169\\), which falls short of \\(196\\), without testing the next whole number; \\(14 × 14 = 196\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d16-B",
        "description": "Chose \\(\\sqrt{196} = 98\\)",
        "rootCause": "Wrong Operation Substituted — Halved \\(196\\) instead of finding the number that multiplies by itself to give \\(196\\); \\(196 ÷ 2 = 98\\), but \\(14 × 14 = 196\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-ROOT:d16-D",
        "description": "Chose \\(\\sqrt{196} = 392\\)",
        "rootCause": "Square and Cube Roots Confused — Doubled \\(196\\) instead of taking a root; \\(196 × 2 = 392\\), but \\(14 × 14 = 196\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Find the HCF of \\(8\\) and \\(15\\).",
    "options": [
      {
        "text": "HCF = \\(3\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(3\\). Picked \\(3\\) because it divides \\(15\\), but never tested it on \\(8\\): \\(3 × 2 = 6\\) and \\(3 × 3 = 9\\), so \\(3\\) does not divide \\(8\\).",
        "misconceptionId": "G6-WRONGOP:d17-A"
      },
      {
        "text": "HCF = \\(120\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(120\\). Multiplied \\(8 × 15 = 120\\), which is a common multiple, the LCM here, instead of a common factor.",
        "misconceptionId": "G6-HCFLCM:d17-B"
      },
      {
        "text": "HCF = \\(8\\)",
        "correct": false,
        "feedback": "Chose HCF = \\(8\\). Handed back the smaller number, but \\(8 × 1 = 8\\) and \\(8 × 2 = 16\\), so \\(8\\) does not divide \\(15\\).",
        "misconceptionId": "G6-COMPARE:d17-C"
      },
      {
        "text": "HCF = \\(1\\)",
        "correct": true,
        "feedback": "Correct. Factors of \\(8\\) are \\(1\\), \\(2\\), \\(4\\), \\(8\\) and of \\(15\\) are \\(1\\), \\(3\\), \\(5\\), \\(15\\); only \\(1\\) is in both lists."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d17-A",
        "description": "Chose HCF = \\(3\\)",
        "rootCause": "Wrong Operation Substituted — Picked \\(3\\) because it divides \\(15\\), but never tested it on \\(8\\): \\(3 × 2 = 6\\) and \\(3 × 3 = 9\\), so \\(3\\) does not divide \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-HCFLCM:d17-B",
        "description": "Chose HCF = \\(120\\)",
        "rootCause": "HCF and LCM Confused — Multiplied \\(8 × 15 = 120\\), which is a common multiple, the LCM here, instead of a common factor.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-COMPARE:d17-C",
        "description": "Chose HCF = \\(8\\)",
        "rootCause": "Values Not Actually Compared — Handed back the smaller number, but \\(8 × 1 = 8\\) and \\(8 × 2 = 16\\), so \\(8\\) does not divide \\(15\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Two numbers have HCF \\(6\\). Which pair could they be?",
    "options": [
      {
        "text": "\\(2\\) and \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) and \\(3\\). Multiplied \\(2 × 3 = 6\\), which is the LCM of the pair, and gave it where the HCF was asked; the HCF of \\(2\\) and \\(3\\) is \\(1\\).",
        "misconceptionId": "G6-HCFLCM:d18-A"
      },
      {
        "text": "\\(8\\) and \\(14\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) and \\(14\\). Subtracted \\(14 − 8 = 6\\) and treated the difference as the HCF; the HCF of \\(8\\) and \\(14\\) is \\(2\\).",
        "misconceptionId": "G6-HCFLCM:d18-B"
      },
      {
        "text": "\\(12\\) and \\(18\\)",
        "correct": true,
        "feedback": "Correct. The common factors of \\(12\\) and \\(18\\) are \\(1\\), \\(2\\), \\(3\\) and \\(6\\), and the highest is \\(6\\)."
      },
      {
        "text": "\\(6\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(9\\). Handed back the \\(6\\) from the stem as the HCF, but \\(6\\) does not divide \\(9\\); the HCF of \\(6\\) and \\(9\\) is \\(3\\).",
        "misconceptionId": "G6-HCFLCM:d18-D"
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6, extended here beyond finding factors to the highest common one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d18-A",
        "description": "Chose \\(2\\) and \\(3\\)",
        "rootCause": "HCF and LCM Confused — Multiplied \\(2 × 3 = 6\\), which is the LCM of the pair, and gave it where the HCF was asked; the HCF of \\(2\\) and \\(3\\) is \\(1\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d18-B",
        "description": "Chose \\(8\\) and \\(14\\)",
        "rootCause": "HCF and LCM Confused — Subtracted \\(14 − 8 = 6\\) and treated the difference as the HCF; the HCF of \\(8\\) and \\(14\\) is \\(2\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d18-D",
        "description": "Chose \\(6\\) and \\(9\\)",
        "rootCause": "HCF and LCM Confused — Handed back the \\(6\\) from the stem as the HCF, but \\(6\\) does not divide \\(9\\); the HCF of \\(6\\) and \\(9\\) is \\(3\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Is \\(738\\) divisible by \\(9\\), and why?",
    "options": [
      {
        "text": "No, because \\(7 + 3 + 8 = 18\\), which is not \\(9\\)",
        "correct": false,
        "feedback": "Chose No, because \\(7 + 3 + 8 = 18\\), which is not \\(9\\). Added the digits correctly to \\(18\\) but required the sum to equal \\(9\\) exactly. The test only needs \\(9\\) to divide it: \\(18 ÷ 9 = 2\\).",
        "misconceptionId": "G6-DIVRULE:d19-A"
      },
      {
        "text": "Yes, because \\(7 + 3 + 8 = 18\\), which \\(9\\) divides",
        "correct": true,
        "feedback": "Correct. Add the digits: \\(7 + 3 + 8 = 18\\), and \\(9\\) divides \\(18\\), so \\(9\\) divides \\(738\\) \\((738 ÷ 9 = 82)\\)."
      },
      {
        "text": "No, because \\(738\\) is even",
        "correct": false,
        "feedback": "Chose No, because \\(738\\) is even. Treated an even number as unable to be a multiple of \\(9\\), but \\(18\\) is even and \\(9 × 2 = 18\\). The digit sum decides: \\(7 + 3 + 8 = 18\\).",
        "misconceptionId": "G6-PARITY:d19-C"
      },
      {
        "text": "No, because \\(738\\) does not end in \\(9\\)",
        "correct": false,
        "feedback": "Chose No, because \\(738\\) does not end in \\(9\\). Looked for a last digit of \\(9\\), but the test for \\(9\\) adds all the digits: \\(7 + 3 + 8 = 18\\), and \\(18 ÷ 9 = 2\\).",
        "misconceptionId": "G6-DIVRULE:d19-D"
      }
    ],
    "backward": "Tests of divisibility by \\(2\\), \\(4\\), \\(5\\), \\(10\\), \\(25\\) and \\(100\\), from Stage 6, extended here beyond those six divisors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:d19-A",
        "description": "Chose No, because \\(7 + 3 + 8 = 18\\), which is not \\(9\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits correctly to \\(18\\) but required the sum to equal \\(9\\) exactly.",
        "remediation": "The test only needs \\(9\\) to divide it: \\(18 ÷ 9 = 2\\)."
      },
      {
        "misconceptionId": "G6-PARITY:d19-C",
        "description": "Chose No, because \\(738\\) is even",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Treated an even number as unable to be a multiple of \\(9\\), but \\(18\\) is even and \\(9 × 2 = 18\\).",
        "remediation": "The digit sum decides: \\(7 + 3 + 8 = 18\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:d19-D",
        "description": "Chose No, because \\(738\\) does not end in \\(9\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked for a last digit of \\(9\\), but the test for \\(9\\) adds all the digits: \\(7 + 3 + 8 = 18\\), and \\(18 ÷ 9 = 2\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Find the value of \\(6^{3}\\).",
    "options": [
      {
        "text": "\\(6^{3} = 216\\)",
        "correct": true,
        "feedback": "Correct. \\(6^{3}\\) means three 6s: \\(6 × 6 × 6 = 36 × 6 = 216\\)."
      },
      {
        "text": "\\(6^{3} = 36\\)",
        "correct": false,
        "feedback": "Chose \\(6^{3} = 36\\). Multiplied only two 6s, \\(6 × 6 = 36\\), one factor too few. The index \\(3\\) asks for three 6s, giving \\(216\\).",
        "misconceptionId": "G6-FACTORS:d20-B"
      },
      {
        "text": "\\(6^{3} = 18\\)",
        "correct": false,
        "feedback": "Chose \\(6^{3} = 18\\). Multiplied the base by the index, \\(6 × 3 = 18\\), instead of using three 6s. \\(6 × 6 × 6 = 216\\).",
        "misconceptionId": "G6-INDEX:d20-C"
      },
      {
        "text": "\\(6^{3} = 729\\)",
        "correct": false,
        "feedback": "Chose \\(6^{3} = 729\\). Swapped base and index and worked \\(3^{6} = 3 × 3 × 3 × 3 × 3 × 3 = 729\\). The base is \\(6\\), used three times, so \\(6^{3} = 216\\).",
        "misconceptionId": "G6-INDEX:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no index notation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FACTORS:d20-B",
        "description": "Chose \\(6^{3} = 36\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied only two 6s, \\(6 × 6 = 36\\), one factor too few.",
        "remediation": "The index \\(3\\) asks for three 6s, giving \\(216\\)."
      },
      {
        "misconceptionId": "G6-INDEX:d20-C",
        "description": "Chose \\(6^{3} = 18\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the index, \\(6 × 3 = 18\\), instead of using three 6s.",
        "remediation": "\\(6 × 6 × 6 = 216\\)."
      },
      {
        "misconceptionId": "G6-INDEX:d20-D",
        "description": "Chose \\(6^{3} = 729\\)",
        "rootCause": "Power Worked as Base Times Index — Swapped base and index and worked \\(3^{6} = 3 × 3 × 3 × 3 × 3 × 3 = 729\\).",
        "remediation": "The base is \\(6\\), used three times, so \\(6^{3} = 216\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Is \\(91\\) prime, and why?",
    "options": [
      {
        "text": "Yes, because \\(2\\), \\(3\\) and \\(5\\) do not divide it",
        "correct": false,
        "feedback": "Chose Yes, because \\(2\\), \\(3\\) and \\(5\\) do not divide it. Tested only \\(2\\), \\(3\\) and \\(5\\) and stopped; \\(7\\) divides \\(91\\) because \\(7 × 13 = 91\\).",
        "misconceptionId": "G6-INCOMPLETE:d21-A"
      },
      {
        "text": "Yes, because \\(91\\) is odd",
        "correct": false,
        "feedback": "Chose Yes, because \\(91\\) is odd. Took odd to mean prime; but \\(9\\) and \\(15\\) are odd and not prime, and \\(7 × 13 = 91\\).",
        "misconceptionId": "G6-PRIME:d21-B"
      },
      {
        "text": "No, \\(91 = 7 × 13\\)",
        "correct": true,
        "feedback": "Correct. \\(91 ÷ 7 = 13\\), so \\(91 = 7 × 13\\) has factors besides \\(1\\) and \\(91\\)."
      },
      {
        "text": "No, \\(91 = 3 × 31\\)",
        "correct": false,
        "feedback": "Chose No, \\(91 = 3 × 31\\). Gave the right verdict but multiplied \\(3 × 31\\) as \\(91\\); \\(3 × 31 = 93\\), and the true pair is \\(7 × 13\\).",
        "misconceptionId": "G6-TABLES:d21-D"
      }
    ],
    "backward": "Prime numbers to \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d21-A",
        "description": "Chose Yes, because \\(2\\), \\(3\\) and \\(5\\) do not divide it",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested only \\(2\\), \\(3\\) and \\(5\\) and stopped; \\(7\\) divides \\(91\\) because \\(7 × 13 = 91\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-PRIME:d21-B",
        "description": "Chose Yes, because \\(91\\) is odd",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Took odd to mean prime; but \\(9\\) and \\(15\\) are odd and not prime, and \\(7 × 13 = 91\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-TABLES:d21-D",
        "description": "Chose No, \\(91 = 3 × 31\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Gave the right verdict but multiplied \\(3 × 31\\) as \\(91\\); \\(3 × 31 = 93\\), and the true pair is \\(7 × 13\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "What is \\(\\sqrt[3]{216}\\)?",
    "options": [
      {
        "text": "\\(\\sqrt[3]{216} = 72\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{216} = 72\\). Divided \\(216\\) by \\(3\\) as if a cube root were a third; \\(216 ÷ 3 = 72\\), but \\(6 × 6 × 6 = 216\\).",
        "misconceptionId": "G6-ROOT:d22-A"
      },
      {
        "text": "\\(\\sqrt[3]{216} = 36\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{216} = 36\\). Multiplied \\(6 × 6 = 36\\) and stopped after two sixes, which makes a square; three sixes give \\(6 × 6 × 6 = 216\\).",
        "misconceptionId": "G6-ROOT:d22-B"
      },
      {
        "text": "\\(\\sqrt[3]{216} = 18\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{216} = 18\\). Multiplied \\(6 × 3 = 18\\), using the \\(3\\) of the cube root as a multiplier instead of using \\(6\\) three times; \\(6 × 6 × 6 = 216\\).",
        "misconceptionId": "G6-ROOT:d22-C"
      },
      {
        "text": "\\(\\sqrt[3]{216} = 6\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 6 × 6 = 216\\)."
      }
    ],
    "backward": "Extended here beyond Stage 6, which has no squares, cubes or roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:d22-A",
        "description": "Chose \\(\\sqrt[3]{216} = 72\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(216\\) by \\(3\\) as if a cube root were a third; \\(216 ÷ 3 = 72\\), but \\(6 × 6 × 6 = 216\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d22-B",
        "description": "Chose \\(\\sqrt[3]{216} = 36\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(6 × 6 = 36\\) and stopped after two sixes, which makes a square; three sixes give \\(6 × 6 × 6 = 216\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:d22-C",
        "description": "Chose \\(\\sqrt[3]{216} = 18\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(6 × 3 = 18\\), using the \\(3\\) of the cube root as a multiplier instead of using \\(6\\) three times; \\(6 × 6 × 6 = 216\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Find the LCM of \\(18\\) and \\(24\\).",
    "options": [
      {
        "text": "LCM = \\(72\\)",
        "correct": true,
        "feedback": "Correct. Multiples of \\(18\\) are \\(18\\), \\(36\\), \\(54\\), \\(72\\) and of \\(24\\) are \\(24\\), \\(48\\), \\(72\\); the lowest in both is \\(72\\)."
      },
      {
        "text": "LCM = \\(432\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(432\\). Multiplied \\(18 × 24 = 432\\), a common multiple but not the lowest, because \\(18\\) and \\(24\\) share the factor \\(6\\).",
        "misconceptionId": "G6-HCFLCM:d23-B"
      },
      {
        "text": "LCM = \\(42\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(42\\). Added \\(18 + 24 = 42\\) as if joining the numbers gave a common multiple; but \\(18 × 2 = 36\\) and \\(18 × 3 = 54\\), so \\(42\\) is not a multiple of \\(18\\).",
        "misconceptionId": "G6-HCFLCM:d23-C"
      },
      {
        "text": "LCM = \\(54\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(54\\). Listed multiples of \\(18\\) (\\(18\\), \\(36\\), \\(54\\)) and stopped at \\(54\\) without testing \\(24\\): \\(24 × 2 = 48\\) and \\(24 × 3 = 72\\), so \\(54\\) is not one.",
        "misconceptionId": "G6-MULTIPLES:d23-D"
      }
    ],
    "backward": "Common multiples, from Stage 6, extended here beyond finding common multiples to choosing the lowest one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d23-B",
        "description": "Chose LCM = \\(432\\)",
        "rootCause": "HCF and LCM Confused — Multiplied \\(18 × 24 = 432\\), a common multiple but not the lowest, because \\(18\\) and \\(24\\) share the factor \\(6\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d23-C",
        "description": "Chose LCM = \\(42\\)",
        "rootCause": "HCF and LCM Confused — Added \\(18 + 24 = 42\\) as if joining the numbers gave a common multiple; but \\(18 × 2 = 36\\) and \\(18 × 3 = 54\\), so \\(42\\) is not a multiple of \\(18\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d23-D",
        "description": "Chose LCM = \\(54\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Listed multiples of \\(18\\) (\\(18\\), \\(36\\), \\(54\\)) and stopped at \\(54\\) without testing \\(24\\): \\(24 × 2 = 48\\) and \\(24 × 3 = 72\\), so \\(54\\) is not one.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Which list shows every odd prime below \\(20\\)?",
    "options": [
      {
        "text": "\\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\). Listed every prime below \\(20\\) and kept \\(2\\), but \\(2\\) is even, so it is not an odd prime.",
        "misconceptionId": "G6-PRIME:d24-A"
      },
      {
        "text": "\\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "correct": true,
        "feedback": "Correct. The primes below \\(20\\) are \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\) and \\(19\\), and removing the even prime \\(2\\) leaves these seven."
      },
      {
        "text": "\\(1\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\). Counted \\(1\\) as a prime, but \\(1\\) has only one factor and a prime has exactly two.",
        "misconceptionId": "G6-PRIME:d24-C"
      },
      {
        "text": "\\(3\\), \\(5\\), \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), \\(5\\), \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\). Added \\(9\\) because it is odd, but \\(9 = 3 × 3\\) has the factor \\(3\\), so it is not prime.",
        "misconceptionId": "G6-PRIME:d24-D"
      }
    ],
    "backward": "Prime numbers to \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:d24-A",
        "description": "Chose \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Listed every prime below \\(20\\) and kept \\(2\\), but \\(2\\) is even, so it is not an odd prime.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d24-C",
        "description": "Chose \\(1\\), \\(3\\), \\(5\\), \\(7\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(1\\) as a prime, but \\(1\\) has only one factor and a prime has exactly two.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:d24-D",
        "description": "Chose \\(3\\), \\(5\\), \\(7\\), \\(9\\), \\(11\\), \\(13\\), \\(17\\), \\(19\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Added \\(9\\) because it is odd, but \\(9 = 3 × 3\\) has the factor \\(3\\), so it is not prime.",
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
    "clusterName": "Divisibility tests",
    "question": "True or false: \\(861\\) is a multiple of \\(3\\). Why?",
    "options": [
      {
        "text": "False, because \\(861\\) ends in \\(1\\), not \\(3\\), \\(6\\) or \\(9\\)",
        "correct": false,
        "feedback": "Chose False, because \\(861\\) ends in \\(1\\), not \\(3\\), \\(6\\) or \\(9\\). Looked at the last digit only, but the test for \\(3\\) adds every digit: \\(8 + 6 + 1 = 15\\), and \\(3\\) divides \\(15\\).",
        "misconceptionId": "G6-DIVRULE:r1-A"
      },
      {
        "text": "True, because \\(8 × 6 × 1 = 48\\), which \\(3\\) divides",
        "correct": false,
        "feedback": "Chose True, because \\(8 × 6 × 1 = 48\\), which \\(3\\) divides. Multiplied the digits instead of adding them; \\(48\\) happens to be divisible by \\(3\\) but the test adds: \\(8 + 6 + 1 = 15\\).",
        "misconceptionId": "G6-OPSWAP:r1-B"
      },
      {
        "text": "False, because \\(861\\) is odd",
        "correct": false,
        "feedback": "Chose False, because \\(861\\) is odd. Assumed an odd number cannot be a multiple of \\(3\\), but \\(3 × 287 = 861\\) and \\(3\\) itself is odd. The digit sum \\(8 + 6 + 1 = 15\\) settles it.",
        "misconceptionId": "G6-PARITY:r1-C"
      },
      {
        "text": "True, because \\(8 + 6 + 1 = 15\\), which \\(3\\) divides",
        "correct": true,
        "feedback": "Correct. Add the digits: \\(8 + 6 + 1 = 15\\), and \\(3\\) divides \\(15\\), so \\(3\\) divides \\(861\\) \\((861 ÷ 3 = 287)\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the digit-sum test for \\(9\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:r1-A",
        "description": "Chose False, because \\(861\\) ends in \\(1\\), not \\(3\\), \\(6\\) or \\(9\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked at the last digit only, but the test for \\(3\\) adds every digit: \\(8 + 6 + 1 = 15\\), and \\(3\\) divides \\(15\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-OPSWAP:r1-B",
        "description": "Chose True, because \\(8 × 6 × 1 = 48\\), which \\(3\\) divides",
        "rootCause": "Wrong Operation Substituted — Multiplied the digits instead of adding them; \\(48\\) happens to be divisible by \\(3\\) but the test adds: \\(8 + 6 + 1 = 15\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PARITY:r1-C",
        "description": "Chose False, because \\(861\\) is odd",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed an odd number cannot be a multiple of \\(3\\), but \\(3 × 287 = 861\\) and \\(3\\) itself is odd.",
        "remediation": "The digit sum \\(8 + 6 + 1 = 15\\) settles it."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Which number is \\(7^{3}\\) equal to?",
    "options": [
      {
        "text": "\\(7^{3} = 147\\)",
        "correct": false,
        "feedback": "Chose \\(7^{3} = 147\\). Multiplied two 7s, then multiplied by the index, \\(7 × 7 × 3 = 147\\). The index counts a third \\(7\\), not a multiplier: \\(49 × 7 = 343\\).",
        "misconceptionId": "G6-INDEX:r2-A"
      },
      {
        "text": "\\(7^{3} = 343\\)",
        "correct": true,
        "feedback": "Correct. \\(7^{3}\\) means three 7s: \\(7 × 7 × 7 = 49 × 7 = 343\\)."
      },
      {
        "text": "\\(7^{3} = 73\\)",
        "correct": false,
        "feedback": "Chose \\(7^{3} = 73\\). Wrote the base and index side by side to read \\(7^{3}\\) as \\(73\\). The index says how many 7s multiply: \\(7 × 7 × 7 = 343\\).",
        "misconceptionId": "G6-INDEX:r2-C"
      },
      {
        "text": "\\(7^{3} = 21\\)",
        "correct": false,
        "feedback": "Chose \\(7^{3} = 21\\). Multiplied the base by the index, \\(7 × 3 = 21\\), instead of repeating the \\(7\\). Three 7s multiply to \\(343\\).",
        "misconceptionId": "G6-INDEX:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the value of a power.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:r2-A",
        "description": "Chose \\(7^{3} = 147\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied two 7s, then multiplied by the index, \\(7 × 7 × 3 = 147\\).",
        "remediation": "The index counts a third \\(7\\), not a multiplier: \\(49 × 7 = 343\\)."
      },
      {
        "misconceptionId": "G6-INDEX:r2-C",
        "description": "Chose \\(7^{3} = 73\\)",
        "rootCause": "Power Worked as Base Times Index — Wrote the base and index side by side to read \\(7^{3}\\) as \\(73\\).",
        "remediation": "The index says how many 7s multiply: \\(7 × 7 × 7 = 343\\)."
      },
      {
        "misconceptionId": "G6-INDEX:r2-D",
        "description": "Chose \\(7^{3} = 21\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the index, \\(7 × 3 = 21\\), instead of repeating the \\(7\\).",
        "remediation": "Three 7s multiply to \\(343\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(87\\) is not prime",
        "correct": true,
        "feedback": "Correct. \\(3 × 29 = 87\\), so \\(87\\) has a factor besides \\(1\\) and \\(87\\)."
      },
      {
        "text": "\\(1\\) is prime",
        "correct": false,
        "feedback": "Chose \\(1\\) is prime. Counted \\(1\\) as prime because nothing smaller divides it; but \\(1\\) has one factor and a prime has two.",
        "misconceptionId": "G6-PRIME:r3-B"
      },
      {
        "text": "\\(2\\) is not prime",
        "correct": false,
        "feedback": "Chose \\(2\\) is not prime. Treated \\(2\\) as composite because it is even; but \\(2\\) has exactly two factors, \\(1\\) and \\(2\\), so it is prime.",
        "misconceptionId": "G6-PRIME:r3-C"
      },
      {
        "text": "\\(57\\) is prime",
        "correct": false,
        "feedback": "Chose \\(57\\) is prime. Ruled out \\(2\\) and \\(5\\) only and called \\(57\\) prime; but \\(3 × 19 = 57\\), so \\(3\\) is a factor.",
        "misconceptionId": "G6-PRIME:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether a number is prime.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRIME:r3-B",
        "description": "Chose \\(1\\) is prime",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Counted \\(1\\) as prime because nothing smaller divides it; but \\(1\\) has one factor and a prime has two.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:r3-C",
        "description": "Chose \\(2\\) is not prime",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Treated \\(2\\) as composite because it is even; but \\(2\\) has exactly two factors, \\(1\\) and \\(2\\), so it is prime.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G6-PRIME:r3-D",
        "description": "Chose \\(57\\) is prime",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Ruled out \\(2\\) and \\(5\\) only and called \\(57\\) prime; but \\(3 × 19 = 57\\), so \\(3\\) is a factor.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "☐³ = \\(64\\)",
    "options": [
      {
        "text": "☐ = \\(32\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(32\\). Halved \\(64\\) as if cubing meant doubling; \\(64 ÷ 2 = 32\\), but \\(4 × 4 × 4 = 64\\).",
        "misconceptionId": "G6-ROOT:r4-A"
      },
      {
        "text": "☐ = \\(12\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(12\\). Multiplied \\(4 × 3 = 12\\), using the \\(3\\) of the cube as a multiplier instead of using \\(4\\) three times; \\(4 × 4 × 4 = 64\\).",
        "misconceptionId": "G6-ROOT:r4-B"
      },
      {
        "text": "☐ = \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 4 × 4 = 64\\)."
      },
      {
        "text": "☐ = \\(8\\)",
        "correct": false,
        "feedback": "Chose ☐ = \\(8\\). Took the square root of \\(64\\), since \\(8 × 8 = 64\\), and gave it as the cube root; \\(8 × 8 × 8 = 512\\), not \\(64\\).",
        "misconceptionId": "G6-ROOT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an exact cube root.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:r4-A",
        "description": "Chose ☐ = \\(32\\)",
        "rootCause": "Square and Cube Roots Confused — Halved \\(64\\) as if cubing meant doubling; \\(64 ÷ 2 = 32\\), but \\(4 × 4 × 4 = 64\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r4-B",
        "description": "Chose ☐ = \\(12\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(4 × 3 = 12\\), using the \\(3\\) of the cube as a multiplier instead of using \\(4\\) three times; \\(4 × 4 × 4 = 64\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r4-D",
        "description": "Chose ☐ = \\(8\\)",
        "rootCause": "Square and Cube Roots Confused — Took the square root of \\(64\\), since \\(8 × 8 = 64\\), and gave it as the cube root; \\(8 × 8 × 8 = 512\\), not \\(64\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "Which is the lowest common multiple of \\(16\\) and \\(24\\)?",
    "options": [
      {
        "text": "LCM = \\(96\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(96\\). Listed common multiples (\\(48\\), \\(96\\)) and took the second, \\(96 = 2 × 48\\), instead of the lowest, \\(48\\).",
        "misconceptionId": "G6-HCFLCM:r5-A"
      },
      {
        "text": "LCM = \\(48\\)",
        "correct": true,
        "feedback": "Correct. Multiples of \\(16\\) are \\(16\\), \\(32\\), \\(48\\) and of \\(24\\) are \\(24\\), \\(48\\); the lowest in both is \\(48\\)."
      },
      {
        "text": "LCM = \\(8\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(8\\). Found the highest common factor, \\(8\\), since \\(16 = 8 × 2\\) and \\(24 = 8 × 3\\), instead of the lowest common multiple.",
        "misconceptionId": "G6-HCFLCM:r5-C"
      },
      {
        "text": "LCM = \\(40\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(40\\). Added \\(16 + 24 = 40\\) as if joining the numbers gave a common multiple; but \\(16 × 2 = 32\\) and \\(16 × 3 = 48\\), so \\(40\\) is not a multiple of \\(16\\).",
        "misconceptionId": "G6-HCFLCM:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the lowest common multiple of two numbers by listing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:r5-A",
        "description": "Chose LCM = \\(96\\)",
        "rootCause": "HCF and LCM Confused — Listed common multiples (\\(48\\), \\(96\\)) and took the second, \\(96 = 2 × 48\\), instead of the lowest, \\(48\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:r5-C",
        "description": "Chose LCM = \\(8\\)",
        "rootCause": "HCF and LCM Confused — Found the highest common factor, \\(8\\), since \\(16 = 8 × 2\\) and \\(24 = 8 × 3\\), instead of the lowest common multiple.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:r5-D",
        "description": "Chose LCM = \\(40\\)",
        "rootCause": "HCF and LCM Confused — Added \\(16 + 24 = 40\\) as if joining the numbers gave a common multiple; but \\(16 × 2 = 32\\) and \\(16 × 3 = 48\\), so \\(40\\) is not a multiple of \\(16\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Which list shows every odd square number below \\(40\\)?",
    "options": [
      {
        "text": "\\(4\\), \\(16\\), \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), \\(16\\), \\(36\\). Listed the squares \\(2^{2}\\), \\(4^{2}\\) and \\(6^{2}\\), reading odd as even, so every number in the list is even.",
        "misconceptionId": "G6-ROOT:r6-A"
      },
      {
        "text": "\\(1\\), \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(9\\). Stopped after \\(3^{2} = 9\\) and missed \\(5^{2} = 25\\), which is still below \\(40\\).",
        "misconceptionId": "G6-OTHER:r6-B"
      },
      {
        "text": "\\(9\\), \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), \\(25\\). Left out \\(1\\), thinking it is not a square, but \\(1 × 1 = 1\\) makes \\(1\\) a square.",
        "misconceptionId": "G6-ROOT:r6-C"
      },
      {
        "text": "\\(1\\), \\(9\\), \\(25\\)",
        "correct": true,
        "feedback": "Correct. The squares below \\(40\\) are \\(1\\), \\(4\\), \\(9\\), \\(16\\), \\(25\\) and \\(36\\), and the odd ones are \\(1\\), \\(9\\) and \\(25\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for listing every number that meets a condition.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:r6-A",
        "description": "Chose \\(4\\), \\(16\\), \\(36\\)",
        "rootCause": "Square and Cube Roots Confused — Listed the squares \\(2^{2}\\), \\(4^{2}\\) and \\(6^{2}\\), reading odd as even, so every number in the list is even.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-OTHER:r6-B",
        "description": "Chose \\(1\\), \\(9\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Stopped after \\(3^{2} = 9\\) and missed \\(5^{2} = 25\\), which is still below \\(40\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-ROOT:r6-C",
        "description": "Chose \\(9\\), \\(25\\)",
        "rootCause": "Square and Cube Roots Confused — Left out \\(1\\), thinking it is not a square, but \\(1 × 1 = 1\\) makes \\(1\\) a square.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Divisibility tests",
    "question": "Which statement about multiples of \\(25\\) is true?",
    "options": [
      {
        "text": "\\(335\\) is a multiple of \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(335\\) is a multiple of \\(25\\). Saw that the last two digits \\(35\\) divide by \\(5\\) and stopped there; \\(25\\) needs the last two digits to be \\(00\\), \\(25\\), \\(50\\) or \\(75\\). \\(335 ÷ 25 = 13\\) remainder \\(10\\).",
        "misconceptionId": "G6-DIVRULE:r7-A"
      },
      {
        "text": "\\(190\\) is a multiple of \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(190\\) is a multiple of \\(25\\). Checked for a last digit of \\(0\\), as for \\(10\\), but the last two digits \\(90\\) are not \\(00\\), \\(25\\), \\(50\\) or \\(75\\). \\(190 ÷ 25 = 7\\) remainder \\(15\\).",
        "misconceptionId": "G6-DIVRULE:r7-B"
      },
      {
        "text": "\\(375\\) is a multiple of \\(25\\)",
        "correct": true,
        "feedback": "Correct. The last two digits \\(75\\) are \\(3 × 25\\), so \\(25\\) divides \\(375\\): \\(375 ÷ 25 = 15\\)."
      },
      {
        "text": "\\(997\\) is a multiple of \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(997\\) is a multiple of \\(25\\). Added the digits, \\(9 + 9 + 7 = 25\\), and took that sum as the sign of a multiple of \\(25\\); the test uses the last two digits, \\(97\\). \\(997 ÷ 25 = 39\\) remainder \\(22\\).",
        "misconceptionId": "G6-DIVRULE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the multiple of \\(10\\) by its last digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:r7-A",
        "description": "Chose \\(335\\) is a multiple of \\(25\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Saw that the last two digits \\(35\\) divide by \\(5\\) and stopped there; \\(25\\) needs the last two digits to be \\(00\\), \\(25\\), \\(50\\) or \\(75\\).",
        "remediation": "\\(335 ÷ 25 = 13\\) remainder \\(10\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:r7-B",
        "description": "Chose \\(190\\) is a multiple of \\(25\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Checked for a last digit of \\(0\\), as for \\(10\\), but the last two digits \\(90\\) are not \\(00\\), \\(25\\), \\(50\\) or \\(75\\).",
        "remediation": "\\(190 ÷ 25 = 7\\) remainder \\(15\\)."
      },
      {
        "misconceptionId": "G6-DIVRULE:r7-D",
        "description": "Chose \\(997\\) is a multiple of \\(25\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits, \\(9 + 9 + 7 = 25\\), and took that sum as the sign of a multiple of \\(25\\); the test uses the last two digits, \\(97\\).",
        "remediation": "\\(997 ÷ 25 = 39\\) remainder \\(22\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Indices",
    "question": "Which equation is true?",
    "options": [
      {
        "text": "\\(2^{6} = 64\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{6}\\) means six 2s: \\(2 × 2 × 2 × 2 × 2 × 2 = 64\\)."
      },
      {
        "text": "\\(2^{6} = 26\\)",
        "correct": false,
        "feedback": "Chose \\(2^{6} = 26\\). Wrote the base and index side by side to read \\(2^{6}\\) as \\(26\\). The index gives the number of 2s multiplied, which is \\(64\\).",
        "misconceptionId": "G6-INDEX:r8-B"
      },
      {
        "text": "\\(2^{6} = 12\\)",
        "correct": false,
        "feedback": "Chose \\(2^{6} = 12\\). Multiplied the base by the index, \\(2 × 6 = 12\\), instead of using six 2s. Six 2s multiply to \\(64\\).",
        "misconceptionId": "G6-INDEX:r8-C"
      },
      {
        "text": "\\(2^{6} = 8\\)",
        "correct": false,
        "feedback": "Chose \\(2^{6} = 8\\). Added the base and the index, \\(2 + 6 = 8\\), instead of repeating the base. Six 2s multiply to \\(64\\).",
        "misconceptionId": "G6-INDEX:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the value of a power.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INDEX:r8-B",
        "description": "Chose \\(2^{6} = 26\\)",
        "rootCause": "Power Worked as Base Times Index — Wrote the base and index side by side to read \\(2^{6}\\) as \\(26\\).",
        "remediation": "The index gives the number of 2s multiplied, which is \\(64\\)."
      },
      {
        "misconceptionId": "G6-INDEX:r8-C",
        "description": "Chose \\(2^{6} = 12\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base by the index, \\(2 × 6 = 12\\), instead of using six 2s.",
        "remediation": "Six 2s multiply to \\(64\\)."
      },
      {
        "misconceptionId": "G6-INDEX:r8-D",
        "description": "Chose \\(2^{6} = 8\\)",
        "rootCause": "Power Worked as Base Times Index — Added the base and the index, \\(2 + 6 = 8\\), instead of repeating the base.",
        "remediation": "Six 2s multiply to \\(64\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Factors, primes and prime factorisation",
    "question": "\\(84 = a × b\\). Which pair could a and b be?",
    "options": [
      {
        "text": "\\(6\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(8\\). Swapped the digits of \\(84\\) to make \\(48\\) and found a pair for that; \\(6 × 8 = 48\\), not \\(84\\).",
        "misconceptionId": "G6-DIGITORDER:r9-A"
      },
      {
        "text": "\\(8\\) and \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) and \\(10\\). Rounded \\(84\\) down to \\(80\\) to make it easier and used \\(8 × 10 = 80\\); this is \\(4\\) short of \\(84\\).",
        "misconceptionId": "G6-ROUND:r9-B"
      },
      {
        "text": "\\(7\\) and \\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(84 ÷ 7 = 12\\), so \\(7 × 12 = 84\\)."
      },
      {
        "text": "\\(7\\) and \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) and \\(11\\). Counted up in 7s and stopped one multiple early, at \\(77\\); \\(7 × 11 = 77\\), not \\(84\\).",
        "misconceptionId": "G6-COUNT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for completing a factor pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIGITORDER:r9-A",
        "description": "Chose \\(6\\) and \\(8\\)",
        "rootCause": "Digits Arranged in the Wrong Order — Swapped the digits of \\(84\\) to make \\(48\\) and found a pair for that; \\(6 × 8 = 48\\), not \\(84\\).",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G6-ROUND:r9-B",
        "description": "Chose \\(8\\) and \\(10\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(84\\) down to \\(80\\) to make it easier and used \\(8 × 10 = 80\\); this is \\(4\\) short of \\(84\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-COUNT:r9-D",
        "description": "Chose \\(7\\) and \\(11\\)",
        "rootCause": "Counting Off-By-One — Counted up in 7s and stopped one multiple early, at \\(77\\); \\(7 × 11 = 77\\), not \\(84\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Squares, cubes and roots",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(324\\) is a cube number between \\(300\\) and \\(400\\)",
        "correct": false,
        "feedback": "Chose \\(324\\) is a cube number between \\(300\\) and \\(400\\). Took \\(18 × 18 = 324\\), a square, for a cube; \\(6 × 6 × 6 = 216\\) and \\(7 × 7 × 7 = 343\\) skip \\(324\\).",
        "misconceptionId": "G6-ROOT:r10-A"
      },
      {
        "text": "\\(343\\) is a cube number between \\(300\\) and \\(400\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 7 × 7 = 343\\)."
      },
      {
        "text": "\\(378\\) is a cube number between \\(300\\) and \\(400\\)",
        "correct": false,
        "feedback": "Chose \\(378\\) is a cube number between \\(300\\) and \\(400\\). Treated \\(378\\) as a cube because \\(14 × 27 = 378\\) and \\(27\\) is a cube; but \\(7 × 7 × 7 = 343\\) and \\(8 × 8 × 8 = 512\\) skip \\(378\\).",
        "misconceptionId": "G6-ROOT:r10-C"
      },
      {
        "text": "\\(360\\) is a cube number between \\(300\\) and \\(400\\)",
        "correct": false,
        "feedback": "Chose \\(360\\) is a cube number between \\(300\\) and \\(400\\). Took \\(360\\) as a cube because it ends in \\(0\\) like the cube of \\(10\\); but \\(7 × 7 × 7 = 343\\) and \\(8 × 8 × 8 = 512\\) skip \\(360\\).",
        "misconceptionId": "G6-ROOT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for recognising a cube number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROOT:r10-A",
        "description": "Chose \\(324\\) is a cube number between \\(300\\) and \\(400\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(18 × 18 = 324\\), a square, for a cube; \\(6 × 6 × 6 = 216\\) and \\(7 × 7 × 7 = 343\\) skip \\(324\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r10-C",
        "description": "Chose \\(378\\) is a cube number between \\(300\\) and \\(400\\)",
        "rootCause": "Square and Cube Roots Confused — Treated \\(378\\) as a cube because \\(14 × 27 = 378\\) and \\(27\\) is a cube; but \\(7 × 7 × 7 = 343\\) and \\(8 × 8 × 8 = 512\\) skip \\(378\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G6-ROOT:r10-D",
        "description": "Chose \\(360\\) is a cube number between \\(300\\) and \\(400\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(360\\) as a cube because it ends in \\(0\\) like the cube of \\(10\\); but \\(7 × 7 × 7 = 343\\) and \\(8 × 8 × 8 = 512\\) skip \\(360\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "HCF and LCM",
    "question": "What is the smallest number that \\(14\\) and \\(21\\) both divide into?",
    "options": [
      {
        "text": "LCM = \\(84\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(84\\). Listed the common multiples \\(42\\) and \\(84\\) and took the second, \\(84 = 2 × 42\\), instead of the smallest, \\(42\\).",
        "misconceptionId": "G6-HCFLCM:r11-A"
      },
      {
        "text": "LCM = \\(35\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(35\\). Added \\(14 + 21 = 35\\) as if joining the numbers gave a common multiple; but \\(14 × 2 = 28\\) and \\(14 × 3 = 42\\), so \\(35\\) is not a multiple of \\(14\\).",
        "misconceptionId": "G6-HCFLCM:r11-B"
      },
      {
        "text": "LCM = \\(294\\)",
        "correct": false,
        "feedback": "Chose LCM = \\(294\\). Multiplied \\(14 × 21 = 294\\), a common multiple but not the smallest, because \\(14\\) and \\(21\\) share the factor \\(7\\).",
        "misconceptionId": "G6-HCFLCM:r11-C"
      },
      {
        "text": "LCM = \\(42\\)",
        "correct": true,
        "feedback": "Correct. Multiples of \\(14\\) are \\(14\\), \\(28\\), \\(42\\) and of \\(21\\) are \\(21\\), \\(42\\); the first number in both is \\(42\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the lowest common multiple of two numbers by listing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:r11-A",
        "description": "Chose LCM = \\(84\\)",
        "rootCause": "HCF and LCM Confused — Listed the common multiples \\(42\\) and \\(84\\) and took the second, \\(84 = 2 × 42\\), instead of the smallest, \\(42\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:r11-B",
        "description": "Chose LCM = \\(35\\)",
        "rootCause": "HCF and LCM Confused — Added \\(14 + 21 = 35\\) as if joining the numbers gave a common multiple; but \\(14 × 2 = 28\\) and \\(14 × 3 = 42\\), so \\(35\\) is not a multiple of \\(14\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:r11-C",
        "description": "Chose LCM = \\(294\\)",
        "rootCause": "HCF and LCM Confused — Multiplied \\(14 × 21 = 294\\), a common multiple but not the smallest, because \\(14\\) and \\(21\\) share the factor \\(7\\).",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and synthesis",
    "question": "Every multiple of \\(3\\) is odd: which number disproves it?",
    "options": [
      {
        "text": "\\(n = 12\\)",
        "correct": true,
        "feedback": "Correct. \\(12 = 3 × 4\\) is a multiple of \\(3\\), and it is even."
      },
      {
        "text": "\\(n = 15\\)",
        "correct": false,
        "feedback": "Chose \\(n = 15\\). Added the digits \\(1 + 5 = 6\\), took \\(6\\) as the parity of \\(15\\) and called \\(15\\) even, but \\(15\\) is odd since it ends in \\(5\\).",
        "misconceptionId": "G6-DIVRULE:r12-B"
      },
      {
        "text": "\\(n = 16\\)",
        "correct": false,
        "feedback": "Chose \\(n = 16\\). Read the last digit \\(6\\) as showing a multiple of \\(3\\), but \\(3 × 5 = 15\\) and \\(3 × 6 = 18\\) skip \\(16\\).",
        "misconceptionId": "G6-DIVRULE:r12-C"
      },
      {
        "text": "\\(n = 9\\)",
        "correct": false,
        "feedback": "Chose \\(n = 9\\). Checked \\(9 = 3 × 3\\) and found it odd, so it agrees with the claim, and an agreeing example cannot disprove it.",
        "misconceptionId": "G6-COUNTEREX:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number that breaks a claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVRULE:r12-B",
        "description": "Chose \\(n = 15\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits \\(1 + 5 = 6\\), took \\(6\\) as the parity of \\(15\\) and called \\(15\\) even, but \\(15\\) is odd since it ends in \\(5\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-DIVRULE:r12-C",
        "description": "Chose \\(n = 16\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Read the last digit \\(6\\) as showing a multiple of \\(3\\), but \\(3 × 5 = 15\\) and \\(3 × 6 = 18\\) skip \\(16\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G6-COUNTEREX:r12-D",
        "description": "Chose \\(n = 9\\)",
        "rootCause": "Claim Accepted Without Checking It — Checked \\(9 = 3 × 3\\) and found it odd, so it agrees with the claim, and an agreeing example cannot disprove it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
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
  title: "Factors, Primes, Indices and Roots — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Divisibility tests, factors, primes and prime factorisation, HCF and LCM, indices, squares, cubes and roots, and patterns and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: tests of divisibility, factors and prime factorisation, the highest common factor and the lowest common multiple, indices, squares and cubes and their roots, and problems that need several of these at once. Write your working on paper before you choose. In this chapter a power is written like 2⁴, a square root like √49 and a cube root like ∛27. Multiplication is written × and division ÷. Every number here is a whole number.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
