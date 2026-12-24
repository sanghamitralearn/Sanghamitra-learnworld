// Factors, Multiples and Patterns — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch04-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch4FactorsMultiplesPatternsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-4-factors-multiples-patterns";
const CHAPTER_NAME = "Factors, Multiples and Patterns";
const LEVEL = 4;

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
    "tier": "S",
    "question": "□ stands for one missing digit. The number \\(47\\)□ is even. Which digit could □ be?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. A number is even when its ones digit is even, so □ must be \\(0\\), \\(2\\), \\(4\\), \\(6\\) or \\(8\\); of these choices only \\(6\\) works, giving \\(476\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Counted \\(5\\) as an even digit because counting in fives gives round numbers like \\(10\\); the even digits are \\(0\\), \\(2\\), \\(4\\), \\(6\\) and \\(8\\), and \\(475\\) is odd.",
        "misconceptionId": "G4-PARITY:w1-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Decided \\(47\\)□ is even already because it starts with \\(4\\), so any digit fits; only the ones digit decides, and \\(473\\) ends in \\(3\\), which is odd.",
        "misconceptionId": "G4-PARITY:w1-C"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Added the digits \\(4 + 7 + 9 = 20\\) and called the number even because \\(20\\) is even; parity comes from the ones digit alone, and \\(479\\) is odd.",
        "misconceptionId": "G4-PARITY:w1-D"
      }
    ],
    "retryHint": "A number is even when its ones digit is \\(0\\), \\(2\\), \\(4\\), \\(6\\) or \\(8\\).",
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:w1-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Counted \\(5\\) as an even digit because counting in fives gives round numbers like \\(10\\); the even digits are \\(0\\), \\(2\\), \\(4\\), \\(6\\) and \\(8\\), and \\(475\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:w1-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Decided \\(47\\)□ is even already because it starts with \\(4\\), so any digit fits; only the ones digit decides, and \\(473\\) ends in \\(3\\), which is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:w1-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added the digits \\(4 + 7 + 9 = 20\\) and called the number even because \\(20\\) is even; parity comes from the ones digit alone, and \\(479\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "tier": "S",
    "question": "□ stands for the missing number. The square numbers make a pattern: \\(1\\); \\(4\\); \\(9\\); \\(16\\); \\(25\\); □. What is □?",
    "options": [
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Added \\(9\\) again, the last gap, but the gaps grow: \\(3\\); \\(5\\); \\(7\\); \\(9\\); then \\(11\\). \\(25 + 11 = 36\\).",
        "misconceptionId": "G4-RULE:w2-A"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Added \\(10\\) to \\(25\\), but the gaps are odd numbers, and after \\(9\\) comes \\(11\\). \\(25 + 11 = 36\\).",
        "misconceptionId": "G4-PARITY:w2-B"
      },
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. The next square is \\(6 × 6 = 36\\); the gaps are the growing odd numbers, and \\(25 + 11 = 36\\)."
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Jumped ahead to \\(7 × 7 = 49\\) and skipped \\(6 × 6\\). The next square after \\(25\\) is \\(36\\).",
        "misconceptionId": "G4-SQUARE:w2-D"
      }
    ],
    "retryHint": "Look at the gaps between the numbers: \\(3\\); \\(5\\); \\(7\\); \\(9\\). What gap comes next?",
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:w2-A",
        "description": "Chose \\(34\\)",
        "rootCause": "Sequence Rule Misread — Added \\(9\\) again, the last gap, but the gaps grow: \\(3\\); \\(5\\); \\(7\\); \\(9\\); then \\(11\\).",
        "remediation": "\\(25 + 11 = 36\\)."
      },
      {
        "misconceptionId": "G4-PARITY:w2-B",
        "description": "Chose \\(35\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added \\(10\\) to \\(25\\), but the gaps are odd numbers, and after \\(9\\) comes \\(11\\).",
        "remediation": "\\(25 + 11 = 36\\)."
      },
      {
        "misconceptionId": "G4-SQUARE:w2-D",
        "description": "Chose \\(49\\)",
        "rootCause": "Square Number Confused — Jumped ahead to \\(7 × 7 = 49\\) and skipped \\(6 × 6\\).",
        "remediation": "The next square after \\(25\\) is \\(36\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "tier": "S",
    "question": "The numbers go up in sevens: \\(42\\); \\(49\\); □; \\(63\\). The box □ stands for the missing number. What is □?",
    "options": [
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). Rounded \\(49\\) up to the next ten instead of adding \\(7\\); \\(49 + 7 = 56\\).",
        "misconceptionId": "G4-OPSWAP:w3-A"
      },
      {
        "text": "\\(56\\)",
        "correct": true,
        "feedback": "Correct. \\(49 + 7 = 56\\), and \\(56 + 7 = 63\\), so the pattern holds."
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Stepped back \\(9\\) from \\(63\\) instead of \\(7\\); the step down is \\(63 − 7 = 56\\).",
        "misconceptionId": "G4-STEPCOUNT:w3-C"
      },
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). Added \\(8\\) to \\(49\\) instead of \\(7\\), overshooting the sevens pattern by one.",
        "misconceptionId": "G4-WRONGOP:w3-D"
      }
    ],
    "retryHint": "Add \\(7\\) to \\(49\\), then check that adding \\(7\\) again lands on \\(63\\).",
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w3-A",
        "description": "Chose \\(50\\)",
        "rootCause": "Wrong Operation Substituted — Rounded \\(49\\) up to the next ten instead of adding \\(7\\); \\(49 + 7 = 56\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w3-C",
        "description": "Chose \\(54\\)",
        "rootCause": "Counting Pattern Step Misapplied — Stepped back \\(9\\) from \\(63\\) instead of \\(7\\); the step down is \\(63 − 7 = 56\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-WRONGOP:w3-D",
        "description": "Chose \\(57\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(8\\) to \\(49\\) instead of \\(7\\), overshooting the sevens pattern by one.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "tier": "S",
    "question": "Vijay rests on steps \\(12\\); \\(24\\); \\(36\\); \\(48\\) of a long staircase. If the pattern continues, on which step does he rest next?",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Subtracted \\(12\\), stepping back down the staircase; the rests move upward, so \\(48 + 12 = 60\\).",
        "misconceptionId": "G4-OTHER:w4-A"
      },
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\). Multiplied \\(48\\) by \\(2\\), copying the jump from \\(12\\) to \\(24\\); the later gaps add \\(12\\), so \\(48 + 12 = 60\\).",
        "misconceptionId": "G4-TABLES:w4-B"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Added \\(24\\), two gaps at once, to \\(48\\); one gap is \\(12\\), so \\(48 + 12 = 60\\).",
        "misconceptionId": "G4-RULE:w4-C"
      },
      {
        "text": "\\(60\\)",
        "correct": true,
        "feedback": "Correct. The rests go up in twelves: \\(24 − 12 = 12\\), so the next rest is \\(48 + 12 = 60\\)."
      }
    ],
    "retryHint": "Count the steps between two rests, then count that many on from step \\(48\\).",
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:w4-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted \\(12\\), stepping back down the staircase; the rests move upward, so \\(48 + 12 = 60\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-TABLES:w4-B",
        "description": "Chose \\(96\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(48\\) by \\(2\\), copying the jump from \\(12\\) to \\(24\\); the later gaps add \\(12\\), so \\(48 + 12 = 60\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      },
      {
        "misconceptionId": "G4-RULE:w4-C",
        "description": "Chose \\(72\\)",
        "rootCause": "Sequence Rule Misread — Added \\(24\\), two gaps at once, to \\(48\\); one gap is \\(12\\), so \\(48 + 12 = 60\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "tier": "S",
    "question": "Which is the largest three-digit number divisible by \\(10\\)?",
    "options": [
      {
        "text": "\\(990\\)",
        "correct": true,
        "feedback": "Correct. Count down from \\(999\\) to the first number whose ones digit is \\(0\\): \\(990 = 99 × 10\\)."
      },
      {
        "text": "\\(999\\)",
        "correct": false,
        "feedback": "Chose \\(999\\). Took the largest three-digit number of all; \\(999\\) ends in \\(9\\), so it fails the test for \\(10\\). Counting down, \\(990\\) is the first number ending in \\(0\\).",
        "misconceptionId": "G4-DIVTEST:w5-B"
      },
      {
        "text": "\\(980\\)",
        "correct": false,
        "feedback": "Chose \\(980\\). Stepped down one ten too many; \\(990\\) also ends in \\(0\\), is larger, and still has three digits.",
        "misconceptionId": "G4-COMPARE:w5-C"
      },
      {
        "text": "\\(900\\)",
        "correct": false,
        "feedback": "Chose \\(900\\). Jumped to the largest full hundred; a multiple of \\(10\\) only needs the ending \\(0\\), and \\(990\\) is larger than \\(900\\).",
        "misconceptionId": "G4-DIVTEST:w5-D"
      }
    ],
    "retryHint": "Start at \\(999\\) and count down until the ones digit fits the test for \\(10\\).",
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:w5-B",
        "description": "Chose \\(999\\)",
        "rootCause": "Divisibility Test Misapplied — Took the largest three-digit number of all; \\(999\\) ends in \\(9\\), so it fails the test for \\(10\\).",
        "remediation": "Counting down, \\(990\\) is the first number ending in \\(0\\)."
      },
      {
        "misconceptionId": "G4-COMPARE:w5-C",
        "description": "Chose \\(980\\)",
        "rootCause": "Values Not Actually Compared — Stepped down one ten too many; \\(990\\) also ends in \\(0\\), is larger, and still has three digits.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-DIVTEST:w5-D",
        "description": "Chose \\(900\\)",
        "rootCause": "Divisibility Test Misapplied — Jumped to the largest full hundred; a multiple of \\(10\\) only needs the ending \\(0\\), and \\(990\\) is larger than \\(900\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "tier": "S",
    "question": "A chain uses two kinds of bead, P and Q. One group is repeated from the first bead: P; Q; P; P; Q; P; P; Q; P. Which group is repeated?",
    "options": [
      {
        "text": "P; Q",
        "correct": false,
        "feedback": "Chose P; Q. Shortened the group to two beads; repeating P; Q puts Q at the 4th bead, but the chain's 4th bead is P.",
        "misconceptionId": "G4-REPEAT:w6-A"
      },
      {
        "text": "Q; P",
        "correct": false,
        "feedback": "Chose Q; P. Started the group with Q, but the chain's 1st bead is P, so this group breaks at the very first bead.",
        "misconceptionId": "G4-REPEAT:w6-B"
      },
      {
        "text": "P; Q; P",
        "correct": true,
        "feedback": "Correct. Reading the chain in threes gives the same group three times exactly, so the repeated group is P; Q; P."
      },
      {
        "text": "P; P; Q",
        "correct": false,
        "feedback": "Chose P; P; Q. Reordered the beads; this group puts P at the 2nd bead, but the chain's 2nd bead is Q.",
        "misconceptionId": "G4-REPEAT:w6-D"
      }
    ],
    "retryHint": "Cut the chain into equal groups and check that every group says the same thing.",
    "backward": "Repeating patterns, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:w6-A",
        "description": "Chose P; Q",
        "rootCause": "Repeating Pattern Position Miscounted — Shortened the group to two beads; repeating P; Q puts Q at the 4th bead, but the chain's 4th bead is P.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:w6-B",
        "description": "Chose Q; P",
        "rootCause": "Repeating Pattern Position Miscounted — Started the group with Q, but the chain's 1st bead is P, so this group breaks at the very first bead.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:w6-D",
        "description": "Chose P; P; Q",
        "rootCause": "Repeating Pattern Position Miscounted — Reordered the beads; this group puts P at the 2nd bead, but the chain's 2nd bead is Q.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "tier": "S",
    "question": "What is the next odd number after \\(897\\)?",
    "options": [
      {
        "text": "\\(898\\)",
        "correct": false,
        "feedback": "Chose \\(898\\). Added \\(1\\) to \\(897\\) without checking parity; \\(898\\) ends in \\(8\\), which is even, so the next odd number is \\(899\\).",
        "misconceptionId": "G4-PARITY:w7-A"
      },
      {
        "text": "\\(907\\)",
        "correct": false,
        "feedback": "Chose \\(907\\). Kept the ones digit \\(7\\) and moved to the next number ending in \\(7\\); odd numbers end in \\(1\\), \\(3\\), \\(5\\), \\(7\\) or \\(9\\), so \\(899\\) comes first.",
        "misconceptionId": "G4-DIVTEST:w7-B"
      },
      {
        "text": "\\(901\\)",
        "correct": false,
        "feedback": "Chose \\(901\\). Jumped to the first odd number after \\(900\\); \\(899\\) comes before \\(900\\) and is odd, so it is next.",
        "misconceptionId": "G4-PARITY:w7-C"
      },
      {
        "text": "\\(899\\)",
        "correct": true,
        "feedback": "Correct. Odd and even numbers take turns, so after \\(897\\) comes even \\(898\\), then odd \\(899\\)."
      }
    ],
    "retryHint": "Count on from \\(897\\): say \\(898\\), then \\(899\\), and check each ones digit.",
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:w7-A",
        "description": "Chose \\(898\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added \\(1\\) to \\(897\\) without checking parity; \\(898\\) ends in \\(8\\), which is even, so the next odd number is \\(899\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-DIVTEST:w7-B",
        "description": "Chose \\(907\\)",
        "rootCause": "Divisibility Test Misapplied — Kept the ones digit \\(7\\) and moved to the next number ending in \\(7\\); odd numbers end in \\(1\\), \\(3\\), \\(5\\), \\(7\\) or \\(9\\), so \\(899\\) comes first.",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G4-PARITY:w7-C",
        "description": "Chose \\(901\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Jumped to the first odd number after \\(900\\); \\(899\\) comes before \\(900\\) and is odd, so it is next.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "tier": "S",
    "question": "Lakshmi's necklace repeats one group of beads over and over: moon; leaf; leaf; moon; leaf; leaf; moon. How many beads make the smallest group that repeats?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Counted the kinds of bead, moon and leaf, instead of the beads in one group; the group is moon; leaf; leaf.",
        "misconceptionId": "G4-REPEAT:w8-A"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. The necklace reads moon; leaf; leaf and then starts again at moon, so one group holds \\(3\\) beads."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Counted from the first moon up to the next moon and included both moons; the second moon starts a new group.",
        "misconceptionId": "G4-COUNT:w8-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Counted two groups as one; moon; leaf; leaf; moon; leaf; leaf does repeat correctly, but it is the smaller group of \\(3\\) said twice.",
        "misconceptionId": "G4-REPEAT:w8-D"
      }
    ],
    "retryHint": "Find the first bead where the necklace starts to repeat, and count the beads before it.",
    "backward": "Repeating patterns, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:w8-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Counted the kinds of bead, moon and leaf, instead of the beads in one group; the group is moon; leaf; leaf.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-COUNT:w8-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Counting Off-By-One — Counted from the first moon up to the next moon and included both moons; the second moon starts a new group.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-REPEAT:w8-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Counted two groups as one; moon; leaf; leaf; moon; leaf; leaf does repeat correctly, but it is the smaller group of \\(3\\) said twice.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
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
    "tier": "S",
    "question": "How many odd numbers are there between \\(20\\) and \\(30\\)?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Left out \\(21\\) and counted only \\(23\\); \\(25\\); \\(27\\); \\(29\\); between \\(20\\) and \\(30\\) the odd numbers are \\(21\\); \\(23\\); \\(25\\); \\(27\\); \\(29\\) — five numbers.",
        "misconceptionId": "G4-PARITY:d1-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Counted every number from \\(21\\) to \\(30\\), even numbers included; only \\(21\\); \\(23\\); \\(25\\); \\(27\\); \\(29\\) are odd.",
        "misconceptionId": "G4-PARITY:d1-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Counted on past \\(30\\) and included \\(31\\); \\(31\\) is not between \\(20\\) and \\(30\\), so only five odd numbers remain.",
        "misconceptionId": "G4-PARITY:d1-C"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. Between \\(20\\) and \\(30\\) the odd numbers are \\(21\\); \\(23\\); \\(25\\); \\(27\\); \\(29\\), which is \\(5\\) numbers."
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d1-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Left out \\(21\\) and counted only \\(23\\); \\(25\\); \\(27\\); \\(29\\); between \\(20\\) and \\(30\\) the odd numbers are \\(21\\); \\(23\\); \\(25\\); \\(27\\); \\(29\\) — five numbers.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d1-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Counted every number from \\(21\\) to \\(30\\), even numbers included; only \\(21\\); \\(23\\); \\(25\\); \\(27\\); \\(29\\) are odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d1-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Counted on past \\(30\\) and included \\(31\\); \\(31\\) is not between \\(20\\) and \\(30\\), so only five odd numbers remain.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "tier": "S",
    "question": "Vijay plants \\(63\\) plants in \\(7\\) equal rows in his garden plot. How many plants are in each row?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Divide the plants by the rows: \\(63 ÷ 7 = 9\\), and check back that \\(7 × 9 = 63\\)."
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Subtracted \\(7\\) from \\(63\\) instead of dividing by \\(7\\). \\(63 ÷ 7 = 9\\) plants in each row.",
        "misconceptionId": "G4-OPSWAP:d2-B"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Counted eight sevens as reaching \\(63\\), but \\(7 × 8 = 56\\), and nine sevens make \\(63\\). \\(63 ÷ 7 = 9\\).",
        "misconceptionId": "G4-COUNT:d2-C"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Copied the number of rows instead of dividing the plants by the rows. \\(63 ÷ 7 = 9\\) plants in each row.",
        "misconceptionId": "G4-OPSWAP:d2-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d2-B",
        "description": "Chose \\(56\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(7\\) from \\(63\\) instead of dividing by \\(7\\).",
        "remediation": "\\(63 ÷ 7 = 9\\) plants in each row."
      },
      {
        "misconceptionId": "G4-COUNT:d2-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Counting Off-By-One — Counted eight sevens as reaching \\(63\\), but \\(7 × 8 = 56\\), and nine sevens make \\(63\\).",
        "remediation": "\\(63 ÷ 7 = 9\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d2-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Operation Substituted — Copied the number of rows instead of dividing the plants by the rows.",
        "remediation": "\\(63 ÷ 7 = 9\\) plants in each row."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiples",
    "tier": "T",
    "question": "What is the largest multiple of \\(25\\) that is smaller than \\(540\\)?",
    "options": [
      {
        "text": "\\(540\\)",
        "correct": false,
        "feedback": "Chose \\(540\\). Took the limit \\(540\\) itself, but \\(540\\) is not in the twenty-fives count, which goes \\(525\\); \\(550\\).",
        "misconceptionId": "G4-OTHER:d3-A"
      },
      {
        "text": "\\(550\\)",
        "correct": false,
        "feedback": "Chose \\(550\\). Went up to the first multiple of \\(25\\) past \\(540\\), but the answer must be smaller than \\(540\\).",
        "misconceptionId": "G4-MULTIPLES:d3-B"
      },
      {
        "text": "\\(525\\)",
        "correct": true,
        "feedback": "Correct. Count in twenty-fives: \\(500\\); \\(525\\); \\(550\\). The last one smaller than \\(540\\) is \\(525\\)."
      },
      {
        "text": "\\(500\\)",
        "correct": false,
        "feedback": "Chose \\(500\\). Stopped one step early; \\(500 + 25 = 525\\), and \\(525\\) is still smaller than \\(540\\).",
        "misconceptionId": "G4-STEPCOUNT:d3-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d3-A",
        "description": "Chose \\(540\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the limit \\(540\\) itself, but \\(540\\) is not in the twenty-fives count, which goes \\(525\\); \\(550\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d3-B",
        "description": "Chose \\(550\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Went up to the first multiple of \\(25\\) past \\(540\\), but the answer must be smaller than \\(540\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d3-D",
        "description": "Chose \\(500\\)",
        "rootCause": "Counting Pattern Step Misapplied — Stopped one step early; \\(500 + 25 = 525\\), and \\(525\\) is still smaller than \\(540\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "tier": "H",
    "question": "A sequence follows the rule subtract \\(6\\). Its 4th term is \\(7\\). What is its 7th term?",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Subtracted \\(7\\) from \\(18\\) instead of \\(18\\) from \\(7\\), dropping the minus sign; \\(7 − 18 = −11\\).",
        "misconceptionId": "G4-SIGN:d4-A"
      },
      {
        "text": "\\(−11\\)",
        "correct": true,
        "feedback": "Correct. From the 4th term to the 7th is three steps down: \\(7 − 6 − 6 − 6 = −11\\)."
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). Subtracted \\(6\\) only twice: \\(7 − 12 = −5\\); the 7th term is three steps on, \\(7 − 18 = −11\\).",
        "misconceptionId": "G4-STEPCOUNT:d4-C"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Added \\(6\\) three times instead of subtracting: \\(7 + 18 = 25\\); the rule subtracts, so \\(7 − 18 = −11\\).",
        "misconceptionId": "G4-OPSWAP:d4-D"
      }
    ],
    "backward": "Negative numbers on the number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SIGN:d4-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted \\(7\\) from \\(18\\) instead of \\(18\\) from \\(7\\), dropping the minus sign; \\(7 − 18 = −11\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d4-C",
        "description": "Chose \\(−5\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted \\(6\\) only twice: \\(7 − 12 = −5\\); the 7th term is three steps on, \\(7 − 18 = −11\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-OPSWAP:d4-D",
        "description": "Chose \\(25\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) three times instead of subtracting: \\(7 + 18 = 25\\); the rule subtracts, so \\(7 − 18 = −11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "tier": "C",
    "question": "Three of these claims about divisibility are correct. Which claim is wrong?",
    "options": [
      {
        "text": "A number ending in \\(0\\) is divisible by \\(2\\).",
        "correct": false,
        "feedback": "Chose \"A number ending in \\(0\\) is divisible by \\(2\\)\". Treated \\(0\\) as not even; \\(0\\) is an even digit, and \\(30 = 15 × 2\\), so this claim is correct. The wrong claim links the ending \\(5\\) to \\(10\\).",
        "misconceptionId": "G4-COUNTEREX:d5-A"
      },
      {
        "text": "A number ending in \\(00\\) is divisible by \\(100\\).",
        "correct": false,
        "feedback": "Chose \"A number ending in \\(00\\) is divisible by \\(100\\)\". Looked for three zeros as in \\(1000\\); two final zeros are enough, since \\(400 = 4 × 100\\), so this claim is correct. The wrong claim links the ending \\(5\\) to \\(10\\).",
        "misconceptionId": "G4-COUNTEREX:d5-B"
      },
      {
        "text": "A number ending in \\(0\\) is divisible by \\(5\\).",
        "correct": false,
        "feedback": "Chose \"A number ending in \\(0\\) is divisible by \\(5\\)\". Expected multiples of \\(5\\) to end only in \\(5\\); the ending \\(0\\) works too, since \\(40 = 8 × 5\\), so this claim is correct. The wrong claim links the ending \\(5\\) to \\(10\\).",
        "misconceptionId": "G4-COUNTEREX:d5-C"
      },
      {
        "text": "A number ending in \\(5\\) is divisible by \\(10\\).",
        "correct": true,
        "feedback": "Correct. The claim is wrong: \\(35\\) ends in \\(5\\), but a multiple of \\(10\\) must end in \\(0\\), so \\(35\\) is not divisible by \\(10\\)."
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNTEREX:d5-A",
        "description": "Chose A number ending in \\(0\\) is divisible by \\(2\\).",
        "rootCause": "Claim Accepted Without Checking It — Treated \\(0\\) as not even; \\(0\\) is an even digit, and \\(30 = 15 × 2\\), so this claim is correct.",
        "remediation": "The wrong claim links the ending \\(5\\) to \\(10\\)."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d5-B",
        "description": "Chose A number ending in \\(00\\) is divisible by \\(100\\).",
        "rootCause": "Claim Accepted Without Checking It — Looked for three zeros as in \\(1000\\); two final zeros are enough, since \\(400 = 4 × 100\\), so this claim is correct.",
        "remediation": "The wrong claim links the ending \\(5\\) to \\(10\\)."
      },
      {
        "misconceptionId": "G4-COUNTEREX:d5-C",
        "description": "Chose A number ending in \\(0\\) is divisible by \\(5\\).",
        "rootCause": "Claim Accepted Without Checking It — Expected multiples of \\(5\\) to end only in \\(5\\); the ending \\(0\\) works too, since \\(40 = 8 × 5\\), so this claim is correct.",
        "remediation": "The wrong claim links the ending \\(5\\) to \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "tier": "T",
    "question": "Festival lights repeat the group: bell; drum; kite; flower. What is the 40th light?",
    "options": [
      {
        "text": "bell",
        "correct": false,
        "feedback": "Chose bell. Treated remainder \\(0\\) as pointing to the start of a group; \\(40 ÷ 4 = 10\\) remainder \\(0\\) means the 40th light finishes a group, so it is the last light of the group.",
        "misconceptionId": "G4-REPEAT:d6-A"
      },
      {
        "text": "flower",
        "correct": true,
        "feedback": "Correct. \\(40 ÷ 4 = 10\\) remainder \\(0\\), so \\(40\\) lights make exactly \\(10\\) full groups; the 40th light ends a group, so it is flower."
      },
      {
        "text": "kite",
        "correct": false,
        "feedback": "Chose kite. Stopped at the 39th light, one before \\(40\\); \\(39\\) is \\(3\\) lights into the tenth group, but the question asks for the 40th.",
        "misconceptionId": "G4-WRONGQ:d6-C"
      },
      {
        "text": "drum",
        "correct": false,
        "feedback": "Chose drum. Divided twice, taking the quotient \\(10\\) from \\(40 ÷ 4\\) and then using the remainder of \\(10 ÷ 4\\), which is \\(2\\); divide the position \\(40\\) only once.",
        "misconceptionId": "G4-REMAINDER:d6-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:d6-A",
        "description": "Chose bell",
        "rootCause": "Repeating Pattern Position Miscounted — Treated remainder \\(0\\) as pointing to the start of a group; \\(40 ÷ 4 = 10\\) remainder \\(0\\) means the 40th light finishes a group, so it is the last light of the group.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d6-C",
        "description": "Chose kite",
        "rootCause": "Wrong Value Reported — Stopped at the 39th light, one before \\(40\\); \\(39\\) is \\(3\\) lights into the tenth group, but the question asks for the 40th.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-REMAINDER:d6-D",
        "description": "Chose drum",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Divided twice, taking the quotient \\(10\\) from \\(40 ÷ 4\\) and then using the remainder of \\(10 ÷ 4\\), which is \\(2\\); divide the position \\(40\\) only once.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "tier": "S",
    "question": "Ravi sorts numbers into an ODD box and an EVEN box. Which number goes in the same box as \\(76\\)?",
    "options": [
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Added the digits \\(3 + 9 = 12\\), which is even like \\(76\\); parity comes from the ones digit, and \\(39\\) ends in \\(9\\), so it is odd.",
        "misconceptionId": "G4-PARITY:d7-A"
      },
      {
        "text": "\\(67\\)",
        "correct": false,
        "feedback": "Chose \\(67\\). Matched \\(67\\) with \\(76\\) because they have the same digits; parity comes from the ones digit — \\(67\\) ends in odd \\(7\\), but \\(76\\) ends in even \\(6\\).",
        "misconceptionId": "G4-PARITY:d7-B"
      },
      {
        "text": "\\(58\\)",
        "correct": true,
        "feedback": "Correct. \\(76\\) ends in \\(6\\), so it is even; \\(58\\) ends in \\(8\\), so it is even too — both go in the EVEN box."
      },
      {
        "text": "\\(85\\)",
        "correct": false,
        "feedback": "Chose \\(85\\). Judged \\(85\\) by its tens digit \\(8\\), which is even like \\(76\\); the ones digit \\(5\\) makes \\(85\\) odd.",
        "misconceptionId": "G4-PARITY:d7-D"
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d7-A",
        "description": "Chose \\(39\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Added the digits \\(3 + 9 = 12\\), which is even like \\(76\\); parity comes from the ones digit, and \\(39\\) ends in \\(9\\), so it is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d7-B",
        "description": "Chose \\(67\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Matched \\(67\\) with \\(76\\) because they have the same digits; parity comes from the ones digit — \\(67\\) ends in odd \\(7\\), but \\(76\\) ends in even \\(6\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d7-D",
        "description": "Chose \\(85\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Judged \\(85\\) by its tens digit \\(8\\), which is even like \\(76\\); the ones digit \\(5\\) makes \\(85\\) odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "tier": "C",
    "question": "Asha's garden plot has \\(4\\) rows of \\(9\\) plants. She replants them all into rows of \\(6\\). How many rows does she make?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. First find the plants: \\(4 × 9 = 36\\). Then divide into rows of \\(6\\): \\(36 ÷ 6 = 6\\) rows."
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added \\(4 + 9\\) instead of multiplying to find the total number of plants. The total is \\(4 × 9 = 36\\), and \\(36 ÷ 6 = 6\\) rows.",
        "misconceptionId": "G4-OPSWAP:d8-B"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Multiplied the old row count \\(4\\) by the new row size \\(6\\) instead of using the total. \\(4 × 9 = 36\\) and \\(36 ÷ 6 = 6\\).",
        "misconceptionId": "G4-WRONGOP:d8-C"
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Multiplied \\(9 × 6\\), mixing the plants per row with the new row size. The total is \\(4 × 9 = 36\\), and \\(36 ÷ 6 = 6\\).",
        "misconceptionId": "G4-TABLES:d8-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d8-B",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4 + 9\\) instead of multiplying to find the total number of plants.",
        "remediation": "The total is \\(4 × 9 = 36\\), and \\(36 ÷ 6 = 6\\) rows."
      },
      {
        "misconceptionId": "G4-WRONGOP:d8-C",
        "description": "Chose \\(24\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the old row count \\(4\\) by the new row size \\(6\\) instead of using the total.",
        "remediation": "\\(4 × 9 = 36\\) and \\(36 ÷ 6 = 6\\)."
      },
      {
        "misconceptionId": "G4-TABLES:d8-D",
        "description": "Chose \\(54\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(9 × 6\\), mixing the plants per row with the new row size.",
        "remediation": "The total is \\(4 × 9 = 36\\), and \\(36 ÷ 6 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Multiples",
    "tier": "H",
    "question": "How many multiples of \\(50\\) bigger than \\(100\\) and smaller than \\(900\\) are not multiples of \\(100\\)?",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Counted every multiple of \\(50\\) between \\(100\\) and \\(900\\), forgetting to drop \\(200\\); \\(300\\); … the multiples of \\(100\\).",
        "misconceptionId": "G4-MULTIPLES:d9-A"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. The ones left end in \\(50\\): \\(150\\); \\(250\\); \\(350\\); \\(450\\); \\(550\\); \\(650\\); \\(750\\); \\(850\\) — eight numbers."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Counted the multiples of \\(100\\) — \\(200\\); \\(300\\); …; \\(800\\) — instead of the multiples of \\(50\\) that are not.",
        "misconceptionId": "G4-MULTIPLES:d9-C"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Counted \\(50\\) itself as well, but \\(50\\) is not bigger than \\(100\\), so it is outside the range.",
        "misconceptionId": "G4-COUNT:d9-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:d9-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted every multiple of \\(50\\) between \\(100\\) and \\(900\\), forgetting to drop \\(200\\); \\(300\\); … the multiples of \\(100\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d9-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted the multiples of \\(100\\) — \\(200\\); \\(300\\); …; \\(800\\) — instead of the multiples of \\(50\\) that are not.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-COUNT:d9-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Counting Off-By-One — Counted \\(50\\) itself as well, but \\(50\\) is not bigger than \\(100\\), so it is outside the range.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "tier": "T",
    "question": "A sequence begins \\(2\\); \\(4\\); \\(8\\); \\(16\\). What is its 5th term?",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Added \\(2\\), copying the first jump from \\(2\\) to \\(4\\); the gaps \\(2\\); \\(4\\); \\(8\\) are not equal — each term doubles, so \\(16 × 2 = 32\\).",
        "misconceptionId": "G4-RULE:d10-A"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Added \\(4\\), the jump from \\(4\\) to \\(8\\), to \\(16\\); each term is double the one before, so \\(16 × 2 = 32\\).",
        "misconceptionId": "G4-RULE:d10-B"
      },
      {
        "text": "\\(32\\)",
        "correct": true,
        "feedback": "Correct. Each term is double the one before: \\(2 × 2 = 4\\), \\(4 × 2 = 8\\), \\(8 × 2 = 16\\), so the 5th term is \\(16 × 2 = 32\\)."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Added \\(8\\), the last gap, to \\(16\\); the rule is multiply by \\(2\\), so \\(16 × 2 = 32\\).",
        "misconceptionId": "G4-RULE:d10-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:d10-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Sequence Rule Misread — Added \\(2\\), copying the first jump from \\(2\\) to \\(4\\); the gaps \\(2\\); \\(4\\); \\(8\\) are not equal — each term doubles, so \\(16 × 2 = 32\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:d10-B",
        "description": "Chose \\(20\\)",
        "rootCause": "Sequence Rule Misread — Added \\(4\\), the jump from \\(4\\) to \\(8\\), to \\(16\\); each term is double the one before, so \\(16 × 2 = 32\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:d10-D",
        "description": "Chose \\(24\\)",
        "rootCause": "Sequence Rule Misread — Added \\(8\\), the last gap, to \\(16\\); the rule is multiply by \\(2\\), so \\(16 × 2 = 32\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "tier": "C",
    "question": "Which of these numbers is divisible by \\(2\\) and by \\(5\\) but not by \\(100\\)?",
    "options": [
      {
        "text": "\\(4302\\)",
        "correct": false,
        "feedback": "Chose \\(4302\\). Matched the test for \\(2\\) and the not-\\(100\\) part; \\(4302\\) ends in \\(2\\), not \\(0\\) or \\(5\\), so the test for \\(5\\) fails. \\(4350\\) ends in \\(0\\), passing \\(2\\) and \\(5\\).",
        "misconceptionId": "G4-DIVTEST:d11-A"
      },
      {
        "text": "\\(4300\\)",
        "correct": false,
        "feedback": "Chose \\(4300\\). Checked the tests for \\(2\\) and \\(5\\) and stopped; \\(4300\\) ends in \\(00\\), so it is divisible by \\(100\\), which the question rules out. \\(4350\\) ends in \\(50\\) instead.",
        "misconceptionId": "G4-DIVTEST:d11-B"
      },
      {
        "text": "\\(4305\\)",
        "correct": false,
        "feedback": "Chose \\(4305\\). Matched the test for \\(5\\) and the not-\\(100\\) part; \\(4305\\) ends in \\(5\\), so it is odd and fails the test for \\(2\\). \\(4350\\) ends in \\(0\\), passing \\(2\\) and \\(5\\).",
        "misconceptionId": "G4-DIVTEST:d11-C"
      },
      {
        "text": "\\(4350\\)",
        "correct": true,
        "feedback": "Correct. \\(4350\\) ends in \\(0\\), so it passes the tests for \\(2\\) and for \\(5\\); its last two digits are \\(50\\), not \\(00\\), so it is not divisible by \\(100\\)."
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:d11-A",
        "description": "Chose \\(4302\\)",
        "rootCause": "Divisibility Test Misapplied — Matched the test for \\(2\\) and the not-\\(100\\) part; \\(4302\\) ends in \\(2\\), not \\(0\\) or \\(5\\), so the test for \\(5\\) fails.",
        "remediation": "\\(4350\\) ends in \\(0\\), passing \\(2\\) and \\(5\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:d11-B",
        "description": "Chose \\(4300\\)",
        "rootCause": "Divisibility Test Misapplied — Checked the tests for \\(2\\) and \\(5\\) and stopped; \\(4300\\) ends in \\(00\\), so it is divisible by \\(100\\), which the question rules out.",
        "remediation": "\\(4350\\) ends in \\(50\\) instead."
      },
      {
        "misconceptionId": "G4-DIVTEST:d11-C",
        "description": "Chose \\(4305\\)",
        "rootCause": "Divisibility Test Misapplied — Matched the test for \\(5\\) and the not-\\(100\\) part; \\(4305\\) ends in \\(5\\), so it is odd and fails the test for \\(2\\).",
        "remediation": "\\(4350\\) ends in \\(0\\), passing \\(2\\) and \\(5\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "tier": "S",
    "question": "The numbers \\(5\\); \\(0\\); \\(8\\); \\(3\\) are written again and again: \\(5\\); \\(0\\); \\(8\\); \\(3\\); \\(5\\); \\(0\\); and so on. Which number is written in the 29th place?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(29 ÷ 4 = 7\\) remainder \\(1\\), so after \\(7\\) full groups the 29th place holds the 1st number of the group: \\(5\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Took the last number of a full group; \\(28\\) places make \\(7\\) full groups, so place \\(29\\) starts a new one with \\(5\\).",
        "misconceptionId": "G4-REPEAT:d12-B"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Read the remainder \\(1\\) as the 2nd place in the group; remainder \\(1\\) points to the 1st number, which is \\(5\\).",
        "misconceptionId": "G4-REPEAT:d12-C"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Counted the remainder as \\(3\\) instead of \\(1\\); \\(29 ÷ 4\\) leaves remainder \\(1\\), so the 29th place holds \\(5\\).",
        "misconceptionId": "G4-REMAINDER:d12-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:d12-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Took the last number of a full group; \\(28\\) places make \\(7\\) full groups, so place \\(29\\) starts a new one with \\(5\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:d12-C",
        "description": "Chose \\(0\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Read the remainder \\(1\\) as the 2nd place in the group; remainder \\(1\\) points to the 1st number, which is \\(5\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REMAINDER:d12-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Counted the remainder as \\(3\\) instead of \\(1\\); \\(29 ÷ 4\\) leaves remainder \\(1\\), so the 29th place holds \\(5\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "tier": "H",
    "question": "Padma adds three numbers in a row, such as \\(7\\); \\(8\\); \\(9\\). Her first number is odd. Is her total odd or even, and why?",
    "options": [
      {
        "text": "Odd, because two of the three numbers are odd, and the odd ones win.",
        "correct": false,
        "feedback": "Chose \"the odd ones win\". Counted two odds against one even and let the majority decide; the two odds pair up to make an even sum — \\(7 + 9 = 16\\) — and \\(16 + 8 = 24\\) is even.",
        "misconceptionId": "G4-PARITY:d13-A"
      },
      {
        "text": "Even, because adding three numbers in a row always gives an even total.",
        "correct": false,
        "feedback": "Chose \"always even\". Assumed every such total is even; start at even \\(8\\) and \\(8 + 9 + 10 = 27\\) is odd — the total is even here only because the first number is odd.",
        "misconceptionId": "G4-PARITY:d13-B"
      },
      {
        "text": "Odd, because the first number decides, and it is odd.",
        "correct": false,
        "feedback": "Chose \"the first number decides\". Took the parity from \\(7\\) alone; follow all three — \\(7 + 8 = 15\\) is odd, then \\(15 + 9 = 24\\) is even.",
        "misconceptionId": "G4-PARITY:d13-C"
      },
      {
        "text": "Even, because the numbers go odd, even, odd, and odd + even + odd is even.",
        "correct": true,
        "feedback": "Correct. The numbers are odd, even, odd; odd + even is odd, then odd + odd is even — for example \\(7 + 8 + 9 = 24\\)."
      }
    ],
    "backward": "Odd and even numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d13-A",
        "description": "Chose Odd, because two of the three numbers are odd, and the odd ones win.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Counted two odds against one even and let the majority decide; the two odds pair up to make an even sum — \\(7 + 9 = 16\\) — and \\(16 + 8 = 24\\) is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d13-B",
        "description": "Chose Even, because adding three numbers in a row always gives an even total.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed every such total is even; start at even \\(8\\) and \\(8 + 9 + 10 = 27\\) is odd — the total is even here only because the first number is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-PARITY:d13-C",
        "description": "Chose Odd, because the first number decides, and it is odd.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Took the parity from \\(7\\) alone; follow all three — \\(7 + 8 = 15\\) is odd, then \\(15 + 9 = 24\\) is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "tier": "T",
    "question": "How many factors does \\(20\\) have altogether?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Counted only \\(2\\); \\(4\\); \\(5\\); \\(10\\) and left out \\(1\\) and \\(20\\), but \\(1 × 20 = 20\\), so both are factors. Altogether \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(20\\) — six.",
        "misconceptionId": "G4-FACTORS:d14-A"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. Pair them: \\(1 × 20\\); \\(2 × 10\\); \\(4 × 5\\). That lists \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(20\\) — six factors."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Counted \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\) but left out \\(20\\) itself, and every number is a factor of itself. Six altogether.",
        "misconceptionId": "G4-FACTORS:d14-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Counted the factor pairs — \\(1 × 20\\); \\(2 × 10\\); \\(4 × 5\\) — instead of the single factors. Six factors altogether.",
        "misconceptionId": "G4-FACTORS:d14-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "In Chapter 5 factors are used for equivalent fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G4-FACTORS:d14-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Counted only \\(2\\); \\(4\\); \\(5\\); \\(10\\) and left out \\(1\\) and \\(20\\), but \\(1 × 20 = 20\\), so both are factors.",
        "remediation": "Altogether \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\); \\(20\\) — six."
      },
      {
        "misconceptionId": "G4-FACTORS:d14-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Counted \\(1\\); \\(2\\); \\(4\\); \\(5\\); \\(10\\) but left out \\(20\\) itself, and every number is a factor of itself.",
        "remediation": "Six altogether."
      },
      {
        "misconceptionId": "G4-FACTORS:d14-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Counted the factor pairs — \\(1 × 20\\); \\(2 × 10\\); \\(4 × 5\\) — instead of the single factors.",
        "remediation": "Six factors altogether."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Multiples",
    "tier": "C",
    "question": "The number \\(437\\) lies between two multiples of \\(25\\) that follow one another in the twenty-fives count. Which pair?",
    "options": [
      {
        "text": "\\(425\\); \\(450\\)",
        "correct": true,
        "feedback": "Correct. Count in twenty-fives: \\(425\\); \\(450\\). The number \\(437\\) comes after \\(425\\) and before \\(450\\)."
      },
      {
        "text": "\\(450\\); \\(475\\)",
        "correct": false,
        "feedback": "Chose \\(450\\); \\(475\\). Jumped to the pair above; \\(437\\) is smaller than \\(450\\), so it has not reached this pair.",
        "misconceptionId": "G4-PAIRS:d15-B"
      },
      {
        "text": "\\(430\\); \\(440\\)",
        "correct": false,
        "feedback": "Chose \\(430\\); \\(440\\). Counted in tens around \\(437\\) instead of twenty-fives; \\(430\\) and \\(440\\) are not multiples of \\(25\\).",
        "misconceptionId": "G4-MULTIPLES:d15-C"
      },
      {
        "text": "\\(400\\); \\(425\\)",
        "correct": false,
        "feedback": "Chose \\(400\\); \\(425\\). Stopped at the pair below; \\(437\\) is bigger than \\(425\\), so it is past this pair.",
        "misconceptionId": "G4-PAIRS:d15-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PAIRS:d15-B",
        "description": "Chose \\(450\\); \\(475\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Jumped to the pair above; \\(437\\) is smaller than \\(450\\), so it has not reached this pair.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d15-C",
        "description": "Chose \\(430\\); \\(440\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted in tens around \\(437\\) instead of twenty-fives; \\(430\\) and \\(440\\) are not multiples of \\(25\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-PAIRS:d15-D",
        "description": "Chose \\(400\\); \\(425\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Stopped at the pair below; \\(437\\) is bigger than \\(425\\), so it is past this pair.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "tier": "S",
    "question": "Padma's savings grow by the same amount each week: ₹ \\(35\\); ₹ \\(50\\); ₹ \\(65\\); ₹ \\(80\\). How much will she have next week?",
    "options": [
      {
        "text": "₹ \\(90\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(90\\). Added ₹ \\(10\\), rounding the step down to a ten; the step is ₹ \\(50\\) − ₹ \\(35\\) = ₹ \\(15\\), so ₹ \\(80\\) + ₹ \\(15\\) = ₹ \\(95\\).",
        "misconceptionId": "G4-ROUND:d16-A"
      },
      {
        "text": "₹ \\(100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(100\\). Added ₹ \\(20\\), rounding the step ₹ \\(15\\) up; the exact step gives ₹ \\(80\\) + ₹ \\(15\\) = ₹ \\(95\\).",
        "misconceptionId": "G4-ROUND:d16-B"
      },
      {
        "text": "₹ \\(95\\)",
        "correct": true,
        "feedback": "Correct. Each week adds ₹ \\(50\\) − ₹ \\(35\\) = ₹ \\(15\\), so next week she has ₹ \\(80\\) + ₹ \\(15\\) = ₹ \\(95\\)."
      },
      {
        "text": "₹ \\(110\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(110\\). Added ₹ \\(30\\), two weekly steps, to ₹ \\(80\\); one week adds ₹ \\(15\\), so ₹ \\(80\\) + ₹ \\(15\\) = ₹ \\(95\\).",
        "misconceptionId": "G4-STEPCOUNT:d16-D"
      }
    ],
    "backward": "Counting on in equal steps, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d16-A",
        "description": "Chose ₹ \\(90\\)",
        "rootCause": "Rounding or Significant Figures Error — Added ₹ \\(10\\), rounding the step down to a ten; the step is ₹ \\(50\\) − ₹ \\(35\\) = ₹ \\(15\\), so ₹ \\(80\\) + ₹ \\(15\\) = ₹ \\(95\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d16-B",
        "description": "Chose ₹ \\(100\\)",
        "rootCause": "Rounding or Significant Figures Error — Added ₹ \\(20\\), rounding the step ₹ \\(15\\) up; the exact step gives ₹ \\(80\\) + ₹ \\(15\\) = ₹ \\(95\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d16-D",
        "description": "Chose ₹ \\(110\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added ₹ \\(30\\), two weekly steps, to ₹ \\(80\\); one week adds ₹ \\(15\\), so ₹ \\(80\\) + ₹ \\(15\\) = ₹ \\(95\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "tier": "H",
    "question": "Vijay uses the digits \\(2\\); \\(5\\); \\(7\\) once each to make three-digit numbers. Which is the largest one divisible by \\(5\\) but not by \\(10\\)?",
    "options": [
      {
        "text": "\\(752\\)",
        "correct": false,
        "feedback": "Chose \\(752\\). Arranged the digits from largest to smallest; \\(752\\) is the biggest number he can make, but it ends in \\(2\\), so \\(5\\) does not divide it. The largest that ends in \\(5\\) is \\(725\\).",
        "misconceptionId": "G4-OTHER:d17-A"
      },
      {
        "text": "\\(725\\)",
        "correct": true,
        "feedback": "Correct. The number must end in \\(5\\), since an ending of \\(0\\) would make it divisible by \\(10\\); that leaves \\(275\\) and \\(725\\), and \\(725\\) is the larger."
      },
      {
        "text": "\\(572\\)",
        "correct": false,
        "feedback": "Chose \\(572\\). Put the \\(5\\) in the middle to show divisibility by \\(5\\); only the ones digit decides, and \\(572\\) ends in \\(2\\). The answer must end in \\(5\\): \\(725\\).",
        "misconceptionId": "G4-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(275\\)",
        "correct": false,
        "feedback": "Chose \\(275\\). Found a number that ends in \\(5\\) but took the smaller one; \\(725\\) also ends in \\(5\\) and \\(725\\) is bigger than \\(275\\).",
        "misconceptionId": "G4-COMPARE:d17-D"
      }
    ],
    "backward": "Multiples, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d17-A",
        "description": "Chose \\(752\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Arranged the digits from largest to smallest; \\(752\\) is the biggest number he can make, but it ends in \\(2\\), so \\(5\\) does not divide it.",
        "remediation": "The largest that ends in \\(5\\) is \\(725\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d17-C",
        "description": "Chose \\(572\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Put the \\(5\\) in the middle to show divisibility by \\(5\\); only the ones digit decides, and \\(572\\) ends in \\(2\\).",
        "remediation": "The answer must end in \\(5\\): \\(725\\)."
      },
      {
        "misconceptionId": "G4-COMPARE:d17-D",
        "description": "Chose \\(275\\)",
        "rootCause": "Values Not Actually Compared — Found a number that ends in \\(5\\) but took the smaller one; \\(725\\) also ends in \\(5\\) and \\(725\\) is bigger than \\(275\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "tier": "H",
    "question": "Children sit boy; girl; boy; girl, starting with a boy. Boys' caps repeat red; yellow; blue; green. What colour cap is at seat \\(21\\)?",
    "options": [
      {
        "text": "yellow",
        "correct": false,
        "feedback": "Chose yellow. Halved \\(21\\) to call him the 10th boy, and \\(10 ÷ 4\\) leaves remainder \\(2\\); counting the odd seats \\(1\\); \\(3\\); \\(5\\) and so on makes seat \\(21\\) the 11th boy.",
        "misconceptionId": "G4-PARITY:d18-A"
      },
      {
        "text": "red",
        "correct": false,
        "feedback": "Chose red. Used the seat number in the cap pattern, \\(21 ÷ 4 = 5\\) remainder \\(1\\); but caps go only to boys, and seat \\(21\\) is the 11th boy, not the 21st.",
        "misconceptionId": "G4-REMAINDER:d18-B"
      },
      {
        "text": "blue",
        "correct": true,
        "feedback": "Correct. Odd seats hold boys, so seat \\(21\\) is the 11th boy. \\(11 ÷ 4 = 2\\) remainder \\(3\\), so his cap is the 3rd colour, blue."
      },
      {
        "text": "green",
        "correct": false,
        "feedback": "Chose green. Counted one cap past the remainder; remainder \\(3\\) means the 3rd colour, blue, not the 4th.",
        "misconceptionId": "G4-REMAINDER:d18-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:d18-A",
        "description": "Chose yellow",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Halved \\(21\\) to call him the 10th boy, and \\(10 ÷ 4\\) leaves remainder \\(2\\); counting the odd seats \\(1\\); \\(3\\); \\(5\\) and so on makes seat \\(21\\) the 11th boy.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G4-REMAINDER:d18-B",
        "description": "Chose red",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Used the seat number in the cap pattern, \\(21 ÷ 4 = 5\\) remainder \\(1\\); but caps go only to boys, and seat \\(21\\) is the 11th boy, not the 21st.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G4-REMAINDER:d18-D",
        "description": "Chose green",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Counted one cap past the remainder; remainder \\(3\\) means the 3rd colour, blue, not the 4th.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Multiples",
    "tier": "H",
    "question": "A number is a multiple of \\(8\\) and also a multiple of \\(6\\). It is bigger than \\(30\\) and smaller than \\(60\\). Which number is it?",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Ignored the clue bigger than \\(30\\); \\(24\\) is a multiple of \\(8\\) and of \\(6\\), but it is too small.",
        "misconceptionId": "G4-MULTIPLES:d19-A"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Checked only the multiple of \\(8\\) clue; counting in sixes goes \\(36\\); \\(42\\), skipping \\(40\\).",
        "misconceptionId": "G4-MULTIPLES:d19-B"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Checked only the multiple of \\(6\\) clue; counting in eights goes \\(40\\); \\(48\\), skipping \\(42\\).",
        "misconceptionId": "G4-MULTIPLES:d19-C"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. Multiples of \\(8\\) between \\(30\\) and \\(60\\) are \\(32\\); \\(40\\); \\(48\\); \\(56\\), and only \\(48 = 6 × 8\\) is also in the sixes count."
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:d19-A",
        "description": "Chose \\(24\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Ignored the clue bigger than \\(30\\); \\(24\\) is a multiple of \\(8\\) and of \\(6\\), but it is too small.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d19-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Checked only the multiple of \\(8\\) clue; counting in sixes goes \\(36\\); \\(42\\), skipping \\(40\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-MULTIPLES:d19-C",
        "description": "Chose \\(42\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Checked only the multiple of \\(6\\) clue; counting in eights goes \\(40\\); \\(48\\), skipping \\(42\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "tier": "H",
    "question": "A sequence adds the same number each time. Its 3rd term is \\(22\\) and its 6th term is \\(43\\). What is its 1st term?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(43 − 22 = 21\\) covers three steps, so one step is \\(21 ÷ 3 = 7\\); the 1st term is \\(22 − 7 − 7 = 8\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Found the step, \\(21 ÷ 3 = 7\\), and gave it as the answer; the question asks for the 1st term, \\(22 − 14 = 8\\).",
        "misconceptionId": "G4-WRONGQ:d20-B"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Subtracted only one step of \\(7\\) from \\(22\\), reaching the 2nd term; the 1st term is \\(22 − 7 − 7 = 8\\).",
        "misconceptionId": "G4-STEPCOUNT:d20-C"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Subtracted three steps, \\(21\\), from \\(22\\), going one term past the 1st; the 3rd term is two steps from the 1st, so \\(22 − 14 = 8\\).",
        "misconceptionId": "G4-STEPCOUNT:d20-D"
      }
    ],
    "backward": "The multiplication tables, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d20-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Value Reported — Found the step, \\(21 ÷ 3 = 7\\), and gave it as the answer; the question asks for the 1st term, \\(22 − 14 = 8\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d20-C",
        "description": "Chose \\(15\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted only one step of \\(7\\) from \\(22\\), reaching the 2nd term; the 1st term is \\(22 − 7 − 7 = 8\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d20-D",
        "description": "Chose \\(1\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted three steps, \\(21\\), from \\(22\\), going one term past the 1st; the 3rd term is two steps from the 1st, so \\(22 − 14 = 8\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "Ravi counts in twenty-fives: \\(25\\); \\(50\\); \\(75\\); and so on. What is the largest number he says that is smaller than \\(865\\)?",
    "options": [
      {
        "text": "\\(850\\)",
        "correct": true,
        "feedback": "Correct. Count in twenty-fives: \\(825\\); \\(850\\); \\(875\\). The last one smaller than \\(865\\) is \\(850\\)."
      },
      {
        "text": "\\(875\\)",
        "correct": false,
        "feedback": "Chose \\(875\\). Went up to the first number past \\(865\\), but the answer must be smaller than \\(865\\).",
        "misconceptionId": "G4-COMPARE:r1-B"
      },
      {
        "text": "\\(860\\)",
        "correct": false,
        "feedback": "Chose \\(860\\). Counted down in tens from \\(865\\), but the twenty-fives count goes \\(850\\); \\(875\\) and never says \\(860\\).",
        "misconceptionId": "G4-STEPCOUNT:r1-C"
      },
      {
        "text": "\\(840\\)",
        "correct": false,
        "feedback": "Chose \\(840\\). Took away \\(25\\) from the limit, \\(865 − 25 = 840\\), but \\(840\\) is not in the twenty-fives count either; counting goes \\(825\\); \\(850\\); \\(875\\).",
        "misconceptionId": "G4-COUNT:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the largest multiple of \\(25\\) below a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:r1-B",
        "description": "Chose \\(875\\)",
        "rootCause": "Values Not Actually Compared — Went up to the first number past \\(865\\), but the answer must be smaller than \\(865\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r1-C",
        "description": "Chose \\(860\\)",
        "rootCause": "Counting Pattern Step Misapplied — Counted down in tens from \\(865\\), but the twenty-fives count goes \\(850\\); \\(875\\) and never says \\(860\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-COUNT:r1-D",
        "description": "Chose \\(840\\)",
        "rootCause": "Counting Off-By-One — Took away \\(25\\) from the limit, \\(865 − 25 = 840\\), but \\(840\\) is not in the twenty-fives count either; counting goes \\(825\\); \\(850\\); \\(875\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "A sequence follows the rule subtract \\(5\\). Its 2nd term is \\(8\\). What is its 6th term?",
    "options": [
      {
        "text": "\\(−17\\)",
        "correct": false,
        "feedback": "Chose \\(−17\\). Counted five steps, taking both the 2nd and the 6th term as ends: \\(8 − 25 = −17\\); from the 2nd term to the 6th is four steps, so \\(8 − 20 = −12\\).",
        "misconceptionId": "G4-STEPCOUNT:r2-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Took away only \\(4\\), the number of steps, instead of four steps of \\(5\\); four steps take away \\(20\\), so \\(8 − 20 = −12\\).",
        "misconceptionId": "G4-STEPCOUNT:r2-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Subtracted \\(8\\) from \\(20\\) instead of \\(20\\) from \\(8\\), dropping the minus sign; \\(8 − 20 = −12\\).",
        "misconceptionId": "G4-SIGN:r2-C"
      },
      {
        "text": "\\(−12\\)",
        "correct": true,
        "feedback": "Correct. From the 2nd term to the 6th is four steps down: \\(8 − 5 − 5 − 5 − 5 = −12\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for stepping a subtraction rule across zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r2-A",
        "description": "Chose \\(−17\\)",
        "rootCause": "Counting Pattern Step Misapplied — Counted five steps, taking both the 2nd and the 6th term as ends: \\(8 − 25 = −17\\); from the 2nd term to the 6th is four steps, so \\(8 − 20 = −12\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r2-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Counting Pattern Step Misapplied — Took away only \\(4\\), the number of steps, instead of four steps of \\(5\\); four steps take away \\(20\\), so \\(8 − 20 = −12\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-SIGN:r2-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted \\(8\\) from \\(20\\) instead of \\(20\\) from \\(8\\), dropping the minus sign; \\(8 − 20 = −12\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Divisibility rules",
    "question": "Nikhil writes four rules about divisibility, but one rule is wrong. Which one?",
    "options": [
      {
        "text": "A number ending in \\(00\\) is divisible by \\(10\\).",
        "correct": false,
        "feedback": "Chose \"A number ending in \\(00\\) is divisible by \\(10\\)\". Expected exactly one final zero for the test for \\(10\\); \\(400\\) ends in \\(0\\) as well, and \\(400 = 40 × 10\\), so this rule is correct. The wrong rule links the ending \\(50\\) to \\(100\\).",
        "misconceptionId": "G4-DIVTEST:r3-A"
      },
      {
        "text": "A number ending in \\(50\\) is divisible by \\(100\\).",
        "correct": true,
        "feedback": "Correct. The rule is wrong: \\(150\\) ends in \\(50\\), but a multiple of \\(100\\) must end in \\(00\\), and \\(150\\) is not one."
      },
      {
        "text": "A number ending in \\(8\\) is divisible by \\(2\\).",
        "correct": false,
        "feedback": "Chose \"A number ending in \\(8\\) is divisible by \\(2\\)\". Expected the ones digit to be \\(2\\) for divisibility by \\(2\\); any even digit works, and \\(48 = 24 × 2\\), so this rule is correct. The wrong rule links the ending \\(50\\) to \\(100\\).",
        "misconceptionId": "G4-PARITY:r3-C"
      },
      {
        "text": "A number ending in \\(5\\) is divisible by \\(5\\).",
        "correct": false,
        "feedback": "Chose \"A number ending in \\(5\\) is divisible by \\(5\\)\". Expected multiples of \\(5\\) to end only in \\(0\\); the ending \\(5\\) works too, since \\(35 = 7 × 5\\), so this rule is correct. The wrong rule links the ending \\(50\\) to \\(100\\).",
        "misconceptionId": "G4-DIVTEST:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the wrong claim about a divisibility rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIVTEST:r3-A",
        "description": "Chose A number ending in \\(00\\) is divisible by \\(10\\).",
        "rootCause": "Divisibility Test Misapplied — Expected exactly one final zero for the test for \\(10\\); \\(400\\) ends in \\(0\\) as well, and \\(400 = 40 × 10\\), so this rule is correct.",
        "remediation": "The wrong rule links the ending \\(50\\) to \\(100\\)."
      },
      {
        "misconceptionId": "G4-PARITY:r3-C",
        "description": "Chose A number ending in \\(8\\) is divisible by \\(2\\).",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Expected the ones digit to be \\(2\\) for divisibility by \\(2\\); any even digit works, and \\(48 = 24 × 2\\), so this rule is correct.",
        "remediation": "The wrong rule links the ending \\(50\\) to \\(100\\)."
      },
      {
        "misconceptionId": "G4-DIVTEST:r3-D",
        "description": "Chose A number ending in \\(5\\) is divisible by \\(5\\).",
        "rootCause": "Divisibility Test Misapplied — Expected multiples of \\(5\\) to end only in \\(0\\); the ending \\(5\\) works too, since \\(35 = 7 × 5\\), so this rule is correct.",
        "remediation": "The wrong rule links the ending \\(50\\) to \\(100\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Patterns and testing statements",
    "question": "A string of beads repeats the colours red; blue; green; yellow; white; pink; orange, starting from the first bead. What colour is the 56th bead?",
    "options": [
      {
        "text": "red",
        "correct": false,
        "feedback": "Chose red. Treated remainder \\(0\\) as pointing to the start of a group; \\(56 ÷ 7 = 8\\) remainder \\(0\\) means the 56th bead finishes a group, so it is the last colour of the group.",
        "misconceptionId": "G4-REPEAT:r4-A"
      },
      {
        "text": "blue",
        "correct": false,
        "feedback": "Chose blue. Divided \\(56\\) by \\(6\\), counting the group as six colours and leaving one out; the group has \\(7\\) colours, and \\(56 ÷ 7 = 8\\) remainder \\(0\\).",
        "misconceptionId": "G4-REPEAT:r4-B"
      },
      {
        "text": "orange",
        "correct": true,
        "feedback": "Correct. \\(56 ÷ 7 = 8\\) remainder \\(0\\), so \\(56\\) beads make exactly \\(8\\) full groups; the 56th bead ends a group, so it is orange."
      },
      {
        "text": "pink",
        "correct": false,
        "feedback": "Chose pink. Used the ones digit \\(6\\) of the position \\(56\\) as the place in the group; the place comes from dividing \\(56\\) by \\(7\\), not from a digit of \\(56\\).",
        "misconceptionId": "G4-REPEAT:r4-D"
      }
    ],
    "backward": "Division with remainders, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REPEAT:r4-A",
        "description": "Chose red",
        "rootCause": "Repeating Pattern Position Miscounted — Treated remainder \\(0\\) as pointing to the start of a group; \\(56 ÷ 7 = 8\\) remainder \\(0\\) means the 56th bead finishes a group, so it is the last colour of the group.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:r4-B",
        "description": "Chose blue",
        "rootCause": "Repeating Pattern Position Miscounted — Divided \\(56\\) by \\(6\\), counting the group as six colours and leaving one out; the group has \\(7\\) colours, and \\(56 ÷ 7 = 8\\) remainder \\(0\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G4-REPEAT:r4-D",
        "description": "Chose pink",
        "rootCause": "Repeating Pattern Position Miscounted — Used the ones digit \\(6\\) of the position \\(56\\) as the place in the group; the place comes from dividing \\(56\\) by \\(7\\), not from a digit of \\(56\\).",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Mohan lays tiles in \\(6\\) rows with \\(8\\) tiles in each row. He relays them all into rows of \\(4\\). How many rows does he make now?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Divided \\(8\\) by \\(4\\), the old row size by the new row size, and ignored the number of rows. The total is \\(6 × 8 = 48\\) tiles, and \\(48 ÷ 4 = 12\\) rows.",
        "misconceptionId": "G4-INCOMPLETE:r5-A"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Halved the total \\(48\\) because the rows changed from \\(8\\) tiles to \\(4\\); the total must be divided by the new row size \\(4\\), so \\(48 ÷ 4 = 12\\) rows.",
        "misconceptionId": "G4-OTHER:r5-B"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Added \\(6 + 8\\) instead of multiplying to find the total number of tiles. The total is \\(6 × 8 = 48\\), and \\(48 ÷ 4 = 12\\) rows.",
        "misconceptionId": "G4-OPSWAP:r5-C"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. First the total: \\(6 × 8 = 48\\) tiles. Then divide: \\(48 ÷ 4 = 12\\) rows."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for replanting Asha's garden rows.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r5-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(8\\) by \\(4\\), the old row size by the new row size, and ignored the number of rows.",
        "remediation": "The total is \\(6 × 8 = 48\\) tiles, and \\(48 ÷ 4 = 12\\) rows."
      },
      {
        "misconceptionId": "G4-OTHER:r5-B",
        "description": "Chose \\(24\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Halved the total \\(48\\) because the rows changed from \\(8\\) tiles to \\(4\\); the total must be divided by the new row size \\(4\\), so \\(48 ÷ 4 = 12\\) rows.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OPSWAP:r5-C",
        "description": "Chose \\(14\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6 + 8\\) instead of multiplying to find the total number of tiles.",
        "remediation": "The total is \\(6 × 8 = 48\\), and \\(48 ÷ 4 = 12\\) rows."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "How many multiples of \\(50\\) bigger than \\(100\\) and smaller than \\(700\\) are not multiples of \\(100\\)?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. The ones left end in \\(50\\): \\(150\\); \\(250\\); \\(350\\); \\(450\\); \\(550\\); \\(650\\) — six numbers."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Counted every multiple of \\(50\\) between \\(100\\) and \\(700\\) — \\(150\\); \\(200\\); …; \\(650\\) — forgetting to drop \\(200\\); \\(300\\); … the multiples of \\(100\\).",
        "misconceptionId": "G4-MULTIPLES:r6-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Started the list at \\(250\\) and missed \\(150\\), which is a multiple of \\(50\\), bigger than \\(100\\), and not a multiple of \\(100\\).",
        "misconceptionId": "G4-MULTIPLES:r6-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Took away seven multiples of \\(100\\) — \\(100\\); \\(200\\); …; \\(700\\) — from the \\(11\\), but \\(100\\) and \\(700\\) lie outside the range, so only \\(5\\) are taken away: \\(11 − 5 = 6\\).",
        "misconceptionId": "G4-MULTIPLES:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting multiples of \\(50\\) that are not multiples of \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MULTIPLES:r6-B",
        "description": "Chose \\(11\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted every multiple of \\(50\\) between \\(100\\) and \\(700\\) — \\(150\\); \\(200\\); …; \\(650\\) — forgetting to drop \\(200\\); \\(300\\); … the multiples of \\(100\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-MULTIPLES:r6-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Started the list at \\(250\\) and missed \\(150\\), which is a multiple of \\(50\\), bigger than \\(100\\), and not a multiple of \\(100\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G4-MULTIPLES:r6-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took away seven multiples of \\(100\\) — \\(100\\); \\(200\\); …; \\(700\\) — from the \\(11\\), but \\(100\\) and \\(700\\) lie outside the range, so only \\(5\\) are taken away: \\(11 − 5 = 6\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Number sequences",
    "question": "A sequence begins \\(2\\); \\(6\\); \\(18\\); \\(54\\). What is its 5th term?",
    "options": [
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). Doubled \\(54\\), taking the rule to be doubling; but \\(2 × 3 = 6\\), \\(6 × 3 = 18\\) and \\(18 × 3 = 54\\), so each term is three times the one before and the next is \\(54 × 3 = 162\\).",
        "misconceptionId": "G4-RULE:r7-A"
      },
      {
        "text": "\\(162\\)",
        "correct": true,
        "feedback": "Correct. Each term is three times the one before: \\(2 × 3 = 6\\), \\(6 × 3 = 18\\), \\(18 × 3 = 54\\), so the 5th term is \\(54 × 3 = 162\\)."
      },
      {
        "text": "\\(486\\)",
        "correct": false,
        "feedback": "Chose \\(486\\). Tripled twice, applying the rule for two terms: \\(54 × 3 × 3 = 486\\); one more term needs only one step, \\(54 × 3 = 162\\).",
        "misconceptionId": "G4-RULE:r7-C"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Added \\(36\\), the last gap, to \\(54\\); the rule is multiply by \\(3\\), so \\(54 × 3 = 162\\).",
        "misconceptionId": "G4-RULE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for continuing a doubling sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RULE:r7-A",
        "description": "Chose \\(108\\)",
        "rootCause": "Sequence Rule Misread — Doubled \\(54\\), taking the rule to be doubling; but \\(2 × 3 = 6\\), \\(6 × 3 = 18\\) and \\(18 × 3 = 54\\), so each term is three times the one before and the next is \\(54 × 3 = 162\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:r7-C",
        "description": "Chose \\(486\\)",
        "rootCause": "Sequence Rule Misread — Tripled twice, applying the rule for two terms: \\(54 × 3 × 3 = 486\\); one more term needs only one step, \\(54 × 3 = 162\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G4-RULE:r7-D",
        "description": "Chose \\(90\\)",
        "rootCause": "Sequence Rule Misread — Added \\(36\\), the last gap, to \\(54\\); the rule is multiply by \\(3\\), so \\(54 × 3 = 162\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Odd and even numbers",
    "question": "Rohan adds three numbers in a row, such as \\(20\\); \\(21\\); \\(22\\). His first number is even. Is his total odd or even, and why?",
    "options": [
      {
        "text": "Even, because the first and last numbers are even, and even + even is even.",
        "correct": false,
        "feedback": "Chose \"even + even, first and last\". Added only \\(20\\) and \\(22\\) to get \\(42\\) and left out the middle \\(21\\); \\(42 + 21 = 63\\), so the total is odd.",
        "misconceptionId": "G4-PARITY:r8-A"
      },
      {
        "text": "Odd, because he adds three numbers, and three is an odd count.",
        "correct": false,
        "feedback": "Chose \"three is an odd count\". Took the parity from how many numbers are added; the count does not decide — \\(7 + 8 + 9 = 24\\) is also three numbers and is even. The parity comes from the numbers: \\(20 + 21 + 22 = 63\\).",
        "misconceptionId": "G4-PARITY:r8-B"
      },
      {
        "text": "Odd, because the numbers go even, odd, even, and even + odd + even is odd.",
        "correct": true,
        "feedback": "Correct. The numbers are even, odd, even; even + odd is odd, then odd + even is odd — for example \\(20 + 21 + 22 = 63\\)."
      },
      {
        "text": "Even, because adding three numbers in a row always gives an even total.",
        "correct": false,
        "feedback": "Chose \"always even\". Assumed every such total is even; start at odd \\(7\\) and \\(7 + 8 + 9 = 24\\) is even, but start at even \\(20\\) and \\(20 + 21 + 22 = 63\\) is odd.",
        "misconceptionId": "G4-PARITY:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the sum of three numbers in a row starting at an odd number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PARITY:r8-A",
        "description": "Chose Even, because the first and last numbers are even, and even + even is even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — First and last\".",
        "remediation": "Added only \\(20\\) and \\(22\\) to get \\(42\\) and left out the middle \\(21\\); \\(42 + 21 = 63\\), so the total is odd."
      },
      {
        "misconceptionId": "G4-PARITY:r8-B",
        "description": "Chose Odd, because he adds three numbers, and three is an odd count.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Took the parity from how many numbers are added; the count does not decide — \\(7 + 8 + 9 = 24\\) is also three numbers and is even.",
        "remediation": "The parity comes from the numbers: \\(20 + 21 + 22 = 63\\)."
      },
      {
        "misconceptionId": "G4-PARITY:r8-D",
        "description": "Chose Even, because adding three numbers in a row always gives an even total.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Assumed every such total is even; start at odd \\(7\\) and \\(7 + 8 + 9 = 24\\) is even, but start at even \\(20\\) and \\(20 + 21 + 22 = 63\\) is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C4",
    "clusterName": "Factors and square numbers",
    "question": "Kavya lists every factor of \\(30\\), with none missing. How many numbers are on her list?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Listed only the prime factors \\(2\\); \\(3\\); \\(5\\), but \\(1\\); \\(6\\); \\(10\\); \\(15\\) and \\(30\\) divide \\(30\\) exactly too. The list is \\(1\\); \\(2\\); \\(3\\); \\(5\\); \\(6\\); \\(10\\); \\(15\\); \\(30\\) — eight numbers.",
        "misconceptionId": "G4-FACTORS:r9-A"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Added \\(4\\) to the list after dividing \\(30\\) by \\(4\\) and ignoring the remainder, but \\(30 ÷ 4\\) is \\(7\\) remainder \\(2\\). Eight factors only.",
        "misconceptionId": "G4-REMAINDER:r9-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Counted \\(1\\); \\(2\\); \\(3\\); \\(5\\); \\(6\\); \\(10\\); \\(15\\) but left out \\(30\\) itself, and every number is a factor of itself. Eight altogether.",
        "misconceptionId": "G4-FACTORS:r9-C"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. Pair them: \\(1 × 30\\); \\(2 × 15\\); \\(3 × 10\\); \\(5 × 6\\). The list is \\(1\\); \\(2\\); \\(3\\); \\(5\\); \\(6\\); \\(10\\); \\(15\\); \\(30\\) — eight factors."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting all the factors of \\(20\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-FACTORS:r9-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Listed only the prime factors \\(2\\); \\(3\\); \\(5\\), but \\(1\\); \\(6\\); \\(10\\); \\(15\\) and \\(30\\) divide \\(30\\) exactly too.",
        "remediation": "The list is \\(1\\); \\(2\\); \\(3\\); \\(5\\); \\(6\\); \\(10\\); \\(15\\); \\(30\\) — eight numbers."
      },
      {
        "misconceptionId": "G4-REMAINDER:r9-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Added \\(4\\) to the list after dividing \\(30\\) by \\(4\\) and ignoring the remainder, but \\(30 ÷ 4\\) is \\(7\\) remainder \\(2\\).",
        "remediation": "Eight factors only."
      },
      {
        "misconceptionId": "G4-FACTORS:r9-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Counted \\(1\\); \\(2\\); \\(3\\); \\(5\\); \\(6\\); \\(10\\); \\(15\\) but left out \\(30\\) itself, and every number is a factor of itself.",
        "remediation": "Eight altogether."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C2",
    "clusterName": "Multiples",
    "question": "The number \\(862\\) lies between two multiples of \\(25\\) that follow one another in the twenty-fives count. Which pair?",
    "options": [
      {
        "text": "\\(850\\); \\(875\\)",
        "correct": true,
        "feedback": "Correct. Count in twenty-fives: \\(850\\); \\(875\\). The number \\(862\\) comes after \\(850\\) and before \\(875\\)."
      },
      {
        "text": "\\(850\\); \\(900\\)",
        "correct": false,
        "feedback": "Chose \\(850\\); \\(900\\). Counted in fifties and skipped \\(875\\); in the twenty-fives count \\(875\\) follows \\(850\\), so \\(862\\) lies between \\(850\\) and \\(875\\).",
        "misconceptionId": "G4-ORDER:r10-B"
      },
      {
        "text": "\\(800\\); \\(900\\)",
        "correct": false,
        "feedback": "Chose \\(800\\); \\(900\\). Rounded \\(862\\) to the hundreds on either side; those two are not next to each other in the twenty-fives count, which goes \\(800\\); \\(825\\); \\(850\\); \\(875\\); \\(900\\).",
        "misconceptionId": "G4-ROUND:r10-C"
      },
      {
        "text": "\\(875\\); \\(900\\)",
        "correct": false,
        "feedback": "Chose \\(875\\); \\(900\\). Jumped to the pair above; \\(862\\) is smaller than \\(875\\), so it has not reached this pair.",
        "misconceptionId": "G4-PAIRS:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the pair of multiples of \\(25\\) around a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:r10-B",
        "description": "Chose \\(850\\); \\(900\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Counted in fifties and skipped \\(875\\); in the twenty-fives count \\(875\\) follows \\(850\\), so \\(862\\) lies between \\(850\\) and \\(875\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ROUND:r10-C",
        "description": "Chose \\(800\\); \\(900\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(862\\) to the hundreds on either side; those two are not next to each other in the twenty-fives count, which goes \\(800\\); \\(825\\); \\(850\\); \\(875\\); \\(900\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-PAIRS:r10-D",
        "description": "Chose \\(875\\); \\(900\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Jumped to the pair above; \\(862\\) is smaller than \\(875\\), so it has not reached this pair.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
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
  title: "Factors, Multiples and Patterns — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 40-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every factors, multiples and patterns cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 40 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 2400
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
