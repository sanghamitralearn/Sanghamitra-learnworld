// Sequences and Functions — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-sequences-functions-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch7SequencesFunctionsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-7-sequences-functions";
const CHAPTER_NAME = "Sequences and Functions";
const LEVEL = 3;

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
    "question": "A sequence follows \"×\\(2\\) then \\(−8\\)\". Its 3rd term is \\(−12\\). Find its 1st term.",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). It undoes each step but keeps the original order, dividing by \\(2\\) before adding \\(8\\): it gets \\(2\\) after one step, then \\(9\\).",
        "misconceptionId": "G9-REARRANGE:w1-A"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). It undoes the rule only once, so it stops at the middle value.",
        "misconceptionId": "G9-REARRANGE:w1-B"
      },
      {
        "text": "\\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−9\\). It undoes \"subtract \\(8\\)\" by subtracting \\(8\\) again instead of adding it: it gets \\(−10\\) after one step, then \\(−9\\).",
        "misconceptionId": "G9-OPSWAP:w1-C"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. Undo the steps in reverse order, twice: add \\(8\\), then divide by \\(2\\). \\(−12 + 8 = −4\\) and \\(−4 ÷ 2 = −2\\); then \\(−2 + 8 = 6\\) and \\(6 ÷ 2 = 3\\)."
      }
    ],
    "retryHint": "Undo the rule: undo its last step first, and do this once for each step back.",
    "backward": "Using inverse operations to undo a calculation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:w1-A",
        "description": "Chose \\(9\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes each step but keeps the original order, dividing by \\(2\\) before adding \\(8\\): it gets \\(2\\) after one step, then \\(9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-REARRANGE:w1-B",
        "description": "Chose \\(−2\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the rule only once, so it stops at the middle value.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-OPSWAP:w1-C",
        "description": "Chose \\(−9\\)",
        "rootCause": "Wrong Operation Substituted — It undoes \"subtract \\(8\\)\" by subtracting \\(8\\) again instead of adding it: it gets \\(−10\\) after one step, then \\(−9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "A calculator app works out \\(f(x) = \\frac{4}{(4x + 32)}\\) and shows an error for exactly one input. Which input is it?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It gets the sign wrong when solving \\(4x + 32 = 0\\); that bracket is \\(0\\) when \\(x = −8\\).",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(−8\\)",
        "correct": true,
        "feedback": "Correct. Division by \\(0\\) is impossible, and \\(4x + 32 = 0\\) when \\(x = −8\\), so \\(−8\\) is left out."
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). At \\(x = 0\\) the denominator is \\(32\\), not \\(0\\), so \\(f(0)\\) exists; the problem is where \\(4x + 32 = 0\\).",
        "misconceptionId": "G9-FRACTION:w2-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It looks at the numerator \\(4\\); a fraction only fails when its denominator is \\(0\\).",
        "misconceptionId": "G9-FRACTION:w2-D"
      }
    ],
    "retryHint": "Ask which inputs make the function impossible: dividing by zero, or a square root of a negative number.",
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Sign Error (Negative Numbers) — It gets the sign wrong when solving \\(4x + 32 = 0\\); that bracket is \\(0\\) when \\(x = −8\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-FRACTION:w2-C",
        "description": "Chose \\(0\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — At \\(x = 0\\) the denominator is \\(32\\), not \\(0\\), so \\(f(0)\\) exists; the problem is where \\(4x + 32 = 0\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:w2-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It looks at the numerator \\(4\\); a fraction only fails when its denominator is \\(0\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "A sequence has nth term an − \\(10\\). Its 5th term is \\(50\\). Find the value of a.",
    "options": [
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). It removes the constant to get \\(5a = 60\\) but stops there; divide by \\(5\\).",
        "misconceptionId": "G9-INCOMPLETE:w3-A"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(5a − 10 = 50\\), so \\(5a = 60\\) and \\(a = 60 ÷ 5 = 12\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It takes away \\(10\\) instead of adding it: \\(40 ÷ 5 = 8\\).",
        "misconceptionId": "G9-OPSWAP:w3-C"
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). It takes \\(5\\) away from \\(60\\) instead of dividing by it; \\(5a\\) means \\(5 × a\\).",
        "misconceptionId": "G9-OPSWAP:w3-D"
      }
    ],
    "retryHint": "Put the known position into the nth term, then solve the equation for the missing number.",
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the nth term an + b becomes the straight line \\(y\\) = ax + b, with gradient a.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w3-A",
        "description": "Chose \\(60\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It removes the constant to get \\(5a = 60\\) but stops there; divide by \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OPSWAP:w3-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Operation Substituted — It takes away \\(10\\) instead of adding it: \\(40 ÷ 5 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OPSWAP:w3-D",
        "description": "Chose \\(55\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(5\\) away from \\(60\\) instead of dividing by it; \\(5a\\) means \\(5 × a\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "A function \\(f\\) takes \\(8\\) from its input and then divides the result by \\(6\\). Which expression is \\(f\\)⁻¹\\((x)\\)?",
    "options": [
      {
        "text": "\\(6x + 8\\)",
        "correct": true,
        "feedback": "Correct. Let \\(y = \\frac{(x − 8)}{6}\\). Then \\(6y = x − 8\\), so \\(x = 6y + 8\\); \\(f\\)⁻¹\\((x) = 6x + 8\\)."
      },
      {
        "text": "\\(6x\\)",
        "correct": false,
        "feedback": "Chose \\(6x\\). It undoes the division but forgets to undo the − \\(8\\).",
        "misconceptionId": "G9-REARRANGE:w4-B"
      },
      {
        "text": "\\(6x + 48\\)",
        "correct": false,
        "feedback": "Chose \\(6x + 48\\). It undoes the subtracting first; the last step of \\(f\\) was dividing by \\(6\\), so undo that first: multiply by \\(6\\), then add \\(8\\).",
        "misconceptionId": "G9-REARRANGE:w4-C"
      },
      {
        "text": "\\(\\frac{x}{6} + \\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x}{6} + \\frac{4}{3}\\). It divides by \\(6\\) again; the inverse of dividing by \\(6\\) is multiplying by \\(6\\).",
        "misconceptionId": "G9-PROPORTION:w4-D"
      }
    ],
    "retryHint": "Undo the steps of \\(f\\) in reverse order: undo the division first.",
    "backward": "Representing a function with a mapping or a machine, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter the graph of an inverse function is the reflection of the graph of \\(f\\) in the line \\(y = x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:w4-B",
        "description": "Chose \\(6x\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the division but forgets to undo the − \\(8\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-REARRANGE:w4-C",
        "description": "Chose \\(6x + 48\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the subtracting first; the last step of \\(f\\) was dividing by \\(6\\), so undo that first: multiply by \\(6\\), then add \\(8\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-PROPORTION:w4-D",
        "description": "Chose \\(\\frac{x}{6} + \\frac{4}{3}\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It divides by \\(6\\) again; the inverse of dividing by \\(6\\) is multiplying by \\(6\\).",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "A quadratic sequence has nth term \\(a × n^{2} + 9\\), where a is a number. Its 3rd term is \\(27\\). What is a?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It divides \\(18\\) by \\(3\\) instead of by \\(3^{2} = 9\\).",
        "misconceptionId": "G9-WRONGOP:w5-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It reads \\(n^{2}\\) as \\(2n\\) and divides \\(18\\) by \\(6\\); \\(n^{2} = 3^{2} = 9\\).",
        "misconceptionId": "G9-WRONGOP:w5-B"
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(a × 3^{2} + 9 = 27\\), so \\(9a = 18\\) and \\(a = 18 ÷ 9 = 2\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It moves the \\(9\\) across with the wrong sign: \\(36 ÷ 9 = 4\\).",
        "misconceptionId": "G9-REARRANGE:w5-D"
      }
    ],
    "retryHint": "Square the position first, then solve the equation for the missing number.",
    "backward": "Squares, cubes and their roots, from Stage 9 (S9-Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w5-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(18\\) by \\(3\\) instead of by \\(3^{2} = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:w5-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Wrong Operation Substituted — It reads \\(n^{2}\\) as \\(2n\\) and divides \\(18\\) by \\(6\\); \\(n^{2} = 3^{2} = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-REARRANGE:w5-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the \\(9\\) across with the wrong sign: \\(36 ÷ 9 = 4\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Using function notation, a sequence has \\(f(n) = 9n + 11\\). Work out \\(f(23)\\).",
    "options": [
      {
        "text": "\\(209\\)",
        "correct": false,
        "feedback": "Chose \\(209\\). It puts in \\(n = 22\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 23\\) goes in.",
        "misconceptionId": "G9-OTHER:w6-A"
      },
      {
        "text": "\\(218\\)",
        "correct": true,
        "feedback": "Correct. \\(f(23) = 9 × 23 + 11 = 218\\)."
      },
      {
        "text": "\\(306\\)",
        "correct": false,
        "feedback": "Chose \\(306\\). Adding \\(11\\) to \\(23\\) first gives \\(34\\), and multiplying that by \\(9\\) gives \\(306\\).",
        "misconceptionId": "G9-WRONGOP:w6-C"
      },
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). It reads \\(9n\\) as \\(9 + n\\), so it adds \\(9\\), \\(23\\) and \\(11\\); \\(9n\\) means \\(9 × n\\).",
        "misconceptionId": "G9-WRONGOP:w6-D"
      }
    ],
    "retryHint": "\\(f(n)\\) or u(\\(n\\)) means the nth term: put the number in place of \\(n\\).",
    "backward": "Representing a function with a mapping or a machine, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w6-A",
        "description": "Chose \\(209\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It puts in \\(n = 22\\), the number of steps after the first term, but \\(n\\) is the position itself, so \\(n = 23\\) goes in.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:w6-C",
        "description": "Chose \\(306\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(11\\) to \\(23\\) first gives \\(34\\), and multiplying that by \\(9\\) gives \\(306\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:w6-D",
        "description": "Chose \\(43\\)",
        "rootCause": "Wrong Operation Substituted — It reads \\(9n\\) as \\(9 + n\\), so it adds \\(9\\), \\(23\\) and \\(11\\); \\(9n\\) means \\(9 × n\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "The houses on one side of a road are numbered \\(12\\), \\(14\\), \\(16\\), …, \\(80\\), in a steady pattern. How many houses are on that side of the road?",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). It adds \\(1\\) for each end. But from \\(12\\) to \\(80\\) is \\(68\\), which is \\(34\\) steps of \\(2\\), and those steps already reach the last one from the first, so only the first is added: \\(34 + 1\\).",
        "misconceptionId": "G9-WRONGOP:w7-A"
      },
      {
        "text": "\\(46\\)",
        "correct": false,
        "feedback": "Chose \\(46\\). It works with the largest number plus the smallest, in place of the largest minus the smallest, so the count comes out too big.",
        "misconceptionId": "G9-SIGN:w7-B"
      },
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. From \\(12\\) to \\(80\\) is \\(68\\), which is \\(34\\) steps of \\(2\\). Adding the first one gives \\(34 + 1 = 35\\)."
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). It divides \\(80\\) by \\(2\\), which counts from \\(0\\), not from \\(12\\); from \\(12\\) to \\(80\\) is \\(68\\), which is \\(34\\) steps of \\(2\\).",
        "misconceptionId": "G9-WRONGOP:w7-D"
      }
    ],
    "retryHint": "Find how many steps take you from the first term to the last, then add one for the first term itself.",
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w7-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(1\\) for each end.",
        "remediation": "But from \\(12\\) to \\(80\\) is \\(68\\), which is \\(34\\) steps of \\(2\\), and those steps already reach the last one from the first, so only the first is added: \\(34 + 1\\)."
      },
      {
        "misconceptionId": "G9-SIGN:w7-B",
        "description": "Chose \\(46\\)",
        "rootCause": "Sign Error (Negative Numbers) — It works with the largest number plus the smallest, in place of the largest minus the smallest, so the count comes out too big.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-WRONGOP:w7-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(80\\) by \\(2\\), which counts from \\(0\\), not from \\(12\\); from \\(12\\) to \\(80\\) is \\(68\\), which is \\(34\\) steps of \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "Under the mapping \\(x\\) → \\(x^{2} + 12\\), which inputs map to \\(16\\)?",
    "options": [
      {
        "text": "\\(x = 2\\) or \\(x = −2\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 12 = 16\\), so \\(x^{2} = 4\\) and \\(x = 2\\) or \\(x = −2\\)."
      },
      {
        "text": "\\(x = 4\\) or \\(x = −4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\) or \\(x = −4\\). It takes the square root of \\(16\\) without first taking away the \\(12\\).",
        "misconceptionId": "G9-SURD:w8-B"
      },
      {
        "text": "\\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). It stops at \\(x^{2} = 4\\) and forgets to take the square root.",
        "misconceptionId": "G9-SURD:w8-C"
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). It keeps only the positive square root; \\(x = −2\\) also gives \\(4 + 12 = 16\\).",
        "misconceptionId": "G9-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Get \\(x^{2}\\) on its own first, then take the square root; think about whether both signs are allowed.",
    "backward": "Solving an equation such as \\(x^{2} = 25\\) by square-rooting, from Chapter 6 (Ch6).",
    "forward": "In a later chapter equations such as \\(f(x) = k\\) are solved by reading where a graph meets a horizontal line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:w8-B",
        "description": "Chose \\(x = 4\\) or \\(x = −4\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It takes the square root of \\(16\\) without first taking away the \\(12\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-SURD:w8-C",
        "description": "Chose \\(x = 4\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It stops at \\(x^{2} = 4\\) and forgets to take the square root.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w8-D",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It keeps only the positive square root; \\(x = −2\\) also gives \\(4 + 12 = 16\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "A tile pattern needs \\(6\\), \\(8\\) and \\(10\\) tiles for patterns \\(1\\), \\(2\\) and \\(3\\), and grows the same way after that. Which pattern needs \\(82\\) tiles?",
    "options": [
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). It uses \\(2n + 6\\), with the first count as the number added, so the answer comes out one short.",
        "misconceptionId": "G9-OTHER:d1-A"
      },
      {
        "text": "\\(168\\)",
        "correct": false,
        "feedback": "Chose \\(168\\). That is how many tiles pattern \\(82\\) needs, not which one has \\(82\\).",
        "misconceptionId": "G9-OTHER:d1-B"
      },
      {
        "text": "\\(39\\)",
        "correct": true,
        "feedback": "Correct. Pattern \\(n\\) needs \\(2n + 4\\) tiles. Solve \\(2n + 4 = 82\\): \\(2n = 78\\), so \\(n = 39\\)."
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). It divides \\(82\\) by \\(2\\) and ignores the extra \\(4\\) that every pattern also has.",
        "misconceptionId": "G9-INCOMPLETE:d1-D"
      }
    ],
    "backward": "Patterns of shapes made from tiles and matchsticks, from earlier years.",
    "forward": "In a later chapter a linear sequence is plotted as points on a line whose gradient is the common difference.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d1-A",
        "description": "Chose \\(38\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses \\(2n + 6\\), with the first count as the number added, so the answer comes out one short.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d1-B",
        "description": "Chose \\(168\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is how many tiles pattern \\(82\\) needs, not which one has \\(82\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d1-D",
        "description": "Chose \\(41\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(82\\) by \\(2\\) and ignores the extra \\(4\\) that every pattern also has.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "Find the nth term of the quadratic sequence \\(1\\), \\(5\\), \\(15\\), \\(31\\), ….",
    "options": [
      {
        "text": "\\(3n^{2} − 5n + 3\\)",
        "correct": true,
        "feedback": "Correct. The second differences are all \\(6\\), so \\(a = 3\\). Taking \\(3n^{2}\\) away from each term leaves \\(−2\\), \\(−7\\), \\(−12\\), \\(−17\\), which is \\(3 − 5n\\). The nth term is \\(3n^{2} − 5n + 3\\)."
      },
      {
        "text": "\\(3n^{2} + 4n − 6\\)",
        "correct": false,
        "feedback": "Chose \\(3n^{2} + 4n − 6\\). It uses the first difference, \\(4\\), as the number in front of \\(n\\).",
        "misconceptionId": "G9-OTHER:d2-B"
      },
      {
        "text": "\\(6n^{2} − 14n + 9\\)",
        "correct": false,
        "feedback": "Chose \\(6n^{2} − 14n + 9\\). It takes the second difference, \\(6\\), as the number in front of \\(n^{2}\\); that number is half the second difference.",
        "misconceptionId": "G9-OTHER:d2-C"
      },
      {
        "text": "\\(3n^{2} − 5n + 1\\)",
        "correct": false,
        "feedback": "Chose \\(3n^{2} − 5n + 1\\). It takes the first term, \\(1\\), as the constant; when \\(n = 1\\) this gives \\(−1\\), not \\(1\\).",
        "misconceptionId": "G9-OTHER:d2-D"
      }
    ],
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter quadratic functions are drawn as parabolas with a line of symmetry through the turning point.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d2-B",
        "description": "Chose \\(3n^{2} + 4n − 6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses the first difference, \\(4\\), as the number in front of \\(n\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d2-C",
        "description": "Chose \\(6n^{2} − 14n + 9\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes the second difference, \\(6\\), as the number in front of \\(n^{2}\\); that number is half the second difference.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d2-D",
        "description": "Chose \\(3n^{2} − 5n + 1\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes the first term, \\(1\\), as the constant; when \\(n = 1\\) this gives \\(−1\\), not \\(1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "\\(f(x) = 2x + 9\\) and \\(g(x) = 4x + 6\\). Here is how Farhan works out fg(\\(6\\)). Step 1: \\(g(6) = 4 × 6 + 6 = 30\\); Step 2: \\(f(30) = 2 × (30 + 9) = 78\\); Step 3: so fg(\\(6\\)) = \\(78\\). Which step has the first mistake?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 does the right thing with the value it is given, so it looks like where the answer goes wrong; but that value is already wrong, because in Step 2 it adds \\(9\\) before multiplying; \\(f\\) multiplies by \\(2\\) first, so \\(f(30) = 2 × 30 + 9 = 69\\).",
        "misconceptionId": "G9-REARRANGE:d3-A"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: it adds \\(9\\) before multiplying; \\(f\\) multiplies by \\(2\\) first, so \\(f(30) = 2 × 30 + 9 = 69\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it works out g(\\(6\\)) first, because fg(\\(6\\)) means \\(f\\)(g(\\(6\\))). The first mistake is in Step 2: it adds \\(9\\) before multiplying; \\(f\\) multiplies by \\(2\\) first, so \\(f(30) = 2 × 30 + 9 = 69\\).",
        "misconceptionId": "G9-ARITH:d3-C"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 2 uses the wrong method: it adds \\(9\\) before multiplying; \\(f\\) multiplies by \\(2\\) first, so \\(f(30) = 2 × 30 + 9 = 69\\).",
        "misconceptionId": "G9-REARRANGE:d3-D"
      }
    ],
    "backward": "Representing a function with a mapping or a machine, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d3-A",
        "description": "Chose Step 3",
        "rootCause": "Inverse Operations Applied in Wrong Order — Step 3 does the right thing with the value it is given, so it looks like where the answer goes wrong; but that value is already wrong, because in Step 2 it adds \\(9\\) before multiplying; \\(f\\) multiplies by \\(2\\) first, so \\(f(30) = 2 × 30 + 9 = 69\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-ARITH:d3-C",
        "description": "Chose Step 1",
        "rootCause": "Computation Error — Step 1 is right: it works out g(\\(6\\)) first, because fg(\\(6\\)) means \\(f\\)(g(\\(6\\))).",
        "remediation": "The first mistake is in Step 2: it adds \\(9\\) before multiplying; \\(f\\) multiplies by \\(2\\) first, so \\(f(30) = 2 × 30 + 9 = 69\\)."
      },
      {
        "misconceptionId": "G9-REARRANGE:d3-D",
        "description": "Chose There is no mistake",
        "rootCause": "Inverse Operations Applied in Wrong Order — Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 2 uses the wrong method: it adds \\(9\\) before multiplying; \\(f\\) multiplies by \\(2\\) first, so \\(f(30) = 2 × 30 + 9 = 69\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "If \\(f(x) = x^{2} − 9\\), what is \\(f(x + 5)\\), expanded and simplified?",
    "options": [
      {
        "text": "\\(x^{2} − 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4\\). It adds \\(5\\) to \\(f(x)\\) instead of replacing \\(x\\).",
        "misconceptionId": "G9-WRONGOP:d4-A"
      },
      {
        "text": "\\(x^{2} + 10x − 9\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 10x − 9\\). It expands \\((x + 5)^{2}\\) as \\(x^{2} + 10x\\) and forgets the last term, \\(5^{2} = 25\\).",
        "misconceptionId": "G9-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(x^{2} + 10x + 16\\)",
        "correct": true,
        "feedback": "Correct. \\(f(x + 5) = (x + 5)^{2} − 9 = x^{2} + 10x + 25 − 9 = x^{2} + 10x + 16\\)."
      },
      {
        "text": "\\(x^{2} + 16\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 16\\). It writes \\((x + 5)^{2}\\) as \\(x^{2} + 25\\); the middle term +\\(10x\\) is missing.",
        "misconceptionId": "G9-MIDDLE:d4-D"
      }
    ],
    "backward": "Expanding brackets, from Chapter 2 (Ch2).",
    "forward": "In a later chapter quadratic functions are drawn as curves and their lowest or highest point is found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d4-A",
        "description": "Chose \\(x^{2} − 4\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(5\\) to \\(f(x)\\) instead of replacing \\(x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d4-B",
        "description": "Chose \\(x^{2} + 10x − 9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It expands \\((x + 5)^{2}\\) as \\(x^{2} + 10x\\) and forgets the last term, \\(5^{2} = 25\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-MIDDLE:d4-D",
        "description": "Chose \\(x^{2} + 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It writes \\((x + 5)^{2}\\) as \\(x^{2} + 25\\); the middle term +\\(10x\\) is missing.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "The rule \"multiply by \\(p\\), then add \\(q\\)\" takes each term of a sequence to the next. Three terms in a row are \\(9\\), \\(26\\), \\(60\\). What are \\(p\\) and \\(q\\)?",
    "options": [
      {
        "text": "\\(p = 8\\), \\(q = 2\\)",
        "correct": false,
        "feedback": "Chose \\(p = 8\\), \\(q = 2\\). It swaps \\(p\\) and \\(q\\): \\(9 × 8 + 2 = 74\\), not \\(26\\).",
        "misconceptionId": "G9-SWAP:d5-A"
      },
      {
        "text": "\\(p = 2\\), \\(q = 8\\)",
        "correct": true,
        "feedback": "Correct. The jumps are \\(17\\) and \\(34\\), and \\(34 ÷ 17 = 2\\), so \\(p = 2\\). Then \\(q = 26 − 2 × 9 = 8\\)."
      },
      {
        "text": "\\(p = 2\\), \\(q = 0\\)",
        "correct": false,
        "feedback": "Chose \\(p = 2\\), \\(q = 0\\). Multiplying by \\(2\\) alone turns \\(9\\) into \\(18\\), not \\(26\\); the rule also needs \\(q\\).",
        "misconceptionId": "G9-WRONGOP:d5-C"
      },
      {
        "text": "\\(p = 3\\), \\(q = −1\\)",
        "correct": false,
        "feedback": "Chose \\(p = 3\\), \\(q = −1\\). It fits the first pair, \\(9 × 3 − 1 = 26\\), but not the next: \\(26 × 3 − 1 = 77\\), not \\(60\\).",
        "misconceptionId": "G9-SIMULT:d5-D"
      }
    ],
    "backward": "Solving simultaneous linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:d5-A",
        "description": "Chose \\(p = 8\\), \\(q = 2\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps \\(p\\) and \\(q\\): \\(9 × 8 + 2 = 74\\), not \\(26\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:d5-C",
        "description": "Chose \\(p = 2\\), \\(q = 0\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(2\\) alone turns \\(9\\) into \\(18\\), not \\(26\\); the rule also needs \\(q\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIMULT:d5-D",
        "description": "Chose \\(p = 3\\), \\(q = −1\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It fits the first pair, \\(9 × 3 − 1 = 26\\), but not the next: \\(26 × 3 − 1 = 77\\), not \\(60\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Two sequences are u(\\(n\\)) = \\(n^{2} + 7n\\) and \\(v(n) = 8n + 12\\). Find the position \\(n\\) where they have the same value.",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). It adds the two roots, \\(4\\) and \\(−3\\); each root is a solution on its own.",
        "misconceptionId": "G9-PARTIAL:d6-A"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). That is the other root of \\(n^{2} − n − 12 = 0\\); \\(n\\) counts positions, so only the positive root works.",
        "misconceptionId": "G9-INCOMPLETE:d6-B"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(n^{2} + 7n = 8n + 12\\) gives \\(n^{2} − n − 12 = 0\\), which is \\((n − 4)(n + 3) = 0\\). \\(n = −3\\) is not a position, so \\(n = 4\\); both give \\(44\\)."
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\). It leaves out the \\(n^{2}\\) term and solves \\(7n = 8n + 12\\).",
        "misconceptionId": "G9-INCOMPLETE:d6-D"
      }
    ],
    "backward": "Solving a quadratic equation by factorising, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the point where two sequences or functions are equal is found where their graphs cross.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d6-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It adds the two roots, \\(4\\) and \\(−3\\); each root is a solution on its own.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d6-B",
        "description": "Chose \\(−3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the other root of \\(n^{2} − n − 12 = 0\\); \\(n\\) counts positions, so only the positive root works.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d6-D",
        "description": "Chose \\(−12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It leaves out the \\(n^{2}\\) term and solves \\(7n = 8n + 12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "\\(f(x)\\) = ax + b, where a and b are numbers. \\(f(3) = 58\\) and \\(f(5) = 70\\). Find \\(f(2)\\).",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That is the amount added for each \\(1\\) added to \\(x\\), not the value asked for.",
        "misconceptionId": "G9-WRONGQ:d7-A"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). That is the fixed part, not the value asked for.",
        "misconceptionId": "G9-WRONGQ:d7-B"
      },
      {
        "text": "\\(86\\)",
        "correct": false,
        "feedback": "Chose \\(86\\). It swaps the amount for each unit and the fixed part.",
        "misconceptionId": "G9-RATIO:d7-C"
      },
      {
        "text": "\\(52\\)",
        "correct": true,
        "feedback": "Correct. Going from \\(3\\) to \\(5\\) adds \\(12\\), which is \\(6\\) for each of the \\(2\\) steps. The fixed part is \\(58 − 6 × 3 = 40\\), so the value for \\(2\\) is \\(6 × 2 + 40 = 52\\)."
      }
    ],
    "backward": "Solving simultaneous linear equations, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d7-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Value Reported — That is the amount added for each \\(1\\) added to \\(x\\), not the value asked for.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d7-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Wrong Value Reported — That is the fixed part, not the value asked for.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-RATIO:d7-C",
        "description": "Chose \\(86\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It swaps the amount for each unit and the fixed part.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "\\(A(n) = 3n + 3\\). Sequence B is made from A by \\(B(n) = 4 × A(n) − 7\\). What is the first \\(n\\) for which \\(B(n) &gt; 340\\)?",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": true,
        "feedback": "Correct. \\(B(n) = 4(3n + 3) − 7 = 12n + 5\\). \\(B(27) = 329\\) and \\(B(28) = 341\\), so \\(n = 28\\)."
      },
      {
        "text": "\\(113\\)",
        "correct": false,
        "feedback": "Chose \\(113\\). That is where A itself passes \\(340\\); B is \\(4\\) times \\(A − 7\\), so it passes much sooner.",
        "misconceptionId": "G9-WRONGOP:d8-B"
      },
      {
        "text": "\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(29\\). It applies the × \\(4\\) only to the \\(3n\\), giving \\(12n − 4\\); the \\(3\\) is part of A(\\(n\\)) and is scaled by \\(4\\) too, so \\(B(n) = 12n + 5\\).",
        "misconceptionId": "G9-RATIO:d8-C"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It takes away \\(7\\) before multiplying by \\(4\\); B(\\(n\\)) multiplies A(\\(n\\)) first.",
        "misconceptionId": "G9-REARRANGE:d8-D"
      }
    ],
    "backward": "Solving a linear inequality, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d8-B",
        "description": "Chose \\(113\\)",
        "rootCause": "Wrong Operation Substituted — That is where A itself passes \\(340\\); B is \\(4\\) times \\(A − 7\\), so it passes much sooner.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATIO:d8-C",
        "description": "Chose \\(29\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It applies the × \\(4\\) only to the \\(3n\\), giving \\(12n − 4\\); the \\(3\\) is part of A(\\(n\\)) and is scaled by \\(4\\) too, so \\(B(n) = 12n + 5\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-REARRANGE:d8-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It takes away \\(7\\) before multiplying by \\(4\\); B(\\(n\\)) multiplies A(\\(n\\)) first.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "A sequence uses the rule \"multiply by \\(3\\), then add \\(9\\)\", and its 3rd term is \\(54\\). Priya works back to the 1st term. Step 1: \\(54 + 9 = 63\\); Step 2: \\(63 ÷ 3 = 21\\); Step 3: \\((21 − 9) ÷ 3 = 4\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: it adds \\(9\\); undoing \"add \\(9\\)\" means subtracting \\(9\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 does the right thing with the value it is given, so it looks like where the answer goes wrong; but that value is already wrong, because in Step 1 it adds \\(9\\); undoing \"add \\(9\\)\" means subtracting \\(9\\).",
        "misconceptionId": "G9-REARRANGE:d9-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 1 uses the wrong method: it adds \\(9\\); undoing \"add \\(9\\)\" means subtracting \\(9\\).",
        "misconceptionId": "G9-REARRANGE:d9-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 does the right thing with the value it is given, so it looks like where the answer goes wrong; but that value is already wrong, because in Step 1 it adds \\(9\\); undoing \"add \\(9\\)\" means subtracting \\(9\\).",
        "misconceptionId": "G9-REARRANGE:d9-D"
      }
    ],
    "backward": "Continuing a sequence from its term-to-term rule, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d9-B",
        "description": "Chose Step 3",
        "rootCause": "Inverse Operations Applied in Wrong Order — Step 3 does the right thing with the value it is given, so it looks like where the answer goes wrong; but that value is already wrong, because in Step 1 it adds \\(9\\); undoing \"add \\(9\\)\" means subtracting \\(9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-REARRANGE:d9-C",
        "description": "Chose There is no mistake",
        "rootCause": "Inverse Operations Applied in Wrong Order — Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 1 uses the wrong method: it adds \\(9\\); undoing \"add \\(9\\)\" means subtracting \\(9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-REARRANGE:d9-D",
        "description": "Chose Step 2",
        "rootCause": "Inverse Operations Applied in Wrong Order — Step 2 does the right thing with the value it is given, so it looks like where the answer goes wrong; but that value is already wrong, because in Step 1 it adds \\(9\\); undoing \"add \\(9\\)\" means subtracting \\(9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "Lata says there is one number that \\(f(x) = 3x − 68\\) and its inverse both send to the same place. Which input is it?",
    "options": [
      {
        "text": "\\(−34\\)",
        "correct": false,
        "feedback": "Chose \\(−34\\). It solves \\(2x = −68\\) instead of \\(2x = 68\\), losing a sign when moving \\(−68\\) across.",
        "misconceptionId": "G9-SIGN:d10-A"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). It moves \\(x\\) to the wrong side, getting \\(4x = 68\\); from \\(3x − 68 = x\\), take \\(x\\) from both sides: \\(2x = 68\\).",
        "misconceptionId": "G9-REARRANGE:d10-B"
      },
      {
        "text": "\\(−68\\)",
        "correct": false,
        "feedback": "Chose \\(−68\\). That is \\(f(0)\\); the question asks for the \\(x\\) where \\(f(x)\\) and \\(f\\)⁻¹\\((x)\\) are equal, which is where \\(f(x) = x\\).",
        "misconceptionId": "G9-WRONGQ:d10-C"
      },
      {
        "text": "\\(34\\)",
        "correct": true,
        "feedback": "Correct. \\(f\\) and \\(f\\)⁻¹ give the same value where \\(f(x) = x\\): \\(3x − 68 = x\\), so \\(2x = 68\\) and \\(x = 34\\). Check: \\(f(34) = 34\\)."
      }
    ],
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the graph of an inverse function is the reflection of the graph of \\(f\\) in the line \\(y = x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d10-A",
        "description": "Chose \\(−34\\)",
        "rootCause": "Sign Error (Negative Numbers) — It solves \\(2x = −68\\) instead of \\(2x = 68\\), losing a sign when moving \\(−68\\) across.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-REARRANGE:d10-B",
        "description": "Chose \\(17\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves \\(x\\) to the wrong side, getting \\(4x = 68\\); from \\(3x − 68 = x\\), take \\(x\\) from both sides: \\(2x = 68\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-WRONGQ:d10-C",
        "description": "Chose \\(−68\\)",
        "rootCause": "Wrong Value Reported — That is \\(f(0)\\); the question asks for the \\(x\\) where \\(f(x)\\) and \\(f\\)⁻¹\\((x)\\) are equal, which is where \\(f(x) = x\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "Kavya finds the 19th term of the sequence that begins \\(4\\), \\(10\\), \\(16\\), \\(22\\). Step 1: difference = \\(10 − 4 = 6\\); Step 2: number added = \\(4 − 6 = −2\\); Step 3: the 19th term = \\((−2) × 19 + 6 = −32\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 3 uses the wrong method: it multiplies \\(19\\) by the number added and adds the difference; in the nth term \\(6n − 2\\) the difference \\(6\\) multiplies \\(n\\).",
        "misconceptionId": "G9-INCOMPLETE:d11-A"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: it multiplies \\(19\\) by the number added and adds the difference; in the nth term \\(6n − 2\\) the difference \\(6\\) multiplies \\(n\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it finds the difference as the 2nd term minus the 1st. The first mistake is in Step 3: it multiplies \\(19\\) by the number added and adds the difference; in the nth term \\(6n − 2\\) the difference \\(6\\) multiplies \\(n\\).",
        "misconceptionId": "G9-SIGN:d11-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it takes the difference away from the first term, so that \\(n = 1\\) gives \\(4\\). The first mistake is in Step 3: it multiplies \\(19\\) by the number added and adds the difference; in the nth term \\(6n − 2\\) the difference \\(6\\) multiplies \\(n\\).",
        "misconceptionId": "G9-STEP:d11-D"
      }
    ],
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d11-A",
        "description": "Chose There is no mistake",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 3 uses the wrong method: it multiplies \\(19\\) by the number added and adds the difference; in the nth term \\(6n − 2\\) the difference \\(6\\) multiplies \\(n\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:d11-C",
        "description": "Chose Step 1",
        "rootCause": "Sign Error (Negative Numbers) — Step 1 is right: it finds the difference as the 2nd term minus the 1st.",
        "remediation": "The first mistake is in Step 3: it multiplies \\(19\\) by the number added and adds the difference; in the nth term \\(6n − 2\\) the difference \\(6\\) multiplies \\(n\\)."
      },
      {
        "misconceptionId": "G9-STEP:d11-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is right: it takes the difference away from the first term, so that \\(n = 1\\) gives \\(4\\).",
        "remediation": "The first mistake is in Step 3: it multiplies \\(19\\) by the number added and adds the difference; in the nth term \\(6n − 2\\) the difference \\(6\\) multiplies \\(n\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "The quadratic sequence \\(6\\), \\(13\\), \\(22\\), \\(33\\), … continues in the same way. Which term is the first one greater than \\(459\\)?",
    "options": [
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). It keeps adding the last difference, \\(11\\); the differences keep growing by \\(2\\).",
        "misconceptionId": "G9-OTHER:d12-A"
      },
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). It adds the first difference, \\(7\\), every time, as if the sequence were linear; the differences grow by \\(2\\).",
        "misconceptionId": "G9-WRONGOP:d12-B"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Term \\(19\\) is \\(438\\), not more than \\(459\\); the next term is the first one above.",
        "misconceptionId": "G9-OTHER:d12-C"
      },
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. The second difference is \\(2\\), so the nth term is \\(n^{2} + 4n + 1\\). Term \\(19\\) is \\(438\\) and term \\(20\\) is \\(481\\), so term \\(20\\) is the first above \\(459\\)."
      }
    ],
    "backward": "Differences between consecutive terms, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter quadratic functions are drawn as curves and their lowest or highest point is found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d12-A",
        "description": "Chose \\(43\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It keeps adding the last difference, \\(11\\); the differences keep growing by \\(2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d12-B",
        "description": "Chose \\(66\\)",
        "rootCause": "Wrong Operation Substituted — It adds the first difference, \\(7\\), every time, as if the sequence were linear; the differences grow by \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d12-C",
        "description": "Chose \\(19\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Term \\(19\\) is \\(438\\), not more than \\(459\\); the next term is the first one above.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "In week \\(1\\), Asha and Ben each save ₹\\(4\\). Each week after that, Asha saves ₹\\(5\\) more than the week before, and Ben saves \\(2\\) times as much as the week before. In week \\(8\\), how much more does Ben save than Asha?",
    "options": [
      {
        "text": "\\(473\\)",
        "correct": true,
        "feedback": "Correct. Term \\(8\\) is \\(7\\) steps after the start: the adding saver gives \\(4 + 7 × 5 = 39\\), and the multiplying saver gives \\(4 × 2^{7} = 512\\). The difference is \\(512 − 39 = 473\\)."
      },
      {
        "text": "\\(468\\)",
        "correct": false,
        "feedback": "Chose \\(468\\). It counts \\(8\\) steps of \\(5\\) for the adding saver, but term \\(8\\) is \\(7\\) steps after the start: the adding saver gives \\(4 + 7 × 5 = 39\\), and the multiplying saver gives \\(4 × 2^{7} = 512\\).",
        "misconceptionId": "G9-OTHER:d13-B"
      },
      {
        "text": "\\(985\\)",
        "correct": false,
        "feedback": "Chose \\(985\\). It uses \\(2^{8}\\) for the multiplying saver, one multiplication too many; term \\(8\\) is \\(7\\) steps after the start: the adding saver gives \\(4 + 7 × 5 = 39\\), and the multiplying saver gives \\(4 × 2^{7} = 512\\).",
        "misconceptionId": "G9-OTHER:d13-C"
      },
      {
        "text": "\\(980\\)",
        "correct": false,
        "feedback": "Chose \\(980\\). It counts \\(8\\) steps for both; term \\(8\\) is \\(7\\) steps after the start: the adding saver gives \\(4 + 7 × 5 = 39\\), and the multiplying saver gives \\(4 × 2^{7} = 512\\).",
        "misconceptionId": "G9-OTHER:d13-D"
      }
    ],
    "backward": "Continuing a sequence from its term-to-term rule, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter exponential functions, with the variable in the power, are drawn and used for growth and decay.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d13-B",
        "description": "Chose \\(468\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It counts \\(8\\) steps of \\(5\\) for the adding saver, but term \\(8\\) is \\(7\\) steps after the start: the adding saver gives \\(4 + 7 × 5 = 39\\), and the multiplying saver gives \\(4 × 2^{7} = 512\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d13-C",
        "description": "Chose \\(985\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses \\(2^{8}\\) for the multiplying saver, one multiplication too many; term \\(8\\) is \\(7\\) steps after the start: the adding saver gives \\(4 + 7 × 5 = 39\\), and the multiplying saver gives \\(4 × 2^{7} = 512\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d13-D",
        "description": "Chose \\(980\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It counts \\(8\\) steps for both; term \\(8\\) is \\(7\\) steps after the start: the adding saver gives \\(4 + 7 × 5 = 39\\), and the multiplying saver gives \\(4 × 2^{7} = 512\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Sequence A is \\(65\\), \\(69\\), \\(73\\), … and sequence B is \\(1\\), \\(12\\), \\(23\\), …. What is the first term number \\(n\\) for which the nth term of B is bigger than the nth term of A?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It divides the starting gap of \\(64\\) by B's step of \\(11\\) and takes the next whole number, but A is moving too: B only gains \\(7\\) on A each step.",
        "misconceptionId": "G9-NUMSET:d14-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It solves \\(A = B\\), gets about \\(10.1\\), and rounds down; at \\(10\\) B has only \\(100\\) against A's \\(101\\), so the first whole number past the crossing is the one above.",
        "misconceptionId": "G9-NUMSET:d14-B"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. The nth terms are \\(A = 4n + 61\\) and \\(B = 11n − 10\\). B gains \\(7\\) on A each step and starts \\(64\\) behind. At \\(n = 11\\), \\(B = 111\\) and \\(A = 105\\), and B is bigger for the first time."
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). That is how far B starts behind A; B closes the gap by \\(7\\) each step, and the question asks when it has closed it.",
        "misconceptionId": "G9-WRONGQ:d14-D"
      }
    ],
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter the point where two sequences or functions are equal is found where their graphs cross.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d14-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Number Set Classification Confused — It divides the starting gap of \\(64\\) by B's step of \\(11\\) and takes the next whole number, but A is moving too: B only gains \\(7\\) on A each step.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d14-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Number Set Classification Confused — It solves \\(A = B\\), gets about \\(10.1\\), and rounds down; at \\(10\\) B has only \\(100\\) against A's \\(101\\), so the first whole number past the crossing is the one above.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-WRONGQ:d14-D",
        "description": "Chose \\(64\\)",
        "rootCause": "Wrong Value Reported — That is how far B starts behind A; B closes the gap by \\(7\\) each step, and the question asks when it has closed it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "Given \\(f(x) = 2x + 4\\) and fg(\\(x\\)) = \\(8x + 2\\), which expression is g(\\(x\\))?",
    "options": [
      {
        "text": "\\(4x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(4x + 3\\). It adds \\(4\\) before dividing by \\(2\\); \\(f\\) adds \\(4\\), so undoing it means taking \\(4\\) away.",
        "misconceptionId": "G9-REARRANGE:d15-A"
      },
      {
        "text": "\\(8x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(8x − 2\\). It takes away \\(4\\) but does not divide by \\(2\\); \\(f\\) multiplies g(\\(x\\)) by \\(2\\).",
        "misconceptionId": "G9-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(4x − 1\\)",
        "correct": true,
        "feedback": "Correct. fg(\\(x\\)) = \\(2g(x) + 4 = 8x + 2\\), so \\(2g(x) = 8x − 2\\) and \\(g(x) = 4x − 1\\)."
      },
      {
        "text": "\\(4x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(4x + 2\\). It divides the \\(8x\\) by \\(2\\) but leaves the number part of fg(\\(x\\)) as it is; take away \\(4\\) first, then divide all of it by \\(2\\).",
        "misconceptionId": "G9-RATIO:d15-D"
      }
    ],
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d15-A",
        "description": "Chose \\(4x + 3\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It adds \\(4\\) before dividing by \\(2\\); \\(f\\) adds \\(4\\), so undoing it means taking \\(4\\) away.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d15-B",
        "description": "Chose \\(8x − 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes away \\(4\\) but does not divide by \\(2\\); \\(f\\) multiplies g(\\(x\\)) by \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATIO:d15-D",
        "description": "Chose \\(4x + 2\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It divides the \\(8x\\) by \\(2\\) but leaves the number part of fg(\\(x\\)) as it is; take away \\(4\\) first, then divide all of it by \\(2\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "Row \\(1\\) of a stadium has \\(19\\) seats, row \\(2\\) has \\(23\\), row \\(3\\) has \\(27\\), and the pattern continues. How many rows have fewer than \\(122\\) seats?",
    "options": [
      {
        "text": "\\(26\\)",
        "correct": true,
        "feedback": "Correct. The nth term is \\(4n + 15\\), and \\(4n + 15 &lt; 122\\) gives \\(n &lt; 26.75\\), so \\(n = 1\\) to \\(26\\): \\(26\\) terms. Check: term \\(26\\) is \\(119\\) and term \\(27\\) is \\(123\\)."
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). It moves the \\(15\\) across with the wrong sign; the nth term is \\(4n + 15\\), and \\(4n + 15 &lt; 122\\) gives \\(n &lt; 26.75\\).",
        "misconceptionId": "G9-REARRANGE:d16-B"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). It writes the nth term as \\(4n + 19\\), using the first term as the number added; the nth term is \\(4n + 15\\), and \\(4n + 15 &lt; 122\\) gives \\(n &lt; 26.75\\).",
        "misconceptionId": "G9-OTHER:d16-C"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It divides \\(122\\) by \\(4\\) and leaves out the \\(15\\) in the nth term; the nth term is \\(4n + 15\\), and \\(4n + 15 &lt; 122\\) gives \\(n &lt; 26.75\\).",
        "misconceptionId": "G9-INCOMPLETE:d16-D"
      }
    ],
    "backward": "Solving a linear inequality, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the nth term an + b becomes the straight line \\(y\\) = ax + b, with gradient a.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d16-B",
        "description": "Chose \\(34\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the \\(15\\) across with the wrong sign; the nth term is \\(4n + 15\\), and \\(4n + 15 &lt; 122\\) gives \\(n &lt; 26.75\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-OTHER:d16-C",
        "description": "Chose \\(25\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It writes the nth term as \\(4n + 19\\), using the first term as the number added; the nth term is \\(4n + 15\\), and \\(4n + 15 &lt; 122\\) gives \\(n &lt; 26.75\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d16-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(122\\) by \\(4\\) and leaves out the \\(15\\) in the nth term; the nth term is \\(4n + 15\\), and \\(4n + 15 &lt; 122\\) gives \\(n &lt; 26.75\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "A taxi charges ₹\\(66\\) plus ₹\\(21\\) for each km, so a journey of \\(d\\) km costs F = \\(21d + 66\\) rupees. Journeys are from \\(1\\) km to \\(20\\) km. What is the range of F?",
    "options": [
      {
        "text": "\\(87\\) \\(≤\\) F \\(≤\\) \\(507\\)",
        "correct": false,
        "feedback": "Chose \\(87\\) \\(≤\\) F \\(≤\\) \\(507\\). It lets the input go beyond the largest value the situation allows, so the top of the range is too high.",
        "misconceptionId": "G9-FRACTION:d17-A"
      },
      {
        "text": "\\(87\\) \\(≤\\) F \\(≤\\) \\(486\\)",
        "correct": true,
        "feedback": "Correct. The shortest journey, \\(1\\) km, costs \\(21 + 66 = 87\\) rupees and the longest, \\(20\\) km, costs \\(21 × 20 + 66 = 486\\) rupees. The range is \\(87\\) \\(≤\\) F \\(≤\\) \\(486\\)."
      },
      {
        "text": "\\(66\\) \\(≤\\) F \\(≤\\) \\(486\\)",
        "correct": false,
        "feedback": "Chose \\(66\\) \\(≤\\) F \\(≤\\) \\(486\\). It starts the journeys at \\(0\\) km; the shortest journey is \\(1\\) km.",
        "misconceptionId": "G9-INEQUALITY:d17-C"
      },
      {
        "text": "\\(1 ≤ d ≤ 20\\)",
        "correct": false,
        "feedback": "Chose \\(1 ≤ d ≤ 20\\). That is the domain, the allowed inputs; the range is the set of outputs.",
        "misconceptionId": "G9-INEQUALITY:d17-D"
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the range of a function is read from its graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d17-A",
        "description": "Chose \\(87\\) \\(≤\\) F \\(≤\\) \\(507\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It lets the input go beyond the largest value the situation allows, so the top of the range is too high.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d17-C",
        "description": "Chose \\(66\\) \\(≤\\) F \\(≤\\) \\(486\\)",
        "rootCause": "Inequality Direction Reversed — It starts the journeys at \\(0\\) km; the shortest journey is \\(1\\) km.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d17-D",
        "description": "Chose \\(1 ≤ d ≤ 20\\)",
        "rootCause": "Inequality Direction Reversed — That is the domain, the allowed inputs; the range is the set of outputs.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "Two pocket-money plans: plan A pays ₹\\(27\\) in week \\(1\\), then ₹\\(6\\) more each week; plan B pays ₹\\(1\\) in week \\(1\\), then doubles each week. In which week is plan B's payment first larger?",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). That is the value of A when B first passes it, not the term number.",
        "misconceptionId": "G9-OTHER:d18-A"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). That is the value of B at that point, not the term number.",
        "misconceptionId": "G9-OTHER:d18-B"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. Term by term, A: \\(27\\), \\(33\\), \\(39\\), \\(45\\), \\(51\\), \\(57\\), \\(63\\); B: \\(1\\), \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\), \\(64\\). B first passes A at term \\(7\\), where \\(64\\) is bigger than \\(63\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It writes A as \\(27 + 6n\\), counting from term \\(0\\), so every term of A comes out \\(6\\) too big; A's nth term is \\(27 + 6(n − 1)\\).",
        "misconceptionId": "G9-PARTIAL:d18-D"
      }
    ],
    "backward": "Growth by a constant multiplier, from Chapter 4 (Ch4).",
    "forward": "In a later chapter the point where two sequences or functions are equal is found where their graphs cross.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d18-A",
        "description": "Chose \\(63\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the value of A when B first passes it, not the term number.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d18-B",
        "description": "Chose \\(64\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the value of B at that point, not the term number.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-PARTIAL:d18-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It writes A as \\(27 + 6n\\), counting from term \\(0\\), so every term of A comes out \\(6\\) too big; A's nth term is \\(27 + 6(n − 1)\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "A number \\(x\\) is first increased by \\(2\\), and the result is put into \\(f(x) = 2x − 3\\). The answer is \\(17\\). What is \\(x\\)?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It finds that \\(x + 2 = 10\\) but then adds \\(2\\) instead of taking it away.",
        "misconceptionId": "G9-OPSWAP:d19-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). That solves \\(f(x) = 17\\), which gives what goes INTO \\(f\\); that input is \\(x + 2\\), so one more step is needed.",
        "misconceptionId": "G9-EXPRULE:d19-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It moves the \\(−3\\) with the wrong sign, so \\(f\\)'s input comes out as \\(7\\).",
        "misconceptionId": "G9-SIGN:d19-C"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(f(x + 2) = 2(x + 2) − 3 = 17\\), so \\(x + 2 = (17 + 3) ÷ 2 = 10\\), and \\(x = 8\\)."
      }
    ],
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "In a later chapter equations such as \\(f(x) = k\\) are solved by reading where a graph meets a horizontal line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d19-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — It finds that \\(x + 2 = 10\\) but then adds \\(2\\) instead of taking it away.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-EXPRULE:d19-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Exponential Growth Rule Misapplied — That solves \\(f(x) = 17\\), which gives what goes INTO \\(f\\); that input is \\(x + 2\\), so one more step is needed.",
        "remediation": "Exponential growth multiplies by the same factor each step; the starting value is the number in front and the asymptote gives the constant added."
      },
      {
        "misconceptionId": "G9-SIGN:d19-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Sign Error (Negative Numbers) — It moves the \\(−3\\) with the wrong sign, so \\(f\\)'s input comes out as \\(7\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "A culture is multiplied by the same number every hour. At hour \\(2\\) there are \\(72\\) cells and at hour \\(4\\) there are \\(648\\). How many cells were there at hour \\(1\\)?",
    "options": [
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\). It multiplies by the ratio when going back; to go back one term, divide by \\(3\\).",
        "misconceptionId": "G9-RATIO:d20-A"
      },
      {
        "text": "\\(69\\)",
        "correct": false,
        "feedback": "Chose \\(69\\). It finds the ratio \\(3\\) but takes it away for each step back, as if it were a difference; going back in a geometric sequence means dividing by \\(3\\).",
        "misconceptionId": "G9-RATIO:d20-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is the common ratio; the first term is found by dividing \\(72\\) by \\(3\\) once.",
        "misconceptionId": "G9-RATIO:d20-C"
      },
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. From term \\(2\\) to term \\(4\\) the ratio is used \\(2\\) times: \\(648 ÷ 72 = 9\\), whose square root is \\(3\\). Going back from term \\(2\\) to term \\(1\\): \\(72 ÷ 3 = 24\\)."
      }
    ],
    "backward": "Powers and the index laws, from Chapter 1 (Ch1).",
    "forward": "In a later chapter exponential functions, with the variable in the power, are drawn and used for growth and decay.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d20-A",
        "description": "Chose \\(216\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It multiplies by the ratio when going back; to go back one term, divide by \\(3\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-RATIO:d20-B",
        "description": "Chose \\(69\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It finds the ratio \\(3\\) but takes it away for each step back, as if it were a difference; going back in a geometric sequence means dividing by \\(3\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-RATIO:d20-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — That is the common ratio; the first term is found by dividing \\(72\\) by \\(3\\) once.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "For \\(f(x) = 2x + 3\\) and \\(g(x) = x + 3\\), there is one input \\(x\\) for which the inverse function \\(f\\)⁻¹ and g give the same output. What is \\(x\\)?",
    "options": [
      {
        "text": "\\(−9\\)",
        "correct": true,
        "feedback": "Correct. \\(f\\)⁻¹\\((x) = \\frac{(x − 3)}{2}\\). So \\(\\frac{(x − 3)}{2} = x + 3\\): \\(x − 3 = 2x + 6\\), so \\(−x = 9\\) and \\(x = −9\\)."
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). It solves \\(f(x) = g(x)\\); the equation uses \\(f\\)⁻¹\\((x) = \\frac{(x − 3)}{2}\\), the function that undoes \\(f\\).",
        "misconceptionId": "G9-REARRANGE:d21-B"
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). It solves \\(f(x) = g\\)⁻¹\\((x)\\), putting the inverse on g; the question inverts \\(f\\).",
        "misconceptionId": "G9-PROPORTION:d21-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It writes \\(f\\)⁻¹\\((x) = 2x − 3\\), undoing the \\(3\\) but keeping the × \\(2\\); undoing × \\(2\\) means dividing by \\(2\\).",
        "misconceptionId": "G9-REARRANGE:d21-D"
      }
    ],
    "backward": "Solving a linear equation, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the graph of an inverse function is the reflection of the graph of \\(f\\) in the line \\(y = x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d21-B",
        "description": "Chose \\(0\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It solves \\(f(x) = g(x)\\); the equation uses \\(f\\)⁻¹\\((x) = \\frac{(x − 3)}{2}\\), the function that undoes \\(f\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-PROPORTION:d21-C",
        "description": "Chose \\(−6\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It solves \\(f(x) = g\\)⁻¹\\((x)\\), putting the inverse on g; the question inverts \\(f\\).",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-REARRANGE:d21-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It writes \\(f\\)⁻¹\\((x) = 2x − 3\\), undoing the \\(3\\) but keeping the × \\(2\\); undoing × \\(2\\) means dividing by \\(2\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "A is the sequence \\(7\\), \\(8\\), \\(9\\), … and B is \\(8\\), \\(10\\), \\(12\\), …. Each term of C is the product of the matching terms of A and B. Which expression is the nth term of C?",
    "options": [
      {
        "text": "\\(3n + 12\\)",
        "correct": false,
        "feedback": "Chose \\(3n + 12\\). It adds the two nth terms; the question multiplies matching terms, which gives an \\(n^{2}\\) term.",
        "misconceptionId": "G9-WRONGOP:d22-A"
      },
      {
        "text": "\\(2n^{2} + 6n + 36\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2} + 6n + 36\\). It keeps \\(n × 6\\) but loses \\(6 × 2n = 12n\\) from the middle term.",
        "misconceptionId": "G9-MIDDLE:d22-B"
      },
      {
        "text": "\\(2n^{2} + 18n + 36\\)",
        "correct": true,
        "feedback": "Correct. \\((n + 6)(2n + 6) = 2n^{2} + 6n + 12n + 36 = 2n^{2} + 18n + 36\\)."
      },
      {
        "text": "\\(2n^{2} + 36\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2} + 36\\). It multiplies \\(n\\) by \\(2n\\) and \\(6\\) by \\(6\\) only; the two middle products, \\(6n\\) and \\(12n\\), are missing.",
        "misconceptionId": "G9-INCOMPLETE:d22-D"
      }
    ],
    "backward": "Finding the nth term of a linear sequence, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d22-A",
        "description": "Chose \\(3n + 12\\)",
        "rootCause": "Wrong Operation Substituted — It adds the two nth terms; the question multiplies matching terms, which gives an \\(n^{2}\\) term.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-MIDDLE:d22-B",
        "description": "Chose \\(2n^{2} + 6n + 36\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It keeps \\(n × 6\\) but loses \\(6 × 2n = 12n\\) from the middle term.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d22-D",
        "description": "Chose \\(2n^{2} + 36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It multiplies \\(n\\) by \\(2n\\) and \\(6\\) by \\(6\\) only; the two middle products, \\(6n\\) and \\(12n\\), are missing.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "A linear sequence has \\(25\\) as its 4th term and \\(60\\) as its 9th term. What is the position of the first term that is more than \\(299\\)?",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). It uses \\(7n + 25\\), adding term \\(4\\) without adjusting; that gives \\(53\\) at \\(n = 4\\), not \\(25\\).",
        "misconceptionId": "G9-INCOMPLETE:d23-A"
      },
      {
        "text": "\\(44\\)",
        "correct": true,
        "feedback": "Correct. The difference is \\((60 − 25) ÷ 5 = 7\\), so the nth term is \\(7n − 3\\); term \\(43\\) is \\(298\\) and term \\(44\\) is \\(305\\). The answer is \\(44\\)."
      },
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). Term \\(43\\) is \\(298\\), still not more than \\(299\\); the next term is the first one over.",
        "misconceptionId": "G9-OTHER:d23-C"
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). It treats \\(25\\) as the first term; \\(25\\) is term \\(4\\), so every position it finds comes out \\(3\\) too low.",
        "misconceptionId": "G9-OTHER:d23-D"
      }
    ],
    "backward": "Solving a linear inequality, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d23-A",
        "description": "Chose \\(40\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It uses \\(7n + 25\\), adding term \\(4\\) without adjusting; that gives \\(53\\) at \\(n = 4\\), not \\(25\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:d23-C",
        "description": "Chose \\(43\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Term \\(43\\) is \\(298\\), still not more than \\(299\\); the next term is the first one over.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d23-D",
        "description": "Chose \\(41\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It treats \\(25\\) as the first term; \\(25\\) is term \\(4\\), so every position it finds comes out \\(3\\) too low.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "A new club has \\(6\\) members in month \\(1\\) and \\(162\\) members in month \\(4\\), and the membership is multiplied by the same number each month. How many members does it have in month \\(2\\)?",
    "options": [
      {
        "text": "\\(58\\)",
        "correct": false,
        "feedback": "Chose \\(58\\). It shares the jump \\(156\\) into \\(3\\) equal steps, as for a linear sequence, but each step here is a multiplication: from \\(6\\) to \\(162\\) the number is multiplied by the same multiplier \\(3\\) times, and \\(162 ÷ 6 = 27\\), so the multiplier is the cube root of \\(27\\), which is \\(3\\).",
        "misconceptionId": "G9-SURD:d24-A"
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). That is the average of \\(6\\) and \\(162\\), which would sit halfway; the 2nd term is only one step along, and from \\(6\\) to \\(162\\) the number is multiplied by the same multiplier \\(3\\) times, and \\(162 ÷ 6 = 27\\), so the multiplier is the cube root of \\(27\\), which is \\(3\\).",
        "misconceptionId": "G9-SURD:d24-B"
      },
      {
        "text": "\\(18\\)",
        "correct": true,
        "feedback": "Correct. From \\(6\\) to \\(162\\) the number is multiplied by the same multiplier \\(3\\) times, and \\(162 ÷ 6 = 27\\), so the multiplier is the cube root of \\(27\\), which is \\(3\\). The 2nd term is \\(6 × 3 = 18\\)."
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). That is the 3rd term, one step before \\(162\\); the question asks for the 2nd term.",
        "misconceptionId": "G9-WRONGQ:d24-D"
      }
    ],
    "backward": "Growth by a constant multiplier, from Chapter 4 (Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d24-A",
        "description": "Chose \\(58\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It shares the jump \\(156\\) into \\(3\\) equal steps, as for a linear sequence, but each step here is a multiplication: from \\(6\\) to \\(162\\) the number is multiplied by the same multiplier \\(3\\) times, and \\(162 ÷ 6 = 27\\), so the multiplier is the cube root of \\(27\\), which is \\(3\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-SURD:d24-B",
        "description": "Chose \\(84\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — That is the average of \\(6\\) and \\(162\\), which would sit halfway; the 2nd term is only one step along, and from \\(6\\) to \\(162\\) the number is multiplied by the same multiplier \\(3\\) times, and \\(162 ÷ 6 = 27\\), so the multiplier is the cube root of \\(27\\), which is \\(3\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-WRONGQ:d24-D",
        "description": "Chose \\(54\\)",
        "rootCause": "Wrong Value Reported — That is the 3rd term, one step before \\(162\\); the question asks for the 2nd term.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "A sequence has first term \\(8\\) and term-to-term rule \"multiply by \\(3\\), then add \\(2\\)\". Suresh works out the 4th term. Step 1: the 2nd term is \\(8 × 3 + 2 = 26\\); Step 2: the 3rd term is \\(3 × 3 + 2 = 11\\); Step 3: the 4th term is \\(11 × 3 + 2 = 35\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 2 uses the wrong method: it applies the rule to the position, \\(3\\), instead of to the 2nd term; a term-to-term rule always works on the term before.",
        "misconceptionId": "G9-INCOMPLETE:r1-A"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it multiplies the 1st term by \\(3\\) first and then adds \\(2\\), as the rule says. The first mistake is in Step 2: it applies the rule to the position, \\(3\\), instead of to the 2nd term; a term-to-term rule always works on the term before.",
        "misconceptionId": "G9-WRONGOP:r1-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 does the right thing with the value it is given, so it looks like where the answer goes wrong; but that value is already wrong, because in Step 2 it applies the rule to the position, \\(3\\), instead of to the 2nd term; a term-to-term rule always works on the term before.",
        "misconceptionId": "G9-WRONGOP:r1-C"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: it applies the rule to the position, \\(3\\), instead of to the 2nd term; a term-to-term rule always works on the term before."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a learner's use of a term-to-term rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r1-A",
        "description": "Chose There is no mistake",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 2 uses the wrong method: it applies the rule to the position, \\(3\\), instead of to the 2nd term; a term-to-term rule always works on the term before.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:r1-B",
        "description": "Chose Step 1",
        "rootCause": "Wrong Operation Substituted — Step 1 is right: it multiplies the 1st term by \\(3\\) first and then adds \\(2\\), as the rule says.",
        "remediation": "The first mistake is in Step 2: it applies the rule to the position, \\(3\\), instead of to the 2nd term; a term-to-term rule always works on the term before."
      },
      {
        "misconceptionId": "G9-WRONGOP:r1-C",
        "description": "Chose Step 3",
        "rootCause": "Wrong Operation Substituted — Step 3 does the right thing with the value it is given, so it looks like where the answer goes wrong; but that value is already wrong, because in Step 2 it applies the rule to the position, \\(3\\), instead of to the 2nd term; a term-to-term rule always works on the term before.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "Karthik's savings rise steadily: ₹\\(33\\) after week \\(3\\) and ₹\\(57\\) after week \\(6\\). In which week does the balance first go over ₹\\(365\\)?",
    "options": [
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). It uses \\(8n + 33\\), adding term \\(3\\) without adjusting; that gives \\(57\\) at \\(n = 3\\), not \\(33\\).",
        "misconceptionId": "G9-INCOMPLETE:r2-A"
      },
      {
        "text": "\\(45\\)",
        "correct": true,
        "feedback": "Correct. The difference is \\((57 − 33) ÷ 3 = 8\\), so the nth term is \\(8n + 9\\); term \\(44\\) is \\(361\\) and term \\(45\\) is \\(369\\). The answer is \\(45\\)."
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). Term \\(44\\) is \\(361\\), still not more than \\(365\\); the next term is the first one over.",
        "misconceptionId": "G9-OTHER:r2-C"
      },
      {
        "text": "\\(59\\)",
        "correct": false,
        "feedback": "Chose \\(59\\). It shares the change of \\(24\\) between the \\(4\\) terms from the 3rd to the 6th; the change happens over \\(3\\) steps.",
        "misconceptionId": "G9-RATIO:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first term above a value from two known terms.",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r2-A",
        "description": "Chose \\(42\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It uses \\(8n + 33\\), adding term \\(3\\) without adjusting; that gives \\(57\\) at \\(n = 3\\), not \\(33\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:r2-C",
        "description": "Chose \\(44\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Term \\(44\\) is \\(361\\), still not more than \\(365\\); the next term is the first one over.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-RATIO:r2-D",
        "description": "Chose \\(59\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It shares the change of \\(24\\) between the \\(4\\) terms from the 3rd to the 6th; the change happens over \\(3\\) steps.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "Given \\(f(x) = 5x − 2\\), find \\(x\\) when \\(f(x + 5) = 18\\).",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). It finds that \\(x + 5 = 4\\) but then adds \\(5\\) instead of taking it away.",
        "misconceptionId": "G9-OPSWAP:r3-A"
      },
      {
        "text": "\\(−1\\)",
        "correct": true,
        "feedback": "Correct. \\(f(x + 5) = 5(x + 5) − 2 = 18\\), so \\(x + 5 = (18 + 2) ÷ 5 = 4\\), and \\(x = −1\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It treats \\(f(x + 5)\\) as \\(f(x) + 5\\); \\(x + 5\\) goes inside \\(f\\), in place of \\(x\\).",
        "misconceptionId": "G9-OTHER:r3-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That solves \\(f(x) = 18\\), which gives what goes INTO \\(f\\); that input is \\(x + 5\\), so one more step is needed.",
        "misconceptionId": "G9-EXPRULE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving an equation in which the input of \\(f\\) is changed first.",
    "forward": "In a later chapter equations such as \\(f(x) = k\\) are solved by reading where a graph meets a horizontal line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r3-A",
        "description": "Chose \\(9\\)",
        "rootCause": "Wrong Operation Substituted — It finds that \\(x + 5 = 4\\) but then adds \\(5\\) instead of taking it away.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:r3-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It treats \\(f(x + 5)\\) as \\(f(x) + 5\\); \\(x + 5\\) goes inside \\(f\\), in place of \\(x\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-EXPRULE:r3-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Exponential Growth Rule Misapplied — That solves \\(f(x) = 18\\), which gives what goes INTO \\(f\\); that input is \\(x + 5\\), so one more step is needed.",
        "remediation": "Exponential growth multiplies by the same factor each step; the starting value is the number in front and the asymptote gives the constant added."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "\\(f(x) = 4x + 4\\). A learner works out \\(f\\)⁻¹\\((36)\\). Step 1: \\(36 − 4 = 32\\); Step 2: \\(32 ÷ 4 = 8\\); Step 3: so \\(f\\)⁻¹\\((36) = 8\\). Which step has the first mistake?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it then divides by \\(4\\) to undo \"× \\(4\\)\". Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-REARRANGE:r4-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is right: it states the result of Step 2 as \\(f\\)⁻¹\\((36)\\). Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-STEP:r4-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it takes away \\(4\\) first, because \\(f\\) adds \\(4\\) last and the inverse undoes the steps in reverse order. Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-REVERSE:r4-C"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is right: Step 1 takes away \\(4\\) first, because \\(f\\) adds \\(4\\) last and the inverse undoes the steps in reverse order; Step 2 then divides by \\(4\\) to undo \"× \\(4\\)\"; Step 3 states the result of Step 2 as \\(f\\)⁻¹\\((36)\\). There is no mistake."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a learner's inverse or composite working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:r4-A",
        "description": "Chose Step 2",
        "rootCause": "Inverse Operations Applied in Wrong Order — Step 2 is right: it then divides by \\(4\\) to undo \"× \\(4\\)\".",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G9-STEP:r4-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is right: it states the result of Step 2 as \\(f\\)⁻¹\\((36)\\).",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G9-REVERSE:r4-C",
        "description": "Chose Step 1",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — Step 1 is right: it takes away \\(4\\) first, because \\(f\\) adds \\(4\\) last and the inverse undoes the steps in reverse order.",
        "remediation": "Every step follows from the one before, so there is no mistake."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Function notation, domain and range",
    "question": "A square has side s cm, where \\(0 &lt; s ≤ 5\\). Its area is \\(A = s^{2}\\) cm². What is the range of A?",
    "options": [
      {
        "text": "\\(0 &lt; A ≤ 25\\)",
        "correct": true,
        "feedback": "Correct. As s goes from just above \\(0\\) to \\(5\\), s² goes from just above \\(0\\) to \\(25\\), so the range is \\(0 &lt; A ≤ 25\\)."
      },
      {
        "text": "\\(−25 ≤ A ≤ 25\\)",
        "correct": false,
        "feedback": "Chose \\(−25 ≤ A ≤ 25\\). It allows negative areas; an area cannot be negative.",
        "misconceptionId": "G9-SIGN:r5-B"
      },
      {
        "text": "\\(0 &lt; A ≤ 36\\)",
        "correct": false,
        "feedback": "Chose \\(0 &lt; A ≤ 36\\). It lets the input go beyond the largest value the situation allows, so the top of the range is too high.",
        "misconceptionId": "G9-FRACTION:r5-C"
      },
      {
        "text": "\\(0 &lt; A ≤ 5\\)",
        "correct": false,
        "feedback": "Chose \\(0 &lt; A ≤ 5\\). That is the range of the side s, not of the area s².",
        "misconceptionId": "G9-INEQUALITY:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding the domain and range of a function in a real situation.",
    "forward": "In a later chapter the range of a function is read from its graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r5-B",
        "description": "Chose \\(−25 ≤ A ≤ 25\\)",
        "rootCause": "Sign Error (Negative Numbers) — It allows negative areas; an area cannot be negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-FRACTION:r5-C",
        "description": "Chose \\(0 &lt; A ≤ 36\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It lets the input go beyond the largest value the situation allows, so the top of the range is too high.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r5-D",
        "description": "Chose \\(0 &lt; A ≤ 5\\)",
        "rootCause": "Inequality Direction Reversed — That is the range of the side s, not of the area s².",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "A geometric sequence has a positive common ratio. Its 3rd term is \\(68\\) and its 5th term is \\(272\\). Find its first term.",
    "options": [
      {
        "text": "\\(−136\\)",
        "correct": false,
        "feedback": "Chose \\(−136\\). It shares the jump \\(204\\) equally between the steps, as for a linear sequence; in a geometric sequence the terms are multiplied, and from term \\(3\\) to term \\(5\\) the ratio is used \\(2\\) times: \\(272 ÷ 68 = 4\\), whose square root is \\(2\\).",
        "misconceptionId": "G9-RATIO:r6-A"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). It finds the ratio \\(2\\) but takes it away for each step back, as if it were a difference; going back in a geometric sequence means dividing by \\(2\\).",
        "misconceptionId": "G9-RATIO:r6-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). That is the common ratio; the first term is found by dividing \\(68\\) by \\(2\\) twice.",
        "misconceptionId": "G9-RATIO:r6-C"
      },
      {
        "text": "\\(17\\)",
        "correct": true,
        "feedback": "Correct. From term \\(3\\) to term \\(5\\) the ratio is used \\(2\\) times: \\(272 ÷ 68 = 4\\), whose square root is \\(2\\). Going back from term \\(3\\) to term \\(1\\): \\(68 ÷ 4 = 17\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first term of a geometric sequence from two later terms.",
    "forward": "In a later chapter exponential functions, with the variable in the power, are drawn and used for growth and decay.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:r6-A",
        "description": "Chose \\(−136\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It shares the jump \\(204\\) equally between the steps, as for a linear sequence; in a geometric sequence the terms are multiplied, and from term \\(3\\) to term \\(5\\) the ratio is used \\(2\\) times: \\(272 ÷ 68 = 4\\), whose square root is \\(2\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-RATIO:r6-B",
        "description": "Chose \\(64\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It finds the ratio \\(2\\) but takes it away for each step back, as if it were a difference; going back in a geometric sequence means dividing by \\(2\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-RATIO:r6-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — That is the common ratio; the first term is found by dividing \\(68\\) by \\(2\\) twice.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "Find the nth term of the sequence made by multiplying matching terms of \\(A = n + 1\\) and \\(B = 4n − 3\\).",
    "options": [
      {
        "text": "\\(5n − 2\\)",
        "correct": false,
        "feedback": "Chose \\(5n − 2\\). It adds the two nth terms; the question multiplies matching terms, which gives an \\(n^{2}\\) term.",
        "misconceptionId": "G9-WRONGOP:r7-A"
      },
      {
        "text": "\\(4n^{2} − 7n + 3\\)",
        "correct": false,
        "feedback": "Chose \\(4n^{2} − 7n + 3\\). It uses \\(n − 1\\) for A; A's nth term is \\(n + 1\\).",
        "misconceptionId": "G9-OTHER:r7-B"
      },
      {
        "text": "\\(4n^{2} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(4n^{2} − 3\\). It multiplies \\(n\\) by \\(4n\\) and \\(1\\) by \\(−3\\) only; the two middle products, \\(−3n\\) and \\(4n\\), are missing.",
        "misconceptionId": "G9-INCOMPLETE:r7-C"
      },
      {
        "text": "\\(4n^{2} + n − 3\\)",
        "correct": true,
        "feedback": "Correct. \\((n + 1)(4n − 3) = 4n^{2} − 3n + 4n − 3 = 4n^{2} + n − 3\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying two linear sequences term by term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r7-A",
        "description": "Chose \\(5n − 2\\)",
        "rootCause": "Wrong Operation Substituted — It adds the two nth terms; the question multiplies matching terms, which gives an \\(n^{2}\\) term.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:r7-B",
        "description": "Chose \\(4n^{2} − 7n + 3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses \\(n − 1\\) for A; A's nth term is \\(n + 1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r7-C",
        "description": "Chose \\(4n^{2} − 3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It multiplies \\(n\\) by \\(4n\\) and \\(1\\) by \\(−3\\) only; the two middle products, \\(−3n\\) and \\(4n\\), are missing.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "The nth term of linear sequences",
    "question": "The nth term of a sequence is \\(2n + 22\\). A learner finds which term is \\(68\\). Step 1: \\(68 − 22 = 46\\); Step 2: \\(46 ÷ 2 = 23\\); Step 3: so \\(68\\) is term number \\(23\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is right: Step 1 takes away the \\(22\\) first, because the nth term adds \\(22\\) last; Step 2 then divides by \\(2\\) to undo \"× \\(2\\)\"; Step 3 reads the answer \\(n = 23\\) as the position, which is what \\(n\\) means. There is no mistake."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is right: it reads the answer \\(n = 23\\) as the position, which is what \\(n\\) means. Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-STEP:r8-B"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it then divides by \\(2\\) to undo \"× \\(2\\)\". Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-REARRANGE:r8-C"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it takes away the \\(22\\) first, because the nth term adds \\(22\\) last. Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-WRONGOP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a learner's nth-term working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r8-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is right: it reads the answer \\(n = 23\\) as the position, which is what \\(n\\) means.",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G9-REARRANGE:r8-C",
        "description": "Chose Step 2",
        "rootCause": "Inverse Operations Applied in Wrong Order — Step 2 is right: it then divides by \\(2\\) to undo \"× \\(2\\)\".",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G9-WRONGOP:r8-D",
        "description": "Chose Step 1",
        "rootCause": "Wrong Operation Substituted — Step 1 is right: it takes away the \\(22\\) first, because the nth term adds \\(22\\) last.",
        "remediation": "Every step follows from the one before, so there is no mistake."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Relationships between sequences, and sequences as functions",
    "question": "After \\(1\\) hour, water tank A holds \\(79\\) litres and tank B holds \\(7\\) litres. Each hour after that, tank A gains \\(2\\) litres and tank B gains \\(7\\) litres. In which hour does tank B first hold more water than tank A?",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. The nth terms are \\(A = 2n + 77\\) and \\(B = 7n\\). B gains \\(5\\) on A each step and starts \\(72\\) behind. At \\(n = 16\\), \\(B = 112\\) and \\(A = 109\\), and B is bigger for the first time."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). It solves \\(A = B\\), gets about \\(15.4\\), and rounds down; at \\(15\\) B has only \\(105\\) against A's \\(107\\), so the first whole number past the crossing is the one above.",
        "misconceptionId": "G9-NUMSET:r9-B"
      },
      {
        "text": "\\(112\\)",
        "correct": false,
        "feedback": "Chose \\(112\\). That is B's value when it first passes A, not the term number.",
        "misconceptionId": "G9-OTHER:r9-C"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). It divides the starting gap of \\(72\\) by B's step of \\(7\\) and takes the next whole number, but A is moving too: B only gains \\(5\\) on A each step.",
        "misconceptionId": "G9-NUMSET:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where one linear sequence first passes another.",
    "forward": "In a later chapter the point where two sequences or functions are equal is found where their graphs cross.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:r9-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Number Set Classification Confused — It solves \\(A = B\\), gets about \\(15.4\\), and rounds down; at \\(15\\) B has only \\(105\\) against A's \\(107\\), so the first whole number past the crossing is the one above.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-OTHER:r9-C",
        "description": "Chose \\(112\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is B's value when it first passes A, not the term number.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-NUMSET:r9-D",
        "description": "Chose \\(11\\)",
        "rootCause": "Number Set Classification Confused — It divides the starting gap of \\(72\\) by B's step of \\(7\\) and takes the next whole number, but A is moving too: B only gains \\(5\\) on A each step.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Quadratic, cubic and exponential sequences",
    "question": "The terms of a quadratic sequence are \\(n = 1\\), term \\(3\\); \\(n = 2\\), term \\(11\\); \\(n = 3\\), term \\(23\\); \\(n = 4\\), term \\(39\\). Which expression is the nth term?",
    "options": [
      {
        "text": "\\(4n^{2} − 4n + 3\\)",
        "correct": false,
        "feedback": "Chose \\(4n^{2} − 4n + 3\\). It takes the second difference, \\(4\\), as the number in front of \\(n^{2}\\); that number is half the second difference.",
        "misconceptionId": "G9-OTHER:r10-A"
      },
      {
        "text": "\\(2n^{2} + 2n + 3\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2} + 2n + 3\\). It takes the first term, \\(3\\), as the constant; when \\(n = 1\\) this gives \\(7\\), not \\(3\\).",
        "misconceptionId": "G9-OTHER:r10-B"
      },
      {
        "text": "\\(2n^{2} + 2n − 1\\)",
        "correct": true,
        "feedback": "Correct. The second differences are all \\(4\\), so \\(a = 2\\). Taking \\(2n^{2}\\) away from each term leaves \\(1\\), \\(3\\), \\(5\\), \\(7\\), which is \\(2n − 1\\). The nth term is \\(2n^{2} + 2n − 1\\)."
      },
      {
        "text": "\\(2n^{2} − 2n + 3\\)",
        "correct": false,
        "feedback": "Chose \\(2n^{2} − 2n + 3\\). The \\(n\\) term has the wrong sign: after taking \\(2n^{2}\\) away, the rest is \\(1\\), \\(3\\), \\(5\\), \\(7\\), which changes by \\(2\\) each time.",
        "misconceptionId": "G9-SIGN:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the nth term of a quadratic sequence that has an \\(n\\) term and a number term.",
    "forward": "In a later chapter quadratic functions are drawn as parabolas with a line of symmetry through the turning point.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r10-A",
        "description": "Chose \\(4n^{2} − 4n + 3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes the second difference, \\(4\\), as the number in front of \\(n^{2}\\); that number is half the second difference.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r10-B",
        "description": "Chose \\(2n^{2} + 2n + 3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes the first term, \\(3\\), as the constant; when \\(n = 1\\) this gives \\(7\\), not \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIGN:r10-D",
        "description": "Chose \\(2n^{2} − 2n + 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — The \\(n\\) term has the wrong sign: after taking \\(2n^{2}\\) away, the rest is \\(1\\), \\(3\\), \\(5\\), \\(7\\), which changes by \\(2\\) each time.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Inverse and composite functions",
    "question": "Given \\(f(x) = 2x + 9\\) and \\(g(x) = x + 2\\), find \\(x\\) when \\(f\\)⁻¹\\((x) = g(x)\\).",
    "options": [
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\). It solves \\(f(x) = g(x)\\); the equation uses \\(f\\)⁻¹\\((x) = \\frac{(x − 9)}{2}\\), the function that undoes \\(f\\).",
        "misconceptionId": "G9-REARRANGE:r11-A"
      },
      {
        "text": "\\(−13\\)",
        "correct": true,
        "feedback": "Correct. \\(f\\)⁻¹\\((x) = \\frac{(x − 9)}{2}\\). So \\(\\frac{(x − 9)}{2} = x + 2\\): \\(x − 9 = 2x + 4\\), so \\(−x = 13\\) and \\(x = −13\\)."
      },
      {
        "text": "\\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(−11\\). It solves \\(f(x) = g\\)⁻¹\\((x)\\), putting the inverse on g; the question inverts \\(f\\).",
        "misconceptionId": "G9-PROPORTION:r11-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It writes \\(f\\)⁻¹\\((x)\\) as \\(\\frac{(x + 9)}{2}\\), keeping the sign; undoing + \\(9\\) means subtracting \\(9\\).",
        "misconceptionId": "G9-REARRANGE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving an equation that uses an inverse function.",
    "forward": "In a later chapter the graph of an inverse function is the reflection of the graph of \\(f\\) in the line \\(y = x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:r11-A",
        "description": "Chose \\(−7\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It solves \\(f(x) = g(x)\\); the equation uses \\(f\\)⁻¹\\((x) = \\frac{(x − 9)}{2}\\), the function that undoes \\(f\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-PROPORTION:r11-C",
        "description": "Chose \\(−11\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It solves \\(f(x) = g\\)⁻¹\\((x)\\), putting the inverse on g; the question inverts \\(f\\).",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-REARRANGE:r11-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It writes \\(f\\)⁻¹\\((x)\\) as \\(\\frac{(x + 9)}{2}\\), keeping the sign; undoing + \\(9\\) means subtracting \\(9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Continuing sequences and term-to-term rules",
    "question": "Sequences P and Q both start at \\(4\\). P adds \\(5\\) each time; Q multiplies by \\(2\\) each time. How much bigger is the 5th term of Q than the 5th term of P?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It multiplies \\(4\\) by \\(2 × 4 = 8\\) instead of by \\(2^{4}\\); repeated multiplying makes a power.",
        "misconceptionId": "G9-INDEX:r12-A"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). It counts \\(5\\) steps of \\(5\\) for P, but term \\(5\\) is \\(4\\) steps after the start: P gives \\(4 + 4 × 5 = 24\\), and Q gives \\(4 × 2^{4} = 64\\).",
        "misconceptionId": "G9-OTHER:r12-B"
      },
      {
        "text": "\\(104\\)",
        "correct": false,
        "feedback": "Chose \\(104\\). It uses \\(2^{5}\\) for Q, one multiplication too many; term \\(5\\) is \\(4\\) steps after the start: P gives \\(4 + 4 × 5 = 24\\), and Q gives \\(4 × 2^{4} = 64\\).",
        "misconceptionId": "G9-OTHER:r12-C"
      },
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. Term \\(5\\) is \\(4\\) steps after the start: P gives \\(4 + 4 × 5 = 24\\), and Q gives \\(4 × 2^{4} = 64\\). The difference is \\(64 − 24 = 40\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing a linear and a geometric rule from the same start.",
    "forward": "In a later chapter exponential functions, with the variable in the power, are drawn and used for growth and decay.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r12-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Exponent Rule Confused — It multiplies \\(4\\) by \\(2 × 4 = 8\\) instead of by \\(2^{4}\\); repeated multiplying makes a power.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-OTHER:r12-B",
        "description": "Chose \\(35\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It counts \\(5\\) steps of \\(5\\) for P, but term \\(5\\) is \\(4\\) steps after the start: P gives \\(4 + 4 × 5 = 24\\), and Q gives \\(4 × 2^{4} = 64\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r12-C",
        "description": "Chose \\(104\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses \\(2^{5}\\) for Q, one multiplication too many; term \\(5\\) is \\(4\\) steps after the start: P gives \\(4 + 4 × 5 = 24\\), and Q gives \\(4 × 2^{4} = 64\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
  title: "Sequences and Functions — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Term-to-term rules, the nth term of linear, quadratic, cubic and exponential sequences, function notation, domain and range, and inverse and composite functions — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> In this diagnostic most questions join two ideas: you find a rule and then use it, compare two sequences, or undo two steps in the right order. Before you calculate, decide what the question is really asking, then plan the order of your steps. There is no calculator and no time limit: the thinking is the point.</p><p>A few questions show a learner's working: find the first step that is wrong. A wrong step may use the wrong method even when its arithmetic is right. You will meet all six topics, mixed together.</p>",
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
