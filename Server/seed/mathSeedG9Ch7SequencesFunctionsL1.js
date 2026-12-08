// Sequences and Functions — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-sequences-functions-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch7SequencesFunctionsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-7-sequences-functions";
const CHAPTER_NAME = "Sequences and Functions";
const LEVEL = 1;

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
    "question": "In a sequence, each term is the sum of the two terms before it. The 5th term is \\(8\\) and the 6th term is \\(13\\). What is the 4th term?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It steps back by the difference \\(5\\), as if the sequence were linear; here the 6th term is the 4th plus the 5th.",
        "misconceptionId": "G9-OTHER:w1-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It halves the 5th term, as if each term were double the one before; the 4th term is the 6th minus the 5th.",
        "misconceptionId": "G9-PARTIAL:w1-B"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. The 6th term is the 4th plus the 5th, so the 4th is \\(13 − 8 = 5\\)."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). It adds \\(8\\) and \\(13\\), which gives the 7th term; going back one term means subtracting: 6th − 5th.",
        "misconceptionId": "G9-WRONGOP:w1-D"
      }
    ],
    "retryHint": "Each new term is the sum of the two terms just before it; going back, subtract instead.",
    "backward": "Continuing a sequence from its term-to-term rule, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w1-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It steps back by the difference \\(5\\), as if the sequence were linear; here the 6th term is the 4th plus the 5th.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-PARTIAL:w1-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It halves the 5th term, as if each term were double the one before; the 4th term is the 6th minus the 5th.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-WRONGOP:w1-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(8\\) and \\(13\\), which gives the 7th term; going back one term means subtracting: 6th − 5th.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "The rule \\(x\\) → \\(5x + 10\\) is applied to the input \\(−7\\). What is the output?",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Adding \\(10\\) to \\(−7\\) first gives \\(3\\), and multiplying that by \\(5\\) gives \\(15\\); the multiplication comes first.",
        "misconceptionId": "G9-WRONGOP:w2-A"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). It uses \\(7\\) instead of \\(−7\\), losing the minus sign of the input.",
        "misconceptionId": "G9-SIGN:w2-B"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It adds \\(5\\) and \\(−7\\) instead of multiplying them, then adds \\(10\\).",
        "misconceptionId": "G9-OPSWAP:w2-C"
      },
      {
        "text": "\\(−25\\)",
        "correct": true,
        "feedback": "Correct. Replace \\(x\\) by \\(−7\\): \\(5 × (−7) = −35\\), and \\(−35 + 10 = −25\\)."
      }
    ],
    "retryHint": "Replace \\(x\\) by the number, keeping its sign, then multiply before adding.",
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter a linear function is drawn as a straight line, and its range is read from the graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w2-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(10\\) to \\(−7\\) first gives \\(3\\), and multiplying that by \\(5\\) gives \\(15\\); the multiplication comes first.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:w2-B",
        "description": "Chose \\(45\\)",
        "rootCause": "Sign Error (Negative Numbers) — It uses \\(7\\) instead of \\(−7\\), losing the minus sign of the input.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OPSWAP:w2-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(5\\) and \\(−7\\) instead of multiplying them, then adds \\(10\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "A sequence has nth term \\(5n + 14\\). How much bigger is the 25th term than the 20th term?",
    "options": [
      {
        "text": "\\(139\\)",
        "correct": false,
        "feedback": "Chose \\(139\\). That is the 25th term itself; the question asks how much bigger it is than the 20th.",
        "misconceptionId": "G9-WRONGQ:w3-A"
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). It takes \\(14\\) off only one of the terms; the constant is in both, so it cancels and only \\(5 × (25 − 20)\\) is left.",
        "misconceptionId": "G9-CANCEL:w3-B"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It counts \\(6\\) terms from the 20th to the 25th, but there are \\(5\\) steps between them.",
        "misconceptionId": "G9-OTHER:w3-C"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. The constant \\(14\\) is in both terms and cancels: the difference is \\(5 × (25 − 20) = 5 × 5 = 25\\)."
      }
    ],
    "retryHint": "The constant is the same in both terms, so only the \\(n\\) part changes: difference × change in position.",
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w3-A",
        "description": "Chose \\(139\\)",
        "rootCause": "Wrong Value Reported — That is the 25th term itself; the question asks how much bigger it is than the 20th.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-CANCEL:w3-B",
        "description": "Chose \\(39\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — It takes \\(14\\) off only one of the terms; the constant is in both, so it cancels and only \\(5 × (25 − 20)\\) is left.",
        "remediation": "Factorise top and bottom fully, then cancel only whole factors that appear on both."
      },
      {
        "misconceptionId": "G9-OTHER:w3-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It counts \\(6\\) terms from the 20th to the 25th, but there are \\(5\\) steps between them.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "Find the inverse function of \\(f(x) = 7x − 2\\).",
    "options": [
      {
        "text": "\\(f\\)⁻¹\\((x) = \\frac{x}{7} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(f\\)⁻¹\\((x) = \\frac{x}{7} + 2\\). It undoes each step but keeps the original order of the steps; the inverse must undo the last step first.",
        "misconceptionId": "G9-PROPORTION:w4-A"
      },
      {
        "text": "\\(f\\)⁻¹\\((x) = \\frac{1}{(7x − 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(f\\)⁻¹\\((x) = \\frac{1}{(7x − 2)}\\). It reads \\(f\\)⁻¹ as \\(1 ÷ f(x)\\); the \\(−1\\) means \"the inverse function\", not a power.",
        "misconceptionId": "G9-INDEX:w4-B"
      },
      {
        "text": "\\(f\\)⁻¹\\((x) = \\frac{(x + 2)}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(f\\) multiplies by \\(7\\), then subtracts \\(2\\). The inverse undoes these in reverse order: add \\(2\\), then divide by \\(7\\). So \\(f\\)⁻¹\\((x) = \\frac{(x + 2)}{7}\\)."
      },
      {
        "text": "\\(f\\)⁻¹\\((x) = x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(f\\)⁻¹\\((x) = x + 2\\). It undoes only one of the two steps.",
        "misconceptionId": "G9-REVERSE:w4-D"
      }
    ],
    "retryHint": "List the steps of \\(f\\), then undo them in reverse order.",
    "backward": "Representing a function with a mapping or a machine, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter the graph of an inverse function is the reflection of the graph of \\(f\\) in the line \\(y = x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:w4-A",
        "description": "Chose \\(f\\)⁻¹\\((x) = \\frac{x}{7} + 2\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It undoes each step but keeps the original order of the steps; the inverse must undo the last step first.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-INDEX:w4-B",
        "description": "Chose \\(f\\)⁻¹\\((x) = \\frac{1}{(7x − 2)}\\)",
        "rootCause": "Exponent Rule Confused — It reads \\(f\\)⁻¹ as \\(1 ÷ f(x)\\); the \\(−1\\) means \"the inverse function\", not a power.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-REVERSE:w4-D",
        "description": "Chose \\(f\\)⁻¹\\((x) = x + 2\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It undoes only one of the two steps.",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "Find the 7th term of the sequence \\(3\\), \\(11\\), \\(21\\), \\(33\\), …, whose second differences are constant.",
    "options": [
      {
        "text": "\\(201\\)",
        "correct": false,
        "feedback": "Chose \\(201\\). It treats the differences as geometric, each one twice the one before; they go up by \\(2\\) each time.",
        "misconceptionId": "G9-GRAPHSOLVE:w5-A"
      },
      {
        "text": "\\(69\\)",
        "correct": false,
        "feedback": "Chose \\(69\\). It keeps adding the last difference, \\(12\\); the differences go up by \\(2\\) each time.",
        "misconceptionId": "G9-OTHER:w5-B"
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). It adds the second difference, \\(2\\), to the terms; the second difference is added to the first differences.",
        "misconceptionId": "G9-WRONGOP:w5-C"
      },
      {
        "text": "\\(81\\)",
        "correct": true,
        "feedback": "Correct. The first differences are \\(8\\), \\(10\\), \\(12\\), going up by \\(2\\) each time, so the next differences are \\(14\\), \\(16\\), \\(18\\) and the terms are \\(47\\), \\(63\\), \\(81\\)."
      }
    ],
    "retryHint": "Write the first differences, then the second differences, and extend the table one column at a time.",
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter quadratic functions are drawn as parabolas with a line of symmetry through the turning point.",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHSOLVE:w5-A",
        "description": "Chose \\(201\\)",
        "rootCause": "Missing Solution When Reading a Graph — It treats the differences as geometric, each one twice the one before; they go up by \\(2\\) each time.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-OTHER:w5-B",
        "description": "Chose \\(69\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It keeps adding the last difference, \\(12\\); the differences go up by \\(2\\) each time.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:w5-C",
        "description": "Chose \\(39\\)",
        "rootCause": "Wrong Operation Substituted — It adds the second difference, \\(2\\), to the terms; the second difference is added to the first differences.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "u(\\(n\\)) = \\(5n − 7\\), where \\(n = 1\\), \\(2\\), \\(3\\), …, gives the terms of a sequence. How do you get from one term to the next?",
    "options": [
      {
        "text": "add \\(5\\) to each term",
        "correct": true,
        "feedback": "Correct. The terms are \\(−2\\), \\(3\\), \\(8\\), …. Each time \\(n\\) goes up by \\(1\\), \\(5n\\) goes up by \\(5\\), so the rule is \"add \\(5\\) to each term\"."
      },
      {
        "text": "subtract \\(7\\) from each term",
        "correct": false,
        "feedback": "Chose subtract \\(7\\) from each term. It uses the number added in the nth term; the terms \\(−2\\), \\(3\\), \\(8\\), … go up by \\(5\\).",
        "misconceptionId": "G9-PARTIAL:w6-B"
      },
      {
        "text": "multiply each term by \\(5\\)",
        "correct": false,
        "feedback": "Chose multiply each term by \\(5\\). The \\(5\\) in \\(5n\\) means the terms go up by \\(5\\) each time, not that they are multiplied by \\(5\\).",
        "misconceptionId": "G9-PARTIAL:w6-C"
      },
      {
        "text": "subtract \\(2\\) from each term",
        "correct": false,
        "feedback": "Chose subtract \\(2\\) from each term. It uses the first term, \\(−2\\), as the step; the terms \\(−2\\), \\(3\\), \\(8\\), … go up by \\(5\\).",
        "misconceptionId": "G9-PARTIAL:w6-D"
      }
    ],
    "retryHint": "Work out the first few terms from the nth term and see what is added each time.",
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w6-B",
        "description": "Chose subtract \\(7\\) from each term",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It uses the number added in the nth term; the terms \\(−2\\), \\(3\\), \\(8\\), … go up by \\(5\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-PARTIAL:w6-C",
        "description": "Chose multiply each term by \\(5\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The \\(5\\) in \\(5n\\) means the terms go up by \\(5\\) each time, not that they are multiplied by \\(5\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-PARTIAL:w6-D",
        "description": "Chose subtract \\(2\\) from each term",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It uses the first term, \\(−2\\), as the step; the terms \\(−2\\), \\(3\\), \\(8\\), … go up by \\(5\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "\\(f(x) = 6x − 18\\). Find \\(x\\) when \\(f(x) = 18\\).",
    "options": [
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Taking away \\(18\\) instead of adding it gives \\(0\\), and dividing that by \\(6\\) gives \\(0\\).",
        "misconceptionId": "G9-OPSWAP:w7-A"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Dividing \\(18\\) by \\(6\\) first gives \\(3\\), and then adding \\(18\\) gives \\(21\\); undo the last step, the − \\(18\\), first.",
        "misconceptionId": "G9-REARRANGE:w7-B"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). It undoes the − \\(18\\) but forgets to divide by \\(6\\).",
        "misconceptionId": "G9-REARRANGE:w7-C"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(6x − 18 = 18\\), so \\(6x = 36\\) and \\(x = 6\\)."
      }
    ],
    "retryHint": "Set \\(f(x)\\) equal to the output and undo the steps in reverse order.",
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "In a later chapter equations such as \\(f(x) = k\\) are solved by reading where a graph meets a horizontal line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:w7-A",
        "description": "Chose \\(0\\)",
        "rootCause": "Wrong Operation Substituted — Taking away \\(18\\) instead of adding it gives \\(0\\), and dividing that by \\(6\\) gives \\(0\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-REARRANGE:w7-B",
        "description": "Chose \\(21\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Dividing \\(18\\) by \\(6\\) first gives \\(3\\), and then adding \\(18\\) gives \\(21\\); undo the last step, the − \\(18\\), first.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-REARRANGE:w7-C",
        "description": "Chose \\(36\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the − \\(18\\) but forgets to divide by \\(6\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "\\(f(x) = 3x − 1\\). Find ff(\\(−3\\)).",
    "options": [
      {
        "text": "\\(−10\\)",
        "correct": false,
        "feedback": "Chose \\(−10\\). That is \\(f(−3)\\), \\(f\\) applied once; apply \\(f\\) again to \\(−10\\).",
        "misconceptionId": "G9-OTHER:w8-A"
      },
      {
        "text": "\\(−20\\)",
        "correct": false,
        "feedback": "Chose \\(−20\\). It doubles \\(f(−3) = −10\\); the second step puts \\(−10\\) back into \\(f\\).",
        "misconceptionId": "G9-OTHER:w8-B"
      },
      {
        "text": "\\(−28\\)",
        "correct": false,
        "feedback": "Chose \\(−28\\). It uses \\(9x − 1\\), squaring the multiplier but adding \\(−1\\) only once; ff(\\(x\\)) = \\(9x − 4\\).",
        "misconceptionId": "G9-MULTIPLIER:w8-C"
      },
      {
        "text": "\\(−31\\)",
        "correct": true,
        "feedback": "Correct. \\(f(−3) = −10\\), then \\(f(−10) = 3 × (−10) − 1 = −31\\)."
      }
    ],
    "retryHint": "Work out \\(f\\) of the number, then put that answer into \\(f\\) again.",
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w8-A",
        "description": "Chose \\(−10\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is \\(f(−3)\\), \\(f\\) applied once; apply \\(f\\) again to \\(−10\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:w8-B",
        "description": "Chose \\(−20\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It doubles \\(f(−3) = −10\\); the second step puts \\(−10\\) back into \\(f\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:w8-C",
        "description": "Chose \\(−28\\)",
        "rootCause": "Percentage Multiplier Misapplied — It uses \\(9x − 1\\), squaring the multiplier but adding \\(−1\\) only once; ff(\\(x\\)) = \\(9x − 4\\).",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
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
    "question": "\\(f(x) = 3x^{2} + 2\\). Find \\(f(5)\\).",
    "options": [
      {
        "text": "\\(77\\)",
        "correct": true,
        "feedback": "Correct. \\(5^{2} = 25\\), so \\(f(5) = 3 × 25 + 2 = 77\\)."
      },
      {
        "text": "\\(227\\)",
        "correct": false,
        "feedback": "Chose \\(227\\). It squares \\(3 × 5 = 15\\) instead of squaring \\(5\\) alone.",
        "misconceptionId": "G9-OPSWAP:d1-B"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). It reads \\(x^{2}\\) as \\(2 × x\\).",
        "misconceptionId": "G9-OTHER:d1-C"
      },
      {
        "text": "\\(75\\)",
        "correct": false,
        "feedback": "Chose \\(75\\). It works out \\(3 × 5^{2}\\) and leaves out the \\(2\\).",
        "misconceptionId": "G9-INCOMPLETE:d1-D"
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter quadratic functions are drawn as curves and their lowest or highest point is found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d1-B",
        "description": "Chose \\(227\\)",
        "rootCause": "Wrong Operation Substituted — It squares \\(3 × 5 = 15\\) instead of squaring \\(5\\) alone.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d1-C",
        "description": "Chose \\(32\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It reads \\(x^{2}\\) as \\(2 × x\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d1-D",
        "description": "Chose \\(75\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(3 × 5^{2}\\) and leaves out the \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "Stages \\(1\\) to \\(5\\) of a growing pattern of squares use \\(4\\), \\(13\\), \\(28\\), \\(49\\), \\(76\\) squares. Which type of sequence do these counts make?",
    "options": [
      {
        "text": "cubic",
        "correct": false,
        "feedback": "Chose cubic. It goes on to third differences without checking the earlier rows: the first differences are \\(9\\), \\(15\\), \\(21\\), \\(27\\) and the second differences are all \\(6\\), and the first row that is constant decides the type.",
        "misconceptionId": "G9-INCOMPLETE:d2-A"
      },
      {
        "text": "linear",
        "correct": false,
        "feedback": "Chose linear. A linear sequence has equal first differences, but here the first differences are \\(9\\), \\(15\\), \\(21\\), \\(27\\).",
        "misconceptionId": "G9-OTHER:d2-B"
      },
      {
        "text": "quadratic",
        "correct": true,
        "feedback": "Correct. The first differences are \\(9\\), \\(15\\), \\(21\\), \\(27\\) and the second differences are all \\(6\\), so the sequence is quadratic."
      },
      {
        "text": "no pattern",
        "correct": false,
        "feedback": "Chose no pattern. It stops when the first differences are not equal and decides there is no rule, but the first differences are \\(9\\), \\(15\\), \\(21\\), \\(27\\) and the second differences are all \\(6\\).",
        "misconceptionId": "G9-INCOMPLETE:d2-D"
      }
    ],
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d2-A",
        "description": "Chose cubic",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It goes on to third differences without checking the earlier rows: the first differences are \\(9\\), \\(15\\), \\(21\\), \\(27\\) and the second differences are all \\(6\\), and the first row that is constant decides the type.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:d2-B",
        "description": "Chose linear",
        "rootCause": "Not Yet Grouped (Grade 9) — A linear sequence has equal first differences, but here the first differences are \\(9\\), \\(15\\), \\(21\\), \\(27\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d2-D",
        "description": "Chose no pattern",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It stops when the first differences are not equal and decides there is no rule, but the first differences are \\(9\\), \\(15\\), \\(21\\), \\(27\\) and the second differences are all \\(6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "A function machine multiplies its input by \\(3\\) and then subtracts \\(6\\). The output is \\(15\\). Run the inverse machine to find the input.",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). It undoes the − \\(6\\) but not the × \\(3\\).",
        "misconceptionId": "G9-PARTIAL:d3-A"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. Undo \\(f\\) in reverse order: add \\(6\\), then divide by \\(3\\). \\(15 + 6 = 21\\) and \\(21 ÷ 3 = 7\\)."
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). It works out the output for input \\(15\\) instead of \\(f\\)⁻¹\\((15)\\).",
        "misconceptionId": "G9-WRONGOP:d3-C"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Dividing \\(15\\) by \\(3\\) first gives \\(5\\), and then adding \\(6\\) gives \\(11\\); the inverse undoes the last step first.",
        "misconceptionId": "G9-PROPORTION:d3-D"
      }
    ],
    "backward": "Using inverse operations to undo a calculation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d3-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It undoes the − \\(6\\) but not the × \\(3\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-WRONGOP:d3-C",
        "description": "Chose \\(39\\)",
        "rootCause": "Wrong Operation Substituted — It works out the output for input \\(15\\) instead of \\(f\\)⁻¹\\((15)\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-PROPORTION:d3-D",
        "description": "Chose \\(11\\)",
        "rootCause": "Direct and Inverse Proportion Confused — Dividing \\(15\\) by \\(3\\) first gives \\(5\\), and then adding \\(6\\) gives \\(11\\); the inverse undoes the last step first.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "What is the nth term of \\(3\\), \\(7\\), \\(11\\), \\(15\\), …?",
    "options": [
      {
        "text": "\\(4n − 1\\)",
        "correct": true,
        "feedback": "Correct. The terms change by \\(4\\) each time, so the nth term starts \\(4n\\). When \\(n = 1\\) that gives \\(4\\), but the first term is \\(3\\), so the number added is \\(−1\\). The nth term is \\(4n − 1\\)."
      },
      {
        "text": "\\(4 − n\\)",
        "correct": false,
        "feedback": "Chose \\(4 − n\\). It swaps the two numbers, multiplying \\(n\\) by \\(−1\\) and adding \\(4\\). That still gives \\(3\\) when \\(n = 1\\), so check a second term: \\(n = 2\\) gives \\(2\\), not \\(7\\). The multiplier is the difference, \\(4\\).",
        "misconceptionId": "G9-SWAP:d4-B"
      },
      {
        "text": "\\(3n\\)",
        "correct": false,
        "feedback": "Chose \\(3n\\). It multiplies \\(n\\) by the first term, but the terms go up by \\(4\\), not by \\(3\\).",
        "misconceptionId": "G9-WRONGOP:d4-C"
      },
      {
        "text": "\\(4n + 1\\)",
        "correct": false,
        "feedback": "Chose \\(4n + 1\\). The number added has the wrong sign: when \\(n = 1\\) this gives \\(5\\), not \\(3\\).",
        "misconceptionId": "G9-SIGN:d4-D"
      }
    ],
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter a linear sequence is plotted as points on a line whose gradient is the common difference.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:d4-B",
        "description": "Chose \\(4 − n\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the two numbers, multiplying \\(n\\) by \\(−1\\) and adding \\(4\\).",
        "remediation": "That still gives \\(3\\) when \\(n = 1\\), so check a second term: \\(n = 2\\) gives \\(2\\), not \\(7\\). The multiplier is the difference, \\(4\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d4-C",
        "description": "Chose \\(3n\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(n\\) by the first term, but the terms go up by \\(4\\), not by \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:d4-D",
        "description": "Chose \\(4n + 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — The number added has the wrong sign: when \\(n = 1\\) this gives \\(5\\), not \\(3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "Look at the sequence \\(18\\), \\(26\\), \\(34\\), \\(42\\), …. If the pattern continues, what is the 6th term?",
    "options": [
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). It multiplies the first term \\(18\\) by \\(6\\) for the 6th term; each term adds \\(8\\) to the one before, it is not a multiple of the first.",
        "misconceptionId": "G9-PARTIAL:d5-A"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). It multiplies the position \\(6\\) by the difference \\(8\\), but the sequence starts at \\(18\\), not at \\(8\\).",
        "misconceptionId": "G9-WRONGOP:d5-B"
      },
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). This is the 7th term: it adds the difference \\(8\\) three times after the 4th term, \\(42\\), instead of twice.",
        "misconceptionId": "G9-WRONGOP:d5-C"
      },
      {
        "text": "\\(58\\)",
        "correct": true,
        "feedback": "Correct. The difference is \\(8\\). The 5th term is \\(50\\) and the 6th term is \\(58\\)."
      }
    ],
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d5-A",
        "description": "Chose \\(108\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It multiplies the first term \\(18\\) by \\(6\\) for the 6th term; each term adds \\(8\\) to the one before, it is not a multiple of the first.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-WRONGOP:d5-B",
        "description": "Chose \\(48\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the position \\(6\\) by the difference \\(8\\), but the sequence starts at \\(18\\), not at \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d5-C",
        "description": "Chose \\(66\\)",
        "rootCause": "Wrong Operation Substituted — This is the 7th term: it adds the difference \\(8\\) three times after the 4th term, \\(42\\), instead of twice.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Shape \\(n\\) of pattern A uses \\(4n + 3\\) squares. Shape \\(n\\) of pattern B uses \\(2\\) times as many squares as shape \\(n\\) of A, plus \\(2\\). How many squares are in shape \\(12\\) of pattern B?",
    "options": [
      {
        "text": "\\(102\\)",
        "correct": false,
        "feedback": "Chose \\(102\\). It multiplies \\(51\\) by \\(2\\) but forgets to add \\(2\\).",
        "misconceptionId": "G9-INCOMPLETE:d6-A"
      },
      {
        "text": "\\(104\\)",
        "correct": true,
        "feedback": "Correct. Shape \\(12\\) of pattern A uses \\(4 × 12 + 3 = 51\\) squares. So shape \\(12\\) of pattern B uses \\(2 × 51 + 2 = 104\\)."
      },
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). It applies B's rule to the shape number \\(12\\) instead of to the number of squares in shape \\(12\\) of A, which is \\(51\\).",
        "misconceptionId": "G9-WRONGOP:d6-C"
      },
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). That is the number of squares in shape \\(12\\) of A, not of B.",
        "misconceptionId": "G9-OTHER:d6-D"
      }
    ],
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d6-A",
        "description": "Chose \\(102\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It multiplies \\(51\\) by \\(2\\) but forgets to add \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:d6-C",
        "description": "Chose \\(26\\)",
        "rootCause": "Wrong Operation Substituted — It applies B's rule to the shape number \\(12\\) instead of to the number of squares in shape \\(12\\) of A, which is \\(51\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d6-D",
        "description": "Chose \\(51\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the number of squares in shape \\(12\\) of A, not of B.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "Find the nth term of the sequence \\(44\\), \\(\\frac{85}{2}\\), \\(41\\), \\(\\frac{79}{2}\\), ….",
    "options": [
      {
        "text": "\\(\\frac{(91 − 3n)}{2}\\)",
        "correct": true,
        "feedback": "Correct. The terms change by \\(−\\frac{3}{2}\\) each time, so the nth term starts \\(\\frac{−3n}{2}\\). When \\(n = 1\\) that gives \\(−\\frac{3}{2}\\), but the first term is \\(44\\), so the number added is \\(\\frac{91}{2}\\). The nth term is \\(\\frac{(91 − 3n)}{2}\\)."
      },
      {
        "text": "\\(\\frac{−(3n + 91)}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−(3n + 91)}{2}\\). The number added has the wrong sign: when \\(n = 1\\) this gives \\(−47\\), not \\(44\\).",
        "misconceptionId": "G9-SIGN:d7-B"
      },
      {
        "text": "\\(n − \\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(n − \\frac{3}{2}\\). It takes \\(\\frac{3}{2}\\) away from \\(n\\) instead of multiplying \\(n\\) by \\(−\\frac{3}{2}\\).",
        "misconceptionId": "G9-OPSWAP:d7-C"
      },
      {
        "text": "\\(\\frac{(3n + 85)}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(3n + 85)}{2}\\). It flips the sign of the \\(n\\) term and then fits the number to the first term, so \\(n = 1\\) still works; but the sequence goes down, so the \\(n\\) term must be \\(\\frac{−3n}{2}\\), and with \\(\\frac{3n}{2}\\) the terms would go up.",
        "misconceptionId": "G9-INEQUALITY:d7-D"
      }
    ],
    "backward": "Calculating with negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter the nth term an + b becomes the straight line \\(y\\) = ax + b, with gradient a.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d7-B",
        "description": "Chose \\(\\frac{−(3n + 91)}{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — The number added has the wrong sign: when \\(n = 1\\) this gives \\(−47\\), not \\(44\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OPSWAP:d7-C",
        "description": "Chose \\(n − \\frac{3}{2}\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(\\frac{3}{2}\\) away from \\(n\\) instead of multiplying \\(n\\) by \\(−\\frac{3}{2}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d7-D",
        "description": "Chose \\(\\frac{(3n + 85)}{2}\\)",
        "rootCause": "Inequality Direction Reversed — It flips the sign of the \\(n\\) term and then fits the number to the first term, so \\(n = 1\\) still works; but the sequence goes down, so the \\(n\\) term must be \\(\\frac{−3n}{2}\\), and with \\(\\frac{3n}{2}\\) the terms would go up.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "For \\(f(n) = n^{2} + 2\\), the first two values are \\(f(1) = 3\\) and \\(f(2) = 6\\). Find \\(f(10)\\), the term in position \\(10\\).",
    "options": [
      {
        "text": "\\(102\\)",
        "correct": true,
        "feedback": "Correct. \\(f(10) = 10^{2} + 2 = 100 + 2 = 102\\)."
      },
      {
        "text": "\\(144\\)",
        "correct": false,
        "feedback": "Chose \\(144\\). It squares \\(10 + 2 = 12\\) as one number, giving \\(144\\); in \\(n^{2} + 2\\) only \\(n\\) is squared, and the \\(2\\) comes after.",
        "misconceptionId": "G9-INCOMPLETE:d8-B"
      },
      {
        "text": "\\(83\\)",
        "correct": false,
        "feedback": "Chose \\(83\\). It puts in \\(n = 9\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 10\\) goes in.",
        "misconceptionId": "G9-OTHER:d8-C"
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). It works out only the \\(n^{2}\\) part and leaves out the \\(2\\); every term includes the \\(2\\), so add it on.",
        "misconceptionId": "G9-RATIO:d8-D"
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d8-B",
        "description": "Chose \\(144\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It squares \\(10 + 2 = 12\\) as one number, giving \\(144\\); in \\(n^{2} + 2\\) only \\(n\\) is squared, and the \\(2\\) comes after.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:d8-C",
        "description": "Chose \\(83\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It puts in \\(n = 9\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 10\\) goes in.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-RATIO:d8-D",
        "description": "Chose \\(100\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It works out only the \\(n^{2}\\) part and leaves out the \\(2\\); every term includes the \\(2\\), so add it on.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "What is the next term of the sequence \\(6\\), \\(18\\), \\(54\\), \\(162\\), …?",
    "options": [
      {
        "text": "\\(174\\)",
        "correct": false,
        "feedback": "Chose \\(174\\). It adds the first difference, \\(12\\), again, as if the sequence went up by the same amount each time; here each term is \\(3\\) times the one before.",
        "misconceptionId": "G9-PARTIAL:d9-A"
      },
      {
        "text": "\\(486\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(3\\) times the one before, so the 5th term is \\(162 × 3 = 486\\)."
      },
      {
        "text": "\\(165\\)",
        "correct": false,
        "feedback": "Chose \\(165\\). It adds \\(3\\) to the last term instead of multiplying it by \\(3\\).",
        "misconceptionId": "G9-OPSWAP:d9-C"
      },
      {
        "text": "\\(270\\)",
        "correct": false,
        "feedback": "Chose \\(270\\). It repeats the last difference, \\(108\\), but the differences keep growing: here each term is \\(3\\) times the one before.",
        "misconceptionId": "G9-PARTIAL:d9-D"
      }
    ],
    "backward": "Continuing a sequence from its term-to-term rule, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d9-A",
        "description": "Chose \\(174\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It adds the first difference, \\(12\\), again, as if the sequence went up by the same amount each time; here each term is \\(3\\) times the one before.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-OPSWAP:d9-C",
        "description": "Chose \\(165\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(3\\) to the last term instead of multiplying it by \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-PARTIAL:d9-D",
        "description": "Chose \\(270\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It repeats the last difference, \\(108\\), but the differences keep growing: here each term is \\(3\\) times the one before.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "For the sequence \\(5n^{2} + 3n\\), a table gives \\(n = 1\\), term \\(8\\); \\(n = 2\\), term \\(26\\); \\(n = 3\\), term \\(54\\). Complete the table for \\(n = 8\\).",
    "options": [
      {
        "text": "\\(320\\)",
        "correct": false,
        "feedback": "Chose \\(320\\). It works out \\(5 × 64\\) and leaves out the + \\(3n\\) part.",
        "misconceptionId": "G9-RATIO:d10-A"
      },
      {
        "text": "\\(1624\\)",
        "correct": false,
        "feedback": "Chose \\(1624\\). It squares \\(5 × 8 = 40\\) instead of squaring \\(8\\) alone.",
        "misconceptionId": "G9-OPSWAP:d10-B"
      },
      {
        "text": "\\(104\\)",
        "correct": false,
        "feedback": "Chose \\(104\\). It reads \\(n^{2}\\) as \\(2 × n\\), so it uses \\(16\\) instead of \\(64\\).",
        "misconceptionId": "G9-WRONGOP:d10-C"
      },
      {
        "text": "\\(344\\)",
        "correct": true,
        "feedback": "Correct. With \\(n = 8\\), \\(n^{2} = 64\\), so the term is \\(5 × 64 + 3 × 8 = 344\\)."
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter quadratic functions are drawn as curves and their lowest or highest point is found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d10-A",
        "description": "Chose \\(320\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It works out \\(5 × 64\\) and leaves out the + \\(3n\\) part.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-OPSWAP:d10-B",
        "description": "Chose \\(1624\\)",
        "rootCause": "Wrong Operation Substituted — It squares \\(5 × 8 = 40\\) instead of squaring \\(8\\) alone.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-C",
        "description": "Chose \\(104\\)",
        "rootCause": "Wrong Operation Substituted — It reads \\(n^{2}\\) as \\(2 × n\\), so it uses \\(16\\) instead of \\(64\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "A function has these input and output pairs: \\(x = 1\\), output \\(−3\\); \\(x = 2\\), output \\(−1\\); \\(x = 3\\), output \\(1\\); \\(x = 4\\), output \\(3\\). What is the rule?",
    "options": [
      {
        "text": "\\(x\\) → \\(2x − 5\\)",
        "correct": true,
        "feedback": "Correct. The outputs go up by \\(2\\) when the input goes up by \\(1\\), so the rule starts \\(2x\\). For \\(x = 1\\) that gives \\(2\\), and the output is \\(−3\\), so the rule is \\(x\\) → \\(2x − 5\\)."
      },
      {
        "text": "\\(x\\) → \\(2x − 10\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) → \\(2x − 10\\). The operations are in the wrong order: it gives \\(−8\\) for \\(x = 1\\), not \\(−3\\).",
        "misconceptionId": "G9-OTHER:d11-B"
      },
      {
        "text": "\\(x\\) → \\(x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) → \\(x − 4\\). It fits the first pair only: it gives \\(−2\\) for \\(x = 2\\), not \\(−1\\).",
        "misconceptionId": "G9-SIMULT:d11-C"
      },
      {
        "text": "\\(x\\) → \\(\\frac{(x + 5)}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) → \\(\\frac{(x + 5)}{2}\\). That is the reverse rule, taking each output back to its input.",
        "misconceptionId": "G9-REVERSE:d11-D"
      }
    ],
    "backward": "Representing a function with a mapping or a machine, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter a linear function is drawn as a straight line, and its range is read from the graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d11-B",
        "description": "Chose \\(x\\) → \\(2x − 10\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The operations are in the wrong order: it gives \\(−8\\) for \\(x = 1\\), not \\(−3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:d11-C",
        "description": "Chose \\(x\\) → \\(x − 4\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It fits the first pair only: it gives \\(−2\\) for \\(x = 2\\), not \\(−1\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-REVERSE:d11-D",
        "description": "Chose \\(x\\) → \\(\\frac{(x + 5)}{2}\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — That is the reverse rule, taking each output back to its input.",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "Two machines are joined: first g, \"× \\(4\\), then + \\(4\\)\", then \\(f\\), \"× \\(3\\), then + \\(3\\)\". The input is \\(1\\). What is the final output, fg(\\(1\\))?",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": true,
        "feedback": "Correct. g first: \\(g(1) = 8\\). Then \\(f(8) = 3 × 8 + 3 = 27\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). It uses g twice and never uses \\(f\\).",
        "misconceptionId": "G9-GRAPHSOLVE:d12-B"
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). It works out gf(\\(1\\)), using \\(f\\) first; in fg(\\(1\\)) the function next to the input, g, is used first.",
        "misconceptionId": "G9-ARITH:d12-C"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). It multiplies \\(f(1) = 6\\) by \\(g(1) = 8\\); fg means \"\\(f\\) of g\", not a product.",
        "misconceptionId": "G9-WRONGOP:d12-D"
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHSOLVE:d12-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Missing Solution When Reading a Graph — It uses g twice and never uses \\(f\\).",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-ARITH:d12-C",
        "description": "Chose \\(28\\)",
        "rootCause": "Computation Error — It works out gf(\\(1\\)), using \\(f\\) first; in fg(\\(1\\)) the function next to the input, g, is used first.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-WRONGOP:d12-D",
        "description": "Chose \\(48\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(f(1) = 6\\) by \\(g(1) = 8\\); fg means \"\\(f\\) of g\", not a product.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "The nth term of a sequence is \\(n^{3} + 11\\). Find the 7th term.",
    "options": [
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). It squares \\(7\\) instead of cubing it.",
        "misconceptionId": "G9-WRONGOP:d13-A"
      },
      {
        "text": "\\(354\\)",
        "correct": true,
        "feedback": "Correct. \\(7^{3} = 343\\), so the term is \\(343 + 11 = 354\\)."
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). It reads \\(n^{3}\\) as \\(3 × n\\), so it uses \\(21\\) instead of \\(343\\).",
        "misconceptionId": "G9-WRONGOP:d13-C"
      },
      {
        "text": "\\(227\\)",
        "correct": false,
        "feedback": "Chose \\(227\\). It puts in \\(n = 6\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 7\\) goes in.",
        "misconceptionId": "G9-OTHER:d13-D"
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d13-A",
        "description": "Chose \\(60\\)",
        "rootCause": "Wrong Operation Substituted — It squares \\(7\\) instead of cubing it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d13-C",
        "description": "Chose \\(32\\)",
        "rootCause": "Wrong Operation Substituted — It reads \\(n^{3}\\) as \\(3 × n\\), so it uses \\(21\\) instead of \\(343\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d13-D",
        "description": "Chose \\(227\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It puts in \\(n = 6\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 7\\) goes in.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "A group of \\(x\\) people pays ₹\\((5x + 5)\\) for a tour, and \\(x\\) can be any number in {\\(1\\), \\(2\\), \\(3\\), \\(4\\)}. What is the range of possible costs, in ₹?",
    "options": [
      {
        "text": "{\\(1\\), \\(2\\), \\(3\\), \\(4\\)}",
        "correct": false,
        "feedback": "Chose {\\(1\\), \\(2\\), \\(3\\), \\(4\\)}. That is the set of inputs; the range is the set of outputs \\(5x + 5\\) gives for them.",
        "misconceptionId": "G9-OTHER:d14-A"
      },
      {
        "text": "{\\(15\\), \\(20\\), \\(25\\), \\(30\\)}",
        "correct": false,
        "feedback": "Chose {\\(15\\), \\(20\\), \\(25\\), \\(30\\)}. It starts from \\(x = 2\\) instead of \\(1\\), so every input is one too high.",
        "misconceptionId": "G9-WRONGOP:d14-B"
      },
      {
        "text": "{\\(10\\), \\(15\\), \\(20\\), \\(25\\)}",
        "correct": true,
        "feedback": "Correct. Putting \\(x = 1\\), \\(2\\), \\(3\\), \\(4\\) into \\(5x + 5\\) gives \\(10\\), \\(15\\), \\(20\\), \\(25\\), so the range is {\\(10\\), \\(15\\), \\(20\\), \\(25\\)}."
      },
      {
        "text": "{\\(5\\), \\(10\\), \\(15\\), \\(20\\)}",
        "correct": false,
        "feedback": "Chose {\\(5\\), \\(10\\), \\(15\\), \\(20\\)}. It works out \\(5x\\) for each input and forgets the \\(5\\).",
        "misconceptionId": "G9-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Representing a function with a mapping or a machine, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter the range of a function is read from its graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d14-A",
        "description": "Chose {\\(1\\), \\(2\\), \\(3\\), \\(4\\)}",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the set of inputs; the range is the set of outputs \\(5x + 5\\) gives for them.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d14-B",
        "description": "Chose {\\(15\\), \\(20\\), \\(25\\), \\(30\\)}",
        "rootCause": "Wrong Operation Substituted — It starts from \\(x = 2\\) instead of \\(1\\), so every input is one too high.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d14-D",
        "description": "Chose {\\(5\\), \\(10\\), \\(15\\), \\(20\\)}",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(5x\\) for each input and forgets the \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Pattern A has \\(7n + 9\\) counters in shape \\(n\\) and pattern B has \\(6n − 5\\). Which expression gives the number of counters in shape \\(n\\) of A and B together?",
    "options": [
      {
        "text": "\\(n + 14\\)",
        "correct": false,
        "feedback": "Chose \\(n + 14\\). That is \\(A − B\\); the question asks for \\(A + B\\).",
        "misconceptionId": "G9-WRONGQ:d15-A"
      },
      {
        "text": "\\(13n + 4\\)",
        "correct": true,
        "feedback": "Correct. \\((7n + 9) + (6n − 5) = 13n + 4\\)."
      },
      {
        "text": "\\(13n + 9\\)",
        "correct": false,
        "feedback": "Chose \\(13n + 9\\). It combines the \\(n\\) terms but keeps only A's constant \\(9\\); B's \\(−5\\) must be added too.",
        "misconceptionId": "G9-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(42n − 45\\)",
        "correct": false,
        "feedback": "Chose \\(42n − 45\\). It multiplies the \\(n\\) parts and the number parts; the question adds the two nth terms, like with like.",
        "misconceptionId": "G9-RATIO:d15-D"
      }
    ],
    "backward": "Collecting like terms, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the nth term an + b becomes the straight line \\(y\\) = ax + b, with gradient a.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d15-A",
        "description": "Chose \\(n + 14\\)",
        "rootCause": "Wrong Value Reported — That is \\(A − B\\); the question asks for \\(A + B\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d15-C",
        "description": "Chose \\(13n + 9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It combines the \\(n\\) terms but keeps only A's constant \\(9\\); B's \\(−5\\) must be added too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATIO:d15-D",
        "description": "Chose \\(42n − 45\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It multiplies the \\(n\\) parts and the number parts; the question adds the two nth terms, like with like.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "Each output of a number machine is fed back in as its next input. The first input is \\(2\\) and the outputs are \\(7\\), then \\(22\\), then \\(67\\). Which rule is the machine using?",
    "options": [
      {
        "text": "subtract \\(1\\), then divide by \\(3\\)",
        "correct": false,
        "feedback": "Chose subtract \\(1\\), then divide by \\(3\\). That rule goes backwards, from each term to the one before it.",
        "misconceptionId": "G9-PARTIAL:d16-A"
      },
      {
        "text": "add \\(1\\), then multiply by \\(3\\)",
        "correct": false,
        "feedback": "Chose add \\(1\\), then multiply by \\(3\\). Doing the steps in that order turns \\(2\\) into \\(9\\), not \\(7\\).",
        "misconceptionId": "G9-OTHER:d16-B"
      },
      {
        "text": "multiply by \\(3\\), then add \\(1\\)",
        "correct": true,
        "feedback": "Correct. Check every pair: \\(2 × 3 + 1 = 7\\), \\(7 × 3 + 1 = 22\\) and \\(22 × 3 + 1 = 67\\)."
      },
      {
        "text": "add \\(5\\)",
        "correct": false,
        "feedback": "Chose add \\(5\\). It fits the first pair only: \\(2 + 5 = 7\\), but \\(7 + 5 = 12\\), not \\(22\\).",
        "misconceptionId": "G9-SIMULT:d16-D"
      }
    ],
    "backward": "Describing a term-to-term rule, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d16-A",
        "description": "Chose subtract \\(1\\), then divide by \\(3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — That rule goes backwards, from each term to the one before it.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-OTHER:d16-B",
        "description": "Chose add \\(1\\), then multiply by \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Doing the steps in that order turns \\(2\\) into \\(9\\), not \\(7\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:d16-D",
        "description": "Chose add \\(5\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It fits the first pair only: \\(2 + 5 = 7\\), but \\(7 + 5 = 12\\), not \\(22\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "Given \\(f(x) = 4x + 3\\) and \\(g(x) = 4x + 6\\), write fg(\\(x\\)) as simply as possible.",
    "options": [
      {
        "text": "\\(16x + 27\\)",
        "correct": true,
        "feedback": "Correct. fg(\\(x\\)) = \\(f(4x + 6) = 4(4x + 6) + 3 = 16x + 27\\)."
      },
      {
        "text": "\\(16x^{2} + 36x + 18\\)",
        "correct": false,
        "feedback": "Chose \\(16x^{2} + 36x + 18\\). It multiplies \\(f(x)\\) by g(\\(x\\)); fg(\\(x\\)) means \"\\(f\\) of g(\\(x\\))\", not a product.",
        "misconceptionId": "G9-WRONGOP:d17-B"
      },
      {
        "text": "\\(16x + 18\\)",
        "correct": false,
        "feedback": "Chose \\(16x + 18\\). That is gf(\\(x\\)), the other order; in fg(\\(x\\)) the inner function, g, is used first.",
        "misconceptionId": "G9-OTHER:d17-C"
      },
      {
        "text": "\\(8x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(8x + 9\\). It adds the two rules together instead of putting one inside the other.",
        "misconceptionId": "G9-WRONGOP:d17-D"
      }
    ],
    "backward": "Expanding brackets, from Chapter 2 (Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d17-B",
        "description": "Chose \\(16x^{2} + 36x + 18\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(f(x)\\) by g(\\(x\\)); fg(\\(x\\)) means \"\\(f\\) of g(\\(x\\))\", not a product.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d17-C",
        "description": "Chose \\(16x + 18\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is gf(\\(x\\)), the other order; in fg(\\(x\\)) the inner function, g, is used first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d17-D",
        "description": "Chose \\(8x + 9\\)",
        "rootCause": "Wrong Operation Substituted — It adds the two rules together instead of putting one inside the other.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "Harsh has ₹\\(19\\) in a jar and adds ₹\\(2\\) every day, so after \\(n\\) days the jar holds \\(2n + 19\\) rupees. How many rupees are in the jar after \\(23\\) days?",
    "options": [
      {
        "text": "\\(65\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(n = 23\\): \\(2 × 23 + 19 = 65\\)."
      },
      {
        "text": "\\(46\\)",
        "correct": false,
        "feedback": "Chose \\(46\\). It works out \\(2 × 23\\) and leaves out the \\(19\\).",
        "misconceptionId": "G9-INCOMPLETE:d18-B"
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). It puts in \\(n = 22\\), one day short, as if the first day were not counted; \\(n\\) is the number of days itself, so \\(n = 23\\) goes in.",
        "misconceptionId": "G9-PROPORTION:d18-C"
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Adding \\(19\\) to \\(23\\) first gives \\(42\\), and multiplying that by \\(2\\) gives \\(84\\); the multiplication comes first.",
        "misconceptionId": "G9-WRONGOP:d18-D"
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d18-B",
        "description": "Chose \\(46\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(2 × 23\\) and leaves out the \\(19\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-PROPORTION:d18-C",
        "description": "Chose \\(63\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It puts in \\(n = 22\\), one day short, as if the first day were not counted; \\(n\\) is the number of days itself, so \\(n = 23\\) goes in.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-WRONGOP:d18-D",
        "description": "Chose \\(84\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(19\\) to \\(23\\) first gives \\(42\\), and multiplying that by \\(2\\) gives \\(84\\); the multiplication comes first.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "A game creature has \\(5\\) points at level \\(1\\). Going up a level multiplies its points by \\(2\\) and then adds \\(4\\) points. How many points does it have at level \\(4\\)?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It applies the rule to the position number instead of the previous term: \\(4 × 2 + 4 = 12\\).",
        "misconceptionId": "G9-WRONGOP:d19-A"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). It only multiplies by \\(2\\) each time and leaves out the \"add \\(4\\)\" part of the rule: \\(5\\), \\(10\\), \\(20\\), \\(40\\).",
        "misconceptionId": "G9-RATIO:d19-B"
      },
      {
        "text": "\\(68\\)",
        "correct": true,
        "feedback": "Correct. Apply the rule \\(3\\) times: \\(5\\), \\(14\\), \\(32\\), \\(68\\). The 4th term is \\(68\\)."
      },
      {
        "text": "\\(140\\)",
        "correct": false,
        "feedback": "Chose \\(140\\). This is the 5th term: the rule is used once too often.",
        "misconceptionId": "G9-OTHER:d19-D"
      }
    ],
    "backward": "Continuing a sequence from its term-to-term rule, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d19-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — It applies the rule to the position number instead of the previous term: \\(4 × 2 + 4 = 12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATIO:d19-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It only multiplies by \\(2\\) each time and leaves out the \"add \\(4\\)\" part of the rule: \\(5\\), \\(10\\), \\(20\\), \\(40\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-OTHER:d19-D",
        "description": "Chose \\(140\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — This is the 5th term: the rule is used once too often.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "Under the mapping \\(x\\) → \\(x^{2} + 40\\), which inputs map to \\(49\\)?",
    "options": [
      {
        "text": "\\(x = 9\\)",
        "correct": false,
        "feedback": "Chose \\(x = 9\\). It stops at \\(x^{2} = 9\\) and forgets to take the square root.",
        "misconceptionId": "G9-SURD:d20-A"
      },
      {
        "text": "\\(x = 3\\) or \\(x = −3\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 40 = 49\\), so \\(x^{2} = 9\\) and \\(x = 3\\) or \\(x = −3\\)."
      },
      {
        "text": "\\(x = 7\\) or \\(x = −7\\)",
        "correct": false,
        "feedback": "Chose \\(x = 7\\) or \\(x = −7\\). It takes the square root of \\(49\\) without first taking away the \\(40\\).",
        "misconceptionId": "G9-SURD:d20-C"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). It keeps only the positive square root; \\(x = −3\\) also gives \\(9 + 40 = 49\\).",
        "misconceptionId": "G9-INCOMPLETE:d20-D"
      }
    ],
    "backward": "Solving an equation such as \\(x^{2} = 25\\) by square-rooting, from Chapter 6 (Ch6).",
    "forward": "In a later chapter equations such as \\(f(x) = k\\) are solved by reading where a graph meets a horizontal line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d20-A",
        "description": "Chose \\(x = 9\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It stops at \\(x^{2} = 9\\) and forgets to take the square root.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-SURD:d20-C",
        "description": "Chose \\(x = 7\\) or \\(x = −7\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It takes the square root of \\(49\\) without first taking away the \\(40\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d20-D",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It keeps only the positive square root; \\(x = −3\\) also gives \\(9 + 40 = 49\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "Cell counts at hours \\(1\\), \\(2\\), \\(3\\) and \\(4\\) are \\(5\\), \\(15\\), \\(45\\), \\(135\\), multiplying by the same number each hour. Write the count at hour \\(n\\).",
    "options": [
      {
        "text": "\\(15^{n − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(15^{n − 1}\\). It multiplies \\(5\\) by \\(3\\) before raising to the power; only the ratio \\(3\\) is raised to the power.",
        "misconceptionId": "G9-INDEX:d21-A"
      },
      {
        "text": "\\(10n − 5\\)",
        "correct": false,
        "feedback": "Chose \\(10n − 5\\). It uses the first difference as if the sequence were linear; it fits the first two terms only.",
        "misconceptionId": "G9-DEGREE:d21-B"
      },
      {
        "text": "\\(5 × 3^{n − 1}\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(3\\) times the one before and the first term is \\(5\\), so the nth term is \\(5 × 3^{n − 1}\\)."
      },
      {
        "text": "\\(5 × 3^{n}\\)",
        "correct": false,
        "feedback": "Chose \\(5 × 3^{n}\\). It uses the power \\(n\\); when \\(n = 1\\) this gives \\(15\\), not \\(5\\).",
        "misconceptionId": "G9-INDEX:d21-D"
      }
    ],
    "backward": "Powers and the index laws, from Chapter 1 (Ch1).",
    "forward": "In a later chapter exponential functions, with the variable in the power, are drawn and used for growth and decay.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d21-A",
        "description": "Chose \\(15^{n − 1}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies \\(5\\) by \\(3\\) before raising to the power; only the ratio \\(3\\) is raised to the power.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-DEGREE:d21-B",
        "description": "Chose \\(10n − 5\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It uses the first difference as if the sequence were linear; it fits the first two terms only.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-INDEX:d21-D",
        "description": "Chose \\(5 × 3^{n}\\)",
        "rootCause": "Exponent Rule Confused — It uses the power \\(n\\); when \\(n = 1\\) this gives \\(15\\), not \\(5\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "\\(70\\) is a term of the sequence \\(2n + 8\\). Which term?",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It takes the first term, \\(10\\), away from \\(70\\) and divides by \\(2\\); that counts the steps after the first one, so it is one short.",
        "misconceptionId": "G9-COUNT:d22-A"
      },
      {
        "text": "\\(31\\)",
        "correct": true,
        "feedback": "Correct. Solve \\(2n + 8 = 70\\): \\(2n = 62\\), so \\(n = 31\\)."
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Adding \\(8\\) instead of taking it away gives \\(78\\), and dividing that by \\(2\\) gives \\(39\\).",
        "misconceptionId": "G9-OPSWAP:d22-C"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It divides \\(70\\) by the first term, \\(10\\), as if every term added a whole first term; each term changes by \\(2\\).",
        "misconceptionId": "G9-PARTIAL:d22-D"
      }
    ],
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d22-A",
        "description": "Chose \\(30\\)",
        "rootCause": "Counting Off-By-One — It takes the first term, \\(10\\), away from \\(70\\) and divides by \\(2\\); that counts the steps after the first one, so it is one short.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-OPSWAP:d22-C",
        "description": "Chose \\(39\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(8\\) instead of taking it away gives \\(78\\), and dividing that by \\(2\\) gives \\(39\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-PARTIAL:d22-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It divides \\(70\\) by the first term, \\(10\\), as if every term added a whole first term; each term changes by \\(2\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "The nth term of A is \\(3n + 1\\), and B is made by multiplying each term of A by \\(2\\) and then adding \\(8\\). What is the nth term of B?",
    "options": [
      {
        "text": "\\(3n + 13\\)",
        "correct": false,
        "feedback": "Chose \\(3n + 13\\). It starts from the new first term, \\(16\\), but keeps the original step of \\(3\\); multiplying by \\(2\\) also multiplies the step, so the new sequence goes up by \\(6\\).",
        "misconceptionId": "G9-WRONGOP:d23-A"
      },
      {
        "text": "\\(6n + 18\\)",
        "correct": false,
        "feedback": "Chose \\(6n + 18\\). It adds \\(8\\) before multiplying by \\(2\\).",
        "misconceptionId": "G9-REARRANGE:d23-B"
      },
      {
        "text": "\\(6n + 2\\)",
        "correct": false,
        "feedback": "Chose \\(6n + 2\\). It multiplies by \\(2\\) but forgets to add \\(8\\).",
        "misconceptionId": "G9-INCOMPLETE:d23-C"
      },
      {
        "text": "\\(6n + 10\\)",
        "correct": true,
        "feedback": "Correct. The original nth term is \\(3n + 1\\), so the new one is \\(2(3n + 1) + 8 = 6n + 2 + 8 = 6n + 10\\)."
      }
    ],
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter a linear sequence is plotted as points on a line whose gradient is the common difference.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d23-A",
        "description": "Chose \\(3n + 13\\)",
        "rootCause": "Wrong Operation Substituted — It starts from the new first term, \\(16\\), but keeps the original step of \\(3\\); multiplying by \\(2\\) also multiplies the step, so the new sequence goes up by \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-REARRANGE:d23-B",
        "description": "Chose \\(6n + 18\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It adds \\(8\\) before multiplying by \\(2\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d23-C",
        "description": "Chose \\(6n + 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It multiplies by \\(2\\) but forgets to add \\(8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "\\(f(x) = \\frac{(x + 9)}{2}\\). Find \\(f\\)⁻¹\\((x)\\).",
    "options": [
      {
        "text": "\\(2x − 18\\)",
        "correct": false,
        "feedback": "Chose \\(2x − 18\\). It undoes the adding first; the last step of \\(f\\) was dividing by \\(2\\), so undo that first: multiply by \\(2\\), then take away \\(9\\).",
        "misconceptionId": "G9-REARRANGE:d24-A"
      },
      {
        "text": "\\(2x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(2x + 9\\). It undoes the division but keeps the + \\(9\\); the inverse must take \\(9\\) away.",
        "misconceptionId": "G9-PROPORTION:d24-B"
      },
      {
        "text": "\\(\\frac{(x − 9)}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 9)}{2}\\). It divides by \\(2\\) again; the inverse of dividing by \\(2\\) is multiplying by \\(2\\).",
        "misconceptionId": "G9-PROPORTION:d24-C"
      },
      {
        "text": "\\(2x − 9\\)",
        "correct": true,
        "feedback": "Correct. Let \\(y = \\frac{(x + 9)}{2}\\). Then \\(2y = x + 9\\), so \\(x = 2y − 9\\); \\(f\\)⁻¹\\((x) = 2x − 9\\)."
      }
    ],
    "backward": "Using inverse operations to undo a calculation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the graph of an inverse function is the reflection of the graph of \\(f\\) in the line \\(y = x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d24-A",
        "description": "Chose \\(2x − 18\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the adding first; the last step of \\(f\\) was dividing by \\(2\\), so undo that first: multiply by \\(2\\), then take away \\(9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-PROPORTION:d24-B",
        "description": "Chose \\(2x + 9\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It undoes the division but keeps the + \\(9\\); the inverse must take \\(9\\) away.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-PROPORTION:d24-C",
        "description": "Chose \\(\\frac{(x − 9)}{2}\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It divides by \\(2\\) again; the inverse of dividing by \\(2\\) is multiplying by \\(2\\).",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "Find every value of \\(x\\) for which \\(x^{2} + 80 = 144\\).",
    "options": [
      {
        "text": "\\(x = 12\\) or \\(x = −12\\)",
        "correct": false,
        "feedback": "Chose \\(x = 12\\) or \\(x = −12\\). It takes the square root of \\(144\\) without first taking away the \\(80\\).",
        "misconceptionId": "G9-SURD:r1-A"
      },
      {
        "text": "\\(x = 32\\) or \\(x = −32\\)",
        "correct": false,
        "feedback": "Chose \\(x = 32\\) or \\(x = −32\\). It halves \\(64\\) instead of taking its square root.",
        "misconceptionId": "G9-SURD:r1-B"
      },
      {
        "text": "\\(x = 8\\) or \\(x = −8\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 80 = 144\\), so \\(x^{2} = 64\\) and \\(x = 8\\) or \\(x = −8\\)."
      },
      {
        "text": "\\(x = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = 8\\). It keeps only the positive square root; \\(x = −8\\) also gives \\(64 + 80 = 144\\).",
        "misconceptionId": "G9-INCOMPLETE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the inputs of \\(x^{2} + c\\) from an output.",
    "forward": "In a later chapter equations such as \\(f(x) = k\\) are solved by reading where a graph meets a horizontal line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:r1-A",
        "description": "Chose \\(x = 12\\) or \\(x = −12\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It takes the square root of \\(144\\) without first taking away the \\(80\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-SURD:r1-B",
        "description": "Chose \\(x = 32\\) or \\(x = −32\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It halves \\(64\\) instead of taking its square root.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r1-D",
        "description": "Chose \\(x = 8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It keeps only the positive square root; \\(x = −8\\) also gives \\(64 + 80 = 144\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "A burning candle is \\(43\\) cm tall after \\(1\\) hour, \\(41.5\\) cm after \\(2\\) hours and \\(40\\) cm after \\(3\\) hours. Write its height in cm after \\(n\\) hours.",
    "options": [
      {
        "text": "\\(\\frac{(3n + 83)}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(3n + 83)}{2}\\). It flips the sign of the \\(n\\) term and then fits the number to the first term, so \\(n = 1\\) still works; but the sequence goes down, so the \\(n\\) term must be \\(\\frac{−3n}{2}\\), and with \\(\\frac{3n}{2}\\) the terms would go up.",
        "misconceptionId": "G9-INEQUALITY:r2-A"
      },
      {
        "text": "\\(\\frac{(89 − 3n)}{2}\\)",
        "correct": true,
        "feedback": "Correct. The terms change by \\(−\\frac{3}{2}\\) each time, so the nth term starts \\(\\frac{−3n}{2}\\). When \\(n = 1\\) that gives \\(−\\frac{3}{2}\\), but the first term is \\(43\\), so the number added is \\(\\frac{89}{2}\\). The nth term is \\(\\frac{(89 − 3n)}{2}\\)."
      },
      {
        "text": "\\(\\frac{−(3n + 89)}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−(3n + 89)}{2}\\). The number added has the wrong sign: when \\(n = 1\\) this gives \\(−46\\), not \\(43\\).",
        "misconceptionId": "G9-SIGN:r2-C"
      },
      {
        "text": "\\(\\frac{−3n}{2} + 43\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−3n}{2} + 43\\). It uses the first term as the number added; when \\(n = 1\\) this gives \\(\\frac{83}{2}\\), not \\(43\\).",
        "misconceptionId": "G9-OTHER:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the nth term of a decreasing linear sequence.",
    "forward": "In a later chapter the nth term an + b becomes the straight line \\(y\\) = ax + b, with gradient a.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:r2-A",
        "description": "Chose \\(\\frac{(3n + 83)}{2}\\)",
        "rootCause": "Inequality Direction Reversed — It flips the sign of the \\(n\\) term and then fits the number to the first term, so \\(n = 1\\) still works; but the sequence goes down, so the \\(n\\) term must be \\(\\frac{−3n}{2}\\), and with \\(\\frac{3n}{2}\\) the terms would go up.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-SIGN:r2-C",
        "description": "Chose \\(\\frac{−(3n + 89)}{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — The number added has the wrong sign: when \\(n = 1\\) this gives \\(−46\\), not \\(43\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:r2-D",
        "description": "Chose \\(\\frac{−3n}{2} + 43\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses the first term as the number added; when \\(n = 1\\) this gives \\(\\frac{83}{2}\\), not \\(43\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "Each term of \\(6\\), \\(12\\), \\(24\\), \\(48\\), … is the one before multiplied by the same number. Which expression is the nth term?",
    "options": [
      {
        "text": "\\(6n\\)",
        "correct": false,
        "feedback": "Chose \\(6n\\). It uses the first difference as if the sequence were linear; it fits the first two terms only.",
        "misconceptionId": "G9-DEGREE:r3-A"
      },
      {
        "text": "\\(6 × 2^{n − 1}\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(2\\) times the one before and the first term is \\(6\\), so the nth term is \\(6 × 2^{n − 1}\\)."
      },
      {
        "text": "\\(6 × 2^{n}\\)",
        "correct": false,
        "feedback": "Chose \\(6 × 2^{n}\\). It uses the power \\(n\\); when \\(n = 1\\) this gives \\(12\\), not \\(6\\).",
        "misconceptionId": "G9-INDEX:r3-C"
      },
      {
        "text": "\\(2^{n − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{n − 1}\\). It leaves out the first term \\(6\\); when \\(n = 1\\) this gives \\(1\\).",
        "misconceptionId": "G9-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the nth term of a geometric sequence.",
    "forward": "In a later chapter exponential functions, with the variable in the power, are drawn and used for growth and decay.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:r3-A",
        "description": "Chose \\(6n\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It uses the first difference as if the sequence were linear; it fits the first two terms only.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-INDEX:r3-C",
        "description": "Chose \\(6 × 2^{n}\\)",
        "rootCause": "Exponent Rule Confused — It uses the power \\(n\\); when \\(n = 1\\) this gives \\(12\\), not \\(6\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r3-D",
        "description": "Chose \\(2^{n − 1}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It leaves out the first term \\(6\\); when \\(n = 1\\) this gives \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Sequence A is \\(8\\), \\(10\\), \\(12\\), \\(14\\), …. To make sequence B, take each term of A, multiply it by \\(2\\) and then add \\(3\\). What is the 12th term of B?",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": true,
        "feedback": "Correct. Term \\(12\\) of A is \\(2 × 12 + 6 = 30\\). So term \\(12\\) of B is \\(2 × 30 + 3 = 63\\)."
      },
      {
        "text": "\\(67\\)",
        "correct": false,
        "feedback": "Chose \\(67\\). It uses term \\(13\\) of A, \\(32\\), instead of term \\(12\\).",
        "misconceptionId": "G9-WRONGOP:r4-B"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). It multiplies \\(30\\) by \\(2\\) but forgets to add \\(3\\).",
        "misconceptionId": "G9-INCOMPLETE:r4-C"
      },
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). Adding \\(3\\) first gives \\(33\\), and multiplying that by \\(2\\) gives \\(66\\); the multiplication comes first.",
        "misconceptionId": "G9-WRONGOP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a term of one sequence made from another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r4-B",
        "description": "Chose \\(67\\)",
        "rootCause": "Wrong Operation Substituted — It uses term \\(13\\) of A, \\(32\\), instead of term \\(12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r4-C",
        "description": "Chose \\(60\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It multiplies \\(30\\) by \\(2\\) but forgets to add \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:r4-D",
        "description": "Chose \\(66\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(3\\) first gives \\(33\\), and multiplying that by \\(2\\) gives \\(66\\); the multiplication comes first.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "To work out \\(f(x)\\), you add \\(5\\) and then divide by \\(6\\). Write the inverse function \\(f\\)⁻¹\\((x)\\).",
    "options": [
      {
        "text": "\\(6x − 30\\)",
        "correct": false,
        "feedback": "Chose \\(6x − 30\\). It undoes the adding first; the last step of \\(f\\) was dividing by \\(6\\), so undo that first: multiply by \\(6\\), then take away \\(5\\).",
        "misconceptionId": "G9-REARRANGE:r5-A"
      },
      {
        "text": "\\(\\frac{(x − 5)}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 5)}{6}\\). It divides by \\(6\\) again; the inverse of dividing by \\(6\\) is multiplying by \\(6\\).",
        "misconceptionId": "G9-PROPORTION:r5-B"
      },
      {
        "text": "\\(6x\\)",
        "correct": false,
        "feedback": "Chose \\(6x\\). It undoes the division but forgets to undo the + \\(5\\).",
        "misconceptionId": "G9-REARRANGE:r5-C"
      },
      {
        "text": "\\(6x − 5\\)",
        "correct": true,
        "feedback": "Correct. Let \\(y = \\frac{(x + 5)}{6}\\). Then \\(6y = x + 5\\), so \\(x = 6y − 5\\); \\(f\\)⁻¹\\((x) = 6x − 5\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the inverse of a function that divides.",
    "forward": "In a later chapter the graph of an inverse function is the reflection of the graph of \\(f\\) in the line \\(y = x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:r5-A",
        "description": "Chose \\(6x − 30\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the adding first; the last step of \\(f\\) was dividing by \\(6\\), so undo that first: multiply by \\(6\\), then take away \\(5\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-PROPORTION:r5-B",
        "description": "Chose \\(\\frac{(x − 5)}{6}\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It divides by \\(6\\) again; the inverse of dividing by \\(6\\) is multiplying by \\(6\\).",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-REARRANGE:r5-C",
        "description": "Chose \\(6x\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the division but forgets to undo the + \\(5\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "First term \\(6\\), term-to-term rule \"×\\(3\\) then \\(−4\\)\". Find the 4th term.",
    "options": [
      {
        "text": "\\(162\\)",
        "correct": false,
        "feedback": "Chose \\(162\\). It only multiplies by \\(3\\) each time and leaves out the \"subtract \\(4\\)\" part of the rule: \\(6\\), \\(18\\), \\(54\\), \\(162\\).",
        "misconceptionId": "G9-RATIO:r6-A"
      },
      {
        "text": "\\(110\\)",
        "correct": true,
        "feedback": "Correct. Apply the rule \\(3\\) times: \\(6\\), \\(14\\), \\(38\\), \\(110\\). The 4th term is \\(110\\)."
      },
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). This is the 3rd term: the rule is used one time too few.",
        "misconceptionId": "G9-OTHER:r6-C"
      },
      {
        "text": "\\(326\\)",
        "correct": false,
        "feedback": "Chose \\(326\\). This is the 5th term: the rule is used once too often.",
        "misconceptionId": "G9-OTHER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for generating terms from a two-step term-to-term rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:r6-A",
        "description": "Chose \\(162\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It only multiplies by \\(3\\) each time and leaves out the \"subtract \\(4\\)\" part of the rule: \\(6\\), \\(18\\), \\(54\\), \\(162\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-OTHER:r6-C",
        "description": "Chose \\(38\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — This is the 3rd term: the rule is used one time too few.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r6-D",
        "description": "Chose \\(326\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — This is the 5th term: the rule is used once too often.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "\\(f(x) = 7 − 2x\\) has domain {\\(1\\), \\(2\\), \\(3\\), \\(4\\)}. What is the range of \\(f\\)?",
    "options": [
      {
        "text": "{\\(−15\\), \\(−13\\), \\(−11\\), \\(−9\\)}",
        "correct": false,
        "feedback": "Chose {\\(−15\\), \\(−13\\), \\(−11\\), \\(−9\\)}. It uses \\(−2x − 7\\), taking \\(7\\) instead of adding it.",
        "misconceptionId": "G9-OPSWAP:r7-A"
      },
      {
        "text": "{\\(−1\\), \\(1\\), \\(3\\), \\(5\\)}",
        "correct": true,
        "feedback": "Correct. Putting \\(x = 1\\), \\(2\\), \\(3\\), \\(4\\) into \\(7 − 2x\\) gives \\(5\\), \\(3\\), \\(1\\), \\(−1\\), so the range is {\\(−1\\), \\(1\\), \\(3\\), \\(5\\)}."
      },
      {
        "text": "{\\(1\\), \\(2\\), \\(3\\), \\(4\\)}",
        "correct": false,
        "feedback": "Chose {\\(1\\), \\(2\\), \\(3\\), \\(4\\)}. That is the set of inputs; the range is the set of outputs \\(7 − 2x\\) gives for them.",
        "misconceptionId": "G9-OTHER:r7-C"
      },
      {
        "text": "{\\(−8\\), \\(−6\\), \\(−4\\), \\(−2\\)}",
        "correct": false,
        "feedback": "Chose {\\(−8\\), \\(−6\\), \\(−4\\), \\(−2\\)}. It works out \\(−2x\\) for each input and forgets the \\(7\\).",
        "misconceptionId": "G9-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for listing the range of a function on a small set of inputs.",
    "forward": "In a later chapter the range of a function is read from its graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r7-A",
        "description": "Chose {\\(−15\\), \\(−13\\), \\(−11\\), \\(−9\\)}",
        "rootCause": "Wrong Operation Substituted — It uses \\(−2x − 7\\), taking \\(7\\) instead of adding it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:r7-C",
        "description": "Chose {\\(1\\), \\(2\\), \\(3\\), \\(4\\)}",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the set of inputs; the range is the set of outputs \\(7 − 2x\\) gives for them.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r7-D",
        "description": "Chose {\\(−8\\), \\(−6\\), \\(−4\\), \\(−2\\)}",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(−2x\\) for each input and forgets the \\(7\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "The output of \\(g(x) = 3x + 2\\) is used as the input of \\(f(x) = 6x − 2\\). Which expression in \\(x\\) is the result, fg(\\(x\\))?",
    "options": [
      {
        "text": "\\(9x\\)",
        "correct": false,
        "feedback": "Chose \\(9x\\). It adds the two rules together instead of putting one inside the other.",
        "misconceptionId": "G9-WRONGOP:r8-A"
      },
      {
        "text": "\\(18x\\)",
        "correct": false,
        "feedback": "Chose \\(18x\\). It puts g(\\(x\\)) in without a bracket, so only the \\(x\\) term is multiplied.",
        "misconceptionId": "G9-PARTIAL:r8-B"
      },
      {
        "text": "\\(18x + 10\\)",
        "correct": true,
        "feedback": "Correct. fg(\\(x\\)) = \\(f(3x + 2) = 6(3x + 2) − 2 = 18x + 10\\)."
      },
      {
        "text": "\\(18x^{2} + 6x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(18x^{2} + 6x − 4\\). It multiplies \\(f(x)\\) by g(\\(x\\)); fg(\\(x\\)) means \"\\(f\\) of g(\\(x\\))\", not a product.",
        "misconceptionId": "G9-WRONGOP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a composite of two linear functions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r8-A",
        "description": "Chose \\(9x\\)",
        "rootCause": "Wrong Operation Substituted — It adds the two rules together instead of putting one inside the other.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-PARTIAL:r8-B",
        "description": "Chose \\(18x\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It puts g(\\(x\\)) in without a bracket, so only the \\(x\\) term is multiplied.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-WRONGOP:r8-D",
        "description": "Chose \\(18x^{2} + 6x − 4\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(f(x)\\) by g(\\(x\\)); fg(\\(x\\)) means \"\\(f\\) of g(\\(x\\))\", not a product.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "Plates are stacked on a stand. With the stand, a stack of \\(n\\) plates is \\((8n + 24)\\) mm tall. How many plates make the stack \\(128\\) mm tall?",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. Solve \\(8n + 24 = 128\\): \\(8n = 104\\), so \\(n = 13\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It takes the first term, \\(32\\), away from \\(128\\) and divides by \\(8\\); that counts the steps after the first one, so it is one short.",
        "misconceptionId": "G9-COUNT:r9-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It divides \\(128\\) by \\(8\\) and ignores the \\(24\\).",
        "misconceptionId": "G9-INCOMPLETE:r9-C"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Adding \\(24\\) instead of taking it away gives \\(152\\), and dividing that by \\(8\\) gives \\(19\\).",
        "misconceptionId": "G9-OPSWAP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which term of a linear sequence has a given value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:r9-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Counting Off-By-One — It takes the first term, \\(32\\), away from \\(128\\) and divides by \\(8\\); that counts the steps after the first one, so it is one short.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r9-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(128\\) by \\(8\\) and ignores the \\(24\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OPSWAP:r9-D",
        "description": "Chose \\(19\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(24\\) instead of taking it away gives \\(152\\), and dividing that by \\(8\\) gives \\(19\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Every term of \\(11\\), \\(14\\), \\(17\\), \\(20\\), … is multiplied by \\(2\\) and then \\(3\\) is taken away. Find the nth term of the sequence this makes.",
    "options": [
      {
        "text": "\\(6n + 5\\)",
        "correct": false,
        "feedback": "Chose \\(6n + 5\\). It multiplies only the \\(n\\) term by \\(2\\); the constant \\(8\\) in the original nth term \\(3n + 8\\) must be multiplied too.",
        "misconceptionId": "G9-INCOMPLETE:r10-A"
      },
      {
        "text": "\\(3n + 16\\)",
        "correct": false,
        "feedback": "Chose \\(3n + 16\\). It starts from the new first term, \\(19\\), but keeps the original step of \\(3\\); multiplying by \\(2\\) also multiplies the step, so the new sequence goes up by \\(6\\).",
        "misconceptionId": "G9-WRONGOP:r10-B"
      },
      {
        "text": "\\(6n + 16\\)",
        "correct": false,
        "feedback": "Chose \\(6n + 16\\). It multiplies by \\(2\\) but forgets to subtract \\(3\\).",
        "misconceptionId": "G9-INCOMPLETE:r10-C"
      },
      {
        "text": "\\(6n + 13\\)",
        "correct": true,
        "feedback": "Correct. The original nth term is \\(3n + 8\\), so the new one is \\(2(3n + 8) − 3 = 6n + 16 − 3 = 6n + 13\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the nth term of a sequence made from another.",
    "forward": "In a later chapter a linear sequence is plotted as points on a line whose gradient is the common difference.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r10-A",
        "description": "Chose \\(6n + 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It multiplies only the \\(n\\) term by \\(2\\); the constant \\(8\\) in the original nth term \\(3n + 8\\) must be multiplied too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:r10-B",
        "description": "Chose \\(3n + 16\\)",
        "rootCause": "Wrong Operation Substituted — It starts from the new first term, \\(19\\), but keeps the original step of \\(3\\); multiplying by \\(2\\) also multiplies the step, so the new sequence goes up by \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r10-C",
        "description": "Chose \\(6n + 16\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It multiplies by \\(2\\) but forgets to subtract \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "A table lists the terms of the sequence with nth term \\(n^{3} + 9\\). It starts \\(n = 1\\), term \\(10\\); \\(n = 2\\), term \\(17\\). What is the entry for \\(n = 6\\)?",
    "options": [
      {
        "text": "\\(134\\)",
        "correct": false,
        "feedback": "Chose \\(134\\). It puts in \\(n = 5\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 6\\) goes in.",
        "misconceptionId": "G9-OTHER:r11-A"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). It squares \\(6\\) instead of cubing it.",
        "misconceptionId": "G9-WRONGOP:r11-B"
      },
      {
        "text": "\\(225\\)",
        "correct": true,
        "feedback": "Correct. \\(6^{3} = 216\\), so the term is \\(216 + 9 = 225\\)."
      },
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\). It works out \\(6^{3}\\) and leaves out the \\(9\\).",
        "misconceptionId": "G9-INCOMPLETE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working out a term of a cubic or geometric sequence from its nth term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r11-A",
        "description": "Chose \\(134\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It puts in \\(n = 5\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 6\\) goes in.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-B",
        "description": "Chose \\(45\\)",
        "rootCause": "Wrong Operation Substituted — It squares \\(6\\) instead of cubing it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r11-D",
        "description": "Chose \\(216\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(6^{3}\\) and leaves out the \\(9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "Pictures \\(1\\) to \\(4\\) of a growing dot pattern have \\(5\\), \\(10\\), \\(20\\) and \\(40\\) dots. If the pattern carries on in the same way, how many dots are in picture \\(5\\)?",
    "options": [
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). It adds the last two terms, \\(20 + 40\\), as in a Fibonacci-style sequence, but here each term is \\(2\\) times the one before.",
        "misconceptionId": "G9-PARTIAL:r12-A"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). It adds the first difference, \\(5\\), again, as if the sequence went up by the same amount each time; here each term is \\(2\\) times the one before.",
        "misconceptionId": "G9-PARTIAL:r12-B"
      },
      {
        "text": "\\(80\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(2\\) times the one before, so the 5th term is \\(40 × 2 = 80\\)."
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). It adds \\(2\\) to the last term instead of multiplying it by \\(2\\).",
        "misconceptionId": "G9-OPSWAP:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for continuing a sequence whose differences grow or whose terms multiply.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r12-A",
        "description": "Chose \\(60\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It adds the last two terms, \\(20 + 40\\), as in a Fibonacci-style sequence, but here each term is \\(2\\) times the one before.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-PARTIAL:r12-B",
        "description": "Chose \\(45\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It adds the first difference, \\(5\\), again, as if the sequence went up by the same amount each time; here each term is \\(2\\) times the one before.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-OPSWAP:r12-D",
        "description": "Chose \\(42\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(2\\) to the last term instead of multiplying it by \\(2\\).",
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
  title: "Sequences and Functions — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Term-to-term rules, the nth term of linear, quadratic, cubic and exponential sequences, function notation, domain and range, and inverse and composite functions — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: continuing sequences and term-to-term rules, the nth term of a linear sequence, quadratic, cubic and geometric sequences, function notation, inverse and composite functions, and sequences made from other sequences. No calculator is needed. Write the working on paper before you choose. Two pieces of notation you will see: f⁻¹ means the inverse function, the one that undoes f, and fg(x) means f(g(x)), so g is used first.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
