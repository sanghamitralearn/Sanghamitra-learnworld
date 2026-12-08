// Sequences and Functions — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-sequences-functions-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch7SequencesFunctionsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-7-sequences-functions";
const CHAPTER_NAME = "Sequences and Functions";
const LEVEL = 4;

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
    "tier": "C",
    "question": "A spreadsheet column starts with \\(5\\) in its top cell, and each cell below is the cell above multiplied by \\(2\\), then minus \\(3\\). Which number appears in the 4th cell?",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). It only multiplies by \\(2\\) each time and leaves out the \"subtract \\(3\\)\" part of the rule: \\(5\\), \\(10\\), \\(20\\), \\(40\\).",
        "misconceptionId": "G9-RATIO:w1-A"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). This is the 5th term: the rule is used once too often.",
        "misconceptionId": "G9-OTHER:w1-B"
      },
      {
        "text": "\\(19\\)",
        "correct": true,
        "feedback": "Correct. Apply the rule \\(3\\) times: \\(5\\), \\(7\\), \\(11\\), \\(19\\). The 4th term is \\(19\\)."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). This is the 3rd term: the rule is used one time too few.",
        "misconceptionId": "G9-OTHER:w1-D"
      }
    ],
    "retryHint": "Start from the first term and apply the whole rule, in its order, once for each step to the term asked for.",
    "backward": "Continuing a sequence from its term-to-term rule, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w1-A",
        "description": "Chose \\(40\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It only multiplies by \\(2\\) each time and leaves out the \"subtract \\(3\\)\" part of the rule: \\(5\\), \\(10\\), \\(20\\), \\(40\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-OTHER:w1-B",
        "description": "Chose \\(35\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — This is the 5th term: the rule is used once too often.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:w1-D",
        "description": "Chose \\(11\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — This is the 3rd term: the rule is used one time too few.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "tier": "S",
    "question": "Which number does \\(−3\\) map to under \\(x\\) → \\(2x^{2} + 5\\)?",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). It works out \\(2 × (−3)^{2}\\) and leaves out the \\(5\\).",
        "misconceptionId": "G9-INCOMPLETE:w2-A"
      },
      {
        "text": "\\(23\\)",
        "correct": true,
        "feedback": "Correct. \\((−3)^{2} = 9\\), so the output when the input is \\(−3\\) is \\(2 × 9 + 5 = 23\\)."
      },
      {
        "text": "\\(−13\\)",
        "correct": false,
        "feedback": "Chose \\(−13\\). It squares \\(−3\\) to get \\(−9\\); a negative number squared is positive, \\(9\\).",
        "misconceptionId": "G9-SIGN:w2-C"
      },
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\). It reads \\(x^{2}\\) as \\(2 × x\\).",
        "misconceptionId": "G9-OTHER:w2-D"
      }
    ],
    "retryHint": "Square the input first (a negative number squared is positive), then multiply and add.",
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w2-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(2 × (−3)^{2}\\) and leaves out the \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:w2-C",
        "description": "Chose \\(−13\\)",
        "rootCause": "Sign Error (Negative Numbers) — It squares \\(−3\\) to get \\(−9\\); a negative number squared is positive, \\(9\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:w2-D",
        "description": "Chose \\(−7\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It reads \\(x^{2}\\) as \\(2 × x\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "tier": "C",
    "question": "A bamboo shoot is \\((9n + 1)\\) cm tall \\(n\\) days after it is measured. How much taller is it after \\(27\\) days than after \\(17\\) days?",
    "options": [
      {
        "text": "\\(90\\)",
        "correct": true,
        "feedback": "Correct. The constant \\(1\\) is in both terms and cancels: the difference is \\(9 × (27 − 17) = 9 × 10 = 90\\)."
      },
      {
        "text": "\\(99\\)",
        "correct": false,
        "feedback": "Chose \\(99\\). It counts \\(11\\) terms from the 17th to the 27th, but there are \\(10\\) steps between them.",
        "misconceptionId": "G9-OTHER:w3-B"
      },
      {
        "text": "\\(91\\)",
        "correct": false,
        "feedback": "Chose \\(91\\). It takes \\(1\\) off only one of the terms; the constant is in both, so it cancels and only \\(9 × (27 − 17)\\) is left.",
        "misconceptionId": "G9-CANCEL:w3-C"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). That is \\(27 − 17\\), the change in position; each step adds \\(9\\), so multiply by \\(9\\).",
        "misconceptionId": "G9-WRONGOP:w3-D"
      }
    ],
    "retryHint": "The constant is the same in both terms, so only the \\(n\\) part changes: difference × change in position.",
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w3-B",
        "description": "Chose \\(99\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It counts \\(11\\) terms from the 17th to the 27th, but there are \\(10\\) steps between them.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-CANCEL:w3-C",
        "description": "Chose \\(91\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — It takes \\(1\\) off only one of the terms; the constant is in both, so it cancels and only \\(9 × (27 − 17)\\) is left.",
        "remediation": "Factorise top and bottom fully, then cancel only whole factors that appear on both."
      },
      {
        "misconceptionId": "G9-WRONGOP:w3-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Wrong Operation Substituted — That is \\(27 − 17\\), the change in position; each step adds \\(9\\), so multiply by \\(9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "tier": "C",
    "question": "The function \\(f(x) = 5x + 4\\) is applied to \\(6\\), and then applied again to the answer. What is the final number?",
    "options": [
      {
        "text": "\\(154\\)",
        "correct": false,
        "feedback": "Chose \\(154\\). It uses \\(25x + 4\\), squaring the multiplier but adding \\(4\\) only once; ff(\\(x\\)) = \\(25x + 24\\).",
        "misconceptionId": "G9-MULTIPLIER:w4-A"
      },
      {
        "text": "\\(1156\\)",
        "correct": false,
        "feedback": "Chose \\(1156\\). It squares \\(f(6) = 34\\); ff means \\(f\\) applied twice, not \\(f\\) times \\(f\\).",
        "misconceptionId": "G9-WRONGOP:w4-B"
      },
      {
        "text": "\\(68\\)",
        "correct": false,
        "feedback": "Chose \\(68\\). It doubles \\(f(6) = 34\\); the second step puts \\(34\\) back into \\(f\\).",
        "misconceptionId": "G9-OTHER:w4-C"
      },
      {
        "text": "\\(174\\)",
        "correct": true,
        "feedback": "Correct. \\(f(6) = 34\\), then \\(f(34) = 5 × 34 + 4 = 174\\)."
      }
    ],
    "retryHint": "Work out \\(f\\) of the number, then put that answer into \\(f\\) again.",
    "backward": "Representing a function with a mapping or a machine, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:w4-A",
        "description": "Chose \\(154\\)",
        "rootCause": "Percentage Multiplier Misapplied — It uses \\(25x + 4\\), squaring the multiplier but adding \\(4\\) only once; ff(\\(x\\)) = \\(25x + 24\\).",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      },
      {
        "misconceptionId": "G9-WRONGOP:w4-B",
        "description": "Chose \\(1156\\)",
        "rootCause": "Wrong Operation Substituted — It squares \\(f(6) = 34\\); ff means \\(f\\) applied twice, not \\(f\\) times \\(f\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:w4-C",
        "description": "Chose \\(68\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It doubles \\(f(6) = 34\\); the second step puts \\(34\\) back into \\(f\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "tier": "C",
    "question": "A ball bounces to a fixed fraction of its previous height. Its 1st bounce reaches \\(144\\) cm, its 2nd \\(72\\) cm and its 3rd \\(36\\) cm. Which expression gives the height in cm of bounce \\(n\\)?",
    "options": [
      {
        "text": "\\(216 − 72n\\)",
        "correct": false,
        "feedback": "Chose \\(216 − 72n\\). It uses the first difference as if the sequence were linear; it fits the first two terms only.",
        "misconceptionId": "G9-DEGREE:w5-A"
      },
      {
        "text": "\\(144 × (\\frac{1}{2})^{n − 1}\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(\\frac{1}{2}\\) times the one before and the first term is \\(144\\), so the nth term is \\(144 × (\\frac{1}{2})^{n − 1}\\)."
      },
      {
        "text": "\\(144 × (\\frac{1}{2})^{n}\\)",
        "correct": false,
        "feedback": "Chose \\(144 × (\\frac{1}{2})^{n}\\). It uses the power \\(n\\); when \\(n = 1\\) this gives \\(72\\), not \\(144\\).",
        "misconceptionId": "G9-INDEX:w5-C"
      },
      {
        "text": "\\(72^{n − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(72^{n − 1}\\). It multiplies \\(144\\) by \\(\\frac{1}{2}\\) before raising to the power; only the ratio \\(\\frac{1}{2}\\) is raised to the power.",
        "misconceptionId": "G9-INDEX:w5-D"
      }
    ],
    "retryHint": "Multiply the first term by the ratio raised to the power \\(n − 1\\), and check that \\(n = 1\\) gives the first term.",
    "backward": "Powers and the index laws, from Chapter 1 (Ch1).",
    "forward": "In a later chapter exponential functions, with the variable in the power, are drawn and used for growth and decay.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:w5-A",
        "description": "Chose \\(216 − 72n\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It uses the first difference as if the sequence were linear; it fits the first two terms only.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-INDEX:w5-C",
        "description": "Chose \\(144 × (\\frac{1}{2})^{n}\\)",
        "rootCause": "Exponent Rule Confused — It uses the power \\(n\\); when \\(n = 1\\) this gives \\(72\\), not \\(144\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w5-D",
        "description": "Chose \\(72^{n − 1}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies \\(144\\) by \\(\\frac{1}{2}\\) before raising to the power; only the ratio \\(\\frac{1}{2}\\) is raised to the power.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "tier": "C",
    "question": "Sequence A is \\(9\\), \\(11\\), \\(13\\), … and sequence B is \\(4\\), \\(10\\), \\(16\\), …. Sequence C is made by subtracting each term of B from the matching term of A. What is the nth term of C?",
    "options": [
      {
        "text": "\\(4n − 9\\)",
        "correct": false,
        "feedback": "Chose \\(4n − 9\\). That is \\(B − A\\), the wrong way round; the question asks for \\(A − B\\).",
        "misconceptionId": "G9-WRONGQ:w6-A"
      },
      {
        "text": "\\(9 − 4n\\)",
        "correct": true,
        "feedback": "Correct. \\((2n + 7) − (6n − 2) = 9 − 4n\\)."
      },
      {
        "text": "\\(7 − 4n\\)",
        "correct": false,
        "feedback": "Chose \\(7 − 4n\\). It combines the \\(n\\) terms but keeps only A's constant \\(7\\); B's \\(−2\\) must be subtracted too.",
        "misconceptionId": "G9-INCOMPLETE:w6-C"
      },
      {
        "text": "\\(5 − 4n\\)",
        "correct": false,
        "feedback": "Chose \\(5 − 4n\\). It subtracts B's \\(n\\) term but adds its constant; the whole of B is subtracted, so its constant \\(−2\\) changes sign.",
        "misconceptionId": "G9-PARTIAL:w6-D"
      }
    ],
    "retryHint": "Add or subtract like with like: the \\(n\\) terms together and the numbers together.",
    "backward": "Collecting like terms, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the nth term an + b becomes the straight line \\(y\\) = ax + b, with gradient a.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w6-A",
        "description": "Chose \\(4n − 9\\)",
        "rootCause": "Wrong Value Reported — That is \\(B − A\\), the wrong way round; the question asks for \\(A − B\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w6-C",
        "description": "Chose \\(7 − 4n\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It combines the \\(n\\) terms but keeps only A's constant \\(7\\); B's \\(−2\\) must be subtracted too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-PARTIAL:w6-D",
        "description": "Chose \\(5 − 4n\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It subtracts B's \\(n\\) term but adds its constant; the whole of B is subtracted, so its constant \\(−2\\) changes sign.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "tier": "C",
    "question": "Which term-to-term rule gives the sequence \\(2\\), \\(10\\), \\(34\\), \\(106\\), …?",
    "options": [
      {
        "text": "add \\(8\\)",
        "correct": false,
        "feedback": "Chose add \\(8\\). It fits the first pair only: \\(2 + 8 = 10\\), but \\(10 + 8 = 18\\), not \\(34\\).",
        "misconceptionId": "G9-SIMULT:w7-A"
      },
      {
        "text": "add \\(4\\), then multiply by \\(3\\)",
        "correct": false,
        "feedback": "Chose add \\(4\\), then multiply by \\(3\\). Doing the steps in that order turns \\(2\\) into \\(18\\), not \\(10\\).",
        "misconceptionId": "G9-OTHER:w7-B"
      },
      {
        "text": "subtract \\(4\\), then divide by \\(3\\)",
        "correct": false,
        "feedback": "Chose subtract \\(4\\), then divide by \\(3\\). That rule goes backwards, from each term to the one before it.",
        "misconceptionId": "G9-PARTIAL:w7-C"
      },
      {
        "text": "multiply by \\(3\\), then add \\(4\\)",
        "correct": true,
        "feedback": "Correct. Check every pair: \\(2 × 3 + 4 = 10\\), \\(10 × 3 + 4 = 34\\) and \\(34 × 3 + 4 = 106\\)."
      }
    ],
    "retryHint": "Test each rule on every pair of neighbouring terms, not just the first pair.",
    "backward": "Describing a term-to-term rule, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w7-A",
        "description": "Chose add \\(8\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It fits the first pair only: \\(2 + 8 = 10\\), but \\(10 + 8 = 18\\), not \\(34\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-OTHER:w7-B",
        "description": "Chose add \\(4\\), then multiply by \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Doing the steps in that order turns \\(2\\) into \\(18\\), not \\(10\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-PARTIAL:w7-C",
        "description": "Chose subtract \\(4\\), then divide by \\(3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — That rule goes backwards, from each term to the one before it.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "tier": "C",
    "question": "Which input cannot be used in \\(f(x) = \\frac{20}{(2x + 10)}\\)?",
    "options": [
      {
        "text": "\\(−20\\)",
        "correct": false,
        "feedback": "Chose \\(−20\\). It multiplies \\(−10\\) by \\(2\\) when solving \\(2x + 10 = 0\\); \\(2x = −10\\) means dividing by \\(2\\).",
        "misconceptionId": "G9-WRONGOP:w8-A"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). At \\(x = 0\\) the denominator is \\(10\\), not \\(0\\), so \\(f(0)\\) exists; the problem is where \\(2x + 10 = 0\\).",
        "misconceptionId": "G9-FRACTION:w8-B"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). It looks at the numerator \\(20\\); a fraction only fails when its denominator is \\(0\\).",
        "misconceptionId": "G9-FRACTION:w8-C"
      },
      {
        "text": "\\(−5\\)",
        "correct": true,
        "feedback": "Correct. Division by \\(0\\) is impossible, and \\(2x + 10 = 0\\) when \\(x = −5\\), so \\(−5\\) is left out."
      }
    ],
    "retryHint": "Ask which inputs make the function impossible: dividing by zero, or a square root of a negative number.",
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w8-A",
        "description": "Chose \\(−20\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(−10\\) by \\(2\\) when solving \\(2x + 10 = 0\\); \\(2x = −10\\) means dividing by \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-FRACTION:w8-B",
        "description": "Chose \\(0\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — At \\(x = 0\\) the denominator is \\(10\\), not \\(0\\), so \\(f(0)\\) exists; the problem is where \\(2x + 10 = 0\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:w8-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It looks at the numerator \\(20\\); a fraction only fails when its denominator is \\(0\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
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
    "tier": "S",
    "question": "The terms of a sequence are u(\\(n\\)) = \\(7n + 6\\), where \\(n = 1\\), \\(2\\), \\(3\\), … is the position. What is the value of u(\\(23\\))?",
    "options": [
      {
        "text": "\\(161\\)",
        "correct": false,
        "feedback": "Chose \\(161\\). It works out only the \\(7n\\) part and leaves out the \\(6\\); every term includes the \\(6\\), so add it on.",
        "misconceptionId": "G9-RATIO:d1-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). It reads \\(7n\\) as \\(7 + n\\), so it adds \\(7\\), \\(23\\) and \\(6\\); \\(7n\\) means \\(7 × n\\).",
        "misconceptionId": "G9-WRONGOP:d1-B"
      },
      {
        "text": "\\(167\\)",
        "correct": true,
        "feedback": "Correct. u(\\(23\\)) = \\(7 × 23 + 6 = 167\\)."
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). It puts in \\(n = 22\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 23\\) goes in.",
        "misconceptionId": "G9-OTHER:d1-D"
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d1-A",
        "description": "Chose \\(161\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It works out only the \\(7n\\) part and leaves out the \\(6\\); every term includes the \\(6\\), so add it on.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-WRONGOP:d1-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Wrong Operation Substituted — It reads \\(7n\\) as \\(7 + n\\), so it adds \\(7\\), \\(23\\) and \\(6\\); \\(7n\\) means \\(7 × n\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d1-D",
        "description": "Chose \\(160\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It puts in \\(n = 22\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 23\\) goes in.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "tier": "C",
    "question": "Water runs out of a tank so that after \\(n\\) minutes \\((186 − 6n)\\) litres are left. After how many minutes are exactly \\(60\\) litres left?",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). It takes the first term, \\(180\\), away from \\(60\\) and divides by \\(−6\\); that counts the steps after the first one, so it is one short.",
        "misconceptionId": "G9-COUNT:d2-A"
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). Adding \\(186\\) instead of taking it away gives \\(246\\), and dividing that by \\(6\\) gives \\(41\\).",
        "misconceptionId": "G9-OPSWAP:d2-B"
      },
      {
        "text": "\\(21\\)",
        "correct": true,
        "feedback": "Correct. Solve \\(186 − 6n = 60\\): \\(−6n = −126\\), so \\(n = 21\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It divides \\(60\\) by \\(6\\) and ignores the \\(186\\).",
        "misconceptionId": "G9-INCOMPLETE:d2-D"
      }
    ],
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d2-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Counting Off-By-One — It takes the first term, \\(180\\), away from \\(60\\) and divides by \\(−6\\); that counts the steps after the first one, so it is one short.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-OPSWAP:d2-B",
        "description": "Chose \\(41\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(186\\) instead of taking it away gives \\(246\\), and dividing that by \\(6\\) gives \\(41\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d2-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(60\\) by \\(6\\) and ignores the \\(186\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "tier": "C",
    "question": "\\(f(x) = 4x + 7\\) and \\(g(x) = 2x + 7\\). Some values of g are given in a table: \\(g(7) = 21\\), \\(g(6) = 19\\), \\(g(4) = 15\\). What is fg(\\(5\\))?",
    "options": [
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). It uses g twice and never uses \\(f\\).",
        "misconceptionId": "G9-GRAPHSOLVE:d3-A"
      },
      {
        "text": "\\(75\\)",
        "correct": true,
        "feedback": "Correct. g first: \\(g(5) = 17\\). Then \\(f(17) = 4 × 17 + 7 = 75\\)."
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). It adds \\(f(5) = 27\\) and \\(g(5) = 17\\) instead of putting g(\\(5\\)) into \\(f\\).",
        "misconceptionId": "G9-WRONGOP:d3-C"
      },
      {
        "text": "\\(61\\)",
        "correct": false,
        "feedback": "Chose \\(61\\). It works out gf(\\(5\\)), using \\(f\\) first; in fg(\\(5\\)) the function next to the input, g, is used first.",
        "misconceptionId": "G9-ARITH:d3-D"
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHSOLVE:d3-A",
        "description": "Chose \\(41\\)",
        "rootCause": "Missing Solution When Reading a Graph — It uses g twice and never uses \\(f\\).",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-WRONGOP:d3-C",
        "description": "Chose \\(44\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(f(5) = 27\\) and \\(g(5) = 17\\) instead of putting g(\\(5\\)) into \\(f\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-ARITH:d3-D",
        "description": "Chose \\(61\\)",
        "rootCause": "Computation Error — It works out gf(\\(5\\)), using \\(f\\) first; in fg(\\(5\\)) the function next to the input, g, is used first.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "tier": "S",
    "question": "A spreadsheet column works out \\(f(x) = 9 − 4x\\) for the value \\(x\\) typed into the next column. What does it show when \\(−1.5\\) is typed in?",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. Replace \\(x\\) by \\(−1.5\\): \\(−4 × (−1.5) = 6\\), and \\(6 + 9 = 15\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It works out \\(−4 × (−1.5)\\) and leaves out the \\(9\\).",
        "misconceptionId": "G9-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It uses \\(1.5\\) instead of \\(−1.5\\), losing the minus sign of the input.",
        "misconceptionId": "G9-SIGN:d4-C"
      },
      {
        "text": "\\(3.5\\)",
        "correct": false,
        "feedback": "Chose \\(3.5\\). It adds \\(−4\\) and \\(−1.5\\) instead of multiplying them, then adds \\(9\\).",
        "misconceptionId": "G9-OPSWAP:d4-D"
      }
    ],
    "backward": "Calculating with negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter a linear function is drawn as a straight line, and its range is read from the graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d4-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(−4 × (−1.5)\\) and leaves out the \\(9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:d4-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Sign Error (Negative Numbers) — It uses \\(1.5\\) instead of \\(−1.5\\), losing the minus sign of the input.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OPSWAP:d4-D",
        "description": "Chose \\(3.5\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(−4\\) and \\(−1.5\\) instead of multiplying them, then adds \\(9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "tier": "C",
    "question": "What is the inverse of the function \\(f(x) = \\frac{(x + 1)}{3}\\)?",
    "options": [
      {
        "text": "\\(f\\)⁻¹\\((x) = \\frac{x}{3} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(f\\)⁻¹\\((x) = \\frac{x}{3} + 1\\). It reverses the order of the steps but does not undo them.",
        "misconceptionId": "G9-REVERSE:d5-A"
      },
      {
        "text": "\\(f\\)⁻¹\\((x) = 3x − 1\\)",
        "correct": true,
        "feedback": "Correct. \\(f\\) adds \\(1\\), then divides by \\(3\\). The inverse undoes these in reverse order: multiply by \\(3\\), then take away \\(1\\). So \\(f\\)⁻¹\\((x) = 3x − 1\\)."
      },
      {
        "text": "\\(f\\)⁻¹\\((x) = \\frac{3}{(x + 1)}\\)",
        "correct": false,
        "feedback": "Chose \\(f\\)⁻¹\\((x) = \\frac{3}{(x + 1)}\\). It reads \\(f\\)⁻¹ as \\(1 ÷ f(x)\\); the \\(−1\\) means \"the inverse function\", not a power.",
        "misconceptionId": "G9-INDEX:d5-C"
      },
      {
        "text": "\\(f\\)⁻¹\\((x) = 3x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(f\\)⁻¹\\((x) = 3x − 3\\). It undoes each step but keeps the original order of the steps; the inverse must undo the last step first.",
        "misconceptionId": "G9-PROPORTION:d5-D"
      }
    ],
    "backward": "Representing a function with a mapping or a machine, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REVERSE:d5-A",
        "description": "Chose \\(f\\)⁻¹\\((x) = \\frac{x}{3} + 1\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It reverses the order of the steps but does not undo them.",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      },
      {
        "misconceptionId": "G9-INDEX:d5-C",
        "description": "Chose \\(f\\)⁻¹\\((x) = \\frac{3}{(x + 1)}\\)",
        "rootCause": "Exponent Rule Confused — It reads \\(f\\)⁻¹ as \\(1 ÷ f(x)\\); the \\(−1\\) means \"the inverse function\", not a power.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-PROPORTION:d5-D",
        "description": "Chose \\(f\\)⁻¹\\((x) = 3x − 3\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It undoes each step but keeps the original order of the steps; the inverse must undo the last step first.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "tier": "H",
    "question": "Shapes \\(1\\) to \\(4\\) of a growing counter pattern have \\(2\\), \\(13\\), \\(30\\), \\(53\\) counters, and the count is quadratic in the shape number \\(n\\). Which expression gives the counters in shape \\(n\\)?",
    "options": [
      {
        "text": "\\(3n^{2} + 2n − 3\\)",
        "correct": true,
        "feedback": "Correct. The second differences are all \\(6\\), so \\(a = 3\\). Taking \\(3n^{2}\\) away from each term leaves \\(−1\\), \\(1\\), \\(3\\), \\(5\\), which is \\(2n − 3\\). The nth term is \\(3n^{2} + 2n − 3\\)."
      },
      {
        "text": "\\(3n^{2} + 11n − 12\\)",
        "correct": false,
        "feedback": "Chose \\(3n^{2} + 11n − 12\\). It uses the first difference, \\(11\\), as the number in front of \\(n\\).",
        "misconceptionId": "G9-OTHER:d6-B"
      },
      {
        "text": "\\(3n^{2} − 2n + 1\\)",
        "correct": false,
        "feedback": "Chose \\(3n^{2} − 2n + 1\\). The \\(n\\) term has the wrong sign: after taking \\(3n^{2}\\) away, the rest is \\(−1\\), \\(1\\), \\(3\\), \\(5\\), which changes by \\(2\\) each time.",
        "misconceptionId": "G9-SIGN:d6-C"
      },
      {
        "text": "\\(6n^{2} − 7n + 3\\)",
        "correct": false,
        "feedback": "Chose \\(6n^{2} − 7n + 3\\). It takes the second difference, \\(6\\), as the number in front of \\(n^{2}\\); that number is half the second difference.",
        "misconceptionId": "G9-OTHER:d6-D"
      }
    ],
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d6-B",
        "description": "Chose \\(3n^{2} + 11n − 12\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses the first difference, \\(11\\), as the number in front of \\(n\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIGN:d6-C",
        "description": "Chose \\(3n^{2} − 2n + 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — The \\(n\\) term has the wrong sign: after taking \\(3n^{2}\\) away, the rest is \\(−1\\), \\(1\\), \\(3\\), \\(5\\), which changes by \\(2\\) each time.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:d6-D",
        "description": "Chose \\(6n^{2} − 7n + 3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes the second difference, \\(6\\), as the number in front of \\(n^{2}\\); that number is half the second difference.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "tier": "C",
    "question": "\\(A(n) = 5n + 7\\) gives the terms of sequence A, and \\(B(n) = 4 × A(n) − 8\\). What is B(\\(25\\))?",
    "options": [
      {
        "text": "\\(92\\)",
        "correct": false,
        "feedback": "Chose \\(92\\). It applies B's rule to the position \\(25\\) instead of to the 25th term of A, which is \\(132\\).",
        "misconceptionId": "G9-WRONGOP:d7-A"
      },
      {
        "text": "\\(520\\)",
        "correct": true,
        "feedback": "Correct. Term \\(25\\) of A is \\(5 × 25 + 7 = 132\\). So term \\(25\\) of B is \\(4 × 132 − 8 = 520\\)."
      },
      {
        "text": "\\(132\\)",
        "correct": false,
        "feedback": "Chose \\(132\\). That is the 25th term of A, not of B.",
        "misconceptionId": "G9-OTHER:d7-C"
      },
      {
        "text": "\\(540\\)",
        "correct": false,
        "feedback": "Chose \\(540\\). It uses term \\(26\\) of A, \\(137\\), instead of term \\(25\\).",
        "misconceptionId": "G9-WRONGOP:d7-D"
      }
    ],
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d7-A",
        "description": "Chose \\(92\\)",
        "rootCause": "Wrong Operation Substituted — It applies B's rule to the position \\(25\\) instead of to the 25th term of A, which is \\(132\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d7-C",
        "description": "Chose \\(132\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the 25th term of A, not of B.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d7-D",
        "description": "Chose \\(540\\)",
        "rootCause": "Wrong Operation Substituted — It uses term \\(26\\) of A, \\(137\\), instead of term \\(25\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "tier": "C",
    "question": "On a calculator, the keys \"× \\(2\\), + \\(20\\)\" are pressed twice in a row, starting from a number typed in, and the display ends on \\(36\\). Which number was typed in?",
    "options": [
      {
        "text": "\\(−21\\)",
        "correct": false,
        "feedback": "Chose \\(−21\\). It undoes each step but keeps the original order, dividing by \\(2\\) before taking away \\(20\\): it gets \\(−2\\) after one step, then \\(−21\\).",
        "misconceptionId": "G9-REARRANGE:d8-A"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). It divides \\(36\\) by \\(2\\) twice, getting \\(18\\) and then \\(9\\), and ignores the + \\(20\\) in the rule.",
        "misconceptionId": "G9-INCOMPLETE:d8-B"
      },
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. Undo the steps in reverse order, twice: subtract \\(20\\), then divide by \\(2\\). \\(36 − 20 = 16\\) and \\(16 ÷ 2 = 8\\); then \\(8 − 20 = −12\\) and \\(−12 ÷ 2 = −6\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It undoes the rule only once, so it stops at the middle value.",
        "misconceptionId": "G9-REARRANGE:d8-D"
      }
    ],
    "backward": "Using inverse operations to undo a calculation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d8-A",
        "description": "Chose \\(−21\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes each step but keeps the original order, dividing by \\(2\\) before taking away \\(20\\): it gets \\(−2\\) after one step, then \\(−21\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d8-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(36\\) by \\(2\\) twice, getting \\(18\\) and then \\(9\\), and ignores the + \\(20\\) in the rule.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-REARRANGE:d8-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the rule only once, so it stops at the middle value.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "tier": "T",
    "question": "A piece of metal from a furnace cools steadily: after \\(n\\) minutes its temperature is \\((141 − 8n)\\) °C. After how many whole minutes is it first below \\(59\\) °C?",
    "options": [
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). It adds \\(141\\) to \\(59\\) instead of taking it away: \\((59 + 141) ÷ 8\\) is \\(25\\), so it takes \\(n = 26\\). Take the \\(141\\) away first: \\(−8n &lt; −82\\).",
        "misconceptionId": "G9-OPSWAP:d9-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It solves for the boundary, about \\(10.3\\), but rounds down; term \\(10\\) is not yet less than \\(59\\).",
        "misconceptionId": "G9-ROUND:d9-B"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(141 − 8n = 59\\) gives \\(n = \\frac{41}{4}\\), about \\(10.3\\). The first whole number past that is \\(11\\), and term \\(11\\) is \\(53\\), which is less than \\(59\\)."
      },
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). That is the value of the term, not its position.",
        "misconceptionId": "G9-OTHER:d9-D"
      }
    ],
    "backward": "Solving a linear inequality, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d9-A",
        "description": "Chose \\(26\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(141\\) to \\(59\\) instead of taking it away: \\((59 + 141) ÷ 8\\) is \\(25\\), so it takes \\(n = 26\\).",
        "remediation": "Take the \\(141\\) away first: \\(−8n &lt; −82\\)."
      },
      {
        "misconceptionId": "G9-ROUND:d9-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Rounding or Significant Figures Error — It solves for the boundary, about \\(10.3\\), but rounds down; term \\(10\\) is not yet less than \\(59\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-OTHER:d9-D",
        "description": "Chose \\(53\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the value of the term, not its position.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "tier": "C",
    "question": "A bus leaves the station at \\(7{:}00\\), then one leaves every \\(12\\) minutes, and the last one leaves at \\(10{:}00\\). How many buses leave the station in all?",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. From \\(7{:}00\\) to \\(10{:}00\\) is \\(180\\) minutes, which is \\(15\\) gaps of \\(12\\) minutes. Adding the first one gives \\(15 + 1 = 16\\)."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). That counts the gaps: from \\(7{:}00\\) to \\(10{:}00\\) is \\(180\\) minutes, which is \\(15\\) gaps of \\(12\\) minutes. The first bus comes before the first gap, so add \\(1\\).",
        "misconceptionId": "G9-TIME:d10-B"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). It adds \\(1\\) for each end. But from \\(7{:}00\\) to \\(10{:}00\\) is \\(180\\) minutes, which is \\(15\\) gaps of \\(12\\) minutes, and those steps already reach the last one from the first, so only the first is added: \\(15 + 1\\).",
        "misconceptionId": "G9-WRONGOP:d10-C"
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). It divides \\(600\\) by \\(12\\), which counts from \\(0\\), not from \\(420\\); from \\(7{:}00\\) to \\(10{:}00\\) is \\(180\\) minutes, which is \\(15\\) gaps of \\(12\\) minutes.",
        "misconceptionId": "G9-TIME:d10-D"
      }
    ],
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d10-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — That counts the gaps: from \\(7{:}00\\) to \\(10{:}00\\) is \\(180\\) minutes, which is \\(15\\) gaps of \\(12\\) minutes.",
        "remediation": "The first bus comes before the first gap, so add \\(1\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(1\\) for each end.",
        "remediation": "But from \\(7{:}00\\) to \\(10{:}00\\) is \\(180\\) minutes, which is \\(15\\) gaps of \\(12\\) minutes, and those steps already reach the last one from the first, so only the first is added: \\(15 + 1\\)."
      },
      {
        "misconceptionId": "G9-TIME:d10-D",
        "description": "Chose \\(50\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It divides \\(600\\) by \\(12\\), which counts from \\(0\\), not from \\(420\\); from \\(7{:}00\\) to \\(10{:}00\\) is \\(180\\) minutes, which is \\(15\\) gaps of \\(12\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "tier": "C",
    "question": "A garden border is made of bricks. Border \\(1\\) uses \\(12\\) bricks, border \\(2\\) uses \\(15\\) and border \\(3\\) uses \\(18\\), and the borders grow in the same way. Which border uses \\(171\\) bricks?",
    "options": [
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). It adds the extra \\(9\\) to \\(171\\) instead of taking it away before dividing by \\(3\\).",
        "misconceptionId": "G9-OPSWAP:d11-A"
      },
      {
        "text": "\\(522\\)",
        "correct": false,
        "feedback": "Chose \\(522\\). That is how many bricks border \\(171\\) uses, not which one has \\(171\\).",
        "misconceptionId": "G9-OTHER:d11-B"
      },
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). It divides \\(171\\) by \\(3\\) and ignores the extra \\(9\\) that every border also has.",
        "misconceptionId": "G9-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(54\\)",
        "correct": true,
        "feedback": "Correct. Border \\(n\\) uses \\(3n + 9\\) bricks. Solve \\(3n + 9 = 171\\): \\(3n = 162\\), so \\(n = 54\\)."
      }
    ],
    "backward": "Patterns of shapes made from tiles and matchsticks, from earlier years.",
    "forward": "In a later chapter a linear sequence is plotted as points on a line whose gradient is the common difference.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d11-A",
        "description": "Chose \\(60\\)",
        "rootCause": "Wrong Operation Substituted — It adds the extra \\(9\\) to \\(171\\) instead of taking it away before dividing by \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d11-B",
        "description": "Chose \\(522\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is how many bricks border \\(171\\) uses, not which one has \\(171\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d11-C",
        "description": "Chose \\(57\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(171\\) by \\(3\\) and ignores the extra \\(9\\) that every border also has.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "tier": "S",
    "question": "A sequence has nth term \\(4n + 10\\). What is its term-to-term rule?",
    "options": [
      {
        "text": "add \\(14\\) to each term",
        "correct": false,
        "feedback": "Chose add \\(14\\) to each term. It uses the first term, \\(14\\), as the step; the terms \\(14\\), \\(18\\), \\(22\\), … go up by \\(4\\).",
        "misconceptionId": "G9-PARTIAL:d12-A"
      },
      {
        "text": "add \\(4\\) to each term",
        "correct": true,
        "feedback": "Correct. The terms are \\(14\\), \\(18\\), \\(22\\), …. Each time \\(n\\) goes up by \\(1\\), \\(4n\\) goes up by \\(4\\), so the rule is \"add \\(4\\) to each term\"."
      },
      {
        "text": "multiply each term by \\(4\\)",
        "correct": false,
        "feedback": "Chose multiply each term by \\(4\\). The \\(4\\) in \\(4n\\) means the terms go up by \\(4\\) each time, not that they are multiplied by \\(4\\).",
        "misconceptionId": "G9-PARTIAL:d12-C"
      },
      {
        "text": "multiply the position by \\(4\\), then add \\(10\\)",
        "correct": false,
        "feedback": "Chose multiply the position by \\(4\\), then add \\(10\\). That is the position-to-term rule again; the question asks how one term leads to the next.",
        "misconceptionId": "G9-WRONGQ:d12-D"
      }
    ],
    "backward": "Describing a term-to-term rule, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d12-A",
        "description": "Chose add \\(14\\) to each term",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It uses the first term, \\(14\\), as the step; the terms \\(14\\), \\(18\\), \\(22\\), … go up by \\(4\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-PARTIAL:d12-C",
        "description": "Chose multiply each term by \\(4\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The \\(4\\) in \\(4n\\) means the terms go up by \\(4\\) each time, not that they are multiplied by \\(4\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-WRONGQ:d12-D",
        "description": "Chose multiply the position by \\(4\\), then add \\(10\\)",
        "rootCause": "Wrong Value Reported — That is the position-to-term rule again; the question asks how one term leads to the next.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "tier": "T",
    "question": "Expand and simplify \\(f(x − 3)\\), where \\(f(x) = x^{2} + 2x\\).",
    "options": [
      {
        "text": "\\(x^{2} − 4x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4x − 6\\). It expands \\((x − 3)^{2}\\) as \\(x^{2} − 6x\\) and forgets the last term, \\(3^{2} = 9\\).",
        "misconceptionId": "G9-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(x^{2} − 4x + 3\\)",
        "correct": true,
        "feedback": "Correct. \\(f(x − 3) = (x − 3)^{2} + 2(x − 3) = x^{2} − 6x + 9 + 2x − 6 = x^{2} − 4x + 3\\)."
      },
      {
        "text": "\\(x^{2} + 2x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 2x − 3\\). It takes \\(3\\) from \\(f(x)\\) instead of replacing \\(x\\).",
        "misconceptionId": "G9-WRONGOP:d13-C"
      },
      {
        "text": "\\(x^{2} − 4x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4x + 9\\). It puts \\(x − 3\\) in place of the \\(x\\) in \\(x^{2}\\) but leaves \\(2x\\) as it is; every \\(x\\) must be replaced, so \\(2x\\) becomes \\(2(x − 3)\\).",
        "misconceptionId": "G9-OTHER:d13-D"
      }
    ],
    "backward": "Squaring a bracket such as \\((x + 3)^{2}\\), from Chapter 2 (Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d13-A",
        "description": "Chose \\(x^{2} − 4x − 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It expands \\((x − 3)^{2}\\) as \\(x^{2} − 6x\\) and forgets the last term, \\(3^{2} = 9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:d13-C",
        "description": "Chose \\(x^{2} + 2x − 3\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(3\\) from \\(f(x)\\) instead of replacing \\(x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d13-D",
        "description": "Chose \\(x^{2} − 4x + 9\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It puts \\(x − 3\\) in place of the \\(x\\) in \\(x^{2}\\) but leaves \\(2x\\) as it is; every \\(x\\) must be replaced, so \\(2x\\) becomes \\(2(x − 3)\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "tier": "T",
    "question": "Two runners count their total laps: runner A has \\(40\\) in week \\(1\\) and adds \\(6\\) a week; runner B has \\(2\\) in week \\(1\\) and adds \\(12\\) a week. In which week is B's total first bigger?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. The nth terms are \\(A = 6n + 34\\) and \\(B = 12n − 10\\). B gains \\(6\\) on A each step and starts \\(38\\) behind. At \\(n = 8\\), \\(B = 86\\) and \\(A = 82\\), and B is bigger for the first time."
      },
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). That is how far B starts behind A; B closes the gap by \\(6\\) each step, and the question asks when it has closed it.",
        "misconceptionId": "G9-WRONGQ:d14-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It solves \\(A = B\\), gets about \\(7.3\\), and rounds down; at \\(7\\) B has only \\(74\\) against A's \\(76\\), so the first whole number past the crossing is the one above.",
        "misconceptionId": "G9-NUMSET:d14-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It divides the starting gap of \\(38\\) by B's step of \\(12\\) and takes the next whole number, but A is moving too: B only gains \\(6\\) on A each step.",
        "misconceptionId": "G9-NUMSET:d14-D"
      }
    ],
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d14-B",
        "description": "Chose \\(38\\)",
        "rootCause": "Wrong Value Reported — That is how far B starts behind A; B closes the gap by \\(6\\) each step, and the question asks when it has closed it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-NUMSET:d14-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Number Set Classification Confused — It solves \\(A = B\\), gets about \\(7.3\\), and rounds down; at \\(7\\) B has only \\(74\\) against A's \\(76\\), so the first whole number past the crossing is the one above.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d14-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Number Set Classification Confused — It divides the starting gap of \\(38\\) by B's step of \\(12\\) and takes the next whole number, but A is moving too: B only gains \\(6\\) on A each step.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "tier": "S",
    "question": "The volume of a crystal after \\(n\\) days is \\((n^{3} + 2)\\) mm³. Find the volume after \\(7\\) days.",
    "options": [
      {
        "text": "\\(218\\)",
        "correct": false,
        "feedback": "Chose \\(218\\). It puts in \\(n = 6\\), one day short, as if the first day were not counted; \\(n\\) is the number of days itself, so \\(n = 7\\) goes in.",
        "misconceptionId": "G9-PROPORTION:d15-A"
      },
      {
        "text": "\\(343\\)",
        "correct": false,
        "feedback": "Chose \\(343\\). It works out \\(7^{3}\\) and leaves out the \\(2\\).",
        "misconceptionId": "G9-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(345\\)",
        "correct": true,
        "feedback": "Correct. \\(7^{3} = 343\\), so the term is \\(343 + 2 = 345\\)."
      },
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). It squares \\(7\\) instead of cubing it.",
        "misconceptionId": "G9-WRONGOP:d15-D"
      }
    ],
    "backward": "Powers and the index laws, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:d15-A",
        "description": "Chose \\(218\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It puts in \\(n = 6\\), one day short, as if the first day were not counted; \\(n\\) is the number of days itself, so \\(n = 7\\) goes in.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d15-B",
        "description": "Chose \\(343\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(7^{3}\\) and leaves out the \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:d15-D",
        "description": "Chose \\(51\\)",
        "rootCause": "Wrong Operation Substituted — It squares \\(7\\) instead of cubing it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "tier": "S",
    "question": "The height in metres above street level of a lift that has passed \\(n\\) floors, starting from a basement, is \\(3n − 9\\). Find its height after \\(39\\) floors.",
    "options": [
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Adding \\(−9\\) to \\(39\\) first gives \\(30\\), and multiplying that by \\(3\\) gives \\(90\\); the multiplication comes first.",
        "misconceptionId": "G9-WRONGOP:d16-A"
      },
      {
        "text": "\\(105\\)",
        "correct": false,
        "feedback": "Chose \\(105\\). It puts in \\(n = 38\\), one floor short, as if the first floor were not counted; \\(n\\) is the number of floors itself, so \\(n = 39\\) goes in.",
        "misconceptionId": "G9-COUNT:d16-B"
      },
      {
        "text": "\\(117\\)",
        "correct": false,
        "feedback": "Chose \\(117\\). It works out \\(3 × 39\\) and leaves out the \\(−9\\).",
        "misconceptionId": "G9-INCOMPLETE:d16-C"
      },
      {
        "text": "\\(108\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(n = 39\\): \\(3 × 39 − 9 = 108\\)."
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d16-A",
        "description": "Chose \\(90\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(−9\\) to \\(39\\) first gives \\(30\\), and multiplying that by \\(3\\) gives \\(90\\); the multiplication comes first.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-COUNT:d16-B",
        "description": "Chose \\(105\\)",
        "rootCause": "Counting Off-By-One — It puts in \\(n = 38\\), one floor short, as if the first floor were not counted; \\(n\\) is the number of floors itself, so \\(n = 39\\) goes in.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d16-C",
        "description": "Chose \\(117\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(3 × 39\\) and leaves out the \\(−9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "tier": "H",
    "question": "The area of design \\(n\\) in a tiling catalogue is \\(a × n^{2} + b\\) square centimetres, for fixed numbers a and b. Design \\(1\\) has area \\(6\\) cm² and design \\(5\\) has area \\(126\\) cm². What is the area of design \\(8\\), in cm²?",
    "options": [
      {
        "text": "\\(320\\)",
        "correct": false,
        "feedback": "Chose \\(320\\). It works out \\(5 × 8^{2}\\) and forgets to add \\(b = 1\\).",
        "misconceptionId": "G9-INCOMPLETE:d17-A"
      },
      {
        "text": "\\(321\\)",
        "correct": true,
        "feedback": "Correct. The 5th value minus the 1st is a(\\(25 − 1\\)), so \\(120 = 24a\\) and \\(a = 5\\); then \\(b = 6 − 5 × 1 = 1\\). For \\(n = 8\\): \\(5 × 64 + 1 = 321\\)."
      },
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\). It shares the change of \\(120\\) over \\(4\\) equal steps, as if the terms were linear; with \\(n^{2}\\) the change is \\(a × (25 − 1)\\).",
        "misconceptionId": "G9-RATIO:d17-C"
      },
      {
        "text": "\\(319\\)",
        "correct": false,
        "feedback": "Chose \\(319\\). It finds \\(a = 5\\) and \\(b = 1\\) but then uses − b for \\(n = 8\\).",
        "misconceptionId": "G9-OTHER:d17-D"
      }
    ],
    "backward": "Squares, cubes and their roots, from Stage 9 (S9-Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d17-A",
        "description": "Chose \\(320\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(5 × 8^{2}\\) and forgets to add \\(b = 1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATIO:d17-C",
        "description": "Chose \\(216\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It shares the change of \\(120\\) over \\(4\\) equal steps, as if the terms were linear; with \\(n^{2}\\) the change is \\(a × (25 − 1)\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-OTHER:d17-D",
        "description": "Chose \\(319\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It finds \\(a = 5\\) and \\(b = 1\\) but then uses − b for \\(n = 8\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "tier": "H",
    "question": "A sequence follows the rule \"multiply by m, then add c\". Three terms in a row are \\(3\\), \\(7\\), \\(19\\). What is the term two places after \\(19\\)?",
    "options": [
      {
        "text": "\\(163\\)",
        "correct": true,
        "feedback": "Correct. Here \\(m = (19 − 7) ÷ (7 − 3) = 3\\) and \\(c = 7 − 3 × 3 = −2\\). Next: \\(3 × 19 − 2 = 55\\), then \\(3 × 55 − 2 = 163\\)."
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). That is the next term only; the question asks for the term two places on, so apply the rule once more.",
        "misconceptionId": "G9-WRONGQ:d18-B"
      },
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). It continues with the same difference, \\(12\\); the rule includes a multiplication, so the differences change. Here \\(m = (19 − 7) ÷ (7 − 3) = 3\\) and \\(c = 7 − 3 × 3 = −2\\).",
        "misconceptionId": "G9-OTHER:d18-C"
      },
      {
        "text": "\\(73\\)",
        "correct": false,
        "feedback": "Chose \\(73\\). It swaps the two numbers, using \"× \\(−2\\), then + \\(3\\)\"; \\(m = (19 − 7) ÷ (7 − 3) = 3\\) and \\(c = 7 − 3 × 3 = −2\\).",
        "misconceptionId": "G9-SWAP:d18-D"
      }
    ],
    "backward": "Solving simultaneous linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d18-B",
        "description": "Chose \\(55\\)",
        "rootCause": "Wrong Value Reported — That is the next term only; the question asks for the term two places on, so apply the rule once more.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-OTHER:d18-C",
        "description": "Chose \\(43\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It continues with the same difference, \\(12\\); the rule includes a multiplication, so the differences change.",
        "remediation": "Here \\(m = (19 − 7) ÷ (7 − 3) = 3\\) and \\(c = 7 − 3 × 3 = −2\\)."
      },
      {
        "misconceptionId": "G9-SWAP:d18-D",
        "description": "Chose \\(73\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the two numbers, using \"× \\(−2\\), then + \\(3\\)\"; \\(m = (19 − 7) ÷ (7 − 3) = 3\\) and \\(c = 7 − 3 × 3 = −2\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "tier": "H",
    "question": "The function h applies \\(g(x) = x + 8\\) first and then \\(f(x) = 5x + 9\\). Which expression is h⁻¹\\((x)\\)?",
    "options": [
      {
        "text": "\\(5x + 49\\)",
        "correct": false,
        "feedback": "Chose \\(5x + 49\\). That is the combined function itself, \\(5x + 49\\); the inverse undoes it.",
        "misconceptionId": "G9-PROPORTION:d19-A"
      },
      {
        "text": "\\(x − 49\\)",
        "correct": false,
        "feedback": "Chose \\(x − 49\\). It undoes the \\(49\\) but not the × \\(5\\); divide by \\(5\\) as well.",
        "misconceptionId": "G9-PARTIAL:d19-B"
      },
      {
        "text": "\\(\\frac{(x + 49)}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 49)}{5}\\). It keeps the \\(49\\) with its own sign; undoing it means the opposite sign.",
        "misconceptionId": "G9-REARRANGE:d19-C"
      },
      {
        "text": "\\(\\frac{(x − 49)}{5}\\)",
        "correct": true,
        "feedback": "Correct. The combined function is \\(5(x + 8) + 9 = 5x + 49\\). Undo it: take away \\(49\\), then divide by \\(5\\), so the inverse is \\(\\frac{(x − 49)}{5}\\)."
      }
    ],
    "backward": "Using inverse operations to undo a calculation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:d19-A",
        "description": "Chose \\(5x + 49\\)",
        "rootCause": "Direct and Inverse Proportion Confused — That is the combined function itself, \\(5x + 49\\); the inverse undoes it.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-PARTIAL:d19-B",
        "description": "Chose \\(x − 49\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It undoes the \\(49\\) but not the × \\(5\\); divide by \\(5\\) as well.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-REARRANGE:d19-C",
        "description": "Chose \\(\\frac{(x + 49)}{5}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It keeps the \\(49\\) with its own sign; undoing it means the opposite sign.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "tier": "H",
    "question": "For a linear function \\(f(x)\\) = ax + b, you are told that \\(f(1) = 11\\) and ff(\\(1\\)) = \\(61\\). What is \\(f(6)\\)?",
    "options": [
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). It assumes \\(f\\) has no constant and takes \\(a = 11 ÷ 1\\); two points are needed to find both a and b.",
        "misconceptionId": "G9-OTHER:d20-A"
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). It finds \\(a = 5\\) and \\(b = 6\\) but swaps them, working out \\(6 × 6 + 5\\).",
        "misconceptionId": "G9-SWAP:d20-B"
      },
      {
        "text": "\\(261\\)",
        "correct": false,
        "feedback": "Chose \\(261\\). It takes \\(a = 61 − 11 = 50\\) without dividing by the change in \\(x\\), \\(11 − 1 = 10\\).",
        "misconceptionId": "G9-INCOMPLETE:d20-C"
      },
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. Here ff(\\(1\\)) = \\(f(11) = 61\\), so \\(f\\) goes from \\(11\\) at \\(x = 1\\) to \\(61\\) at \\(x = 11\\): \\(a = (61 − 11) ÷ (11 − 1) = 5\\) and \\(b = 11 − 5 × 1 = 6\\). \\(f(6) = 5 × 6 + 6 = 36\\)."
      }
    ],
    "backward": "Solving simultaneous linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d20-A",
        "description": "Chose \\(66\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It assumes \\(f\\) has no constant and takes \\(a = 11 ÷ 1\\); two points are needed to find both a and b.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SWAP:d20-B",
        "description": "Chose \\(41\\)",
        "rootCause": "Values Swapped (Order Confused) — It finds \\(a = 5\\) and \\(b = 6\\) but swaps them, working out \\(6 × 6 + 5\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d20-C",
        "description": "Chose \\(261\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes \\(a = 61 − 11 = 50\\) without dividing by the change in \\(x\\), \\(11 − 1 = 10\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "\\(A = 79\\), \\(81\\), \\(83\\), … and \\(B = 18\\), \\(28\\), \\(38\\), … are linear sequences. At which position is B first bigger than A?",
    "options": [
      {
        "text": "\\(98\\)",
        "correct": false,
        "feedback": "Chose \\(98\\). That is B's value when it first passes A, not the term number.",
        "misconceptionId": "G9-OTHER:r1-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It divides the starting gap of \\(61\\) by B's step of \\(10\\) and takes the next whole number, but A is moving too: B only gains \\(8\\) on A each step.",
        "misconceptionId": "G9-NUMSET:r1-B"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. The nth terms are \\(A = 2n + 77\\) and \\(B = 10n + 8\\). B gains \\(8\\) on A each step and starts \\(61\\) behind. At \\(n = 9\\), \\(B = 98\\) and \\(A = 95\\), and B is bigger for the first time."
      },
      {
        "text": "\\(61\\)",
        "correct": false,
        "feedback": "Chose \\(61\\). That is how far B starts behind A; B closes the gap by \\(8\\) each step, and the question asks when it has closed it.",
        "misconceptionId": "G9-WRONGQ:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where one linear sequence first passes another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r1-A",
        "description": "Chose \\(98\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is B's value when it first passes A, not the term number.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-NUMSET:r1-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Number Set Classification Confused — It divides the starting gap of \\(61\\) by B's step of \\(10\\) and takes the next whole number, but A is moving too: B only gains \\(8\\) on A each step.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-WRONGQ:r1-D",
        "description": "Chose \\(61\\)",
        "rootCause": "Wrong Value Reported — That is how far B starts behind A; B closes the gap by \\(8\\) each step, and the question asks when it has closed it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "A club's members each year follow the rule \"multiply by m, then add c\". Three years in a row it has \\(9\\), \\(28\\) and \\(85\\) members. How many members will it have two years after that?",
    "options": [
      {
        "text": "\\(769\\)",
        "correct": true,
        "feedback": "Correct. Here \\(m = (85 − 28) ÷ (28 − 9) = 3\\) and \\(c = 28 − 3 × 9 = 1\\). Next: \\(3 × 85 + 1 = 256\\), then \\(3 × 256 + 1 = 769\\)."
      },
      {
        "text": "\\(199\\)",
        "correct": false,
        "feedback": "Chose \\(199\\). It continues with the same difference, \\(57\\); the rule includes a multiplication, so the differences change. Here \\(m = (85 − 28) ÷ (28 − 9) = 3\\) and \\(c = 28 − 3 × 9 = 1\\).",
        "misconceptionId": "G9-OTHER:r2-B"
      },
      {
        "text": "\\(91\\)",
        "correct": false,
        "feedback": "Chose \\(91\\). It swaps the two numbers, using \"× \\(1\\), then + \\(3\\)\"; \\(m = (85 − 28) ÷ (28 − 9) = 3\\) and \\(c = 28 − 3 × 9 = 1\\).",
        "misconceptionId": "G9-SWAP:r2-C"
      },
      {
        "text": "\\(765\\)",
        "correct": false,
        "feedback": "Chose \\(765\\). It multiplies by \\(3\\) twice but forgets to add \\(1\\) each time.",
        "misconceptionId": "G9-INCOMPLETE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a term-to-term rule and using it twice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r2-B",
        "description": "Chose \\(199\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It continues with the same difference, \\(57\\); the rule includes a multiplication, so the differences change.",
        "remediation": "Here \\(m = (85 − 28) ÷ (28 − 9) = 3\\) and \\(c = 28 − 3 × 9 = 1\\)."
      },
      {
        "misconceptionId": "G9-SWAP:r2-C",
        "description": "Chose \\(91\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the two numbers, using \"× \\(1\\), then + \\(3\\)\"; \\(m = (85 − 28) ÷ (28 − 9) = 3\\) and \\(c = 28 − 3 × 9 = 1\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r2-D",
        "description": "Chose \\(765\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It multiplies by \\(3\\) twice but forgets to add \\(1\\) each time.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "A table gives the first terms of a quadratic sequence: \\(n = 1\\), term \\(−6\\); \\(n = 2\\), term \\(−1\\); \\(n = 3\\), term \\(10\\); \\(n = 4\\), term \\(27\\). Find an expression for the nth term.",
    "options": [
      {
        "text": "\\(3n^{2} − 4n − 5\\)",
        "correct": true,
        "feedback": "Correct. The second differences are all \\(6\\), so \\(a = 3\\). Taking \\(3n^{2}\\) away from each term leaves \\(−9\\), \\(−13\\), \\(−17\\), \\(−21\\), which is \\(−4n − 5\\). The nth term is \\(3n^{2} − 4n − 5\\)."
      },
      {
        "text": "\\(3n^{2} − 4n − 6\\)",
        "correct": false,
        "feedback": "Chose \\(3n^{2} − 4n − 6\\). It takes the first term, \\(−6\\), as the constant; when \\(n = 1\\) this gives \\(−7\\), not \\(−6\\).",
        "misconceptionId": "G9-OTHER:r3-B"
      },
      {
        "text": "\\(3n^{2} + 4n − 13\\)",
        "correct": false,
        "feedback": "Chose \\(3n^{2} + 4n − 13\\). The \\(n\\) term has the wrong sign: after taking \\(3n^{2}\\) away, the rest is \\(−9\\), \\(−13\\), \\(−17\\), \\(−21\\), which changes by \\(−4\\) each time.",
        "misconceptionId": "G9-SIGN:r3-C"
      },
      {
        "text": "\\(3n^{2} + 5n − 14\\)",
        "correct": false,
        "feedback": "Chose \\(3n^{2} + 5n − 14\\). It uses the first difference, \\(5\\), as the number in front of \\(n\\).",
        "misconceptionId": "G9-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the nth term of a quadratic sequence that has an \\(n\\) term and a number term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r3-B",
        "description": "Chose \\(3n^{2} − 4n − 6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes the first term, \\(−6\\), as the constant; when \\(n = 1\\) this gives \\(−7\\), not \\(−6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIGN:r3-C",
        "description": "Chose \\(3n^{2} + 4n − 13\\)",
        "rootCause": "Sign Error (Negative Numbers) — The \\(n\\) term has the wrong sign: after taking \\(3n^{2}\\) away, the rest is \\(−9\\), \\(−13\\), \\(−17\\), \\(−21\\), which changes by \\(−4\\) each time.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:r3-D",
        "description": "Chose \\(3n^{2} + 5n − 14\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses the first difference, \\(5\\), as the number in front of \\(n\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "Tables are pushed together in a line. One table seats \\(6\\) people, two tables seat \\(8\\) and three tables seat \\(10\\). How many tables are needed to seat exactly \\(162\\) people?",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). It divides \\(162\\) by \\(6\\), the count for the first one, but each new one adds only \\(2\\).",
        "misconceptionId": "G9-INCOMPLETE:r4-A"
      },
      {
        "text": "\\(83\\)",
        "correct": false,
        "feedback": "Chose \\(83\\). It adds the extra \\(4\\) to \\(162\\) instead of taking it away before dividing by \\(2\\).",
        "misconceptionId": "G9-OPSWAP:r4-B"
      },
      {
        "text": "\\(79\\)",
        "correct": true,
        "feedback": "Correct. A row of \\(n\\) tables seats \\(2n + 4\\) people. Solve \\(2n + 4 = 162\\): \\(2n = 158\\), so \\(n = 79\\)."
      },
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). It uses \\(2n + 6\\), with the first count as the number added, so the answer comes out one short.",
        "misconceptionId": "G9-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which pattern in a growing pattern uses a given number of pieces.",
    "forward": "In a later chapter a linear sequence is plotted as points on a line whose gradient is the common difference.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r4-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(162\\) by \\(6\\), the count for the first one, but each new one adds only \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OPSWAP:r4-B",
        "description": "Chose \\(83\\)",
        "rootCause": "Wrong Operation Substituted — It adds the extra \\(4\\) to \\(162\\) instead of taking it away before dividing by \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:r4-D",
        "description": "Chose \\(78\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses \\(2n + 6\\), with the first count as the number added, so the answer comes out one short.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "A sequence has nth term \\(a × n^{2} + b\\), where a and b are numbers. Its 2nd term is \\(24\\) and its 6th term is \\(120\\). What is its 8th term?",
    "options": [
      {
        "text": "\\(180\\)",
        "correct": false,
        "feedback": "Chose \\(180\\). It finds \\(a = 3\\) and \\(b = 12\\) but then uses − b for \\(n = 8\\).",
        "misconceptionId": "G9-OTHER:r5-A"
      },
      {
        "text": "\\(204\\)",
        "correct": true,
        "feedback": "Correct. The 6th value minus the 2nd is a(\\(36 − 4\\)), so \\(96 = 32a\\) and \\(a = 3\\); then \\(b = 24 − 3 × 4 = 12\\). For \\(n = 8\\): \\(3 × 64 + 12 = 204\\)."
      },
      {
        "text": "\\(168\\)",
        "correct": false,
        "feedback": "Chose \\(168\\). It draws a straight line through the two terms; the terms are quadratic, so the gaps grow. Here the 6th value minus the 2nd is a(\\(36 − 4\\)), so \\(96 = 32a\\) and \\(a = 3\\); then \\(b = 24 − 3 × 4 = 12\\).",
        "misconceptionId": "G9-QUADRATIC:r5-C"
      },
      {
        "text": "\\(192\\)",
        "correct": false,
        "feedback": "Chose \\(192\\). It works out \\(3 × 8^{2}\\) and forgets to add \\(b = 12\\).",
        "misconceptionId": "G9-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a quadratic nth term from two terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r5-A",
        "description": "Chose \\(180\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It finds \\(a = 3\\) and \\(b = 12\\) but then uses − b for \\(n = 8\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-QUADRATIC:r5-C",
        "description": "Chose \\(168\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It draws a straight line through the two terms; the terms are quadratic, so the gaps grow.",
        "remediation": "Here the 6th value minus the 2nd is a(\\(36 − 4\\)), so \\(96 = 32a\\) and \\(a = 3\\); then \\(b = 24 − 3 × 4 = 12\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r5-D",
        "description": "Chose \\(192\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(3 × 8^{2}\\) and forgets to add \\(b = 12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "Replace each \\(x\\) in \\(f(x) = x^{2} + 6x\\) by \\(x − 5\\). Which expression equals \\(f(x − 5)\\) once the brackets are removed?",
    "options": [
      {
        "text": "\\(x^{2} − 4x − 5\\)",
        "correct": true,
        "feedback": "Correct. \\(f(x − 5) = (x − 5)^{2} + 6(x − 5) = x^{2} − 10x + 25 + 6x − 30 = x^{2} − 4x − 5\\)."
      },
      {
        "text": "\\(x^{2} − 4x + 25\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4x + 25\\). It puts \\(x − 5\\) in place of the \\(x\\) in \\(x^{2}\\) but leaves \\(6x\\) as it is; every \\(x\\) must be replaced, so \\(6x\\) becomes \\(6(x − 5)\\).",
        "misconceptionId": "G9-OTHER:r6-B"
      },
      {
        "text": "\\(x^{2} + 6x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 6x − 5\\). It writes \\((x − 5)^{2}\\) as \\(x^{2} + 25\\); the middle term \\(−10x\\) is missing.",
        "misconceptionId": "G9-MIDDLE:r6-C"
      },
      {
        "text": "\\(x^{2} + x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + x − 5\\). It expands \\((x − 5)^{2}\\) with a middle term of only \\(−5x\\); the middle term is \\(−10x\\), twice that.",
        "misconceptionId": "G9-MIDDLE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a quadratic function with a changed input.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r6-B",
        "description": "Chose \\(x^{2} − 4x + 25\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It puts \\(x − 5\\) in place of the \\(x\\) in \\(x^{2}\\) but leaves \\(6x\\) as it is; every \\(x\\) must be replaced, so \\(6x\\) becomes \\(6(x − 5)\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-MIDDLE:r6-C",
        "description": "Chose \\(x^{2} + 6x − 5\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It writes \\((x − 5)^{2}\\) as \\(x^{2} + 25\\); the middle term \\(−10x\\) is missing.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-MIDDLE:r6-D",
        "description": "Chose \\(x^{2} + x − 5\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It expands \\((x − 5)^{2}\\) with a middle term of only \\(−5x\\); the middle term is \\(−10x\\), twice that.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "Hema has ₹\\(22\\) in a jar and adds ₹\\(4\\) every week, so after \\(n\\) weeks the jar holds \\(4n + 22\\) rupees. After how many weeks does the jar first hold more than ₹\\(360\\)?",
    "options": [
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). It solves for the boundary, about \\(84.5\\), but rounds down; term \\(84\\) is not yet greater than \\(360\\).",
        "misconceptionId": "G9-ROUND:r7-A"
      },
      {
        "text": "\\(91\\)",
        "correct": false,
        "feedback": "Chose \\(91\\). It leaves out the \\(22\\) in the nth term and solves \\(4n &gt; 360\\): \\(360 ÷ 4\\) is exactly \\(90\\), so it takes \\(n = 91\\).",
        "misconceptionId": "G9-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(362\\)",
        "correct": false,
        "feedback": "Chose \\(362\\). That is the value of the term, not its position.",
        "misconceptionId": "G9-OTHER:r7-C"
      },
      {
        "text": "\\(85\\)",
        "correct": true,
        "feedback": "Correct. \\(4n + 22 = 360\\) gives \\(n = \\frac{169}{2}\\), about \\(84.5\\). The first whole number past that is \\(85\\), and term \\(85\\) is \\(362\\), which is greater than \\(360\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first term of a linear sequence past a given value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r7-A",
        "description": "Chose \\(84\\)",
        "rootCause": "Rounding or Significant Figures Error — It solves for the boundary, about \\(84.5\\), but rounds down; term \\(84\\) is not yet greater than \\(360\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r7-B",
        "description": "Chose \\(91\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It leaves out the \\(22\\) in the nth term and solves \\(4n &gt; 360\\): \\(360 ÷ 4\\) is exactly \\(90\\), so it takes \\(n = 91\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:r7-C",
        "description": "Chose \\(362\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the value of the term, not its position.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "\\(f(x) = 4x + 2\\) and \\(g(x) = x + 7\\). Find (fg)⁻¹\\((x)\\).",
    "options": [
      {
        "text": "\\(\\frac{(x − 30)}{4}\\)",
        "correct": true,
        "feedback": "Correct. The combined function is \\(4(x + 7) + 2 = 4x + 30\\). Undo it: take away \\(30\\), then divide by \\(4\\), so the inverse is \\(\\frac{(x − 30)}{4}\\)."
      },
      {
        "text": "\\(x − 30\\)",
        "correct": false,
        "feedback": "Chose \\(x − 30\\). It undoes the \\(30\\) but not the × \\(4\\); divide by \\(4\\) as well.",
        "misconceptionId": "G9-PARTIAL:r8-B"
      },
      {
        "text": "\\(\\frac{(x − 9)}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 9)}{4}\\). It undoes g first and then \\(f\\); \\(f\\) was done last, so it is undone first: take away \\(2\\), divide by \\(4\\), then take away \\(7\\).",
        "misconceptionId": "G9-REARRANGE:r8-C"
      },
      {
        "text": "\\(4x + 30\\)",
        "correct": false,
        "feedback": "Chose \\(4x + 30\\). That is the combined function itself, \\(4x + 30\\); the inverse undoes it.",
        "misconceptionId": "G9-PROPORTION:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the inverse of a composite function.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r8-B",
        "description": "Chose \\(x − 30\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It undoes the \\(30\\) but not the × \\(4\\); divide by \\(4\\) as well.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-REARRANGE:r8-C",
        "description": "Chose \\(\\frac{(x − 9)}{4}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes g first and then \\(f\\); \\(f\\) was done last, so it is undone first: take away \\(2\\), divide by \\(4\\), then take away \\(7\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-PROPORTION:r8-D",
        "description": "Chose \\(4x + 30\\)",
        "rootCause": "Direct and Inverse Proportion Confused — That is the combined function itself, \\(4x + 30\\); the inverse undoes it.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "A stack of \\(n\\) plates on its stand is \\((4n + 20)\\) mm tall, stand included. The stack is \\(168\\) mm tall. How many plates are in it?",
    "options": [
      {
        "text": "\\(47\\)",
        "correct": false,
        "feedback": "Chose \\(47\\). Adding \\(20\\) instead of taking it away gives \\(188\\), and dividing that by \\(4\\) gives \\(47\\).",
        "misconceptionId": "G9-OPSWAP:r9-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It divides \\(168\\) by the first term, \\(24\\), as if every term added a whole first term; each term changes by \\(4\\).",
        "misconceptionId": "G9-PARTIAL:r9-B"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). It takes the first term, \\(24\\), away from \\(168\\) and divides by \\(4\\); that counts the steps after the first one, so it is one short.",
        "misconceptionId": "G9-COUNT:r9-C"
      },
      {
        "text": "\\(37\\)",
        "correct": true,
        "feedback": "Correct. Solve \\(4n + 20 = 168\\): \\(4n = 148\\), so \\(n = 37\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which term of a linear sequence has a given value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r9-A",
        "description": "Chose \\(47\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(20\\) instead of taking it away gives \\(188\\), and dividing that by \\(4\\) gives \\(47\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-PARTIAL:r9-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It divides \\(168\\) by the first term, \\(24\\), as if every term added a whole first term; each term changes by \\(4\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-COUNT:r9-C",
        "description": "Chose \\(36\\)",
        "rootCause": "Counting Off-By-One — It takes the first term, \\(24\\), away from \\(168\\) and divides by \\(4\\); that counts the steps after the first one, so it is one short.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "A linear function \\(f\\) turns \\(3\\) into \\(18\\), and turns \\(18\\) into \\(78\\). What does \\(f\\) turn \\(8\\) into?",
    "options": [
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). It finds \\(a = 4\\) and \\(b = 6\\) but swaps them, working out \\(6 × 8 + 4\\).",
        "misconceptionId": "G9-SWAP:r10-A"
      },
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). It finds \\(a = 4\\) and \\(b = 6\\) but then uses − b.",
        "misconceptionId": "G9-OTHER:r10-B"
      },
      {
        "text": "\\(38\\)",
        "correct": true,
        "feedback": "Correct. Here ff(\\(3\\)) = \\(f(18) = 78\\), so \\(f\\) goes from \\(18\\) at \\(x = 3\\) to \\(78\\) at \\(x = 18\\): \\(a = (78 − 18) ÷ (18 − 3) = 4\\) and \\(b = 18 − 4 × 3 = 6\\). \\(f(8) = 4 × 8 + 6 = 38\\)."
      },
      {
        "text": "\\(318\\)",
        "correct": false,
        "feedback": "Chose \\(318\\). It takes \\(a = 78 − 18 = 60\\) without dividing by the change in \\(x\\), \\(18 − 3 = 15\\).",
        "misconceptionId": "G9-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a linear function from \\(f\\) and ff at one input.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:r10-A",
        "description": "Chose \\(52\\)",
        "rootCause": "Values Swapped (Order Confused) — It finds \\(a = 4\\) and \\(b = 6\\) but swaps them, working out \\(6 × 8 + 4\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-OTHER:r10-B",
        "description": "Chose \\(26\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It finds \\(a = 4\\) and \\(b = 6\\) but then uses − b.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r10-D",
        "description": "Chose \\(318\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes \\(a = 78 − 18 = 60\\) without dividing by the change in \\(x\\), \\(18 − 3 = 15\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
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
  title: "Sequences and Functions — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 20-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every sequences and functions cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 20 minutes for them. Some are quick one-step questions that should take well under a minute; others are longer problems that can take two or three minutes, so plan your time. Three of the timed questions are traps: they look routine but hide a common pitfall, so read each one carefully before you answer. The last four diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1200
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
