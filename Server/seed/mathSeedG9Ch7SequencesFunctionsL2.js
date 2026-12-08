// Sequences and Functions — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-sequences-functions-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch7SequencesFunctionsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-7-sequences-functions";
const CHAPTER_NAME = "Sequences and Functions";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Continuing sequences and term-to-term rules",
  "C2": "The nth term of linear sequences",
  "C3": "Quadratic, cubic and exponential sequences",
  "C4": "Function notation, domain and range",
  "C5": "Inverse and composite functions",
  "C6": "Relationships between sequences, and sequences as functions"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "A table pairs each term of a sequence with the next one: \\(3\\) → \\(10\\), \\(10\\) → \\(24\\), \\(24\\) → \\(52\\). Which rule takes each term to the next?",
    "options": [
      {
        "text": "multiply by \\(2\\), then add \\(4\\)",
        "correct": true,
        "feedback": "Correct. Check every pair: \\(3 × 2 + 4 = 10\\), \\(10 × 2 + 4 = 24\\) and \\(24 × 2 + 4 = 52\\)."
      },
      {
        "text": "subtract \\(4\\), then divide by \\(2\\)",
        "correct": false,
        "feedback": "Chose subtract \\(4\\), then divide by \\(2\\). That rule goes backwards, from each term to the one before it.",
        "misconceptionId": "G9-PARTIAL:w1-B"
      },
      {
        "text": "add \\(4\\), then multiply by \\(2\\)",
        "correct": false,
        "feedback": "Chose add \\(4\\), then multiply by \\(2\\). Doing the steps in that order turns \\(3\\) into \\(14\\), not \\(10\\).",
        "misconceptionId": "G9-OTHER:w1-C"
      },
      {
        "text": "multiply by \\(2\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(2\\). \\(3 × 2 = 6\\), not \\(10\\): the rule must also add \\(4\\).",
        "misconceptionId": "G9-OTHER:w1-D"
      }
    ],
    "retryHint": "Test each rule on every pair of neighbouring terms, not just the first pair.",
    "backward": "Describing a term-to-term rule, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w1-B",
        "description": "Chose subtract \\(4\\), then divide by \\(2\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — That rule goes backwards, from each term to the one before it.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-OTHER:w1-C",
        "description": "Chose add \\(4\\), then multiply by \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Doing the steps in that order turns \\(3\\) into \\(14\\), not \\(10\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:w1-D",
        "description": "Chose multiply by \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(3 × 2 = 6\\), not \\(10\\): the rule must also add \\(4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "Given \\(f(x) = 5x − 2\\), work out \\(f(−0.5)\\).",
    "options": [
      {
        "text": "\\(0.5\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\). It uses \\(0.5\\) instead of \\(−0.5\\), losing the minus sign of the input.",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(−4.5\\)",
        "correct": true,
        "feedback": "Correct. Replace \\(x\\) by \\(−0.5\\): \\(5 × (−0.5) = −2.5\\), and \\(−2.5 − 2 = −4.5\\)."
      },
      {
        "text": "\\(−2.5\\)",
        "correct": false,
        "feedback": "Chose \\(−2.5\\). It works out \\(5 × (−0.5)\\) and leaves out the \\(−2\\).",
        "misconceptionId": "G9-INCOMPLETE:w2-C"
      },
      {
        "text": "\\(−12.5\\)",
        "correct": false,
        "feedback": "Chose \\(−12.5\\). Adding \\(−2\\) to \\(−0.5\\) first gives \\(−2.5\\), and multiplying that by \\(5\\) gives \\(−12.5\\); the multiplication comes first.",
        "misconceptionId": "G9-WRONGOP:w2-D"
      }
    ],
    "retryHint": "Replace \\(x\\) by the number, keeping its sign, then multiply before adding.",
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter a linear function is drawn as a straight line, and its range is read from the graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose \\(0.5\\)",
        "rootCause": "Sign Error (Negative Numbers) — It uses \\(0.5\\) instead of \\(−0.5\\), losing the minus sign of the input.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w2-C",
        "description": "Chose \\(−2.5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(5 × (−0.5)\\) and leaves out the \\(−2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:w2-D",
        "description": "Chose \\(−12.5\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(−2\\) to \\(−0.5\\) first gives \\(−2.5\\), and multiplying that by \\(5\\) gives \\(−12.5\\); the multiplication comes first.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "A sequence has nth term \\(8n − 3\\). What is term number \\(23\\)?",
    "options": [
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). Adding \\(−3\\) to \\(23\\) first gives \\(20\\), and multiplying that by \\(8\\) gives \\(160\\); the multiplication comes first.",
        "misconceptionId": "G9-WRONGOP:w3-A"
      },
      {
        "text": "\\(184\\)",
        "correct": false,
        "feedback": "Chose \\(184\\). It works out \\(8 × 23\\) and leaves out the \\(−3\\).",
        "misconceptionId": "G9-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(181\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(n = 23\\): \\(8 × 23 − 3 = 181\\)."
      },
      {
        "text": "\\(173\\)",
        "correct": false,
        "feedback": "Chose \\(173\\). It puts in \\(n = 22\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 23\\) goes in.",
        "misconceptionId": "G9-OTHER:w3-D"
      }
    ],
    "retryHint": "Put the position number in place of \\(n\\) and work it out, multiplying before adding.",
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w3-A",
        "description": "Chose \\(160\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(−3\\) to \\(23\\) first gives \\(20\\), and multiplying that by \\(8\\) gives \\(160\\); the multiplication comes first.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w3-B",
        "description": "Chose \\(184\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(8 × 23\\) and leaves out the \\(−3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:w3-D",
        "description": "Chose \\(173\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It puts in \\(n = 22\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 23\\) goes in.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "Which input to \\(f(x) = 3x + 3\\) gives the output \\(−9\\)? This number is \\(f\\)⁻¹\\((−9)\\).",
    "options": [
      {
        "text": "\\(−4\\)",
        "correct": true,
        "feedback": "Correct. Undo \\(f\\) in reverse order: take away \\(3\\), then divide by \\(3\\). \\(−9 − 3 = −12\\) and \\(−12 ÷ 3 = −4\\)."
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\). It undoes the + \\(3\\) but not the × \\(3\\).",
        "misconceptionId": "G9-PARTIAL:w4-B"
      },
      {
        "text": "\\(−24\\)",
        "correct": false,
        "feedback": "Chose \\(−24\\). It works out \\(f(−9)\\) instead of \\(f\\)⁻¹\\((−9)\\).",
        "misconceptionId": "G9-WRONGOP:w4-C"
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). Dividing \\(−9\\) by \\(3\\) first gives \\(−3\\), and then taking away \\(3\\) gives \\(−6\\); the inverse undoes the last step first.",
        "misconceptionId": "G9-PROPORTION:w4-D"
      }
    ],
    "retryHint": "Undo the steps of \\(f\\) in reverse order, starting from the output.",
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w4-B",
        "description": "Chose \\(−12\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It undoes the + \\(3\\) but not the × \\(3\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-WRONGOP:w4-C",
        "description": "Chose \\(−24\\)",
        "rootCause": "Wrong Operation Substituted — It works out \\(f(−9)\\) instead of \\(f\\)⁻¹\\((−9)\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-PROPORTION:w4-D",
        "description": "Chose \\(−6\\)",
        "rootCause": "Direct and Inverse Proportion Confused — Dividing \\(−9\\) by \\(3\\) first gives \\(−3\\), and then taking away \\(3\\) gives \\(−6\\); the inverse undoes the last step first.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "A table of the sequence \\(n^{3} + 10\\) starts \\(n = 1\\), term \\(11\\); \\(n = 2\\), term \\(18\\). What is its entry for \\(n = 4\\)?",
    "options": [
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). It reads \\(n^{3}\\) as \\(3 × n\\), so it uses \\(12\\) instead of \\(64\\).",
        "misconceptionId": "G9-WRONGOP:w5-A"
      },
      {
        "text": "\\(74\\)",
        "correct": true,
        "feedback": "Correct. \\(4^{3} = 64\\), so the term is \\(64 + 10 = 74\\)."
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). It works out \\(4^{3}\\) and leaves out the \\(10\\).",
        "misconceptionId": "G9-INCOMPLETE:w5-C"
      },
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). It squares \\(4\\) instead of cubing it.",
        "misconceptionId": "G9-WRONGOP:w5-D"
      }
    ],
    "retryHint": "Work out the power of the position first (\\(n^{3}\\) means \\(n × n × n\\)), then do the rest of the rule.",
    "backward": "Powers and the index laws, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w5-A",
        "description": "Chose \\(22\\)",
        "rootCause": "Wrong Operation Substituted — It reads \\(n^{3}\\) as \\(3 × n\\), so it uses \\(12\\) instead of \\(64\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w5-C",
        "description": "Chose \\(64\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(4^{3}\\) and leaves out the \\(10\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:w5-D",
        "description": "Chose \\(26\\)",
        "rootCause": "Wrong Operation Substituted — It squares \\(4\\) instead of cubing it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Pattern B is built from pattern A, where shape \\(n\\) of A has \\(2n + 3\\) squares: each shape of B has \\(2\\) times the squares of the same shape of A, plus \\(9\\). How many squares does shape \\(8\\) of B have?",
    "options": [
      {
        "text": "\\(47\\)",
        "correct": true,
        "feedback": "Correct. Term \\(8\\) of A is \\(2 × 8 + 3 = 19\\). So term \\(8\\) of B is \\(2 × 19 + 9 = 47\\)."
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Adding \\(9\\) first gives \\(28\\), and multiplying that by \\(2\\) gives \\(56\\); the multiplication comes first.",
        "misconceptionId": "G9-WRONGOP:w6-B"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). That is the 8th term of A, not of B.",
        "misconceptionId": "G9-OTHER:w6-C"
      },
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). It uses term \\(9\\) of A, \\(21\\), instead of term \\(8\\).",
        "misconceptionId": "G9-WRONGOP:w6-D"
      }
    ],
    "retryHint": "Find the matching term of the first sequence, then apply the rule that makes the second.",
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w6-B",
        "description": "Chose \\(56\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(9\\) first gives \\(28\\), and multiplying that by \\(2\\) gives \\(56\\); the multiplication comes first.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:w6-C",
        "description": "Chose \\(19\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the 8th term of A, not of B.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:w6-D",
        "description": "Chose \\(51\\)",
        "rootCause": "Wrong Operation Substituted — It uses term \\(9\\) of A, \\(21\\), instead of term \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "A table of \\(f(x) = 4x^{2} + 2\\) has \\(f(0) = 2\\) and \\(f(1) = 6\\). What is the missing entry \\(f(−6)\\)?",
    "options": [
      {
        "text": "\\(144\\)",
        "correct": false,
        "feedback": "Chose \\(144\\). It works out \\(4 × (−6)^{2}\\) and leaves out the \\(2\\).",
        "misconceptionId": "G9-INCOMPLETE:w7-A"
      },
      {
        "text": "\\(146\\)",
        "correct": true,
        "feedback": "Correct. \\((−6)^{2} = 36\\), so \\(f(−6) = 4 × 36 + 2 = 146\\)."
      },
      {
        "text": "\\(−46\\)",
        "correct": false,
        "feedback": "Chose \\(−46\\). It reads \\(x^{2}\\) as \\(2 × x\\).",
        "misconceptionId": "G9-OTHER:w7-C"
      },
      {
        "text": "\\(−142\\)",
        "correct": false,
        "feedback": "Chose \\(−142\\). It squares \\(−6\\) to get \\(−36\\); a negative number squared is positive, \\(36\\).",
        "misconceptionId": "G9-SIGN:w7-D"
      }
    ],
    "retryHint": "Square the input first (a negative number squared is positive), then multiply and add.",
    "backward": "Squares, cubes and their roots, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter quadratic functions are drawn as parabolas with a line of symmetry through the turning point.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w7-A",
        "description": "Chose \\(144\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(4 × (−6)^{2}\\) and leaves out the \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:w7-C",
        "description": "Chose \\(−46\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It reads \\(x^{2}\\) as \\(2 × x\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIGN:w7-D",
        "description": "Chose \\(−142\\)",
        "rootCause": "Sign Error (Negative Numbers) — It squares \\(−6\\) to get \\(−36\\); a negative number squared is positive, \\(36\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "\\(f(x) = 4x + 1\\) and \\(g(x) = 4x + 2\\). Find fg(\\(5\\)).",
    "options": [
      {
        "text": "\\(86\\)",
        "correct": false,
        "feedback": "Chose \\(86\\). It works out gf(\\(5\\)), using \\(f\\) first; in fg(\\(5\\)) the function next to the input, g, is used first.",
        "misconceptionId": "G9-ARITH:w8-A"
      },
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). It adds \\(f(5) = 21\\) and \\(g(5) = 22\\) instead of putting g(\\(5\\)) into \\(f\\).",
        "misconceptionId": "G9-WRONGOP:w8-B"
      },
      {
        "text": "\\(462\\)",
        "correct": false,
        "feedback": "Chose \\(462\\). It multiplies \\(f(5) = 21\\) by \\(g(5) = 22\\); fg means \"\\(f\\) of g\", not a product.",
        "misconceptionId": "G9-WRONGOP:w8-C"
      },
      {
        "text": "\\(89\\)",
        "correct": true,
        "feedback": "Correct. g first: \\(g(5) = 22\\). Then \\(f(22) = 4 × 22 + 1 = 89\\)."
      }
    ],
    "retryHint": "In fg(\\(x\\)) the function next to \\(x\\) is used first: work out g of the number, then put that into \\(f\\).",
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:w8-A",
        "description": "Chose \\(86\\)",
        "rootCause": "Computation Error — It works out gf(\\(5\\)), using \\(f\\) first; in fg(\\(5\\)) the function next to the input, g, is used first.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-WRONGOP:w8-B",
        "description": "Chose \\(43\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(f(5) = 21\\) and \\(g(5) = 22\\) instead of putting g(\\(5\\)) into \\(f\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:w8-C",
        "description": "Chose \\(462\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(f(5) = 21\\) by \\(g(5) = 22\\); fg means \"\\(f\\) of g\", not a product.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "\\(f(x) = 2x − 3\\). Find \\(x\\) when \\(f(x) = −7\\).",
    "options": [
      {
        "text": "\\(−2\\)",
        "correct": true,
        "feedback": "Correct. \\(2x − 3 = −7\\), so \\(2x = −4\\) and \\(x = −2\\)."
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). Taking away \\(3\\) instead of adding it gives \\(−10\\), and dividing that by \\(2\\) gives \\(−5\\).",
        "misconceptionId": "G9-OPSWAP:d1-B"
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). It undoes the − \\(3\\) but forgets to divide by \\(2\\).",
        "misconceptionId": "G9-REARRANGE:d1-C"
      },
      {
        "text": "\\(−17\\)",
        "correct": false,
        "feedback": "Chose \\(−17\\). It works out \\(f(−7)\\), putting \\(−7\\) in as the input instead of the output.",
        "misconceptionId": "G9-WRONGOP:d1-D"
      }
    ],
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "In a later chapter equations such as \\(f(x) = k\\) are solved by reading where a graph meets a horizontal line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d1-B",
        "description": "Chose \\(−5\\)",
        "rootCause": "Wrong Operation Substituted — Taking away \\(3\\) instead of adding it gives \\(−10\\), and dividing that by \\(2\\) gives \\(−5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-REARRANGE:d1-C",
        "description": "Chose \\(−4\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the − \\(3\\) but forgets to divide by \\(2\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-WRONGOP:d1-D",
        "description": "Chose \\(−17\\)",
        "rootCause": "Wrong Operation Substituted — It works out \\(f(−7)\\), putting \\(−7\\) in as the input instead of the output.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "Bhavna thinks of a number, multiplies it by \\(2\\) and then subtracts \\(4\\). Doing the same two steps again to the answer gives \\(36\\). What was the starting number?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It undoes \"subtract \\(4\\)\" by subtracting \\(4\\) again instead of adding it: it gets \\(16\\) after one step, then \\(6\\).",
        "misconceptionId": "G9-OPSWAP:d2-A"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). It undoes each step but keeps the original order, dividing by \\(2\\) before adding \\(4\\): it gets \\(22\\) after one step, then \\(15\\).",
        "misconceptionId": "G9-REARRANGE:d2-B"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. Undo the steps in reverse order, twice: add \\(4\\), then divide by \\(2\\). \\(36 + 4 = 40\\) and \\(40 ÷ 2 = 20\\); then \\(20 + 4 = 24\\) and \\(24 ÷ 2 = 12\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). It undoes the rule only once, so it stops at the middle value.",
        "misconceptionId": "G9-REARRANGE:d2-D"
      }
    ],
    "backward": "Using inverse operations to undo a calculation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d2-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Operation Substituted — It undoes \"subtract \\(4\\)\" by subtracting \\(4\\) again instead of adding it: it gets \\(16\\) after one step, then \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-REARRANGE:d2-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes each step but keeps the original order, dividing by \\(2\\) before adding \\(4\\): it gets \\(22\\) after one step, then \\(15\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-REARRANGE:d2-D",
        "description": "Chose \\(20\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the rule only once, so it stops at the middle value.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Two water tanks fill at steady rates: tank A has \\(32\\) litres after hour \\(1\\) and gains \\(3\\) litres an hour; tank B has \\(21\\) litres after hour \\(1\\) and gains \\(5\\) litres an hour. In which hour does tank B first hold more?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It solves \\(A = B\\), gets about \\(6.5\\), and rounds down; at \\(6\\) B has only \\(46\\) against A's \\(47\\), so the first whole number past the crossing is the one above.",
        "misconceptionId": "G9-NUMSET:d3-A"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. The nth terms are \\(A = 3n + 29\\) and \\(B = 5n + 16\\). B gains \\(2\\) on A each step and starts \\(11\\) behind. At \\(n = 7\\), \\(B = 51\\) and \\(A = 50\\), and B is bigger for the first time."
      },
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). That is B's value when it first passes A, not the term number.",
        "misconceptionId": "G9-OTHER:d3-C"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). That is how far B starts behind A; B closes the gap by \\(2\\) each step, and the question asks when it has closed it.",
        "misconceptionId": "G9-WRONGQ:d3-D"
      }
    ],
    "backward": "Solving a linear inequality, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the point where two sequences or functions are equal is found where their graphs cross.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d3-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Number Set Classification Confused — It solves \\(A = B\\), gets about \\(6.5\\), and rounds down; at \\(6\\) B has only \\(46\\) against A's \\(47\\), so the first whole number past the crossing is the one above.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-OTHER:d3-C",
        "description": "Chose \\(51\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is B's value when it first passes A, not the term number.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGQ:d3-D",
        "description": "Chose \\(11\\)",
        "rootCause": "Wrong Value Reported — That is how far B starts behind A; B closes the gap by \\(2\\) each step, and the question asks when it has closed it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "A function \\(f\\) multiplies its input by \\(6\\) and then subtracts \\(9\\), so \\(f(x) = 6x − 9\\). Which expression gives the inverse function, \\(f\\)⁻¹\\((x)\\)?",
    "options": [
      {
        "text": "\\(f\\)⁻¹\\((x) = \\frac{x}{6} + \\frac{3}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(f\\) multiplies by \\(6\\), then subtracts \\(9\\). The inverse undoes these in reverse order: add \\(9\\), then divide by \\(6\\). So \\(f\\)⁻¹\\((x) = \\frac{x}{6} + \\frac{3}{2}\\)."
      },
      {
        "text": "\\(f\\)⁻¹\\((x) = x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(f\\)⁻¹\\((x) = x + 9\\). It undoes only one of the two steps.",
        "misconceptionId": "G9-REVERSE:d4-B"
      },
      {
        "text": "\\(f\\)⁻¹\\((x) = \\frac{x}{6} + 9\\)",
        "correct": false,
        "feedback": "Chose \\(f\\)⁻¹\\((x) = \\frac{x}{6} + 9\\). It undoes each step but keeps the original order of the steps; the inverse must undo the last step first.",
        "misconceptionId": "G9-PROPORTION:d4-C"
      },
      {
        "text": "\\(f\\)⁻¹\\((x) = \\frac{1}{(6x − 9)}\\)",
        "correct": false,
        "feedback": "Chose \\(f\\)⁻¹\\((x) = \\frac{1}{(6x − 9)}\\). It reads \\(f\\)⁻¹ as \\(1 ÷ f(x)\\); the \\(−1\\) means \"the inverse function\", not a power.",
        "misconceptionId": "G9-INDEX:d4-D"
      }
    ],
    "backward": "Representing a function with a mapping or a machine, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter the graph of an inverse function is the reflection of the graph of \\(f\\) in the line \\(y = x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-REVERSE:d4-B",
        "description": "Chose \\(f\\)⁻¹\\((x) = x + 9\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It undoes only one of the two steps.",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      },
      {
        "misconceptionId": "G9-PROPORTION:d4-C",
        "description": "Chose \\(f\\)⁻¹\\((x) = \\frac{x}{6} + 9\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It undoes each step but keeps the original order of the steps; the inverse must undo the last step first.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-INDEX:d4-D",
        "description": "Chose \\(f\\)⁻¹\\((x) = \\frac{1}{(6x − 9)}\\)",
        "rootCause": "Exponent Rule Confused — It reads \\(f\\)⁻¹ as \\(1 ÷ f(x)\\); the \\(−1\\) means \"the inverse function\", not a power.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "A jar holds \\(4n + 22\\) rupees after \\(n\\) weeks. What is the first week in which it holds more than ₹\\(215\\)?",
    "options": [
      {
        "text": "\\(49\\)",
        "correct": true,
        "feedback": "Correct. \\(4n + 22 = 215\\) gives \\(n = \\frac{193}{4}\\), about \\(48.3\\). The first whole number past that is \\(49\\), and term \\(49\\) is \\(218\\), which is greater than \\(215\\)."
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). It leaves out the \\(22\\) in the nth term and solves \\(4n &gt; 215\\): \\(215 ÷ 4\\) is \\(53.75\\), so it takes \\(n = 54\\).",
        "misconceptionId": "G9-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). It adds \\(22\\) to \\(215\\) instead of taking it away: \\((215 + 22) ÷ 4\\) is about \\(59.3\\), so it takes \\(n = 60\\). Take the \\(22\\) away first: \\(4n &gt; 193\\).",
        "misconceptionId": "G9-OPSWAP:d5-C"
      },
      {
        "text": "\\(218\\)",
        "correct": false,
        "feedback": "Chose \\(218\\). That is the value of the term, not its position.",
        "misconceptionId": "G9-OTHER:d5-D"
      }
    ],
    "backward": "Solving a linear inequality, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d5-B",
        "description": "Chose \\(54\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It leaves out the \\(22\\) in the nth term and solves \\(4n &gt; 215\\): \\(215 ÷ 4\\) is \\(53.75\\), so it takes \\(n = 54\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OPSWAP:d5-C",
        "description": "Chose \\(60\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(22\\) to \\(215\\) instead of taking it away: \\((215 + 22) ÷ 4\\) is about \\(59.3\\), so it takes \\(n = 60\\).",
        "remediation": "Take the \\(22\\) away first: \\(4n &gt; 193\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d5-D",
        "description": "Chose \\(218\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the value of the term, not its position.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "Find the nth term of the quadratic sequence \\(6\\), \\(16\\), \\(30\\), \\(48\\), ….",
    "options": [
      {
        "text": "\\(2n^{2} + 4n + 6\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2} + 4n + 6\\). It takes the first term, \\(6\\), as the number at the end; when \\(n = 1\\) this gives \\(12\\), not \\(6\\).",
        "misconceptionId": "G9-OTHER:d6-A"
      },
      {
        "text": "\\(4n^{2} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(4n^{2} + 2\\). It takes the second difference, \\(4\\), as the number in front of \\(n^{2}\\); that number is half the second difference, \\(2\\).",
        "misconceptionId": "G9-OTHER:d6-B"
      },
      {
        "text": "\\(2n^{2} + 4n\\)",
        "correct": true,
        "feedback": "Correct. The second differences are all \\(4\\), so the nth term starts \\(2n^{2}\\). Taking \\(2n^{2}\\) away from each term leaves \\(4\\), \\(8\\), \\(12\\), \\(16\\), which is \\(4n\\). The nth term is \\(2n^{2} + 4n\\)."
      },
      {
        "text": "\\(2n^{2} + 10n − 6\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2} + 10n − 6\\). It uses the first difference, \\(10\\), as the number in front of \\(n\\).",
        "misconceptionId": "G9-OTHER:d6-D"
      }
    ],
    "backward": "Squares, cubes and their roots, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter quadratic functions are drawn as curves and their lowest or highest point is found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d6-A",
        "description": "Chose \\(2n^{2} + 4n + 6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes the first term, \\(6\\), as the number at the end; when \\(n = 1\\) this gives \\(12\\), not \\(6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d6-B",
        "description": "Chose \\(4n^{2} + 2\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes the second difference, \\(4\\), as the number in front of \\(n^{2}\\); that number is half the second difference, \\(2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d6-D",
        "description": "Chose \\(2n^{2} + 10n − 6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses the first difference, \\(10\\), as the number in front of \\(n\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "A linear sequence has \\(25\\) as its 5th term and \\(49\\) as its 13th term. Which expression is its nth term?",
    "options": [
      {
        "text": "\\(3n + 22\\)",
        "correct": false,
        "feedback": "Chose \\(3n + 22\\). It treats \\(25\\) as the first term, so \\(n = 1\\) gives \\(25\\); \\(25\\) is the 5th term.",
        "misconceptionId": "G9-OTHER:d7-A"
      },
      {
        "text": "\\(13n\\)",
        "correct": false,
        "feedback": "Chose \\(13n\\). It finds the first term, \\(13\\), and multiplies \\(n\\) by it; that is right at \\(n = 1\\) but the terms go up by \\(3\\), not \\(13\\).",
        "misconceptionId": "G9-WRONGOP:d7-B"
      },
      {
        "text": "\\(3n + 25\\)",
        "correct": false,
        "feedback": "Chose \\(3n + 25\\). It adds the 5th term, \\(25\\), to \\(3n\\) without adjusting; when \\(n = 5\\) this gives \\(40\\), not \\(25\\).",
        "misconceptionId": "G9-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(3n + 10\\)",
        "correct": true,
        "feedback": "Correct. From term \\(5\\) to term \\(13\\) is \\(8\\) steps and the value changes by \\(24\\), so the difference is \\(3\\). The nth term is \\(3n + c\\), and term \\(5\\) gives \\(3 × 5 + c = 25\\), so \\(c = 10\\): the nth term is \\(3n + 10\\)."
      }
    ],
    "backward": "Solving simultaneous linear equations, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d7-A",
        "description": "Chose \\(3n + 22\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It treats \\(25\\) as the first term, so \\(n = 1\\) gives \\(25\\); \\(25\\) is the 5th term.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d7-B",
        "description": "Chose \\(13n\\)",
        "rootCause": "Wrong Operation Substituted — It finds the first term, \\(13\\), and multiplies \\(n\\) by it; that is right at \\(n = 1\\) but the terms go up by \\(3\\), not \\(13\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d7-C",
        "description": "Chose \\(3n + 25\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It adds the 5th term, \\(25\\), to \\(3n\\) without adjusting; when \\(n = 5\\) this gives \\(40\\), not \\(25\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "The function \\(f(x) = x^{2} − 6\\) has domain \\(−1 ≤ x ≤ 2\\). Which describes its range?",
    "options": [
      {
        "text": "\\(−6 &lt; f(x) &lt; −2\\)",
        "correct": false,
        "feedback": "Chose \\(−6 &lt; f(x) &lt; −2\\). The ends of the domain are included, so the end values of the range are included too (\\(≤\\), not \\(&lt;\\)).",
        "misconceptionId": "G9-INEQUALITY:d8-A"
      },
      {
        "text": "\\(−5 ≤ f(x) ≤ −2\\)",
        "correct": false,
        "feedback": "Chose \\(−5 ≤ f(x) ≤ −2\\). It works out \\(f\\) at the two ends only; \\(x = 0\\) lies inside the domain and gives the smallest value, \\(−6\\).",
        "misconceptionId": "G9-INCOMPLETE:d8-B"
      },
      {
        "text": "\\(−1 ≤ f(x) ≤ 2\\)",
        "correct": false,
        "feedback": "Chose \\(−1 ≤ f(x) ≤ 2\\). That describes the inputs, the domain; the range is the set of outputs.",
        "misconceptionId": "G9-INEQUALITY:d8-C"
      },
      {
        "text": "\\(−6 ≤ f(x) ≤ −2\\)",
        "correct": true,
        "feedback": "Correct. The smallest value is at \\(x = 0\\), \\(f(0) = −6\\); the largest is at \\(x = 2\\), which gives \\(−2\\). The range is \\(−6 ≤ f(x) ≤ −2\\)."
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the range of a function is read from its graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d8-A",
        "description": "Chose \\(−6 &lt; f(x) &lt; −2\\)",
        "rootCause": "Inequality Direction Reversed — The ends of the domain are included, so the end values of the range are included too (\\(≤\\), not \\(&lt;\\)).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d8-B",
        "description": "Chose \\(−5 ≤ f(x) ≤ −2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(f\\) at the two ends only; \\(x = 0\\) lies inside the domain and gives the smallest value, \\(−6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d8-C",
        "description": "Chose \\(−1 ≤ f(x) ≤ 2\\)",
        "rootCause": "Inequality Direction Reversed — That describes the inputs, the domain; the range is the set of outputs.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Sequence A is \\(12\\), \\(17\\), \\(22\\), \\(27\\), … and sequence B is \\(8\\), \\(14\\), \\(20\\), \\(26\\), …. What is the smallest number that is in both sequences?",
    "options": [
      {
        "text": "\\(37\\)",
        "correct": false,
        "feedback": "Chose \\(37\\). It adds A's constant to \\(5 × 6\\); check whether \\(37\\) is in B's list.",
        "misconceptionId": "G9-WRONGOP:d9-A"
      },
      {
        "text": "\\(62\\)",
        "correct": false,
        "feedback": "Chose \\(62\\). That is in both sequences, but \\(32\\) comes earlier in both lists.",
        "misconceptionId": "G9-OTHER:d9-B"
      },
      {
        "text": "\\(32\\)",
        "correct": true,
        "feedback": "Correct. Listing: \\(A = 12\\), \\(17\\), \\(22\\), \\(27\\), \\(32\\); \\(B = 8\\), \\(14\\), \\(20\\), \\(26\\), \\(32\\). The first shared number is \\(32\\)."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It multiplies the steps \\(5\\) and \\(6\\); that is how often the shared numbers repeat, not where they start.",
        "misconceptionId": "G9-WRONGOP:d9-D"
      }
    ],
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d9-A",
        "description": "Chose \\(37\\)",
        "rootCause": "Wrong Operation Substituted — It adds A's constant to \\(5 × 6\\); check whether \\(37\\) is in B's list.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d9-B",
        "description": "Chose \\(62\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is in both sequences, but \\(32\\) comes earlier in both lists.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d9-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the steps \\(5\\) and \\(6\\); that is how often the shared numbers repeat, not where they start.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "A display of models built from unit cubes uses \\(3\\), \\(24\\), \\(81\\), \\(192\\) cubes for models \\(1\\) to \\(4\\), and the third differences are constant. How many unit cubes does model \\(n\\) use?",
    "options": [
      {
        "text": "\\(3n^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3n^{2}\\). It uses \\(n^{2}\\), but the second differences of the terms are not equal, so the sequence is not quadratic; check \\(3n^{2}\\) at \\(n = 2\\).",
        "misconceptionId": "G9-QUADRATIC:d10-A"
      },
      {
        "text": "\\(3n^{3}\\)",
        "correct": true,
        "feedback": "Correct. The second differences are not equal, and the third difference is \\(18\\), which points to a cubic. \\(3n^{3}\\) gives \\(3\\), \\(24\\), \\(81\\), \\(192\\), which are the terms. The nth term is \\(3n^{3}\\)."
      },
      {
        "text": "\\(3n\\)",
        "correct": false,
        "feedback": "Chose \\(3n\\). It reads \\(n^{3}\\) as \\(3n\\); the terms then go up by \\(3\\) each time, which they do not.",
        "misconceptionId": "G9-OTHER:d10-C"
      },
      {
        "text": "\\(3(n + 1)^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(3(n + 1)^{3}\\). It starts from \\((n + 1)^{3}\\); when \\(n = 1\\) this gives \\(24\\), not \\(3\\).",
        "misconceptionId": "G9-OTHER:d10-D"
      }
    ],
    "backward": "Squares, cubes and their roots, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter cubic functions are drawn as curves with up to two turning points.",
    "misconceptions": [
      {
        "misconceptionId": "G9-QUADRATIC:d10-A",
        "description": "Chose \\(3n^{2}\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It uses \\(n^{2}\\), but the second differences of the terms are not equal, so the sequence is not quadratic; check \\(3n^{2}\\) at \\(n = 2\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-OTHER:d10-C",
        "description": "Chose \\(3n\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It reads \\(n^{3}\\) as \\(3n\\); the terms then go up by \\(3\\) each time, which they do not.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d10-D",
        "description": "Chose \\(3(n + 1)^{3}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It starts from \\((n + 1)^{3}\\); when \\(n = 1\\) this gives \\(24\\), not \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "Varun puts \\(2\\) into \\(f(x) = 2x − 6\\) and then puts the result into \\(f\\) a second time. What comes out?",
    "options": [
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). It doubles \\(f(2) = −2\\); the second step puts \\(−2\\) back into \\(f\\).",
        "misconceptionId": "G9-OTHER:d11-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It squares \\(f(2) = −2\\); ff means \\(f\\) applied twice, not \\(f\\) times \\(f\\).",
        "misconceptionId": "G9-WRONGOP:d11-B"
      },
      {
        "text": "\\(−10\\)",
        "correct": true,
        "feedback": "Correct. \\(f(2) = −2\\), then \\(f(−2) = 2 × (−2) − 6 = −10\\)."
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). That is \\(f(2)\\), \\(f\\) applied once; apply \\(f\\) again to \\(−2\\).",
        "misconceptionId": "G9-OTHER:d11-D"
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d11-A",
        "description": "Chose \\(−4\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It doubles \\(f(2) = −2\\); the second step puts \\(−2\\) back into \\(f\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d11-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — It squares \\(f(2) = −2\\); ff means \\(f\\) applied twice, not \\(f\\) times \\(f\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d11-D",
        "description": "Chose \\(−2\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is \\(f(2)\\), \\(f\\) applied once; apply \\(f\\) again to \\(−2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "Two terms are missing from the linear sequence \\(26\\), ☐, ☐, \\(38\\). Find the 2nd term.",
    "options": [
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). That is the 3rd term, one step before \\(38\\); the question asks for the 2nd term.",
        "misconceptionId": "G9-WRONGQ:d12-A"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). That is the average of \\(26\\) and \\(38\\), which would sit halfway; the 2nd term is only one step along, and from \\(26\\) to \\(38\\) there are \\(3\\) equal steps, so each step is \\(12 ÷ 3 = 4\\).",
        "misconceptionId": "G9-PARTIAL:d12-B"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. From \\(26\\) to \\(38\\) there are \\(3\\) equal steps, so each step is \\(12 ÷ 3 = 4\\). The 2nd term is \\(26 + 4 = 30\\)."
      },
      {
        "text": "\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(29\\). It splits the jump \\(12\\) into \\(4\\) parts, counting the terms instead of the gaps, so it adds \\(3\\) to \\(26\\); from \\(26\\) to \\(38\\) there are \\(3\\) equal steps, so each step is \\(12 ÷ 3 = 4\\).",
        "misconceptionId": "G9-RATIO:d12-D"
      }
    ],
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d12-A",
        "description": "Chose \\(34\\)",
        "rootCause": "Wrong Value Reported — That is the 3rd term, one step before \\(38\\); the question asks for the 2nd term.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-PARTIAL:d12-B",
        "description": "Chose \\(32\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — That is the average of \\(26\\) and \\(38\\), which would sit halfway; the 2nd term is only one step along, and from \\(26\\) to \\(38\\) there are \\(3\\) equal steps, so each step is \\(12 ÷ 3 = 4\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-RATIO:d12-D",
        "description": "Chose \\(29\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It splits the jump \\(12\\) into \\(4\\) parts, counting the terms instead of the gaps, so it adds \\(3\\) to \\(26\\); from \\(26\\) to \\(38\\) there are \\(3\\) equal steps, so each step is \\(12 ÷ 3 = 4\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "Find the number a when u(\\(n\\)) = \\(a × n^{2} + 8\\) and u(\\(4\\)) = \\(168\\).",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(a × 4^{2} + 8 = 168\\), so \\(16a = 160\\) and \\(a = 160 ÷ 16 = 10\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). It reads \\(n^{2}\\) as \\(2n\\) and divides \\(160\\) by \\(8\\); \\(n^{2} = 4^{2} = 16\\).",
        "misconceptionId": "G9-WRONGOP:d13-B"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). It moves the \\(8\\) across with the wrong sign: \\(176 ÷ 16 = 11\\).",
        "misconceptionId": "G9-REARRANGE:d13-C"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). It divides \\(160\\) by \\(4\\) instead of by \\(4^{2} = 16\\).",
        "misconceptionId": "G9-WRONGOP:d13-D"
      }
    ],
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d13-B",
        "description": "Chose \\(20\\)",
        "rootCause": "Wrong Operation Substituted — It reads \\(n^{2}\\) as \\(2n\\) and divides \\(160\\) by \\(8\\); \\(n^{2} = 4^{2} = 16\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-REARRANGE:d13-C",
        "description": "Chose \\(11\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the \\(8\\) across with the wrong sign: \\(176 ÷ 16 = 11\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-WRONGOP:d13-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(160\\) by \\(4\\) instead of by \\(4^{2} = 16\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "\\(f(x) = 5x − 5\\). Find \\(f(x + 2)\\) in its simplest form.",
    "options": [
      {
        "text": "\\(5x + 10\\)",
        "correct": false,
        "feedback": "Chose \\(5x + 10\\). It replaces \\(x\\) correctly but leaves out the \\(−5\\) of \\(f\\).",
        "misconceptionId": "G9-INCOMPLETE:d14-A"
      },
      {
        "text": "\\(5x + 5\\)",
        "correct": true,
        "feedback": "Correct. Replace \\(x\\) by \\((x + 2)\\): \\(5(x + 2) − 5 = 5x + 5\\)."
      },
      {
        "text": "\\(10x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(10x − 5\\). It works out \\(f(2x)\\), multiplying \\(x\\) by \\(2\\); \\(f(x + 2)\\) puts \\(x + 2\\) in place of \\(x\\), so it is \\(5(x + 2) − 5\\).",
        "misconceptionId": "G9-ARITH:d14-C"
      },
      {
        "text": "\\(5x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(5x − 3\\). It adds \\(2\\) to \\(f(x)\\) instead of putting \\(x + 2\\) in place of \\(x\\).",
        "misconceptionId": "G9-WRONGOP:d14-D"
      }
    ],
    "backward": "Expanding brackets, from Chapter 2 (Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d14-A",
        "description": "Chose \\(5x + 10\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It replaces \\(x\\) correctly but leaves out the \\(−5\\) of \\(f\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-ARITH:d14-C",
        "description": "Chose \\(10x − 5\\)",
        "rootCause": "Computation Error — It works out \\(f(2x)\\), multiplying \\(x\\) by \\(2\\); \\(f(x + 2)\\) puts \\(x + 2\\) in place of \\(x\\), so it is \\(5(x + 2) − 5\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-WRONGOP:d14-D",
        "description": "Chose \\(5x − 3\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(2\\) to \\(f(x)\\) instead of putting \\(x + 2\\) in place of \\(x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Multiply matching terms of \\(2\\), \\(3\\), \\(4\\), … and \\(4\\), \\(6\\), \\(8\\), … to make a new sequence C. What is C's nth term?",
    "options": [
      {
        "text": "\\(2n^{2} + 2n + 2\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2} + 2n + 2\\). It keeps \\(n × 2\\) but loses \\(1 × 2n = 2n\\) from the middle term.",
        "misconceptionId": "G9-MIDDLE:d15-A"
      },
      {
        "text": "\\(3n + 3\\)",
        "correct": false,
        "feedback": "Chose \\(3n + 3\\). It adds the two nth terms; the question multiplies matching terms, which gives an \\(n^{2}\\) term.",
        "misconceptionId": "G9-WRONGOP:d15-B"
      },
      {
        "text": "\\(2n^{2} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2} + 2\\). It multiplies \\(n\\) by \\(2n\\) and \\(1\\) by \\(2\\) only; the two middle products, \\(2n\\) and \\(2n\\), are missing.",
        "misconceptionId": "G9-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(2n^{2} + 4n + 2\\)",
        "correct": true,
        "feedback": "Correct. \\((n + 1)(2n + 2) = 2n^{2} + 2n + 2n + 2 = 2n^{2} + 4n + 2\\)."
      }
    ],
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter quadratic functions are drawn as curves and their lowest or highest point is found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d15-A",
        "description": "Chose \\(2n^{2} + 2n + 2\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It keeps \\(n × 2\\) but loses \\(1 × 2n = 2n\\) from the middle term.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-WRONGOP:d15-B",
        "description": "Chose \\(3n + 3\\)",
        "rootCause": "Wrong Operation Substituted — It adds the two nth terms; the question multiplies matching terms, which gives an \\(n^{2}\\) term.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d15-C",
        "description": "Chose \\(2n^{2} + 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It multiplies \\(n\\) by \\(2n\\) and \\(1\\) by \\(2\\) only; the two middle products, \\(2n\\) and \\(2n\\), are missing.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "Given u(\\(n\\)) = an + \\(8\\) and u(\\(8\\)) = \\(120\\), find the number a.",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. \\(8a + 8 = 120\\), so \\(8a = 112\\) and \\(a = 112 ÷ 8 = 14\\)."
      },
      {
        "text": "\\(112\\)",
        "correct": false,
        "feedback": "Chose \\(112\\). It removes the constant to get \\(8a = 112\\) but stops there; divide by \\(8\\).",
        "misconceptionId": "G9-INCOMPLETE:d16-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It adds \\(8\\) instead of taking it away: \\(128 ÷ 8 = 16\\).",
        "misconceptionId": "G9-OPSWAP:d16-C"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). It divides \\(120\\) by \\(8\\) and ignores the \\(8\\); take away the constant first.",
        "misconceptionId": "G9-INCOMPLETE:d16-D"
      }
    ],
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the nth term an + b becomes the straight line \\(y\\) = ax + b, with gradient a.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d16-B",
        "description": "Chose \\(112\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It removes the constant to get \\(8a = 112\\) but stops there; divide by \\(8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OPSWAP:d16-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(8\\) instead of taking it away: \\(128 ÷ 8 = 16\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d16-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(120\\) by \\(8\\) and ignores the \\(8\\); take away the constant first.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "First \\(g(x) = x^{2} + 6\\) is applied, and then \\(f(x) = 5x + 5\\) is applied to its answer. Write fg(\\(x\\)) expanded and simplified.",
    "options": [
      {
        "text": "\\(5x^{2} + 30\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2} + 30\\). It puts g(\\(x\\)) into \\(f\\) but then forgets \\(f\\)'s own \\(5\\); every part of \\(f(x)\\) stays, with \\(x\\) replaced by g(\\(x\\)).",
        "misconceptionId": "G9-RATIO:d17-A"
      },
      {
        "text": "\\(5x^{2} + 11\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2} + 11\\). It puts g(\\(x\\)) into \\(f\\) without a bracket, so only the \\(x^{2}\\) term gets the × \\(5\\).",
        "misconceptionId": "G9-PARTIAL:d17-B"
      },
      {
        "text": "\\(5x^{2} + 35\\)",
        "correct": true,
        "feedback": "Correct. fg(\\(x\\)) = \\(f(x^{2} + 6) = 5(x^{2} + 6) + 5 = 5x^{2} + 35\\)."
      },
      {
        "text": "\\(25x^{2} + 50x + 31\\)",
        "correct": false,
        "feedback": "Chose \\(25x^{2} + 50x + 31\\). That is gf(\\(x\\)), the other order; in fg(\\(x\\)), g is used first.",
        "misconceptionId": "G9-OTHER:d17-D"
      }
    ],
    "backward": "Expanding brackets, from Chapter 2 (Ch2).",
    "forward": "In a later chapter quadratic functions are drawn as parabolas with a line of symmetry through the turning point.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d17-A",
        "description": "Chose \\(5x^{2} + 30\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It puts g(\\(x\\)) into \\(f\\) but then forgets \\(f\\)'s own \\(5\\); every part of \\(f(x)\\) stays, with \\(x\\) replaced by g(\\(x\\)).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-PARTIAL:d17-B",
        "description": "Chose \\(5x^{2} + 11\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It puts g(\\(x\\)) into \\(f\\) without a bracket, so only the \\(x^{2}\\) term gets the × \\(5\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-OTHER:d17-D",
        "description": "Chose \\(25x^{2} + 50x + 31\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is gf(\\(x\\)), the other order; in fg(\\(x\\)), g is used first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "How many terms are in the sequence \\(18\\), \\(24\\), \\(30\\), …, \\(372\\)?",
    "options": [
      {
        "text": "\\(59\\)",
        "correct": false,
        "feedback": "Chose \\(59\\). That counts the gaps: from \\(18\\) to \\(372\\) is \\(354\\), which is \\(59\\) steps of \\(6\\). The first term comes before the first gap, so add \\(1\\).",
        "misconceptionId": "G9-COUNT:d18-A"
      },
      {
        "text": "\\(60\\)",
        "correct": true,
        "feedback": "Correct. From \\(18\\) to \\(372\\) is \\(354\\), which is \\(59\\) steps of \\(6\\). Adding the first one gives \\(59 + 1 = 60\\)."
      },
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). It works with the largest number plus the smallest, in place of the largest minus the smallest, so the count comes out too big.",
        "misconceptionId": "G9-SIGN:d18-C"
      },
      {
        "text": "\\(62\\)",
        "correct": false,
        "feedback": "Chose \\(62\\). It divides \\(372\\) by \\(6\\), which counts from \\(0\\), not from \\(18\\); from \\(18\\) to \\(372\\) is \\(354\\), which is \\(59\\) steps of \\(6\\).",
        "misconceptionId": "G9-WRONGOP:d18-D"
      }
    ],
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d18-A",
        "description": "Chose \\(59\\)",
        "rootCause": "Counting Off-By-One — That counts the gaps: from \\(18\\) to \\(372\\) is \\(354\\), which is \\(59\\) steps of \\(6\\).",
        "remediation": "The first term comes before the first gap, so add \\(1\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d18-C",
        "description": "Chose \\(65\\)",
        "rootCause": "Sign Error (Negative Numbers) — It works with the largest number plus the smallest, in place of the largest minus the smallest, so the count comes out too big.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-WRONGOP:d18-D",
        "description": "Chose \\(62\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(372\\) by \\(6\\), which counts from \\(0\\), not from \\(18\\); from \\(18\\) to \\(372\\) is \\(354\\), which is \\(59\\) steps of \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "Steps \\(1\\) to \\(4\\) of a growing staircase use \\(12\\), \\(23\\), \\(38\\), \\(57\\) blocks. The second difference is constant. How many blocks are in step \\(6\\)?",
    "options": [
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). It adds the second difference, \\(4\\), to the terms; the second difference is added to the first differences.",
        "misconceptionId": "G9-WRONGOP:d19-A"
      },
      {
        "text": "\\(171\\)",
        "correct": false,
        "feedback": "Chose \\(171\\). It treats the differences as geometric, each one twice the one before; they go up by \\(4\\) each time.",
        "misconceptionId": "G9-GRAPHSOLVE:d19-B"
      },
      {
        "text": "\\(79\\)",
        "correct": false,
        "feedback": "Chose \\(79\\). It repeats the first difference, \\(11\\); the differences grow by \\(4\\) each time.",
        "misconceptionId": "G9-OTHER:d19-C"
      },
      {
        "text": "\\(107\\)",
        "correct": true,
        "feedback": "Correct. The first differences are \\(11\\), \\(15\\), \\(19\\), going up by \\(4\\) each time, so the next differences are \\(23\\), \\(27\\) and the terms are \\(80\\), \\(107\\)."
      }
    ],
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter quadratic functions are drawn as parabolas with a line of symmetry through the turning point.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d19-A",
        "description": "Chose \\(65\\)",
        "rootCause": "Wrong Operation Substituted — It adds the second difference, \\(4\\), to the terms; the second difference is added to the first differences.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRAPHSOLVE:d19-B",
        "description": "Chose \\(171\\)",
        "rootCause": "Missing Solution When Reading a Graph — It treats the differences as geometric, each one twice the one before; they go up by \\(4\\) each time.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-OTHER:d19-C",
        "description": "Chose \\(79\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It repeats the first difference, \\(11\\); the differences grow by \\(4\\) each time.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "A plant has \\(2\\), \\(4\\), \\(6\\) and \\(10\\) shoots in months \\(1\\) to \\(4\\). Each month its number of shoots is the sum of the two months before. How many shoots will it have in month \\(7\\)?",
    "options": [
      {
        "text": "\\(42\\)",
        "correct": true,
        "feedback": "Correct. 5th = \\(6 + 10 = 16\\), 6th = \\(10 + 16 = 26\\), 7th = \\(16 + 26 = 42\\)."
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). It keeps adding the last difference, \\(4\\), as if the sequence were linear; here each new term is the sum of the two before.",
        "misconceptionId": "G9-OTHER:d20-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It adds the first term, \\(2\\), each time; the number added changes, because it is always the term before the last.",
        "misconceptionId": "G9-WRONGOP:d20-C"
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). It treats each term as twice the one before, going \\(10\\), \\(20\\), \\(40\\), \\(80\\); each term is the sum of the two before, which is less than double.",
        "misconceptionId": "G9-PARTIAL:d20-D"
      }
    ],
    "backward": "Continuing a sequence from its term-to-term rule, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d20-B",
        "description": "Chose \\(22\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It keeps adding the last difference, \\(4\\), as if the sequence were linear; here each new term is the sum of the two before.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d20-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Wrong Operation Substituted — It adds the first term, \\(2\\), each time; the number added changes, because it is always the term before the last.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-PARTIAL:d20-D",
        "description": "Chose \\(80\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It treats each term as twice the one before, going \\(10\\), \\(20\\), \\(40\\), \\(80\\); each term is the sum of the two before, which is less than double.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Comparing the sequences \\(n^{2}\\) and \\(5n + 56\\) term by term, what is the smallest \\(n\\) for which \\(n^{2}\\) is greater?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It compares \\(n^{2}\\) with \\(5n\\) only and leaves out the + \\(56\\), so it finds where \\(n\\) passes \\(5\\).",
        "misconceptionId": "G9-COMPARE:d21-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It compares \\(n^{2}\\) with \\(56\\) only and leaves out the \\(5n\\).",
        "misconceptionId": "G9-COMPARE:d21-B"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. Compare term by term: at \\(n = 10\\), \\(100\\) is not more than \\(106\\); at \\(n = 11\\), \\(121\\) is more than \\(111\\). So \\(n = 11\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). That is the last \\(n\\) where \\(5n + 56\\) is still ahead (\\(106\\) against \\(n^{2} = 100\\)): it gives the value before \\(n^{2}\\) passes, instead of the first \\(n\\) where \\(n^{2}\\) is bigger.",
        "misconceptionId": "G9-COMPARE:d21-D"
      }
    ],
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter the point where two sequences or functions are equal is found where their graphs cross.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d21-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Values Not Actually Compared — It compares \\(n^{2}\\) with \\(5n\\) only and leaves out the + \\(56\\), so it finds where \\(n\\) passes \\(5\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-COMPARE:d21-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Values Not Actually Compared — It compares \\(n^{2}\\) with \\(56\\) only and leaves out the \\(5n\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-COMPARE:d21-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Values Not Actually Compared — That is the last \\(n\\) where \\(5n + 56\\) is still ahead (\\(106\\) against \\(n^{2} = 100\\)): it gives the value before \\(n^{2}\\) passes, instead of the first \\(n\\) where \\(n^{2}\\) is bigger.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "An input \\(x\\) goes through the steps of function g, \"× \\(2\\), then − \\(2\\)\", and then the steps of function \\(f\\), \"× \\(3\\), then + \\(2\\)\". The final output is \\(−16\\). What was the input?",
    "options": [
      {
        "text": "\\(−2\\)",
        "correct": true,
        "feedback": "Correct. Undo \\(f\\) first: \\(f\\)(g(\\(x\\))) = \\(−16\\) gives \\(g(x) = −6\\). Then undo g: \\(2x − 2 = −6\\) gives \\(x = −2\\)."
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). It undoes only \\(f\\), which gives g(\\(x\\)), not \\(x\\).",
        "misconceptionId": "G9-REVERSE:d22-B"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). It solves the other order, gf(\\(x\\)) = \\(−16\\).",
        "misconceptionId": "G9-OTHER:d22-C"
      },
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\). It undoes g only and never undoes \\(f\\).",
        "misconceptionId": "G9-REARRANGE:d22-D"
      }
    ],
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REVERSE:d22-B",
        "description": "Chose \\(−6\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It undoes only \\(f\\), which gives g(\\(x\\)), not \\(x\\).",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      },
      {
        "misconceptionId": "G9-OTHER:d22-C",
        "description": "Chose \\(−3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It solves the other order, gf(\\(x\\)) = \\(−16\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-REARRANGE:d22-D",
        "description": "Chose \\(−7\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes g only and never undoes \\(f\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "The linear sequence \\(21\\), \\(24\\), \\(27\\), \\(30\\), … continues in the same way. By how much does the 27th term exceed the 16th term?",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). It counts \\(12\\) terms from the 16th to the 27th, but there are \\(11\\) steps between them.",
        "misconceptionId": "G9-OTHER:d23-A"
      },
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). It takes \\(18\\) (the number in the nth term \\(3n + 18\\)) off only one of the terms; the constant is in both, so it cancels and only \\(3 × (27 − 16)\\) is left.",
        "misconceptionId": "G9-CANCEL:d23-B"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). That is \\(27 − 16\\), the change in position; each step adds \\(3\\), so multiply by \\(3\\).",
        "misconceptionId": "G9-WRONGOP:d23-C"
      },
      {
        "text": "\\(33\\)",
        "correct": true,
        "feedback": "Correct. The nth term is \\(3n + 18\\). The constant \\(18\\) is in both terms and cancels: the difference is \\(3 × (27 − 16) = 3 × 11 = 33\\)."
      }
    ],
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d23-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It counts \\(12\\) terms from the 16th to the 27th, but there are \\(11\\) steps between them.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-CANCEL:d23-B",
        "description": "Chose \\(51\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — It takes \\(18\\) (the number in the nth term \\(3n + 18\\)) off only one of the terms; the constant is in both, so it cancels and only \\(3 × (27 − 16)\\) is left.",
        "remediation": "Factorise top and bottom fully, then cancel only whole factors that appear on both."
      },
      {
        "misconceptionId": "G9-WRONGOP:d23-C",
        "description": "Chose \\(11\\)",
        "rootCause": "Wrong Operation Substituted — That is \\(27 − 16\\), the change in position; each step adds \\(3\\), so multiply by \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "Find \\(x\\) when \\(f(x) = g(x)\\), given \\(f(x) = 8x − 10\\) and \\(g(x) = 7x − 13\\).",
    "options": [
      {
        "text": "\\(−23\\)",
        "correct": false,
        "feedback": "Chose \\(−23\\). It moves the \\(−10\\) across with the wrong sign, getting \\(x = −23\\).",
        "misconceptionId": "G9-SIGN:d24-A"
      },
      {
        "text": "\\(−34\\)",
        "correct": false,
        "feedback": "Chose \\(−34\\). That is the value both expressions give when \\(x = −3\\); the question asks for \\(x\\).",
        "misconceptionId": "G9-WRONGQ:d24-B"
      },
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. \\(8x − 10 = 7x − 13\\), so \\(x = −3\\). Check: both give \\(−34\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It subtracts the wrong way round in one step, so the sign of \\(x\\) is flipped; check: \\(x = 3\\) gives \\(14\\) from the first expression but \\(8\\) from the second.",
        "misconceptionId": "G9-ROUND:d24-D"
      }
    ],
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the point where two sequences or functions are equal is found where their graphs cross.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d24-A",
        "description": "Chose \\(−23\\)",
        "rootCause": "Sign Error (Negative Numbers) — It moves the \\(−10\\) across with the wrong sign, getting \\(x = −23\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-WRONGQ:d24-B",
        "description": "Chose \\(−34\\)",
        "rootCause": "Wrong Value Reported — That is the value both expressions give when \\(x = −3\\); the question asks for \\(x\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-ROUND:d24-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Rounding or Significant Figures Error — It subtracts the wrong way round in one step, so the sign of \\(x\\) is flipped; check: \\(x = 3\\) gives \\(14\\) from the first expression but \\(8\\) from the second.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "Only two entries of a linear sequence are known: \\(n = 5\\) gives \\(42\\) and \\(n = 8\\) gives \\(66\\). Find an expression for the nth term.",
    "options": [
      {
        "text": "\\(8n + 42\\)",
        "correct": false,
        "feedback": "Chose \\(8n + 42\\). It adds the 5th term, \\(42\\), to \\(8n\\) without adjusting; when \\(n = 5\\) this gives \\(82\\), not \\(42\\).",
        "misconceptionId": "G9-INCOMPLETE:r1-A"
      },
      {
        "text": "\\(6n + 12\\)",
        "correct": false,
        "feedback": "Chose \\(6n + 12\\). It divides \\(24\\) by \\(4\\), the number of terms from the 5th to the 8th; the change happens over \\(3\\) steps.",
        "misconceptionId": "G9-DEGREE:r1-B"
      },
      {
        "text": "\\(10n\\)",
        "correct": false,
        "feedback": "Chose \\(10n\\). It finds the first term, \\(10\\), and multiplies \\(n\\) by it; that is right at \\(n = 1\\) but the terms go up by \\(8\\), not \\(10\\).",
        "misconceptionId": "G9-WRONGOP:r1-C"
      },
      {
        "text": "\\(8n + 2\\)",
        "correct": true,
        "feedback": "Correct. From term \\(5\\) to term \\(8\\) is \\(3\\) steps and the value changes by \\(24\\), so the difference is \\(8\\). The nth term is \\(8n + c\\), and term \\(5\\) gives \\(8 × 5 + c = 42\\), so \\(c = 2\\): the nth term is \\(8n + 2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the nth term from two terms that are not next to each other.",
    "forward": "In a later chapter the nth term an + b becomes the straight line \\(y\\) = ax + b, with gradient a.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r1-A",
        "description": "Chose \\(8n + 42\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It adds the 5th term, \\(42\\), to \\(8n\\) without adjusting; when \\(n = 5\\) this gives \\(82\\), not \\(42\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-DEGREE:r1-B",
        "description": "Chose \\(6n + 12\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It divides \\(24\\) by \\(4\\), the number of terms from the 5th to the 8th; the change happens over \\(3\\) steps.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-WRONGOP:r1-C",
        "description": "Chose \\(10n\\)",
        "rootCause": "Wrong Operation Substituted — It finds the first term, \\(10\\), and multiplies \\(n\\) by it; that is right at \\(n = 1\\) but the terms go up by \\(8\\), not \\(10\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "The quadratic sequence \\(11\\), \\(23\\), \\(41\\), \\(65\\), … continues in the same way. What is its 7th term?",
    "options": [
      {
        "text": "\\(83\\)",
        "correct": false,
        "feedback": "Chose \\(83\\). It adds the second difference, \\(6\\), to the terms; the second difference is added to the first differences.",
        "misconceptionId": "G9-WRONGOP:r2-A"
      },
      {
        "text": "\\(401\\)",
        "correct": false,
        "feedback": "Chose \\(401\\). It treats the differences as geometric, each one twice the one before; they go up by \\(6\\) each time.",
        "misconceptionId": "G9-GRAPHSOLVE:r2-B"
      },
      {
        "text": "\\(137\\)",
        "correct": false,
        "feedback": "Chose \\(137\\). It keeps adding the last difference, \\(24\\); the differences go up by \\(6\\) each time.",
        "misconceptionId": "G9-OTHER:r2-C"
      },
      {
        "text": "\\(173\\)",
        "correct": true,
        "feedback": "Correct. The first differences are \\(12\\), \\(18\\), \\(24\\), going up by \\(6\\) each time, so the next differences are \\(30\\), \\(36\\), \\(42\\) and the terms are \\(95\\), \\(131\\), \\(173\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for continuing a quadratic sequence with its difference table.",
    "forward": "In a later chapter quadratic functions are drawn as parabolas with a line of symmetry through the turning point.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r2-A",
        "description": "Chose \\(83\\)",
        "rootCause": "Wrong Operation Substituted — It adds the second difference, \\(6\\), to the terms; the second difference is added to the first differences.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRAPHSOLVE:r2-B",
        "description": "Chose \\(401\\)",
        "rootCause": "Missing Solution When Reading a Graph — It treats the differences as geometric, each one twice the one before; they go up by \\(6\\) each time.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-OTHER:r2-C",
        "description": "Chose \\(137\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It keeps adding the last difference, \\(24\\); the differences go up by \\(6\\) each time.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "Every term of a sequence equals the two previous terms added together. If the 5th term is \\(36\\) and the 6th is \\(58\\), find the 4th term.",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). It steps back by the difference \\(22\\), as if the sequence were linear; here the 6th term is the 4th plus the 5th.",
        "misconceptionId": "G9-OTHER:r3-A"
      },
      {
        "text": "\\(22\\)",
        "correct": true,
        "feedback": "Correct. The 6th term is the 4th plus the 5th, so the 4th is \\(58 − 36 = 22\\)."
      },
      {
        "text": "\\(−22\\)",
        "correct": false,
        "feedback": "Chose \\(−22\\). It works out 5th − 6th, subtracting the wrong way round; the 4th term is 6th − 5th.",
        "misconceptionId": "G9-ROUND:r3-C"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). It halves the 5th term, as if each term were double the one before; the 4th term is the 6th minus the 5th.",
        "misconceptionId": "G9-PARTIAL:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for continuing a sequence in which each term is the sum of the two before.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r3-A",
        "description": "Chose \\(14\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It steps back by the difference \\(22\\), as if the sequence were linear; here the 6th term is the 4th plus the 5th.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-ROUND:r3-C",
        "description": "Chose \\(−22\\)",
        "rootCause": "Rounding or Significant Figures Error — It works out 5th − 6th, subtracting the wrong way round; the 4th term is 6th − 5th.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-PARTIAL:r3-D",
        "description": "Chose \\(18\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It halves the 5th term, as if each term were double the one before; the 4th term is the 6th minus the 5th.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "In month \\(n\\) one club has \\(8n + 50\\) members and another has \\(n^{2}\\). In which month does the second club first have more?",
    "options": [
      {
        "text": "\\(154\\)",
        "correct": false,
        "feedback": "Chose \\(154\\). That is the value of \\(8n + 50\\) at the crossing, not the value of \\(n\\).",
        "misconceptionId": "G9-WRONGQ:r4-A"
      },
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. Compare term by term: at \\(n = 12\\), \\(144\\) is not more than \\(146\\); at \\(n = 13\\), \\(169\\) is more than \\(154\\). So \\(n = 13\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). That is the last \\(n\\) where \\(8n + 50\\) is still ahead (\\(146\\) against \\(n^{2} = 144\\)): it gives the value before \\(n^{2}\\) passes, instead of the first \\(n\\) where \\(n^{2}\\) is bigger.",
        "misconceptionId": "G9-COMPARE:r4-C"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). It compares \\(n^{2}\\) with \\(8n\\) only and leaves out the + \\(50\\), so it finds where \\(n\\) passes \\(8\\).",
        "misconceptionId": "G9-COMPARE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where \\(n^{2}\\) first passes a linear sequence.",
    "forward": "In a later chapter the point where two sequences or functions are equal is found where their graphs cross.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r4-A",
        "description": "Chose \\(154\\)",
        "rootCause": "Wrong Value Reported — That is the value of \\(8n + 50\\) at the crossing, not the value of \\(n\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-COMPARE:r4-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Values Not Actually Compared — That is the last \\(n\\) where \\(8n + 50\\) is still ahead (\\(146\\) against \\(n^{2} = 144\\)): it gives the value before \\(n^{2}\\) passes, instead of the first \\(n\\) where \\(n^{2}\\) is bigger.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-COMPARE:r4-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Values Not Actually Compared — It compares \\(n^{2}\\) with \\(8n\\) only and leaves out the + \\(50\\), so it finds where \\(n\\) passes \\(8\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "A number \\(x\\) is put into g, and the result is put into \\(f\\). With \\(f(x) = 4x + 7\\) and \\(g(x) = 2x − 5\\), the final answer is \\(−13\\). What is \\(x\\)?",
    "options": [
      {
        "text": "\\(0\\)",
        "correct": true,
        "feedback": "Correct. Undo \\(f\\) first: \\(f\\)(g(\\(x\\))) = \\(−13\\) gives \\(g(x) = −5\\). Then undo g: \\(2x − 5 = −5\\) gives \\(x = 0\\)."
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). It undoes only \\(f\\), which gives g(\\(x\\)), not \\(x\\).",
        "misconceptionId": "G9-REVERSE:r5-B"
      },
      {
        "text": "\\(−117\\)",
        "correct": false,
        "feedback": "Chose \\(−117\\). It puts \\(−13\\) in as the input instead of solving for the input.",
        "misconceptionId": "G9-WRONGOP:r5-C"
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). It undoes g only and never undoes \\(f\\).",
        "misconceptionId": "G9-REARRANGE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving fg(\\(x\\)) = \\(k\\) for two linear functions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REVERSE:r5-B",
        "description": "Chose \\(−5\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It undoes only \\(f\\), which gives g(\\(x\\)), not \\(x\\).",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      },
      {
        "misconceptionId": "G9-WRONGOP:r5-C",
        "description": "Chose \\(−117\\)",
        "rootCause": "Wrong Operation Substituted — It puts \\(−13\\) in as the input instead of solving for the input.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-REARRANGE:r5-D",
        "description": "Chose \\(−4\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes g only and never undoes \\(f\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "For the nth term \\(4n + 10\\), work out term \\(38\\) minus term \\(26\\).",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). That is \\(38 − 26\\), the change in position; each step adds \\(4\\), so multiply by \\(4\\).",
        "misconceptionId": "G9-WRONGOP:r6-A"
      },
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). It counts \\(13\\) terms from the 26th to the 38th, but there are \\(12\\) steps between them.",
        "misconceptionId": "G9-OTHER:r6-B"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. The constant \\(10\\) is in both terms and cancels: the difference is \\(4 × (38 − 26) = 4 × 12 = 48\\)."
      },
      {
        "text": "\\(162\\)",
        "correct": false,
        "feedback": "Chose \\(162\\). That is the 38th term itself; the question asks how much bigger it is than the 26th.",
        "misconceptionId": "G9-WRONGQ:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two terms of a linear sequence through its nth term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r6-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — That is \\(38 − 26\\), the change in position; each step adds \\(4\\), so multiply by \\(4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:r6-B",
        "description": "Chose \\(52\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It counts \\(13\\) terms from the 26th to the 38th, but there are \\(12\\) steps between them.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGQ:r6-D",
        "description": "Chose \\(162\\)",
        "rootCause": "Wrong Value Reported — That is the 38th term itself; the question asks how much bigger it is than the 26th.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Sequence A has nth term \\(n + 4\\) and sequence B has nth term \\(2n + 7\\). Sequence C multiplies matching terms, \\(A × B\\). What is the nth term of C?",
    "options": [
      {
        "text": "\\(2n^{2} − n − 28\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2} − n − 28\\). It uses \\(n − 4\\) for A; A's nth term is \\(n + 4\\).",
        "misconceptionId": "G9-OTHER:r7-A"
      },
      {
        "text": "\\(2n^{2} + 7n + 28\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2} + 7n + 28\\). It keeps \\(n × 7\\) but loses \\(4 × 2n = 8n\\) from the middle term.",
        "misconceptionId": "G9-MIDDLE:r7-B"
      },
      {
        "text": "\\(3n + 11\\)",
        "correct": false,
        "feedback": "Chose \\(3n + 11\\). It adds the two nth terms; the question multiplies matching terms, which gives an \\(n^{2}\\) term.",
        "misconceptionId": "G9-WRONGOP:r7-C"
      },
      {
        "text": "\\(2n^{2} + 15n + 28\\)",
        "correct": true,
        "feedback": "Correct. \\((n + 4)(2n + 7) = 2n^{2} + 7n + 8n + 28 = 2n^{2} + 15n + 28\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying two linear sequences term by term.",
    "forward": "In a later chapter quadratic functions are drawn as curves and their lowest or highest point is found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r7-A",
        "description": "Chose \\(2n^{2} − n − 28\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses \\(n − 4\\) for A; A's nth term is \\(n + 4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-MIDDLE:r7-B",
        "description": "Chose \\(2n^{2} + 7n + 28\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It keeps \\(n × 7\\) but loses \\(4 × 2n = 8n\\) from the middle term.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-WRONGOP:r7-C",
        "description": "Chose \\(3n + 11\\)",
        "rootCause": "Wrong Operation Substituted — It adds the two nth terms; the question multiplies matching terms, which gives an \\(n^{2}\\) term.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "Dots are arranged in rectangles. Rectangle \\(1\\) has \\(3\\) dots, rectangle \\(2\\) has \\(8\\), rectangle \\(3\\) has \\(15\\) and rectangle \\(4\\) has \\(24\\). Which expression gives the number of dots in rectangle \\(n\\)?",
    "options": [
      {
        "text": "\\(n^{2} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(n^{2} + 2\\). It ignores the \\(n\\) term: after taking \\(n^{2}\\) away, the rest is \\(2\\), \\(4\\), \\(6\\), \\(8\\), which goes up by \\(2\\).",
        "misconceptionId": "G9-INCOMPLETE:r8-A"
      },
      {
        "text": "\\(n^{2} + 2n + 3\\)",
        "correct": false,
        "feedback": "Chose \\(n^{2} + 2n + 3\\). It takes the first term, \\(3\\), as the number at the end; when \\(n = 1\\) this gives \\(6\\), not \\(3\\).",
        "misconceptionId": "G9-OTHER:r8-B"
      },
      {
        "text": "\\(n^{2} + 2n\\)",
        "correct": true,
        "feedback": "Correct. The second differences are all \\(2\\), so the nth term starts \\(n^{2}\\). Taking \\(n^{2}\\) away from each term leaves \\(2\\), \\(4\\), \\(6\\), \\(8\\), which is \\(2n\\). The nth term is \\(n^{2} + 2n\\)."
      },
      {
        "text": "\\(2n^{2} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2} + 1\\). It takes the second difference, \\(2\\), as the number in front of \\(n^{2}\\); that number is half the second difference, \\(1\\).",
        "misconceptionId": "G9-OTHER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the nth term of a quadratic sequence with one extra term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r8-A",
        "description": "Chose \\(n^{2} + 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It ignores the \\(n\\) term: after taking \\(n^{2}\\) away, the rest is \\(2\\), \\(4\\), \\(6\\), \\(8\\), which goes up by \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:r8-B",
        "description": "Chose \\(n^{2} + 2n + 3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes the first term, \\(3\\), as the number at the end; when \\(n = 1\\) this gives \\(6\\), not \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r8-D",
        "description": "Chose \\(2n^{2} + 1\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes the second difference, \\(2\\), as the number in front of \\(n^{2}\\); that number is half the second difference, \\(1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "Lockers in a corridor are numbered \\(35\\), \\(42\\), \\(49\\), …, \\(329\\), every number in the pattern being used once. How many lockers are there?",
    "options": [
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). It adds \\(1\\) for each end. But from \\(35\\) to \\(329\\) is \\(294\\), which is \\(42\\) steps of \\(7\\), and those steps already reach the last one from the first, so only the first is added: \\(42 + 1\\).",
        "misconceptionId": "G9-WRONGOP:r9-A"
      },
      {
        "text": "\\(43\\)",
        "correct": true,
        "feedback": "Correct. From \\(35\\) to \\(329\\) is \\(294\\), which is \\(42\\) steps of \\(7\\). Adding the first one gives \\(42 + 1 = 43\\)."
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). It leaves out both the first and the last; from \\(35\\) to \\(329\\) is \\(294\\), which is \\(42\\) steps of \\(7\\), and both ends are counted, so the count is one more than the number of gaps.",
        "misconceptionId": "G9-COUNT:r9-C"
      },
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). It works with the largest number plus the smallest, in place of the largest minus the smallest, so the count comes out too big.",
        "misconceptionId": "G9-SIGN:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting how many terms a finite sequence has.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r9-A",
        "description": "Chose \\(44\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(1\\) for each end.",
        "remediation": "But from \\(35\\) to \\(329\\) is \\(294\\), which is \\(42\\) steps of \\(7\\), and those steps already reach the last one from the first, so only the first is added: \\(42 + 1\\)."
      },
      {
        "misconceptionId": "G9-COUNT:r9-C",
        "description": "Chose \\(41\\)",
        "rootCause": "Counting Off-By-One — It leaves out both the first and the last; from \\(35\\) to \\(329\\) is \\(294\\), which is \\(42\\) steps of \\(7\\), and both ends are counted, so the count is one more than the number of gaps.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-SIGN:r9-D",
        "description": "Chose \\(52\\)",
        "rootCause": "Sign Error (Negative Numbers) — It works with the largest number plus the smallest, in place of the largest minus the smallest, so the count comes out too big.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "Plan A costs ₹\\((5x + 8)\\) for \\(x\\) months and plan B costs ₹\\((x + 20)\\) for \\(x\\) months. After how many months do the plans cost the same?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It moves the \\(8\\) across with the wrong sign, getting \\(4x = 28\\).",
        "misconceptionId": "G9-REARRANGE:r10-A"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(5x + 8 = x + 20\\), so \\(4x = 12\\) and \\(x = 3\\). Check: both give \\(23\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It puts \\(5x\\) and \\(x\\) together as \\(6x\\); to collect \\(x\\) on one side, take \\(x\\) from both sides, leaving \\(4x\\).",
        "misconceptionId": "G9-REARRANGE:r10-C"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). That is the value both expressions give when \\(x = 3\\); the question asks for \\(x\\).",
        "misconceptionId": "G9-WRONGQ:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where two linear functions give the same output.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:r10-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the \\(8\\) across with the wrong sign, getting \\(4x = 28\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-REARRANGE:r10-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It puts \\(5x\\) and \\(x\\) together as \\(6x\\); to collect \\(x\\) on one side, take \\(x\\) from both sides, leaving \\(4x\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-WRONGQ:r10-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Wrong Value Reported — That is the value both expressions give when \\(x = 3\\); the question asks for \\(x\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "\\(f(x) = 2x + 5\\) and \\(g(x) = x^{2} − 6\\). Find fg(\\(x\\)) in its simplest form.",
    "options": [
      {
        "text": "\\(4x^{2} + 20x + 19\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{2} + 20x + 19\\). That is gf(\\(x\\)), the other order; in fg(\\(x\\)), g is used first.",
        "misconceptionId": "G9-OTHER:r11-A"
      },
      {
        "text": "\\(2x^{3} + 5x^{2} − 12x − 30\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{3} + 5x^{2} − 12x − 30\\). It multiplies \\(f(x)\\) by g(\\(x\\)); fg(\\(x\\)) means \\(f\\) of g(\\(x\\)), not a product.",
        "misconceptionId": "G9-WRONGOP:r11-B"
      },
      {
        "text": "\\(2x^{2} − 12\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{2} − 12\\). It puts g(\\(x\\)) into \\(f\\) but then forgets \\(f\\)'s own \\(5\\); every part of \\(f(x)\\) stays, with \\(x\\) replaced by g(\\(x\\)).",
        "misconceptionId": "G9-RATIO:r11-C"
      },
      {
        "text": "\\(2x^{2} − 7\\)",
        "correct": true,
        "feedback": "Correct. fg(\\(x\\)) = \\(f(x^{2} − 6) = 2(x^{2} − 6) + 5 = 2x^{2} − 7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a composite of a linear and a quadratic function.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r11-A",
        "description": "Chose \\(4x^{2} + 20x + 19\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is gf(\\(x\\)), the other order; in fg(\\(x\\)), g is used first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-B",
        "description": "Chose \\(2x^{3} + 5x^{2} − 12x − 30\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(f(x)\\) by g(\\(x\\)); fg(\\(x\\)) means \\(f\\) of g(\\(x\\)), not a product.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATIO:r11-C",
        "description": "Chose \\(2x^{2} − 12\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It puts g(\\(x\\)) into \\(f\\) but then forgets \\(f\\)'s own \\(5\\); every part of \\(f(x)\\) stays, with \\(x\\) replaced by g(\\(x\\)).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "The rule \\(x\\) → \\(3x − 6\\) gives an output of \\(21\\). What was the input?",
    "options": [
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). It works out the output for input \\(21\\), putting \\(21\\) in as the input instead of the output.",
        "misconceptionId": "G9-WRONGOP:r12-A"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Dividing \\(21\\) by \\(3\\) first gives \\(7\\), and then adding \\(6\\) gives \\(13\\); undo the last step, the − \\(6\\), first.",
        "misconceptionId": "G9-REARRANGE:r12-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Taking away \\(6\\) instead of adding it gives \\(15\\), and dividing that by \\(3\\) gives \\(5\\).",
        "misconceptionId": "G9-OPSWAP:r12-C"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(3x − 6 = 21\\), so \\(3x = 27\\) and \\(x = 9\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the input of a linear function from its output.",
    "forward": "In a later chapter equations such as \\(f(x) = k\\) are solved by reading where a graph meets a horizontal line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r12-A",
        "description": "Chose \\(57\\)",
        "rootCause": "Wrong Operation Substituted — It works out the output for input \\(21\\), putting \\(21\\) in as the input instead of the output.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-REARRANGE:r12-B",
        "description": "Chose \\(13\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Dividing \\(21\\) by \\(3\\) first gives \\(7\\), and then adding \\(6\\) gives \\(13\\); undo the last step, the − \\(6\\), first.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-OPSWAP:r12-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Wrong Operation Substituted — Taking away \\(6\\) instead of adding it gives \\(15\\), and dividing that by \\(3\\) gives \\(5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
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
  title: "Sequences and Functions — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Term-to-term rules, the nth term of linear, quadratic, cubic and exponential sequences, function notation, domain and range, and inverse and composite functions — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, find the nth term and then solve an equation with it, or undo a function's steps in the right order. Write each step on paper before you choose. Most wrong options come from a common slip, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
