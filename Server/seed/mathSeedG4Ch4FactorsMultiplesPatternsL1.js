// Factors, Multiples and Patterns — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch04-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch4FactorsMultiplesPatternsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-4-factors-multiples-patterns";
const CHAPTER_NAME = "Factors, Multiples and Patterns";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Odd and even numbers",
  "C2": "Multiples",
  "C3": "Divisibility rules",
  "C4": "Factors and square numbers",
  "C5": "Number sequences",
  "C6": "Patterns and testing statements"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Which of these numbers is even?",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Judged \\(27\\) by its tens digit \\(2\\), which is even; parity comes from the ones digit, and \\(7\\) makes \\(27\\) odd.",
        "misconceptionId": "G4-PARITY:w1-A"
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Called \\(63\\) even because it contains the even digit \\(6\\); only the ones digit decides, and \\(3\\) is odd.",
        "misconceptionId": "G4-PARITY:w1-B"
      },
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). Added the digits \\(5 + 1 = 6\\) and called \\(51\\) even because \\(6\\) is even; only the ones digit decides, and \\(1\\) is odd.",
        "misconceptionId": "G4-PARITY:w1-C"
      },
      {
        "text": "\\(34\\)",
        "correct": true,
        "feedback": "Correct. The ones digit of \\(34\\) is \\(4\\), and \\(4\\) is even, so \\(34\\) is even."
      }
    ],
    "retryHint": "Look only at the ones digit: \\(0\\), \\(2\\), \\(4\\), \\(6\\) or \\(8\\) means even.",
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:w1-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged \\(27\\) by its tens digit \\(2\\), which is even; parity comes from the ones digit, and \\(7\\) makes \\(27\\) odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:w1-B",
        "description": "Chose \\(63\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Called \\(63\\) even because it contains the even digit \\(6\\); only the ones digit decides, and \\(3\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:w1-C",
        "description": "Chose \\(51\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added the digits \\(5 + 1 = 6\\) and called \\(51\\) even because \\(6\\) is even; only the ones digit decides, and \\(1\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "What is \\(7 × 7\\)?",
    "options": [
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Multiplied \\(7 × 6\\) instead of \\(7 × 7\\), which is one seven short. \\(7 × 7 = 49\\).",
        "misconceptionId": "G4-WRONGOP:w2-A"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Added \\(7 + 7\\) instead of multiplying, but \\(7 × 7\\) means seven sevens. \\(7 × 7 = 49\\).",
        "misconceptionId": "G4-OPSWAP:w2-B"
      },
      {
        "text": "\\(49\\)",
        "correct": true,
        "feedback": "Correct. Count seven sevens: \\(7 × 7 = 49\\)."
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Multiplied \\(7 × 8\\) instead of \\(7 × 7\\), which is one seven too many. \\(7 × 7 = 49\\).",
        "misconceptionId": "G4-WRONGOP:w2-D"
      }
    ],
    "retryHint": "Count in sevens seven times: \\(7\\); \\(14\\); \\(21\\); and keep going.",
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w2-A",
        "description": "Chose \\(42\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(7 × 6\\) instead of \\(7 × 7\\), which is one seven short.",
        "remediation": "\\(7 × 7 = 49\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:w2-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(7 + 7\\) instead of multiplying, but \\(7 × 7\\) means seven sevens.",
        "remediation": "\\(7 × 7 = 49\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:w2-D",
        "description": "Chose \\(56\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(7 × 8\\) instead of \\(7 × 7\\), which is one seven too many.",
        "remediation": "\\(7 × 7 = 49\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Asha counts by \\(5\\): \\(35\\); \\(40\\); \\(45\\). What number comes next?",
    "options": [
      {
        "text": "\\(50\\)",
        "correct": true,
        "feedback": "Correct. \\(45 + 5 = 50\\); the fives count goes \\(35\\); \\(40\\); \\(45\\); \\(50\\)."
      },
      {
        "text": "\\(46\\)",
        "correct": false,
        "feedback": "Chose \\(46\\). Added \\(1\\) instead of \\(5\\) to \\(45\\); counting in fives, the step is \\(45 + 5 = 50\\).",
        "misconceptionId": "G4-MULTIPLES:w3-B"
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). Added \\(10\\), taking two steps of \\(5\\) at once; one step from \\(45\\) is \\(50\\).",
        "misconceptionId": "G4-STEPCOUNT:w3-C"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Counted back \\(5\\) instead of on \\(5\\); the pattern goes up, so after \\(45\\) comes \\(50\\).",
        "misconceptionId": "G4-COUNT:w3-D"
      }
    ],
    "retryHint": "Add \\(5\\) to \\(45\\). Counting in fives, the endings go \\(5\\); \\(0\\); \\(5\\); \\(0\\).",
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:w3-B",
        "description": "Chose \\(46\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added \\(1\\) instead of \\(5\\) to \\(45\\); counting in fives, the step is \\(45 + 5 = 50\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w3-C",
        "description": "Chose \\(55\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(10\\), taking two steps of \\(5\\) at once; one step from \\(45\\) is \\(50\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-COUNT:w3-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Counting Off-By-One — Counted back \\(5\\) instead of on \\(5\\); the pattern goes up, so after \\(45\\) comes \\(50\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "The pattern \\(6\\); \\(11\\); \\(16\\); \\(21\\) grows by the same amount each time. What is the next term?",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Subtracted the step \\(5\\) from \\(21\\) instead of adding it; the pattern grows, so \\(21 + 5 = 26\\).",
        "misconceptionId": "G4-OPSWAP:w4-A"
      },
      {
        "text": "\\(26\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(11 − 6 = 5\\), so the next term is \\(21 + 5 = 26\\)."
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Added \\(6\\), the first term, instead of the step \\(5\\); the gap between terms is \\(5\\), so \\(21 + 5 = 26\\).",
        "misconceptionId": "G4-RULE:w4-C"
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Added the step twice: \\(21 + 5 + 5 = 31\\); one new term needs one step, \\(21 + 5 = 26\\).",
        "misconceptionId": "G4-STEPCOUNT:w4-D"
      }
    ],
    "retryHint": "Work out the gap between two neighbouring terms, then add that gap once to the last term.",
    "backward": "Counting on in equal steps, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w4-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the step \\(5\\) from \\(21\\) instead of adding it; the pattern grows, so \\(21 + 5 = 26\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-RULE:w4-C",
        "description": "Chose \\(27\\)",
        "rootCause": "Sequence Rule Misread — Added \\(6\\), the first term, instead of the step \\(5\\); the gap between terms is \\(5\\), so \\(21 + 5 = 26\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w4-D",
        "description": "Chose \\(31\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the step twice: \\(21 + 5 + 5 = 31\\); one new term needs one step, \\(21 + 5 = 26\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Which of these numbers is divisible by \\(2\\)?",
    "options": [
      {
        "text": "\\(468\\)",
        "correct": true,
        "feedback": "Correct. The ones digit of \\(468\\) is \\(8\\), an even digit, so \\(468\\) is divisible by \\(2\\): \\(468 = 234 × 2\\)."
      },
      {
        "text": "\\(237\\)",
        "correct": false,
        "feedback": "Chose \\(237\\). Judged by the first digit \\(2\\); the test for \\(2\\) uses only the ones digit, and \\(237\\) ends in \\(7\\), an odd digit. \\(468\\) ends in \\(8\\), which is even.",
        "misconceptionId": "G4-DIVTEST:w5-B"
      },
      {
        "text": "\\(381\\)",
        "correct": false,
        "feedback": "Chose \\(381\\). Looked at the even tens digit \\(8\\); the ones digit decides, and \\(381\\) ends in \\(1\\), an odd digit. \\(468\\) ends in \\(8\\), which is even.",
        "misconceptionId": "G4-PARITY:w5-C"
      },
      {
        "text": "\\(283\\)",
        "correct": false,
        "feedback": "Chose \\(283\\). Spotted the even digits \\(2\\) and \\(8\\) inside the number; only the ones digit decides, and \\(283\\) ends in \\(3\\). \\(468\\) ends in \\(8\\), which is even.",
        "misconceptionId": "G4-PARITY:w5-D"
      }
    ],
    "retryHint": "Check the ones digit of each option; the test for \\(2\\) uses only that digit.",
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:w5-B",
        "description": "Chose \\(237\\)",
        "rootCause": "Divisibility Test Misapplied — Judged by the first digit \\(2\\); the test for \\(2\\) uses only the ones digit, and \\(237\\) ends in \\(7\\), an odd digit.",
        "remediation": "\\(468\\) ends in \\(8\\), which is even."
      },
      {
        "misconceptionId": "G4-PARITY:w5-C",
        "description": "Chose \\(381\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Looked at the even tens digit \\(8\\); the ones digit decides, and \\(381\\) ends in \\(1\\), an odd digit.",
        "remediation": "\\(468\\) ends in \\(8\\), which is even."
      },
      {
        "misconceptionId": "G4-PARITY:w5-D",
        "description": "Chose \\(283\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Spotted the even digits \\(2\\) and \\(8\\) inside the number; only the ones digit decides, and \\(283\\) ends in \\(3\\).",
        "remediation": "\\(468\\) ends in \\(8\\), which is even."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "A bead chain is strung: red; blue; green; yellow; red; blue; green. Which bead comes next?",
    "options": [
      {
        "text": "red",
        "correct": false,
        "feedback": "Chose red. Started the group again after green, treating the group as three beads; yellow still ends the group.",
        "misconceptionId": "G4-REPEAT:w6-A"
      },
      {
        "text": "blue",
        "correct": false,
        "feedback": "Chose blue. Moved one bead backwards in the group; the chain moves forwards, from green to yellow.",
        "misconceptionId": "G4-REPEAT:w6-B"
      },
      {
        "text": "green",
        "correct": false,
        "feedback": "Chose green. Repeated the bead just strung instead of moving one bead on in the group.",
        "misconceptionId": "G4-REPEAT:w6-C"
      },
      {
        "text": "yellow",
        "correct": true,
        "feedback": "Correct. The group red; blue; green; yellow repeats; after green the group finishes with yellow."
      }
    ],
    "retryHint": "Say the chain aloud and find the group of four that repeats; then continue that group.",
    "backward": "Repeating patterns, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:w6-A",
        "description": "Chose red",
        "rootCause": "Repeating Pattern Position Miscounted — Started the group again after green, treating the group as three beads; yellow still ends the group.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:w6-B",
        "description": "Chose blue",
        "rootCause": "Repeating Pattern Position Miscounted — Moved one bead backwards in the group; the chain moves forwards, from green to yellow.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:w6-C",
        "description": "Chose green",
        "rootCause": "Repeating Pattern Position Miscounted — Repeated the bead just strung instead of moving one bead on in the group.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "The four coaches of Lakshmi's train show these numbers. Which coach number is odd?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Added the digits \\(1 + 2 = 3\\) and called \\(12\\) odd because \\(3\\) is odd; the ones digit \\(2\\) makes \\(12\\) even.",
        "misconceptionId": "G4-PARITY:w7-A"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. The ones digit of \\(25\\) is \\(5\\), and \\(5\\) is odd, so \\(25\\) is odd."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Treated the ones digit \\(0\\) as odd; \\(0\\) is an even digit, so \\(30\\) is even.",
        "misconceptionId": "G4-PARITY:w7-C"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Judged \\(56\\) by its tens digit \\(5\\), which is odd; the ones digit \\(6\\) makes \\(56\\) even.",
        "misconceptionId": "G4-PARITY:w7-D"
      }
    ],
    "retryHint": "Odd numbers end in \\(1\\), \\(3\\), \\(5\\), \\(7\\) or \\(9\\) — check each ones digit.",
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:w7-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added the digits \\(1 + 2 = 3\\) and called \\(12\\) odd because \\(3\\) is odd; the ones digit \\(2\\) makes \\(12\\) even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:w7-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Treated the ones digit \\(0\\) as odd; \\(0\\) is an even digit, so \\(30\\) is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:w7-D",
        "description": "Chose \\(56\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged \\(56\\) by its tens digit \\(5\\), which is odd; the ones digit \\(6\\) makes \\(56\\) even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Which multiplication shows a factor pair of \\(24\\)?",
    "options": [
      {
        "text": "\\(4 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 5\\). Multiplied \\(4\\) by \\(5\\) and got \\(20\\), not \\(24\\), so \\(4\\) and \\(5\\) do not make \\(24\\). \\(4 × 6 = 24\\).",
        "misconceptionId": "G4-TABLES:w8-A"
      },
      {
        "text": "\\(3 × 9\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 9\\). Multiplied \\(3\\) by \\(9\\) and got \\(27\\), which passes \\(24\\). A factor pair must make exactly \\(24\\): \\(4 × 6 = 24\\).",
        "misconceptionId": "G4-TABLES:w8-B"
      },
      {
        "text": "\\(4 × 6\\)",
        "correct": true,
        "feedback": "Correct. Multiply the pair: \\(4 × 6 = 24\\), so \\(4\\) and \\(6\\) are a factor pair of \\(24\\)."
      },
      {
        "text": "\\(5 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(5 × 5\\). Multiplied \\(5\\) by \\(5\\) and got \\(25\\), one more than \\(24\\). \\(4 × 6 = 24\\) exactly.",
        "misconceptionId": "G4-TABLES:w8-D"
      }
    ],
    "retryHint": "Multiply each pair and see which one makes exactly \\(24\\).",
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:w8-A",
        "description": "Chose \\(4 × 5\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(4\\) by \\(5\\) and got \\(20\\), not \\(24\\), so \\(4\\) and \\(5\\) do not make \\(24\\).",
        "remediation": "\\(4 × 6 = 24\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w8-B",
        "description": "Chose \\(3 × 9\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(3\\) by \\(9\\) and got \\(27\\), which passes \\(24\\).",
        "remediation": "A factor pair must make exactly \\(24\\): \\(4 × 6 = 24\\)."
      },
      {
        "misconceptionId": "G4-TABLES:w8-D",
        "description": "Chose \\(5 × 5\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(5\\) by \\(5\\) and got \\(25\\), one more than \\(24\\).",
        "remediation": "\\(4 × 6 = 24\\) exactly."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "At morning assembly, four classes sit in rows with these numbers. Which row number is even?",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Judged \\(21\\) by its tens digit \\(2\\), which is even; the ones digit \\(1\\) makes \\(21\\) odd.",
        "misconceptionId": "G4-PARITY:d1-A"
      },
      {
        "text": "\\(37\\)",
        "correct": false,
        "feedback": "Chose \\(37\\). Added the digits \\(3 + 7 = 10\\) and called \\(37\\) even because \\(10\\) is even; the ones digit \\(7\\) is odd.",
        "misconceptionId": "G4-PARITY:d1-B"
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Called \\(49\\) even because it contains the even digit \\(4\\); only the ones digit decides, and \\(9\\) is odd.",
        "misconceptionId": "G4-PARITY:d1-C"
      },
      {
        "text": "\\(52\\)",
        "correct": true,
        "feedback": "Correct. The ones digit of \\(52\\) is \\(2\\), and \\(2\\) is even, so \\(52\\) is even."
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d1-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged \\(21\\) by its tens digit \\(2\\), which is even; the ones digit \\(1\\) makes \\(21\\) odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d1-B",
        "description": "Chose \\(37\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added the digits \\(3 + 7 = 10\\) and called \\(37\\) even because \\(10\\) is even; the ones digit \\(7\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d1-C",
        "description": "Chose \\(49\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Called \\(49\\) even because it contains the even digit \\(4\\); only the ones digit decides, and \\(9\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Which of these is a square number?",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Multiplied \\(4 × 6\\) to get \\(24\\), but the two factors must be equal, and no number times itself gives \\(24\\). \\(25 = 5 × 5\\).",
        "misconceptionId": "G4-SQUARE:d2-A"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. \\(25 = 5 × 5\\), the same number times itself, so \\(25\\) is a square number."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Multiplied \\(3 × 5\\) to get \\(15\\), but the factors are not equal, and no number times itself gives \\(15\\). \\(25 = 5 × 5\\).",
        "misconceptionId": "G4-SQUARE:d2-C"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Counted in fives — \\(5\\); \\(10\\); \\(15\\); \\(20\\) — but being in the fives count does not make \\(20\\) a square. \\(25 = 5 × 5\\).",
        "misconceptionId": "G4-SQUARE:d2-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SQUARE:d2-A",
        "description": "Chose \\(24\\)",
        "rootCause": "Square Number Confused — Multiplied \\(4 × 6\\) to get \\(24\\), but the two factors must be equal, and no number times itself gives \\(24\\).",
        "remediation": "\\(25 = 5 × 5\\)."
      },
      {
        "misconceptionId": "G4-SQUARE:d2-C",
        "description": "Chose \\(15\\)",
        "rootCause": "Square Number Confused — Multiplied \\(3 × 5\\) to get \\(15\\), but the factors are not equal, and no number times itself gives \\(15\\).",
        "remediation": "\\(25 = 5 × 5\\)."
      },
      {
        "misconceptionId": "G4-SQUARE:d2-D",
        "description": "Chose \\(20\\)",
        "rootCause": "Square Number Confused — Counted in fives — \\(5\\); \\(10\\); \\(15\\); \\(20\\) — but being in the fives count does not make \\(20\\) a square.",
        "remediation": "\\(25 = 5 × 5\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Nikhil counts in tens: \\(10\\); \\(20\\); \\(30\\); … Which of these numbers will he say?",
    "options": [
      {
        "text": "\\(305\\)",
        "correct": false,
        "feedback": "Chose \\(305\\). Treated ending in \\(5\\) as enough, but the tens count lands only on numbers ending in \\(0\\).",
        "misconceptionId": "G4-DIVTEST:d3-A"
      },
      {
        "text": "\\(103\\)",
        "correct": false,
        "feedback": "Chose \\(103\\). Saw the digits \\(1\\) and \\(0\\) at the front and judged it in the tens count, but \\(103\\) ends in \\(3\\).",
        "misconceptionId": "G4-MULTIPLES:d3-B"
      },
      {
        "text": "\\(370\\)",
        "correct": true,
        "feedback": "Correct. \\(370\\) ends in \\(0\\), so the tens count lands on it: \\(350\\); \\(360\\); \\(370\\)."
      },
      {
        "text": "\\(708\\)",
        "correct": false,
        "feedback": "Chose \\(708\\). Spotted the \\(0\\) in the middle of \\(708\\), but the count needs a \\(0\\) at the end; \\(708\\) ends in \\(8\\).",
        "misconceptionId": "G4-ZERO:d3-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d3-A",
        "description": "Chose \\(305\\)",
        "rootCause": "Divisibility Test Misapplied — Treated ending in \\(5\\) as enough, but the tens count lands only on numbers ending in \\(0\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d3-B",
        "description": "Chose \\(103\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Saw the digits \\(1\\) and \\(0\\) at the front and judged it in the tens count, but \\(103\\) ends in \\(3\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-ZERO:d3-D",
        "description": "Chose \\(708\\)",
        "rootCause": "Zeros Placed Wrongly (Place Value) — Spotted the \\(0\\) in the middle of \\(708\\), but the count needs a \\(0\\) at the end; \\(708\\) ends in \\(8\\).",
        "remediation": "Multiply the plain numbers, then count every zero back on; a 0 in the middle of a number does not make it a multiple of 10."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "A sequence goes \\(15\\); \\(22\\); ?; \\(36\\); \\(43\\). Which number is missing?",
    "options": [
      {
        "text": "\\(29\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(22 − 15 = 7\\), so the missing term is \\(22 + 7 = 29\\)."
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Added \\(6\\) to \\(22\\) instead of the step \\(7\\); the step is \\(22 − 15 = 7\\), so \\(22 + 7 = 29\\).",
        "misconceptionId": "G4-STEPCOUNT:d4-B"
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Counted back \\(5\\) from \\(36\\) instead of the step \\(7\\); \\(36 − 7 = 29\\), which matches \\(22 + 7 = 29\\).",
        "misconceptionId": "G4-STEPCOUNT:d4-C"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Added \\(8\\) to \\(22\\), counting \\(22\\) itself as part of the step; the step is \\(7\\), so \\(22 + 7 = 29\\).",
        "misconceptionId": "G4-STEPCOUNT:d4-D"
      }
    ],
    "backward": "Counting on in equal steps, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d4-B",
        "description": "Chose \\(28\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(6\\) to \\(22\\) instead of the step \\(7\\); the step is \\(22 − 15 = 7\\), so \\(22 + 7 = 29\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d4-C",
        "description": "Chose \\(31\\)",
        "rootCause": "Counting Pattern Step Misapplied — Counted back \\(5\\) from \\(36\\) instead of the step \\(7\\); \\(36 − 7 = 29\\), which matches \\(22 + 7 = 29\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d4-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(8\\) to \\(22\\), counting \\(22\\) itself as part of the step; the step is \\(7\\), so \\(22 + 7 = 29\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Which of these numbers leaves nothing over when it is divided by \\(5\\)?",
    "options": [
      {
        "text": "\\(453\\)",
        "correct": false,
        "feedback": "Chose \\(453\\). Looked at the tens digit \\(5\\); only the ones digit decides, and \\(453\\) ends in \\(3\\). \\(535\\) ends in \\(5\\), so \\(535\\) is divisible by \\(5\\).",
        "misconceptionId": "G4-INCOMPLETE:d5-A"
      },
      {
        "text": "\\(486\\)",
        "correct": false,
        "feedback": "Chose \\(486\\). Applied the test for \\(2\\); the even ending \\(6\\) shows divisibility by \\(2\\), not by \\(5\\). \\(535\\) ends in \\(5\\), so \\(535\\) is divisible by \\(5\\).",
        "misconceptionId": "G4-DIVTEST:d5-B"
      },
      {
        "text": "\\(535\\)",
        "correct": true,
        "feedback": "Correct. The ones digit of \\(535\\) is \\(5\\), so \\(535\\) is divisible by \\(5\\): \\(535 = 107 × 5\\)."
      },
      {
        "text": "\\(504\\)",
        "correct": false,
        "feedback": "Chose \\(504\\). Saw the \\(5\\) at the front of the number; the test for \\(5\\) uses the ones digit, and \\(504\\) ends in \\(4\\). \\(535\\) ends in \\(5\\), so \\(535\\) is divisible by \\(5\\).",
        "misconceptionId": "G4-DIVTEST:d5-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d5-A",
        "description": "Chose \\(453\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Looked at the tens digit \\(5\\); only the ones digit decides, and \\(453\\) ends in \\(3\\).",
        "remediation": "\\(535\\) ends in \\(5\\), so \\(535\\) is divisible by \\(5\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d5-B",
        "description": "Chose \\(486\\)",
        "rootCause": "Divisibility Test Misapplied — Applied the test for \\(2\\); the even ending \\(6\\) shows divisibility by \\(2\\), not by \\(5\\).",
        "remediation": "\\(535\\) ends in \\(5\\), so \\(535\\) is divisible by \\(5\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d5-D",
        "description": "Chose \\(504\\)",
        "rootCause": "Divisibility Test Misapplied — Saw the \\(5\\) at the front of the number; the test for \\(5\\) uses the ones digit, and \\(504\\) ends in \\(4\\).",
        "remediation": "\\(535\\) ends in \\(5\\), so \\(535\\) is divisible by \\(5\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "A number pattern goes: \\(6\\); \\(1\\); \\(8\\); \\(3\\); \\(6\\); \\(1\\); \\(8\\); \\(3\\); \\(6\\); \\(1\\). What number comes next?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Repeated the number just written instead of moving on; the group carries on from \\(1\\) to \\(8\\).",
        "misconceptionId": "G4-REPEAT:d6-A"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Went back to the start of the group instead of moving on; the group runs \\(6\\); \\(1\\); \\(8\\); \\(3\\), so after \\(1\\) comes \\(8\\).",
        "misconceptionId": "G4-REPEAT:d6-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Skipped \\(8\\) and took the last number of the group; after \\(1\\) the group gives \\(8\\), and only then \\(3\\).",
        "misconceptionId": "G4-REPEAT:d6-C"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. The group \\(6\\); \\(1\\); \\(8\\); \\(3\\) repeats, and the last numbers shown are \\(6\\); \\(1\\), so \\(8\\) comes next."
      }
    ],
    "backward": "Repeating patterns, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:d6-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Repeated the number just written instead of moving on; the group carries on from \\(1\\) to \\(8\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d6-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Went back to the start of the group instead of moving on; the group runs \\(6\\); \\(1\\); \\(8\\); \\(3\\), so after \\(1\\) comes \\(8\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d6-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Skipped \\(8\\) and took the last number of the group; after \\(1\\) the group gives \\(8\\), and only then \\(3\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Ravi writes four numbers on his slate. Which of Ravi's numbers is odd?",
    "options": [
      {
        "text": "\\(29\\)",
        "correct": true,
        "feedback": "Correct. The ones digit of \\(29\\) is \\(9\\), and \\(9\\) is odd, so \\(29\\) is odd."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Added the digits \\(1 + 8 = 9\\) and called \\(18\\) odd because \\(9\\) is odd; the ones digit \\(8\\) makes \\(18\\) even.",
        "misconceptionId": "G4-PARITY:d7-B"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Judged \\(36\\) by its tens digit \\(3\\), which is odd; the ones digit \\(6\\) makes \\(36\\) even.",
        "misconceptionId": "G4-PARITY:d7-C"
      },
      {
        "text": "\\(58\\)",
        "correct": false,
        "feedback": "Chose \\(58\\). Called \\(58\\) odd because it contains the odd digit \\(5\\); only the ones digit decides, and \\(8\\) is even.",
        "misconceptionId": "G4-PARITY:d7-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d7-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added the digits \\(1 + 8 = 9\\) and called \\(18\\) odd because \\(9\\) is odd; the ones digit \\(8\\) makes \\(18\\) even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d7-C",
        "description": "Chose \\(36\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged \\(36\\) by its tens digit \\(3\\), which is odd; the ones digit \\(6\\) makes \\(36\\) even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d7-D",
        "description": "Chose \\(58\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Called \\(58\\) odd because it contains the odd digit \\(5\\); only the ones digit decides, and \\(8\\) is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Which number is a factor of \\(20\\)?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Divided \\(20\\) by \\(3\\), got \\(6\\) remainder \\(2\\), and ignored the remainder. A factor divides exactly: \\(4 × 5 = 20\\).",
        "misconceptionId": "G4-REMAINDER:d8-A"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 5 = 20\\), so \\(4\\) divides \\(20\\) exactly and is a factor."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Doubled the factor \\(4\\) to get \\(8\\), but \\(8 × 2 = 16\\) and \\(8 × 3 = 24\\), so the eights count skips \\(20\\). \\(4 × 5 = 20\\).",
        "misconceptionId": "G4-MULTIPLES:d8-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Counted in sixes — \\(6\\); \\(12\\); \\(18\\); \\(24\\) — and stopped at \\(18\\), expecting \\(20\\) to come next. The count skips \\(20\\); \\(4 × 5 = 20\\).",
        "misconceptionId": "G4-COUNT:d8-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "In Chapter 5 factors are used for equivalent fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G4-REMAINDER:d8-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Divided \\(20\\) by \\(3\\), got \\(6\\) remainder \\(2\\), and ignored the remainder.",
        "remediation": "A factor divides exactly: \\(4 × 5 = 20\\)."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d8-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Doubled the factor \\(4\\) to get \\(8\\), but \\(8 × 2 = 16\\) and \\(8 × 3 = 24\\), so the eights count skips \\(20\\).",
        "remediation": "\\(4 × 5 = 20\\)."
      },
      {
        "misconceptionId": "G4-COUNT:d8-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Counting Off-By-One — Counted in sixes — \\(6\\); \\(12\\); \\(18\\); \\(24\\) — and stopped at \\(18\\), expecting \\(20\\) to come next.",
        "remediation": "The count skips \\(20\\); \\(4 × 5 = 20\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Which of these numbers is a multiple of \\(7\\)?",
    "options": [
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). Thought multiples of \\(7\\) end in \\(7\\), the way multiples of \\(5\\) end in \\(5\\), but the sevens count goes \\(49\\); \\(56\\); \\(63\\).",
        "misconceptionId": "G4-MULTIPLES:d9-A"
      },
      {
        "text": "\\(56\\)",
        "correct": true,
        "feedback": "Correct. \\(56 = 7 × 8\\), so counting in sevens — \\(7\\); \\(14\\); \\(21\\); \\(28\\); \\(35\\); \\(42\\); \\(49\\); \\(56\\) — says it."
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Counted in sixes — \\(6\\); \\(12\\); …; \\(54\\) — instead of sevens; \\(54\\) is in the six times table, not the seven.",
        "misconceptionId": "G4-MULTIPLES:d9-C"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Counted in eights — \\(8\\); \\(16\\); …; \\(48\\) — the wrong table; the sevens count jumps from \\(42\\) to \\(49\\).",
        "misconceptionId": "G4-MULTIPLES:d9-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:d9-A",
        "description": "Chose \\(57\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Thought multiples of \\(7\\) end in \\(7\\), the way multiples of \\(5\\) end in \\(5\\), but the sevens count goes \\(49\\); \\(56\\); \\(63\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d9-C",
        "description": "Chose \\(54\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted in sixes — \\(6\\); \\(12\\); …; \\(54\\) — instead of sevens; \\(54\\) is in the six times table, not the seven.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d9-D",
        "description": "Chose \\(48\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted in eights — \\(8\\); \\(16\\); …; \\(48\\) — the wrong table; the sevens count jumps from \\(42\\) to \\(49\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "The sequence \\(94\\); \\(87\\); \\(80\\); \\(73\\) follows one rule. Which term comes after \\(73\\)?",
    "options": [
      {
        "text": "\\(66\\)",
        "correct": true,
        "feedback": "Correct. Each term falls by \\(94 − 87 = 7\\), so the next is \\(73 − 7 = 66\\)."
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). Added the step \\(7\\) to \\(73\\), going up; the sequence falls by \\(7\\) each time, so \\(73 − 7 = 66\\).",
        "misconceptionId": "G4-STEPCOUNT:d10-B"
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Subtracted \\(10\\), treating the step as a round ten; the step is \\(7\\), so \\(73 − 7 = 66\\).",
        "misconceptionId": "G4-ROUND:d10-C"
      },
      {
        "text": "\\(59\\)",
        "correct": false,
        "feedback": "Chose \\(59\\). Subtracted \\(14\\), two steps at once: \\(73 − 14 = 59\\); one term on needs one step, \\(73 − 7 = 66\\).",
        "misconceptionId": "G4-STEPCOUNT:d10-D"
      }
    ],
    "backward": "Counting on in equal steps, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d10-B",
        "description": "Chose \\(80\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the step \\(7\\) to \\(73\\), going up; the sequence falls by \\(7\\) each time, so \\(73 − 7 = 66\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-ROUND:d10-C",
        "description": "Chose \\(63\\)",
        "rootCause": "Rounding or Significant Figures Error — Subtracted \\(10\\), treating the step as a round ten; the step is \\(7\\), so \\(73 − 7 = 66\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d10-D",
        "description": "Chose \\(59\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted \\(14\\), two steps at once: \\(73 − 14 = 59\\); one term on needs one step, \\(73 − 7 = 66\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Which part of a number decides whether it is divisible by \\(5\\)?",
    "options": [
      {
        "text": "the hundreds digit",
        "correct": false,
        "feedback": "Chose the hundreds digit. Looked at the place with the biggest value; \\(547\\) has hundreds digit \\(5\\) yet ends in \\(7\\) and is not a multiple of \\(5\\). Only the ones digit decides.",
        "misconceptionId": "G4-MULTIPLES:d11-A"
      },
      {
        "text": "the tens digit",
        "correct": false,
        "feedback": "Chose the tens digit. Moved one place too far left; \\(253\\) has tens digit \\(5\\) yet ends in \\(3\\) and is not a multiple of \\(5\\). Only the ones digit decides.",
        "misconceptionId": "G4-MULTIPLES:d11-B"
      },
      {
        "text": "the ones digit",
        "correct": true,
        "feedback": "Correct. A number is divisible by \\(5\\) exactly when its ones digit is \\(0\\) or \\(5\\); \\(535\\) ends in \\(5\\) and \\(535 = 107 × 5\\)."
      },
      {
        "text": "the number of digits",
        "correct": false,
        "feedback": "Chose the number of digits. Judged by the length of the number; \\(55\\) and \\(505\\) are both multiples of \\(5\\), one short and one long, so length decides nothing. Only the ones digit decides.",
        "misconceptionId": "G4-MULTIPLES:d11-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:d11-A",
        "description": "Chose the hundreds digit",
        "rootCause": "Multiple Missed When Counting in a Table — Looked at the place with the biggest value; \\(547\\) has hundreds digit \\(5\\) yet ends in \\(7\\) and is not a multiple of \\(5\\).",
        "remediation": "Only the ones digit decides."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d11-B",
        "description": "Chose the tens digit",
        "rootCause": "Multiple Missed When Counting in a Table — Moved one place too far left; \\(253\\) has tens digit \\(5\\) yet ends in \\(3\\) and is not a multiple of \\(5\\).",
        "remediation": "Only the ones digit decides."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d11-D",
        "description": "Chose the number of digits",
        "rootCause": "Multiple Missed When Counting in a Table — Judged by the length of the number; \\(55\\) and \\(505\\) are both multiples of \\(5\\), one short and one long, so length decides nothing.",
        "remediation": "Only the ones digit decides."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "A number pattern repeats \\(4\\); \\(0\\); \\(9\\); \\(6\\) again and again: \\(4\\); \\(0\\); \\(9\\); \\(6\\); \\(4\\); \\(0\\); and so on. What is the 7th number?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Took the start of the second group at the 5th place; counting on two more places reaches \\(9\\).",
        "misconceptionId": "G4-COUNT:d12-A"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Stopped at the 6th place, which holds \\(0\\); one place further on is the 7th, which holds \\(9\\).",
        "misconceptionId": "G4-OTHER:d12-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Took the 4th place, where the first group ends; the 7th place sits three places later and holds \\(9\\).",
        "misconceptionId": "G4-REPEAT:d12-C"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Count along the places: \\(4\\); \\(0\\); \\(9\\); \\(6\\); \\(4\\); \\(0\\); \\(9\\) — the 7th number is \\(9\\)."
      }
    ],
    "backward": "Repeating patterns, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d12-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Counting Off-By-One — Took the start of the second group at the 5th place; counting on two more places reaches \\(9\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-OTHER:d12-B",
        "description": "Chose \\(0\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Stopped at the 6th place, which holds \\(0\\); one place further on is the 7th, which holds \\(9\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-REPEAT:d12-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Took the 4th place, where the first group ends; the 7th place sits three places later and holds \\(9\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Four sentences about numbers are on the board. Which sentence is true?",
    "options": [
      {
        "text": "\\(47\\) is even.",
        "correct": false,
        "feedback": "Chose \"\\(47\\) is even\". Judged \\(47\\) by its tens digit \\(4\\), which is even; the ones digit \\(7\\) makes \\(47\\) odd.",
        "misconceptionId": "G4-PARITY:d13-A"
      },
      {
        "text": "\\(52\\) is odd.",
        "correct": false,
        "feedback": "Chose \"\\(52\\) is odd\". Called \\(52\\) odd because it contains the odd digit \\(5\\); the ones digit \\(2\\) makes \\(52\\) even.",
        "misconceptionId": "G4-PARITY:d13-B"
      },
      {
        "text": "\\(86\\) is even.",
        "correct": true,
        "feedback": "Correct. \\(86\\) ends in \\(6\\), and \\(6\\) is even, so \\(86\\) is even."
      },
      {
        "text": "\\(70\\) is odd.",
        "correct": false,
        "feedback": "Chose \"\\(70\\) is odd\". Treated the ones digit \\(0\\) as odd; \\(0\\) is an even digit, so \\(70\\) is even.",
        "misconceptionId": "G4-PARITY:d13-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d13-A",
        "description": "Chose \\(47\\) is even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged \\(47\\) by its tens digit \\(4\\), which is even; the ones digit \\(7\\) makes \\(47\\) odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d13-B",
        "description": "Chose \\(52\\) is odd.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Called \\(52\\) odd because it contains the odd digit \\(5\\); the ones digit \\(2\\) makes \\(52\\) even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d13-D",
        "description": "Chose \\(70\\) is odd.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Treated the ones digit \\(0\\) as odd; \\(0\\) is an even digit, so \\(70\\) is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Which number times itself gives \\(64\\)?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 8 = 64\\), the same number multiplied by itself."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Multiplied \\(7 × 7\\), which gives \\(49\\), not \\(64\\), so \\(7\\) is one too small. \\(8 × 8 = 64\\).",
        "misconceptionId": "G4-TABLES:d14-B"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Divided \\(64\\) by \\(2\\), but halving uses the pair \\(2 × 32\\), and the two factors must be equal. \\(8 × 8 = 64\\).",
        "misconceptionId": "G4-SQUARE:d14-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Multiplied \\(6 × 6\\), which gives \\(36\\), not \\(64\\), so \\(6\\) is too small. \\(8 × 8 = 64\\).",
        "misconceptionId": "G4-TABLES:d14-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TABLES:d14-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(7 × 7\\), which gives \\(49\\), not \\(64\\), so \\(7\\) is one too small.",
        "remediation": "\\(8 × 8 = 64\\)."
      },
      {
        "misconceptionId": "G4-SQUARE:d14-C",
        "description": "Chose \\(32\\)",
        "rootCause": "Square Number Confused — Divided \\(64\\) by \\(2\\), but halving uses the pair \\(2 × 32\\), and the two factors must be equal.",
        "remediation": "\\(8 × 8 = 64\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d14-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(6 × 6\\), which gives \\(36\\), not \\(64\\), so \\(6\\) is too small.",
        "remediation": "\\(8 × 8 = 64\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Meena packs water bottles into crates of \\(8\\), with none left over. Which could be the total number of bottles?",
    "options": [
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). Treated ending in \\(8\\) as enough, but counting in eights goes \\(72\\); \\(80\\), skipping \\(78\\).",
        "misconceptionId": "G4-DIVTEST:d15-A"
      },
      {
        "text": "\\(72\\)",
        "correct": true,
        "feedback": "Correct. \\(72 = 8 × 9\\), so \\(9\\) crates of \\(8\\) hold exactly \\(72\\) bottles."
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). Counted in eights but started at \\(4\\) — \\(4\\); \\(12\\); \\(20\\); \\(28\\); \\(36\\); \\(44\\) — instead of starting at \\(8\\).",
        "misconceptionId": "G4-COUNT:d15-C"
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Counted in sevens — \\(7\\); \\(14\\); …; \\(63\\) — instead of eights; \\(63\\) bottles would leave \\(7\\) over.",
        "misconceptionId": "G4-COUNT:d15-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d15-A",
        "description": "Chose \\(78\\)",
        "rootCause": "Divisibility Test Misapplied — Treated ending in \\(8\\) as enough, but counting in eights goes \\(72\\); \\(80\\), skipping \\(78\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-COUNT:d15-C",
        "description": "Chose \\(44\\)",
        "rootCause": "Counting Off-By-One — Counted in eights but started at \\(4\\) — \\(4\\); \\(12\\); \\(20\\); \\(28\\); \\(36\\); \\(44\\) — instead of starting at \\(8\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-COUNT:d15-D",
        "description": "Chose \\(63\\)",
        "rootCause": "Counting Off-By-One — Counted in sevens — \\(7\\); \\(14\\); …; \\(63\\) — instead of eights; \\(63\\) bottles would leave \\(7\\) over.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "One number is hidden in the pattern \\(70\\); \\(64\\); ?; \\(52\\); \\(46\\). What is the hidden number?",
    "options": [
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Took the step as \\(8\\) instead of \\(6\\); the pattern falls by \\(70 − 64 = 6\\), so \\(64 − 6 = 58\\).",
        "misconceptionId": "G4-STEPCOUNT:d16-A"
      },
      {
        "text": "\\(59\\)",
        "correct": false,
        "feedback": "Chose \\(59\\). Took the step as \\(5\\) instead of \\(6\\); the step is \\(70 − 64 = 6\\), so \\(64 − 6 = 58\\).",
        "misconceptionId": "G4-STEPCOUNT:d16-B"
      },
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). Took the step as \\(7\\) instead of \\(6\\); counting \\(70\\); \\(64\\) shows a fall of \\(6\\), so \\(64 − 6 = 58\\).",
        "misconceptionId": "G4-STEPCOUNT:d16-C"
      },
      {
        "text": "\\(58\\)",
        "correct": true,
        "feedback": "Correct. The pattern falls by \\(70 − 64 = 6\\), so the hidden number is \\(64 − 6 = 58\\)."
      }
    ],
    "backward": "Counting on in equal steps, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d16-A",
        "description": "Chose \\(56\\)",
        "rootCause": "Counting Pattern Step Misapplied — Took the step as \\(8\\) instead of \\(6\\); the pattern falls by \\(70 − 64 = 6\\), so \\(64 − 6 = 58\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d16-B",
        "description": "Chose \\(59\\)",
        "rootCause": "Counting Pattern Step Misapplied — Took the step as \\(5\\) instead of \\(6\\); the step is \\(70 − 64 = 6\\), so \\(64 − 6 = 58\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d16-C",
        "description": "Chose \\(57\\)",
        "rootCause": "Counting Pattern Step Misapplied — Took the step as \\(7\\) instead of \\(6\\); counting \\(70\\); \\(64\\) shows a fall of \\(6\\), so \\(64 − 6 = 58\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Asha writes four numbers. Which one is divisible by \\(100\\)?",
    "options": [
      {
        "text": "\\(4300\\)",
        "correct": true,
        "feedback": "Correct. The last two digits of \\(4300\\) are \\(00\\), so \\(4300\\) is divisible by \\(100\\): \\(4300 = 43 × 100\\)."
      },
      {
        "text": "\\(4003\\)",
        "correct": false,
        "feedback": "Chose \\(4003\\). Treated the \\(00\\) in the middle as an ending; the last two digits of \\(4003\\) are \\(03\\). \\(4300\\) ends in \\(00\\), so it is the multiple of \\(100\\).",
        "misconceptionId": "G4-DIVTEST:d17-B"
      },
      {
        "text": "\\(4030\\)",
        "correct": false,
        "feedback": "Chose \\(4030\\). Stopped after seeing the final \\(0\\); one ending zero gives a multiple of \\(10\\), but \\(100\\) needs the last two digits to be \\(00\\), and \\(4030\\) ends in \\(30\\). \\(4300\\) ends in \\(00\\).",
        "misconceptionId": "G4-DIVTEST:d17-C"
      },
      {
        "text": "\\(3040\\)",
        "correct": false,
        "feedback": "Chose \\(3040\\). Counted two zeros anywhere in the number as enough; the zeros must be the last two digits, and \\(3040\\) ends in \\(40\\). \\(4300\\) ends in \\(00\\).",
        "misconceptionId": "G4-DIVTEST:d17-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d17-B",
        "description": "Chose \\(4003\\)",
        "rootCause": "Divisibility Test Misapplied — Treated the \\(00\\) in the middle as an ending; the last two digits of \\(4003\\) are \\(03\\).",
        "remediation": "\\(4300\\) ends in \\(00\\), so it is the multiple of \\(100\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d17-C",
        "description": "Chose \\(4030\\)",
        "rootCause": "Divisibility Test Misapplied — Stopped after seeing the final \\(0\\); one ending zero gives a multiple of \\(10\\), but \\(100\\) needs the last two digits to be \\(00\\), and \\(4030\\) ends in \\(30\\).",
        "remediation": "\\(4300\\) ends in \\(00\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d17-D",
        "description": "Chose \\(3040\\)",
        "rootCause": "Divisibility Test Misapplied — Counted two zeros anywhere in the number as enough; the zeros must be the last two digits, and \\(3040\\) ends in \\(40\\).",
        "remediation": "\\(4300\\) ends in \\(00\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "A shawl border shows: star; moon; sun; flower; star; moon; sun; flower; star. Which shape comes next?",
    "options": [
      {
        "text": "sun",
        "correct": false,
        "feedback": "Chose sun. Skipped the moon that follows each star and jumped two shapes along the group.",
        "misconceptionId": "G4-REPEAT:d18-A"
      },
      {
        "text": "moon",
        "correct": true,
        "feedback": "Correct. The group star; moon; sun; flower repeats; the row ends on star, so moon follows."
      },
      {
        "text": "star",
        "correct": false,
        "feedback": "Chose star. Stitched the same shape again instead of moving one step along the group.",
        "misconceptionId": "G4-REPEAT:d18-C"
      },
      {
        "text": "flower",
        "correct": false,
        "feedback": "Chose flower. Moved one shape backwards in the group; flower comes before each star, not after it.",
        "misconceptionId": "G4-REPEAT:d18-D"
      }
    ],
    "backward": "Repeating patterns, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:d18-A",
        "description": "Chose sun",
        "rootCause": "Repeating Pattern Position Miscounted — Skipped the moon that follows each star and jumped two shapes along the group.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d18-C",
        "description": "Chose star",
        "rootCause": "Repeating Pattern Position Miscounted — Stitched the same shape again instead of moving one step along the group.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d18-D",
        "description": "Chose flower",
        "rootCause": "Repeating Pattern Position Miscounted — Moved one shape backwards in the group; flower comes before each star, not after it.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Exactly one of these numbers is even. Which is it?",
    "options": [
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). Added the digits \\(5 + 3 = 8\\) and called \\(53\\) even because \\(8\\) is even; the ones digit \\(3\\) is odd.",
        "misconceptionId": "G4-PARITY:d19-A"
      },
      {
        "text": "\\(61\\)",
        "correct": false,
        "feedback": "Chose \\(61\\). Judged \\(61\\) by its tens digit \\(6\\), which is even; the ones digit \\(1\\) makes \\(61\\) odd.",
        "misconceptionId": "G4-PARITY:d19-B"
      },
      {
        "text": "\\(85\\)",
        "correct": false,
        "feedback": "Chose \\(85\\). Called \\(85\\) even because it contains the even digit \\(8\\); only the ones digit decides, and \\(5\\) is odd.",
        "misconceptionId": "G4-PARITY:d19-C"
      },
      {
        "text": "\\(90\\)",
        "correct": true,
        "feedback": "Correct. \\(90\\) ends in \\(0\\), and \\(0\\) is an even digit, so \\(90\\) is even."
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d19-A",
        "description": "Chose \\(53\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added the digits \\(5 + 3 = 8\\) and called \\(53\\) even because \\(8\\) is even; the ones digit \\(3\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d19-B",
        "description": "Chose \\(61\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged \\(61\\) by its tens digit \\(6\\), which is even; the ones digit \\(1\\) makes \\(61\\) odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d19-C",
        "description": "Chose \\(85\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Called \\(85\\) even because it contains the even digit \\(8\\); only the ones digit decides, and \\(5\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Meena puts her marbles in \\(5\\) equal rows with \\(5\\) marbles in each row. How many marbles does she have?",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Added \\(5 + 5\\) instead of multiplying the rows by the marbles in each row. \\(5 × 5 = 25\\).",
        "misconceptionId": "G4-OPSWAP:d20-A"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Multiplied \\(5 × 4\\), counting one row short, but there are \\(5\\) full rows. \\(5 × 5 = 25\\).",
        "misconceptionId": "G4-TABLES:d20-B"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. Multiply rows by marbles in each row: \\(5 × 5 = 25\\), a square number."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Multiplied \\(5 × 6\\), counting one row too many, but there are only \\(5\\) rows. \\(5 × 5 = 25\\).",
        "misconceptionId": "G4-TABLES:d20-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d20-A",
        "description": "Chose \\(10\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(5 + 5\\) instead of multiplying the rows by the marbles in each row.",
        "remediation": "\\(5 × 5 = 25\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d20-B",
        "description": "Chose \\(20\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(5 × 4\\), counting one row short, but there are \\(5\\) full rows.",
        "remediation": "\\(5 × 5 = 25\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d20-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(5 × 6\\), counting one row too many, but there are only \\(5\\) rows.",
        "remediation": "\\(5 × 5 = 25\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Lakshmi has only ₹ \\(100\\) notes. Which amount can she pay exactly?",
    "options": [
      {
        "text": "₹ \\(800\\)",
        "correct": true,
        "feedback": "Correct. Eight ₹ \\(100\\) notes make exactly \\(800\\): count \\(100\\); \\(200\\); …; \\(800\\)."
      },
      {
        "text": "₹ \\(810\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(810\\). Treated ending in \\(0\\) as enough, but ₹ \\(100\\) notes make only full hundreds: \\(800\\); \\(900\\).",
        "misconceptionId": "G4-DIVTEST:d21-B"
      },
      {
        "text": "₹ \\(850\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(850\\). Mixed in a ₹ \\(50\\) note to reach \\(850\\), but Lakshmi has only ₹ \\(100\\) notes.",
        "misconceptionId": "G4-INCOMPLETE:d21-C"
      },
      {
        "text": "₹ \\(406\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(406\\). Spotted the \\(0\\) in the middle of \\(406\\), but counting in hundreds goes \\(400\\); \\(500\\), never \\(406\\).",
        "misconceptionId": "G4-MULTIPLES:d21-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d21-B",
        "description": "Chose ₹ \\(810\\)",
        "rootCause": "Divisibility Test Misapplied — Treated ending in \\(0\\) as enough, but ₹ \\(100\\) notes make only full hundreds: \\(800\\); \\(900\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d21-C",
        "description": "Chose ₹ \\(850\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Mixed in a ₹ \\(50\\) note to reach \\(850\\), but Lakshmi has only ₹ \\(100\\) notes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d21-D",
        "description": "Chose ₹ \\(406\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Spotted the \\(0\\) in the middle of \\(406\\), but counting in hundreds goes \\(400\\); \\(500\\), never \\(406\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "Lakshmi writes the pattern \\(312\\); \\(304\\); \\(296\\); \\(288\\). What is her next number?",
    "options": [
      {
        "text": "\\(296\\)",
        "correct": false,
        "feedback": "Chose \\(296\\). Added the step \\(8\\) to \\(288\\), going back up; the pattern falls by \\(8\\), so \\(288 − 8 = 280\\).",
        "misconceptionId": "G4-STEPCOUNT:d22-A"
      },
      {
        "text": "\\(272\\)",
        "correct": false,
        "feedback": "Chose \\(272\\). Subtracted \\(16\\), two steps at once: \\(288 − 16 = 272\\); one step gives \\(288 − 8 = 280\\).",
        "misconceptionId": "G4-STEPCOUNT:d22-B"
      },
      {
        "text": "\\(278\\)",
        "correct": false,
        "feedback": "Chose \\(278\\). Subtracted \\(10\\), treating the step as a round ten; the step is \\(8\\), so \\(288 − 8 = 280\\).",
        "misconceptionId": "G4-ROUND:d22-C"
      },
      {
        "text": "\\(280\\)",
        "correct": true,
        "feedback": "Correct. The pattern falls by \\(312 − 304 = 8\\), so the next number is \\(288 − 8 = 280\\)."
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d22-A",
        "description": "Chose \\(296\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the step \\(8\\) to \\(288\\), going back up; the pattern falls by \\(8\\), so \\(288 − 8 = 280\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d22-B",
        "description": "Chose \\(272\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted \\(16\\), two steps at once: \\(288 − 16 = 272\\); one step gives \\(288 − 8 = 280\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-ROUND:d22-C",
        "description": "Chose \\(278\\)",
        "rootCause": "Rounding or Significant Figures Error — Subtracted \\(10\\), treating the step as a round ten; the step is \\(8\\), so \\(288 − 8 = 280\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "For a function, Vijay puts all the chairs into equal rows of \\(10\\) with none left over. Which number of chairs lets him do this?",
    "options": [
      {
        "text": "\\(604\\)",
        "correct": false,
        "feedback": "Chose \\(604\\). Counted the \\(0\\) in the tens place as the final \\(0\\); the ones digit decides, and \\(604\\) ends in \\(4\\). \\(640\\) ends in \\(0\\), giving \\(64\\) full rows.",
        "misconceptionId": "G4-PLACEVALUE:d23-A"
      },
      {
        "text": "\\(456\\)",
        "correct": false,
        "feedback": "Chose \\(456\\). Settled for an even number; the test for \\(2\\) accepts the ending \\(6\\), but rows of \\(10\\) need the ending \\(0\\). \\(640\\) ends in \\(0\\).",
        "misconceptionId": "G4-DIVTEST:d23-B"
      },
      {
        "text": "\\(640\\)",
        "correct": true,
        "feedback": "Correct. \\(640\\) ends in \\(0\\), so \\(640 = 64 × 10\\): exactly \\(64\\) full rows of \\(10\\) chairs."
      },
      {
        "text": "\\(465\\)",
        "correct": false,
        "feedback": "Chose \\(465\\). Used the test for \\(5\\); the ending \\(5\\) makes a multiple of \\(5\\), but rows of \\(10\\) need the ending \\(0\\). \\(640\\) ends in \\(0\\).",
        "misconceptionId": "G4-DIVTEST:d23-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d23-A",
        "description": "Chose \\(604\\)",
        "rootCause": "Place Value Confused (Digit Value) — Counted the \\(0\\) in the tens place as the final \\(0\\); the ones digit decides, and \\(604\\) ends in \\(4\\).",
        "remediation": "\\(640\\) ends in \\(0\\), giving \\(64\\) full rows."
      },
      {
        "misconceptionId": "G4-DIVTEST:d23-B",
        "description": "Chose \\(456\\)",
        "rootCause": "Divisibility Test Misapplied — Settled for an even number; the test for \\(2\\) accepts the ending \\(6\\), but rows of \\(10\\) need the ending \\(0\\).",
        "remediation": "\\(640\\) ends in \\(0\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d23-D",
        "description": "Chose \\(465\\)",
        "rootCause": "Divisibility Test Misapplied — Used the test for \\(5\\); the ending \\(5\\) makes a multiple of \\(5\\), but rows of \\(10\\) need the ending \\(0\\).",
        "remediation": "\\(640\\) ends in \\(0\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Festival lights hang in the order red; orange; blue; white; red; orange; blue; white; and so on. Asha looks at the 10th light. What colour does she see?",
    "options": [
      {
        "text": "red",
        "correct": false,
        "feedback": "Chose red. Stopped at the 9th light, where the third group begins, one light short of \\(10\\).",
        "misconceptionId": "G4-REPEAT:d24-A"
      },
      {
        "text": "orange",
        "correct": true,
        "feedback": "Correct. Two full groups cover \\(8\\) lights, and \\(2\\) more reach the 10th: red, then orange. The 10th light is orange."
      },
      {
        "text": "blue",
        "correct": false,
        "feedback": "Chose blue. Counted one light too many, reaching the 11th light instead of the 10th.",
        "misconceptionId": "G4-REPEAT:d24-C"
      },
      {
        "text": "white",
        "correct": false,
        "feedback": "Chose white. Finished the whole third group at the 12th light instead of stopping at the 10th.",
        "misconceptionId": "G4-REPEAT:d24-D"
      }
    ],
    "backward": "Repeating patterns, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:d24-A",
        "description": "Chose red",
        "rootCause": "Repeating Pattern Position Miscounted — Stopped at the 9th light, where the third group begins, one light short of \\(10\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d24-C",
        "description": "Chose blue",
        "rootCause": "Repeating Pattern Position Miscounted — Counted one light too many, reaching the 11th light instead of the 10th.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d24-D",
        "description": "Chose white",
        "rootCause": "Repeating Pattern Position Miscounted — Finished the whole third group at the 12th light instead of stopping at the 10th.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Four autorickshaws wait at a stand, each with a number plate. Which plate number is even?",
    "options": [
      {
        "text": "\\(91\\)",
        "correct": false,
        "feedback": "Chose \\(91\\). Halved \\(91\\) to \\(45\\) and ignored the \\(1\\) left over; that leftover means \\(91\\) cannot be shared equally into two, and its ones digit \\(1\\) is odd. \\(74\\) ends in \\(4\\), so \\(74\\) is even.",
        "misconceptionId": "G4-PARITY:r1-A"
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). Called \\(55\\) even because counting in fives makes neat pairs of ten; even numbers end in \\(0\\), \\(2\\), \\(4\\), \\(6\\) or \\(8\\), and \\(55\\) ends in \\(5\\). \\(74\\) ends in \\(4\\), so \\(74\\) is even.",
        "misconceptionId": "G4-PARITY:r1-B"
      },
      {
        "text": "\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(29\\). Called \\(29\\) even because it contains the even digit \\(2\\); only the ones digit decides, and \\(9\\) is odd. \\(74\\) ends in \\(4\\), so \\(74\\) is even.",
        "misconceptionId": "G4-PARITY:r1-C"
      },
      {
        "text": "\\(74\\)",
        "correct": true,
        "feedback": "Correct. The ones digit of \\(74\\) is \\(4\\), and \\(4\\) is even, so \\(74\\) is even."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the even assembly row number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:r1-A",
        "description": "Chose \\(91\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Halved \\(91\\) to \\(45\\) and ignored the \\(1\\) left over; that leftover means \\(91\\) cannot be shared equally into two, and its ones digit \\(1\\) is odd.",
        "remediation": "\\(74\\) ends in \\(4\\), so \\(74\\) is even."
      },
      {
        "misconceptionId": "G4-PARITY:r1-B",
        "description": "Chose \\(55\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Called \\(55\\) even because counting in fives makes neat pairs of ten; even numbers end in \\(0\\), \\(2\\), \\(4\\), \\(6\\) or \\(8\\), and \\(55\\) ends in \\(5\\).",
        "remediation": "\\(74\\) ends in \\(4\\), so \\(74\\) is even."
      },
      {
        "misconceptionId": "G4-PARITY:r1-C",
        "description": "Chose \\(29\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Called \\(29\\) even because it contains the even digit \\(2\\); only the ones digit decides, and \\(9\\) is odd.",
        "remediation": "\\(74\\) ends in \\(4\\), so \\(74\\) is even."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Rekha arranges \\(54\\) laddus in equal rows with none left over. How many laddus could be in each row?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Took \\(5\\) because the digit \\(5\\) appears in \\(54\\), but \\(5 × 10 = 50\\) and \\(5 × 11 = 55\\), so the fives count skips \\(54\\). Rows of \\(9\\) work exactly: \\(6 × 9 = 54\\).",
        "misconceptionId": "G4-MULTIPLES:r2-A"
      },
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). Doubled \\(54\\) to get a larger number, but a row cannot hold more laddus than there are in all; \\(108\\) is a multiple of \\(54\\), not a factor. \\(6 × 9 = 54\\).",
        "misconceptionId": "G4-MULTIPLES:r2-B"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 9 = 54\\), so \\(54\\) laddus make \\(6\\) equal rows of \\(9\\) with none left over."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Counted in sevens — \\(7\\); \\(14\\); …; \\(49\\) — and stopped at \\(49\\), expecting \\(54\\) to come next. The count skips \\(54\\), since \\(49 + 7 = 56\\); \\(6 × 9 = 54\\).",
        "misconceptionId": "G4-COUNT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a factor of \\(20\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:r2-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took \\(5\\) because the digit \\(5\\) appears in \\(54\\), but \\(5 × 10 = 50\\) and \\(5 × 11 = 55\\), so the fives count skips \\(54\\).",
        "remediation": "Rows of \\(9\\) work exactly: \\(6 × 9 = 54\\)."
      },
      {
        "misconceptionId": "G4-MULTIPLES:r2-B",
        "description": "Chose \\(108\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Doubled \\(54\\) to get a larger number, but a row cannot hold more laddus than there are in all; \\(108\\) is a multiple of \\(54\\), not a factor.",
        "remediation": "\\(6 × 9 = 54\\)."
      },
      {
        "misconceptionId": "G4-COUNT:r2-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Counting Off-By-One — Counted in sevens — \\(7\\); \\(14\\); …; \\(49\\) — and stopped at \\(49\\), expecting \\(54\\) to come next.",
        "remediation": "The count skips \\(54\\), since \\(49 + 7 = 56\\); \\(6 × 9 = 54\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "A clerk at a bus depot ties tickets into bundles of \\(10\\) and has no loose tickets. Which could be his total number of tickets?",
    "options": [
      {
        "text": "\\(718\\)",
        "correct": false,
        "feedback": "Chose \\(718\\). Picked an even number, but bundles of \\(10\\) need a \\(0\\) at the end; \\(718\\) leaves \\(8\\) loose tickets.",
        "misconceptionId": "G4-PARITY:r3-A"
      },
      {
        "text": "\\(560\\)",
        "correct": true,
        "feedback": "Correct. \\(560\\) ends in \\(0\\), so \\(56\\) full bundles of \\(10\\) make exactly \\(560\\)."
      },
      {
        "text": "\\(154\\)",
        "correct": false,
        "feedback": "Chose \\(154\\). Added the digits \\(1 + 5 + 4 = 10\\) and took that \\(10\\) as a sign of tens; the digit sum does not decide, and \\(154\\) ends in \\(4\\), so \\(4\\) tickets would be loose.",
        "misconceptionId": "G4-ORDER:r3-C"
      },
      {
        "text": "\\(725\\)",
        "correct": false,
        "feedback": "Chose \\(725\\). Treated ending in \\(5\\) as enough, but bundles of \\(10\\) give totals ending in \\(0\\): \\(720\\); \\(730\\).",
        "misconceptionId": "G4-DIVTEST:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting numbers in the tens count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:r3-A",
        "description": "Chose \\(718\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Picked an even number, but bundles of \\(10\\) need a \\(0\\) at the end; \\(718\\) leaves \\(8\\) loose tickets.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-ORDER:r3-C",
        "description": "Chose \\(154\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Added the digits \\(1 + 5 + 4 = 10\\) and took that \\(10\\) as a sign of tens; the digit sum does not decide, and \\(154\\) ends in \\(4\\), so \\(4\\) tickets would be loose.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-DIVTEST:r3-D",
        "description": "Chose \\(725\\)",
        "rootCause": "Divisibility Test Misapplied — Treated ending in \\(5\\) as enough, but bundles of \\(10\\) give totals ending in \\(0\\): \\(720\\); \\(730\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "Tanvi reads the kilometre stones on a road as \\(85\\); \\(79\\); \\(73\\); \\(67\\), counting down toward the town. What number is on the next stone?",
    "options": [
      {
        "text": "\\(61\\)",
        "correct": true,
        "feedback": "Correct. The numbers fall by \\(85 − 79 = 6\\), so the next number is \\(67 − 6 = 61\\)."
      },
      {
        "text": "\\(67\\)",
        "correct": false,
        "feedback": "Chose \\(67\\). Repeated the last given number instead of stepping on; one more step of \\(6\\) down gives \\(67 − 6 = 61\\).",
        "misconceptionId": "G4-STEPCOUNT:r4-B"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Took the gap between \\(85\\) and \\(79\\) as \\(7\\), a slip in the subtraction, and then subtracted \\(7\\); the gap is \\(6\\), so \\(67 − 6 = 61\\).",
        "misconceptionId": "G4-RULE:r4-C"
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). Subtracted \\(12\\), two steps at once: \\(67 − 12 = 55\\); one step gives \\(67 − 6 = 61\\).",
        "misconceptionId": "G4-STEPCOUNT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for continuing a falling sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r4-B",
        "description": "Chose \\(67\\)",
        "rootCause": "Counting Pattern Step Misapplied — Repeated the last given number instead of stepping on; one more step of \\(6\\) down gives \\(67 − 6 = 61\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-RULE:r4-C",
        "description": "Chose \\(60\\)",
        "rootCause": "Sequence Rule Misread — Took the gap between \\(85\\) and \\(79\\) as \\(7\\), a slip in the subtraction, and then subtracted \\(7\\); the gap is \\(6\\), so \\(67 − 6 = 61\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r4-D",
        "description": "Chose \\(55\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted \\(12\\), two steps at once: \\(67 − 12 = 55\\); one step gives \\(67 − 6 = 61\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "A stationery shop packs pencils in sets of \\(5\\) and sells only full sets, with none loose. Which could be the total number of pencils?",
    "options": [
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). Divided \\(285\\) by \\(5\\) and answered with the number of sets; the question asks for the number of pencils, and \\(57\\) ends in \\(7\\), not \\(0\\) or \\(5\\). \\(285\\) works.",
        "misconceptionId": "G4-WRONGQ:r5-A"
      },
      {
        "text": "\\(523\\)",
        "correct": false,
        "feedback": "Chose \\(523\\). Added the digits \\(5 + 2 + 3 = 10\\) and took that \\(10\\) as a sign of fives; the digit sum does not decide, and \\(523\\) ends in \\(3\\). \\(285\\) ends in \\(5\\), so full sets of \\(5\\) fit.",
        "misconceptionId": "G4-ORDER:r5-B"
      },
      {
        "text": "\\(285\\)",
        "correct": true,
        "feedback": "Correct. \\(285\\) ends in \\(5\\), so it is a multiple of \\(5\\): \\(285 = 57 × 5\\), which makes \\(57\\) full sets."
      },
      {
        "text": "\\(376\\)",
        "correct": false,
        "feedback": "Chose \\(376\\). Applied the test for \\(2\\); the even ending \\(6\\) shows divisibility by \\(2\\), but sets of \\(5\\) need the ending \\(0\\) or \\(5\\). \\(285\\) ends in \\(5\\).",
        "misconceptionId": "G4-DIVTEST:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking out multiples of \\(5\\) by their ones digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r5-A",
        "description": "Chose \\(57\\)",
        "rootCause": "Wrong Value Reported — Divided \\(285\\) by \\(5\\) and answered with the number of sets; the question asks for the number of pencils, and \\(57\\) ends in \\(7\\), not \\(0\\) or \\(5\\).",
        "remediation": "\\(285\\) works."
      },
      {
        "misconceptionId": "G4-ORDER:r5-B",
        "description": "Chose \\(523\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Added the digits \\(5 + 2 + 3 = 10\\) and took that \\(10\\) as a sign of fives; the digit sum does not decide, and \\(523\\) ends in \\(3\\).",
        "remediation": "\\(285\\) ends in \\(5\\), so full sets of \\(5\\) fit."
      },
      {
        "misconceptionId": "G4-DIVTEST:r5-D",
        "description": "Chose \\(376\\)",
        "rootCause": "Divisibility Test Misapplied — Applied the test for \\(2\\); the even ending \\(6\\) shows divisibility by \\(2\\), but sets of \\(5\\) need the ending \\(0\\) or \\(5\\).",
        "remediation": "\\(285\\) ends in \\(5\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "A shawl border is stitched by repeating dot; cross; leaf; ring. Which shape sits at the 7th place?",
    "options": [
      {
        "text": "ring",
        "correct": false,
        "feedback": "Chose ring. Counted one place too many, to the 8th shape, which ends the second group.",
        "misconceptionId": "G4-REPEAT:r6-A"
      },
      {
        "text": "cross",
        "correct": false,
        "feedback": "Chose cross. Stopped counting one place early, at the 6th shape; one more step reaches leaf.",
        "misconceptionId": "G4-REPEAT:r6-B"
      },
      {
        "text": "dot",
        "correct": false,
        "feedback": "Chose dot. Counted the group as three shapes, making \\(7 = 3 + 3 + 1\\) land on dot; the group dot; cross; leaf; ring has \\(4\\) shapes.",
        "misconceptionId": "G4-REPEAT:r6-C"
      },
      {
        "text": "leaf",
        "correct": true,
        "feedback": "Correct. One full group covers \\(4\\) places, and \\(3\\) more places reach the 7th: dot, cross, leaf. The 7th shape is leaf."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the 7th number of a repeating number pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:r6-A",
        "description": "Chose ring",
        "rootCause": "Repeating Pattern Position Miscounted — Counted one place too many, to the 8th shape, which ends the second group.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:r6-B",
        "description": "Chose cross",
        "rootCause": "Repeating Pattern Position Miscounted — Stopped counting one place early, at the 6th shape; one more step reaches leaf.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:r6-C",
        "description": "Chose dot",
        "rootCause": "Repeating Pattern Position Miscounted — Counted the group as three shapes, making \\(7 = 3 + 3 + 1\\) land on dot; the group dot; cross; leaf; ring has \\(4\\) shapes.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Four cricket jerseys in a team room carry these numbers. Exactly one number is even. Which is it?",
    "options": [
      {
        "text": "\\(77\\)",
        "correct": false,
        "feedback": "Chose \\(77\\). Called \\(77\\) even because both digits match, as if the two sevens pair up; only the ones digit decides, and \\(7\\) is odd. \\(38\\) ends in \\(8\\), so \\(38\\) is even.",
        "misconceptionId": "G4-PARITY:r7-A"
      },
      {
        "text": "\\(38\\)",
        "correct": true,
        "feedback": "Correct. \\(38\\) ends in \\(8\\), and \\(8\\) is an even digit, so \\(38\\) is even."
      },
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). Called \\(65\\) even because counting in fives makes neat pairs of ten; even numbers end in \\(0\\), \\(2\\), \\(4\\), \\(6\\) or \\(8\\), and \\(65\\) ends in \\(5\\). \\(38\\) ends in \\(8\\), so \\(38\\) is even.",
        "misconceptionId": "G4-PARITY:r7-C"
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). Judged \\(41\\) by its tens digit \\(4\\), which is even; the ones digit \\(1\\) makes \\(41\\) odd. \\(38\\) ends in \\(8\\), so \\(38\\) is even.",
        "misconceptionId": "G4-PARITY:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the even house number in a lane.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:r7-A",
        "description": "Chose \\(77\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Called \\(77\\) even because both digits match, as if the two sevens pair up; only the ones digit decides, and \\(7\\) is odd.",
        "remediation": "\\(38\\) ends in \\(8\\), so \\(38\\) is even."
      },
      {
        "misconceptionId": "G4-PARITY:r7-C",
        "description": "Chose \\(65\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Called \\(65\\) even because counting in fives makes neat pairs of ten; even numbers end in \\(0\\), \\(2\\), \\(4\\), \\(6\\) or \\(8\\), and \\(65\\) ends in \\(5\\).",
        "remediation": "\\(38\\) ends in \\(8\\), so \\(38\\) is even."
      },
      {
        "misconceptionId": "G4-PARITY:r7-D",
        "description": "Chose \\(41\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged \\(41\\) by its tens digit \\(4\\), which is even; the ones digit \\(1\\) makes \\(41\\) odd.",
        "remediation": "\\(38\\) ends in \\(8\\), so \\(38\\) is even."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "\\(49\\) students stand in a square formation for the school assembly, with the same number of students in each row as there are rows. How many students are in each row?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 7 = 49\\), so there are \\(7\\) rows with \\(7\\) students in each row."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Took the ones digit of \\(49\\), but \\(9 × 9 = 81\\), not \\(49\\). The number is not read off a digit; \\(7 × 7 = 49\\).",
        "misconceptionId": "G4-OTHER:r8-B"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added the digits \\(4 + 9 = 13\\), but \\(13 × 13\\) is far bigger than \\(49\\), and a digit sum does not give the equal factor. \\(7 × 7 = 49\\).",
        "misconceptionId": "G4-FACTORS:r8-C"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Multiplied \\(8 × 8\\), which gives \\(64\\), not \\(49\\), so \\(8\\) is one too big. \\(7 × 7 = 49\\).",
        "misconceptionId": "G4-TABLES:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the number that times itself gives \\(64\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r8-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the ones digit of \\(49\\), but \\(9 × 9 = 81\\), not \\(49\\).",
        "remediation": "The number is not read off a digit; \\(7 × 7 = 49\\)."
      },
      {
        "misconceptionId": "G4-FACTORS:r8-C",
        "description": "Chose \\(13\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Added the digits \\(4 + 9 = 13\\), but \\(13 × 13\\) is far bigger than \\(49\\), and a digit sum does not give the equal factor.",
        "remediation": "\\(7 × 7 = 49\\)."
      },
      {
        "misconceptionId": "G4-TABLES:r8-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(8 × 8\\), which gives \\(64\\), not \\(49\\), so \\(8\\) is one too big.",
        "remediation": "\\(7 × 7 = 49\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Kavita packs guavas into bags of \\(8\\), with none left over. Which could be the total number of guavas?",
    "options": [
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Added the digits \\(3 + 5 = 8\\) and took \\(35\\) as part of the eights count; the eights count goes \\(32\\); \\(40\\), skipping \\(35\\).",
        "misconceptionId": "G4-MULTIPLES:r9-A"
      },
      {
        "text": "\\(62\\)",
        "correct": false,
        "feedback": "Chose \\(62\\). Picked an even number, but not every even number is in the eights count, which goes \\(56\\); \\(64\\).",
        "misconceptionId": "G4-PARITY:r9-B"
      },
      {
        "text": "\\(56\\)",
        "correct": true,
        "feedback": "Correct. \\(56 = 8 × 7\\), so \\(7\\) bags of \\(8\\) hold exactly \\(56\\) guavas."
      },
      {
        "text": "\\(58\\)",
        "correct": false,
        "feedback": "Chose \\(58\\). Treated ending in \\(8\\) as enough, but the eights count goes \\(56\\); \\(64\\), skipping \\(58\\).",
        "misconceptionId": "G4-DIVTEST:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for totals that fill crates of \\(8\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:r9-A",
        "description": "Chose \\(35\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the digits \\(3 + 5 = 8\\) and took \\(35\\) as part of the eights count; the eights count goes \\(32\\); \\(40\\), skipping \\(35\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-PARITY:r9-B",
        "description": "Chose \\(62\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Picked an even number, but not every even number is in the eights count, which goes \\(56\\); \\(64\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-DIVTEST:r9-D",
        "description": "Chose \\(58\\)",
        "rootCause": "Divisibility Test Misapplied — Treated ending in \\(8\\) as enough, but the eights count goes \\(56\\); \\(64\\), skipping \\(58\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "A shopkeeper numbers the crates on a shelf \\(463\\); \\(454\\); \\(445\\); \\(436\\), falling by the same amount each time. What number comes next?",
    "options": [
      {
        "text": "\\(436\\)",
        "correct": false,
        "feedback": "Chose \\(436\\). Repeated the last given number instead of stepping on; one more step of \\(9\\) down gives \\(436 − 9 = 427\\).",
        "misconceptionId": "G4-STEPCOUNT:r10-A"
      },
      {
        "text": "\\(427\\)",
        "correct": true,
        "feedback": "Correct. The fall is \\(463 − 454 = 9\\), so the next number is \\(436 − 9 = 427\\)."
      },
      {
        "text": "\\(433\\)",
        "correct": false,
        "feedback": "Chose \\(433\\). Took the smaller ones digit from the larger \\((9 − 6 = 3)\\) instead of regrouping; \\(436 − 9 = 427\\).",
        "misconceptionId": "G4-BORROW:r10-C"
      },
      {
        "text": "\\(418\\)",
        "correct": false,
        "feedback": "Chose \\(418\\). Subtracted \\(18\\), two steps at once: \\(436 − 18 = 418\\); one step gives \\(436 − 9 = 427\\).",
        "misconceptionId": "G4-STEPCOUNT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for continuing a falling pattern with three-digit numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r10-A",
        "description": "Chose \\(436\\)",
        "rootCause": "Counting Pattern Step Misapplied — Repeated the last given number instead of stepping on; one more step of \\(9\\) down gives \\(436 − 9 = 427\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-BORROW:r10-C",
        "description": "Chose \\(433\\)",
        "rootCause": "Borrowing Error in Subtraction — Took the smaller ones digit from the larger \\((9 − 6 = 3)\\) instead of regrouping; \\(436 − 9 = 427\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r10-D",
        "description": "Chose \\(418\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted \\(18\\), two steps at once: \\(436 − 18 = 418\\); one step gives \\(436 − 9 = 427\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "A rice mill packs rice only in full sacks of \\(100\\) kg. Which total number of kilograms makes full sacks exactly?",
    "options": [
      {
        "text": "\\(5200\\)",
        "correct": true,
        "feedback": "Correct. \\(5200\\) ends in \\(00\\), so \\(5200 = 52 × 100\\): exactly \\(52\\) full sacks."
      },
      {
        "text": "\\(1005\\)",
        "correct": false,
        "feedback": "Chose \\(1005\\). Read the \\(100\\) at the start as making a multiple of \\(100\\); the last two digits decide, and \\(1005\\) ends in \\(05\\). \\(5200\\) ends in \\(00\\), so \\(52\\) full sacks fit.",
        "misconceptionId": "G4-DIVTEST:r11-B"
      },
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). Divided \\(5200\\) by \\(100\\) and answered with the number of sacks; the question asks for kilograms, and \\(52\\) kg does not fill even one sack of \\(100\\) kg. \\(5200\\) ends in \\(00\\).",
        "misconceptionId": "G4-WRONGQ:r11-C"
      },
      {
        "text": "\\(5020\\)",
        "correct": false,
        "feedback": "Chose \\(5020\\). Counted two zeros anywhere in the number as enough; the zeros must be the last two digits, and \\(5020\\) ends in \\(20\\). \\(5200\\) ends in \\(00\\).",
        "misconceptionId": "G4-DIVTEST:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking out multiples of \\(100\\) by their last two digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:r11-B",
        "description": "Chose \\(1005\\)",
        "rootCause": "Divisibility Test Misapplied — Read the \\(100\\) at the start as making a multiple of \\(100\\); the last two digits decide, and \\(1005\\) ends in \\(05\\).",
        "remediation": "\\(5200\\) ends in \\(00\\), so \\(52\\) full sacks fit."
      },
      {
        "misconceptionId": "G4-WRONGQ:r11-C",
        "description": "Chose \\(52\\)",
        "rootCause": "Wrong Value Reported — Divided \\(5200\\) by \\(100\\) and answered with the number of sacks; the question asks for kilograms, and \\(52\\) kg does not fill even one sack of \\(100\\) kg.",
        "remediation": "\\(5200\\) ends in \\(00\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:r11-D",
        "description": "Chose \\(5020\\)",
        "rootCause": "Divisibility Test Misapplied — Counted two zeros anywhere in the number as enough; the zeros must be the last two digits, and \\(5020\\) ends in \\(20\\).",
        "remediation": "\\(5200\\) ends in \\(00\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "Beads on a toran are threaded in the order yellow; green; pink; white; yellow; green; pink; white; and so on. Which colour is the 18th bead?",
    "options": [
      {
        "text": "yellow",
        "correct": false,
        "feedback": "Chose yellow. Stopped at the 17th bead, where the fifth group begins, one bead short of \\(18\\).",
        "misconceptionId": "G4-REPEAT:r12-A"
      },
      {
        "text": "white",
        "correct": false,
        "feedback": "Chose white. Divided \\(18\\) by \\(4\\), got \\(4\\) remainder \\(2\\), and used the quotient \\(4\\) to pick the 4th colour; the remainder \\(2\\) gives the place in the group, so the 18th bead is the 2nd colour.",
        "misconceptionId": "G4-REPEAT:r12-B"
      },
      {
        "text": "pink",
        "correct": false,
        "feedback": "Chose pink. Used the remainder \\(2\\) to count back from the end of the group instead of forward from its start; counting forward \\(2\\) beads gives yellow, then green.",
        "misconceptionId": "G4-REPEAT:r12-C"
      },
      {
        "text": "green",
        "correct": true,
        "feedback": "Correct. Four full groups cover \\(16\\) beads, and \\(2\\) more reach the 18th: yellow, then green. The 18th bead is green."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the colour of the 10th festival light.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:r12-A",
        "description": "Chose yellow",
        "rootCause": "Repeating Pattern Position Miscounted — Stopped at the 17th bead, where the fifth group begins, one bead short of \\(18\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:r12-B",
        "description": "Chose white",
        "rootCause": "Repeating Pattern Position Miscounted — Divided \\(18\\) by \\(4\\), got \\(4\\) remainder \\(2\\), and used the quotient \\(4\\) to pick the 4th colour; the remainder \\(2\\) gives the place in the group, so the 18th bead is the 2nd colour.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:r12-C",
        "description": "Chose pink",
        "rootCause": "Repeating Pattern Position Miscounted — Used the remainder \\(2\\) to count back from the end of the group instead of forward from its start; counting forward \\(2\\) beads gives yellow, then green.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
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
  title: "Factors, Multiples and Patterns — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "Odd and even numbers, multiples, divisibility rules, factors and square numbers, number sequences, and repeating patterns and testing statements — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: odd and even numbers, multiples, divisibility rules, factors and square numbers, number sequences, and patterns. Write your working on paper before you choose. A box like □ stands for a missing digit: work out what belongs there.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
