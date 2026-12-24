// Identities and Factorisation — Grade 8, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-expressions-identities-factorising-level-3.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch17IdentitiesFactorisationL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-17-identities-factorisation";
const CHAPTER_NAME = "Identities and Factorisation";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Terms and monomial products",
  "C2": "Expanding and the three identities",
  "C3": "Identities on numbers",
  "C4": "Factorising I",
  "C5": "Factorising II and division",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Multiply \\(7y\\) by \\(−3y^{2}\\).",
    "options": [
      {
        "text": "\\(21y^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(21y^{3}\\). Dropped the minus sign of \\(−3y^{2}\\). A positive times a negative is negative, so \\(7 × (−3) = −21\\) and the term is \\(−21y^{3}\\).",
        "misconceptionId": "G8-SIGN:w1-A"
      },
      {
        "text": "\\(−21y^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−21y^{2}\\). Multiplied \\(y\\) by \\(y^{2}\\) but kept the power \\(2\\), forgetting to add the powers. Since \\(y × y^{2} = y^{3}\\), the term is \\(−21y^{3}\\).",
        "misconceptionId": "G8-INDEX:w1-B"
      },
      {
        "text": "\\(−21y^{3}\\)",
        "correct": true,
        "feedback": "Correct. Multiply the numbers with their signs and add the powers of \\(y\\): \\(7y × (−3y^{2}) = 7 × (−3) × y × y^{2} = −21y^{3}\\)."
      },
      {
        "text": "\\(4y^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(4y^{3}\\). Added the coefficients \\(7\\) and \\(−3\\) instead of multiplying them. The coefficients multiply, \\(7 × (−3) = −21\\), so the term is \\(−21y^{3}\\).",
        "misconceptionId": "G8-OPSWAP:w1-D"
      }
    ],
    "retryHint": "Deal with the numbers and their signs first, then with the letter and its powers.",
    "backward": "Stage 9 Chapter 2, products with indices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:w1-A",
        "description": "Chose \\(21y^{3}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign of \\(−3y^{2}\\).",
        "remediation": "A positive times a negative is negative, so \\(7 × (−3) = −21\\) and the term is \\(−21y^{3}\\)."
      },
      {
        "misconceptionId": "G8-INDEX:w1-B",
        "description": "Chose \\(−21y^{2}\\)",
        "rootCause": "Exponent Rule Confused — Multiplied \\(y\\) by \\(y^{2}\\) but kept the power \\(2\\), forgetting to add the powers.",
        "remediation": "Since \\(y × y^{2} = y^{3}\\), the term is \\(−21y^{3}\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w1-D",
        "description": "Chose \\(4y^{3}\\)",
        "rootCause": "Wrong Operation Substituted — Added the coefficients \\(7\\) and \\(−3\\) instead of multiplying them.",
        "remediation": "The coefficients multiply, \\(7 × (−3) = −21\\), so the term is \\(−21y^{3}\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "A square has side \\(4x + 3\\). Write its area in expanded form.",
    "options": [
      {
        "text": "\\(4x^{2} + 24x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{2} + 24x + 9\\). Squared the \\(x\\) but not the \\(4\\), so the first term came out as \\(4x^{2}\\). The whole term is squared: \\((4x)^{2} = 16x^{2}\\).",
        "misconceptionId": "G8-PARTIAL:w2-A"
      },
      {
        "text": "\\(16x^{2} + 12x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(16x^{2} + 12x + 9\\). Counted the middle product \\(4x × 3\\) once, though it appears twice. Twice makes \\(2 × 4x × 3 = 24x\\).",
        "misconceptionId": "G8-COUNT:w2-B"
      },
      {
        "text": "\\(16x^{2} + 9\\)",
        "correct": false,
        "feedback": "Chose \\(16x^{2} + 9\\). Squared each term separately and left out the middle term. The middle term is \\(2 × 4x × 3 = 24x\\).",
        "misconceptionId": "G8-MIDDLE:w2-C"
      },
      {
        "text": "\\(16x^{2} + 24x + 9\\)",
        "correct": true,
        "feedback": "Correct. \\((4x + 3)^{2} = (4x)^{2} + 2 × 4x × 3 + 3^{2} = 16x^{2} + 24x + 9\\)."
      }
    ],
    "retryHint": "Write the side twice as two brackets, then multiply every term by every term.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARTIAL:w2-A",
        "description": "Chose \\(4x^{2} + 24x + 9\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Squared the \\(x\\) but not the \\(4\\), so the first term came out as \\(4x^{2}\\).",
        "remediation": "The whole term is squared: \\((4x)^{2} = 16x^{2}\\)."
      },
      {
        "misconceptionId": "G8-COUNT:w2-B",
        "description": "Chose \\(16x^{2} + 12x + 9\\)",
        "rootCause": "Counting Off-By-One — Counted the middle product \\(4x × 3\\) once, though it appears twice.",
        "remediation": "Twice makes \\(2 × 4x × 3 = 24x\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:w2-C",
        "description": "Chose \\(16x^{2} + 9\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squared each term separately and left out the middle term.",
        "remediation": "The middle term is \\(2 × 4x × 3 = 24x\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "A square patio is made of a square of side \\(38\\) metres, two rectangles \\(38\\) metres by \\(62\\) metres and a square of side \\(62\\) metres. How many square metres is the whole patio?",
    "options": [
      {
        "text": "\\(10\\,000\\)",
        "correct": true,
        "feedback": "Correct. The four parts have areas \\(38^{2} = 1\\,444\\), \\(38 × 62 = 2\\,356\\) (twice) and \\(62^{2} = 3\\,844\\), so the total is \\(1\\,444 + 2\\,356 + 2\\,356 + 3\\,844 = 10\\,000\\)."
      },
      {
        "text": "\\(5\\,288\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,288\\). Added only the two squares, \\(1\\,444 + 3\\,844 = 5\\,288\\), and left out both rectangles. Each rectangle is \\(38 × 62 = 2\\,356\\), so the total is \\(5\\,288 + 2\\,356 + 2\\,356 = 10\\,000\\).",
        "misconceptionId": "G8-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(7\\,644\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,644\\). Added one rectangle only, \\(1\\,444 + 2\\,356 + 3\\,844 = 7\\,644\\), and missed the second. The patio has two, so the total is \\(7\\,644 + 2\\,356 = 10\\,000\\).",
        "misconceptionId": "G8-INCOMPLETE:w3-C"
      },
      {
        "text": "\\(10\\,576\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,576\\). Doubled the sum of the two squares, \\(2 × 5\\,288 = 10\\,576\\), as if every part were counted twice. Only the rectangles occur twice: \\(1\\,444 + 2\\,356 + 2\\,356 + 3\\,844 = 10\\,000\\).",
        "misconceptionId": "G8-RATIO:w3-D"
      }
    ],
    "retryHint": "Work out the area of each of the four parts, then add the four areas.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w3-B",
        "description": "Chose \\(5\\,288\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the two squares, \\(1\\,444 + 3\\,844 = 5\\,288\\), and left out both rectangles.",
        "remediation": "Each rectangle is \\(38 × 62 = 2\\,356\\), so the total is \\(5\\,288 + 2\\,356 + 2\\,356 = 10\\,000\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-C",
        "description": "Chose \\(7\\,644\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added one rectangle only, \\(1\\,444 + 2\\,356 + 3\\,844 = 7\\,644\\), and missed the second.",
        "remediation": "The patio has two, so the total is \\(7\\,644 + 2\\,356 = 10\\,000\\)."
      },
      {
        "misconceptionId": "G8-RATIO:w3-D",
        "description": "Chose \\(10\\,576\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Doubled the sum of the two squares, \\(2 × 5\\,288 = 10\\,576\\), as if every part were counted twice.",
        "remediation": "Only the rectangles occur twice: \\(1\\,444 + 2\\,356 + 2\\,356 + 3\\,844 = 10\\,000\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Factorise \\(15xy + 25y\\) completely.",
    "options": [
      {
        "text": "\\(5y(3x + 5y)\\)",
        "correct": false,
        "feedback": "Chose \\(5y(3x + 5y)\\). Divided \\(25\\) by \\(5\\) but kept the \\(y\\) of \\(25y\\) after \\(y\\) had already been taken out. Expanding it gives \\(5y(3x + 5y) = 15xy + 25y^{2}\\).",
        "misconceptionId": "G8-OTHER:w4-A"
      },
      {
        "text": "\\(5y(3x + 5)\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor of \\(15xy\\) and \\(25y\\) is \\(5y\\), with \\(15xy ÷ 5y = 3x\\) and \\(25y ÷ 5y = 5\\), so \\(5y(3x + 5)\\). Check: \\(5y(3x + 5) = 15xy + 25y\\)."
      },
      {
        "text": "\\(5y(15x + 25)\\)",
        "correct": false,
        "feedback": "Chose \\(5y(15x + 25)\\). Divided each term by \\(y\\) only and wrote \\(5y\\) outside without dividing by \\(5\\). Expanding it gives \\(5y(15x + 25) = 75xy + 125y\\).",
        "misconceptionId": "G8-PARTIAL:w4-C"
      },
      {
        "text": "\\(15y(x + 25)\\)",
        "correct": false,
        "feedback": "Chose \\(15y(x + 25)\\). Took out \\(15y\\), the number and letter of the first term, and left the \\(25\\) unchanged. Expanding it gives \\(15y(x + 25) = 15xy + 375y\\).",
        "misconceptionId": "G8-OTHER:w4-D"
      }
    ],
    "retryHint": "Write each term as a product of its number and its letters, and list which of those parts both terms contain.",
    "backward": "Stage 8 8Ae.03, factorising by the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w4-A",
        "description": "Chose \\(5y(3x + 5y)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Divided \\(25\\) by \\(5\\) but kept the \\(y\\) of \\(25y\\) after \\(y\\) had already been taken out.",
        "remediation": "Expanding it gives \\(5y(3x + 5y) = 15xy + 25y^{2}\\)."
      },
      {
        "misconceptionId": "G8-PARTIAL:w4-C",
        "description": "Chose \\(5y(15x + 25)\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided each term by \\(y\\) only and wrote \\(5y\\) outside without dividing by \\(5\\).",
        "remediation": "Expanding it gives \\(5y(15x + 25) = 75xy + 125y\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w4-D",
        "description": "Chose \\(15y(x + 25)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took out \\(15y\\), the number and letter of the first term, and left the \\(25\\) unchanged.",
        "remediation": "Expanding it gives \\(15y(x + 25) = 15xy + 375y\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "A rectangle has area \\(p^{2} + 11pq + 18q^{2}\\). Write the area as a product of its two sides.",
    "options": [
      {
        "text": "\\((p + 3q)(p + 6q)\\)",
        "correct": false,
        "feedback": "Chose \\((p + 3q)(p + 6q)\\). Picked two numbers that multiply to \\(18\\) but add to \\(9\\), not \\(11\\). Indeed \\((p + 3q)(p + 6q) = p^{2} + 9pq + 18q^{2}\\), so the middle term is wrong.",
        "misconceptionId": "G8-FACTORPAIR:w5-A"
      },
      {
        "text": "\\((p + 4q)(p + 7q)\\)",
        "correct": false,
        "feedback": "Chose \\((p + 4q)(p + 7q)\\). Picked two numbers that add to \\(11\\) but multiply to \\(28\\), not \\(18\\). Indeed \\((p + 4q)(p + 7q) = p^{2} + 11pq + 28q^{2}\\), so the last term is wrong.",
        "misconceptionId": "G8-FACTORPAIR:w5-B"
      },
      {
        "text": "\\((p + 2q)(p + 9q)\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 9 = 18\\) and \\(2 + 9 = 11\\), so \\(p^{2} + 11pq + 18q^{2} = (p + 2q)(p + 9q)\\)."
      },
      {
        "text": "\\((p + 2)(p + 9)\\)",
        "correct": false,
        "feedback": "Chose \\((p + 2)(p + 9)\\). Dropped the letter \\(q\\) from both brackets. Indeed \\((p + 2)(p + 9) = p^{2} + 11p + 18\\), which has no \\(q\\) at all.",
        "misconceptionId": "G8-LIKETERMS:w5-D"
      }
    ],
    "retryHint": "Try pairs of whole numbers in the two brackets, with \\(q\\) in each bracket, and multiply each pair out until it matches.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers factorising beyond the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORPAIR:w5-A",
        "description": "Chose \\((p + 3q)(p + 6q)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Picked two numbers that multiply to \\(18\\) but add to \\(9\\), not \\(11\\).",
        "remediation": "Indeed \\((p + 3q)(p + 6q) = p^{2} + 9pq + 18q^{2}\\), so the middle term is wrong."
      },
      {
        "misconceptionId": "G8-FACTORPAIR:w5-B",
        "description": "Chose \\((p + 4q)(p + 7q)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Picked two numbers that add to \\(11\\) but multiply to \\(28\\), not \\(18\\).",
        "remediation": "Indeed \\((p + 4q)(p + 7q) = p^{2} + 11pq + 28q^{2}\\), so the last term is wrong."
      },
      {
        "misconceptionId": "G8-LIKETERMS:w5-D",
        "description": "Chose \\((p + 2)(p + 9)\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Dropped the letter \\(q\\) from both brackets.",
        "remediation": "Indeed \\((p + 2)(p + 9) = p^{2} + 11p + 18\\), which has no \\(q\\) at all."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "The expression \\(x^{2} + 20x\\) + ☐ is a perfect square. What number replaces ☐?",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Halved \\(20\\) to get \\(10\\) and stopped, leaving out the squaring. The bracket is \\((x + 10)^{2}\\), and \\((x + 10)^{2} = x^{2} + 20x + 100\\), so the constant is \\(10^{2} = 100\\).",
        "misconceptionId": "G8-INCOMPLETE:w6-A"
      },
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). Squared the coefficient \\(20\\) to get \\(400\\), but the constant is the square of half of it: \\(10^{2} = 100\\), and \\((x + 10)^{2} = x^{2} + 20x + 100\\).",
        "misconceptionId": "G8-QUADRATIC:w6-B"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Copied the coefficient \\(20\\) as the constant, but \\((x + 10)^{2} = x^{2} + 20x + 100\\), so the constant is \\(10^{2} = 100\\).",
        "misconceptionId": "G8-DEGREE:w6-C"
      },
      {
        "text": "\\(100\\)",
        "correct": true,
        "feedback": "Correct. \\(20x = 2 × 10 × x\\), so the bracket is \\((x + 10)^{2} = x^{2} + 20x + 100\\), and ☐ = \\(100\\)."
      }
    ],
    "retryHint": "Write the expression as a bracket squared, expand that bracket, and compare the \\(x\\) term with \\(20x\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w6-A",
        "description": "Chose \\(10\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved \\(20\\) to get \\(10\\) and stopped, leaving out the squaring.",
        "remediation": "The bracket is \\((x + 10)^{2}\\), and \\((x + 10)^{2} = x^{2} + 20x + 100\\), so the constant is \\(10^{2} = 100\\)."
      },
      {
        "misconceptionId": "G8-QUADRATIC:w6-B",
        "description": "Chose \\(400\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Squared the coefficient \\(20\\) to get \\(400\\), but the constant is the square of half of it: \\(10^{2} = 100\\), and \\((x + 10)^{2} = x^{2} + 20x + 100\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G8-DEGREE:w6-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Copied the coefficient \\(20\\) as the constant, but \\((x + 10)^{2} = x^{2} + 20x + 100\\), so the constant is \\(10^{2} = 100\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Find \\((95^{2} − 92^{2}) + (75^{2} − 72^{2})\\) without a calculator.",
    "options": [
      {
        "text": "\\(1\\,002\\)",
        "correct": true,
        "feedback": "Correct. \\(95^{2} − 92^{2} = (95 + 92)(95 − 92) = 187 × 3 = 561\\) and \\(75^{2} − 72^{2} = 147 × 3 = 441\\), so the total is \\(561 + 441 = 1\\,002\\)."
      },
      {
        "text": "\\(561\\)",
        "correct": false,
        "feedback": "Chose \\(561\\). Worked out only the first bracket, \\(187 × 3 = 561\\), and left out the second. That bracket is \\(147 × 3 = 441\\), and \\(561 + 441 = 1\\,002\\).",
        "misconceptionId": "G8-PARTIAL:w7-B"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Squared the gap in each bracket, \\(3^{2} + 3^{2} = 18\\), instead of multiplying each gap by its sum. The brackets are \\(187 × 3 = 561\\) and \\(147 × 3 = 441\\), so \\(561 + 441 = 1\\,002\\).",
        "misconceptionId": "G8-OPSWAP:w7-C"
      },
      {
        "text": "\\(1\\,022\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,022\\). Found both brackets as products, \\(187 × 3 = 561\\) and \\(147 × 3\\), but wrote the second as \\(461\\), a slip, and \\(561 + 461 = 1\\,022\\). The second is \\(147 × 3 = 441\\), so \\(561 + 441 = 1\\,002\\).",
        "misconceptionId": "G8-ARITH:w7-D"
      }
    ],
    "retryHint": "Work out each bracket on its own, then add the two results.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARTIAL:w7-B",
        "description": "Chose \\(561\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Worked out only the first bracket, \\(187 × 3 = 561\\), and left out the second.",
        "remediation": "That bracket is \\(147 × 3 = 441\\), and \\(561 + 441 = 1\\,002\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w7-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Operation Substituted — Squared the gap in each bracket, \\(3^{2} + 3^{2} = 18\\), instead of multiplying each gap by its sum.",
        "remediation": "The brackets are \\(187 × 3 = 561\\) and \\(147 × 3 = 441\\), so \\(561 + 441 = 1\\,002\\)."
      },
      {
        "misconceptionId": "G8-ARITH:w7-D",
        "description": "Chose \\(1\\,022\\)",
        "rootCause": "Computation Error — Found both brackets as products, \\(187 × 3 = 561\\) and \\(147 × 3\\), but wrote the second as \\(461\\), a slip, and \\(561 + 461 = 1\\,022\\).",
        "remediation": "The second is \\(147 × 3 = 441\\), so \\(561 + 441 = 1\\,002\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A rectangle's two side lengths add up to \\(13\\) cm, and the squares of the two lengths add up to \\(89\\). What is its area in square centimetres?",
    "options": [
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). Found \\(13^{2} − 89 = 169 − 89 = 80\\), which is twice the area, but did not halve it. Halving gives \\(80 ÷ 2 = 40\\).",
        "misconceptionId": "G8-AREA:w8-A"
      },
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. \\(13^{2} = 169\\), and \\(169 − 89 = 80\\) is twice the area, so the area is \\(80 ÷ 2 = 40\\)."
      },
      {
        "text": "\\(129\\)",
        "correct": false,
        "feedback": "Chose \\(129\\). Added the two numbers, so \\((169 + 89) ÷ 2 = 258 ÷ 2 = 129\\). The \\(89\\) must be taken from \\(13^{2} = 169\\): \\(169 − 89 = 80\\), and \\(80 ÷ 2 = 40\\).",
        "misconceptionId": "G8-OTHER:w8-C"
      },
      {
        "text": "\\(76\\)",
        "correct": false,
        "feedback": "Chose \\(76\\). Subtracted the sum \\(13\\) from \\(89\\) instead of subtracting \\(89\\) from \\(13^{2}\\), so \\(89 − 13 = 76\\). The square of the sum is \\(13^{2} = 169\\), and \\(169 − 89 = 80\\), so the area is \\(80 ÷ 2 = 40\\).",
        "misconceptionId": "G8-OPSWAP:w8-D"
      }
    ],
    "retryHint": "Square the sum of the lengths, then compare that with the sum of their squares.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREA:w8-A",
        "description": "Chose \\(80\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Found \\(13^{2} − 89 = 169 − 89 = 80\\), which is twice the area, but did not halve it.",
        "remediation": "Halving gives \\(80 ÷ 2 = 40\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w8-C",
        "description": "Chose \\(129\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the two numbers, so \\((169 + 89) ÷ 2 = 258 ÷ 2 = 129\\).",
        "remediation": "The \\(89\\) must be taken from \\(13^{2} = 169\\): \\(169 − 89 = 80\\), and \\(80 ÷ 2 = 40\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w8-D",
        "description": "Chose \\(76\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the sum \\(13\\) from \\(89\\) instead of subtracting \\(89\\) from \\(13^{2}\\), so \\(89 − 13 = 76\\).",
        "remediation": "The square of the sum is \\(13^{2} = 169\\), and \\(169 − 89 = 80\\), so the area is \\(80 ÷ 2 = 40\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Expand \\(3x(x + 4)\\) and \\(2x(x − 5)\\), add the two results, and write the sum as a product by taking out the greatest common factor.",
    "options": [
      {
        "text": "\\(x(5x + 22)\\)",
        "correct": false,
        "feedback": "Chose \\(x(5x + 22)\\). Lost the minus sign, so \\(2x × (−5)\\) was taken as +\\(10x\\) and the \\(x\\) terms added to \\(22x\\). In fact \\(2x × (−5) = −10x\\), so \\(12x − 10x = 2x\\) and the sum is \\(5x^{2} + 2x = x(5x + 2)\\).",
        "misconceptionId": "G8-SIGN:d1-A"
      },
      {
        "text": "\\(x(5x + 2)\\)",
        "correct": true,
        "feedback": "Correct. \\(3x(x + 4) = 3x^{2} + 12x\\) and \\(2x(x − 5) = 2x^{2} − 10x\\), so the sum is \\(5x^{2} + 2x = x(5x + 2)\\)."
      },
      {
        "text": "\\(x(5x − 2)\\)",
        "correct": false,
        "feedback": "Chose \\(x(5x − 2)\\). Worked out the \\(x\\) terms the wrong way round, as \\(10x − 12x\\). They are \\(12x\\) and \\(−10x\\), so \\(12x − 10x = 2x\\) and the sum is \\(5x^{2} + 2x = x(5x + 2)\\).",
        "misconceptionId": "G8-ROUND:d1-C"
      },
      {
        "text": "\\(5x(x + 2)\\)",
        "correct": false,
        "feedback": "Chose \\(5x(x + 2)\\). Took out \\(5x\\) although \\(2x\\) has no factor \\(5\\). A factor is common only if it divides both terms: \\(x\\) does, \\(5x\\) does not, so \\(5x^{2} + 2x = x(5x + 2)\\).",
        "misconceptionId": "G8-INCOMPLETE:d1-D"
      }
    ],
    "backward": "Stage 8 8Ae.03, expanding with a single term and taking out a common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d1-A",
        "description": "Chose \\(x(5x + 22)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Lost the minus sign, so \\(2x × (−5)\\) was taken as +\\(10x\\) and the \\(x\\) terms added to \\(22x\\).",
        "remediation": "In fact \\(2x × (−5) = −10x\\), so \\(12x − 10x = 2x\\) and the sum is \\(5x^{2} + 2x = x(5x + 2)\\)."
      },
      {
        "misconceptionId": "G8-ROUND:d1-C",
        "description": "Chose \\(x(5x − 2)\\)",
        "rootCause": "Rounding or Significant Figures Error — Worked out the \\(x\\) terms the wrong way round, as \\(10x − 12x\\).",
        "remediation": "They are \\(12x\\) and \\(−10x\\), so \\(12x − 10x = 2x\\) and the sum is \\(5x^{2} + 2x = x(5x + 2)\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d1-D",
        "description": "Chose \\(5x(x + 2)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took out \\(5x\\) although \\(2x\\) has no factor \\(5\\).",
        "remediation": "A factor is common only if it divides both terms: \\(x\\) does, \\(5x\\) does not, so \\(5x^{2} + 2x = x(5x + 2)\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "To work out \\(97^{2}\\), write \\(97\\) as \\(100 − 3\\). Which expression equals \\(97^{2} + 600\\) once that square is expanded and tidied?",
    "options": [
      {
        "text": "\\(100^{2} + 3^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(97^{2} = (100 − 3)^{2} = 100^{2} − 2 × 100 × 3 + 3^{2} = 100^{2} − 600 + 3^{2}\\), so \\(97^{2} + 600 = 100^{2} − 600 + 3^{2} + 600 = 100^{2} + 3^{2}\\)."
      },
      {
        "text": "\\(100^{2} + 1\\,200 + 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{2} + 1\\,200 + 3^{2}\\). Used a plus sign in the middle of the square and then added the \\(600\\) on top, so two 600s joined. The middle term is negative: \\(2 × 100 × 3 = 600\\), so the square contains \\(−600\\).",
        "misconceptionId": "G8-FRACTION:d2-B"
      },
      {
        "text": "\\(100^{2} − 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{2} − 3^{2}\\). Gave the constant of the square a minus sign and then added the \\(600\\). Since \\((−3) × (−3) = 9\\), the constant is +\\(3^{2}\\), and \\(100^{2} − 600 + 3^{2} + 600 = 100^{2} + 3^{2}\\).",
        "misconceptionId": "G8-SIGN:d2-C"
      },
      {
        "text": "\\(100^{2} − 600 + 3^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{2} − 600 + 3^{2}\\). Expanded \\(97^{2}\\) correctly but never added the \\(600\\) that the question asks for. The expansion is \\(97^{2} = 100^{2} − 600 + 3^{2}\\), and adding \\(600\\) cancels the middle term.",
        "misconceptionId": "G8-WRONGQ:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FRACTION:d2-B",
        "description": "Chose \\(100^{2} + 1\\,200 + 3^{2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Used a plus sign in the middle of the square and then added the \\(600\\) on top, so two 600s joined.",
        "remediation": "The middle term is negative: \\(2 × 100 × 3 = 600\\), so the square contains \\(−600\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d2-C",
        "description": "Chose \\(100^{2} − 3^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Gave the constant of the square a minus sign and then added the \\(600\\).",
        "remediation": "Since \\((−3) × (−3) = 9\\), the constant is +\\(3^{2}\\), and \\(100^{2} − 600 + 3^{2} + 600 = 100^{2} + 3^{2}\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d2-D",
        "description": "Chose \\(100^{2} − 600 + 3^{2}\\)",
        "rootCause": "Wrong Value Reported — Expanded \\(97^{2}\\) correctly but never added the \\(600\\) that the question asks for.",
        "remediation": "The expansion is \\(97^{2} = 100^{2} − 600 + 3^{2}\\), and adding \\(600\\) cancels the middle term."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Work out \\(612^{2} + 2 × 612 × 388 + 388^{2} − 960^{2}\\) without a calculator.",
    "options": [
      {
        "text": "\\(998\\,400\\)",
        "correct": false,
        "feedback": "Chose \\(998\\,400\\). Squared the gap, \\(1\\,000 − 960 = 40\\) and \\(40^{2} = 1\\,600\\), and took that off \\(1\\,000\\,000\\) to get \\(998\\,400\\). A difference of two squares is a sum times a difference: \\(1\\,000^{2} − 960^{2} = 1\\,960 × 40 = 78\\,400\\).",
        "misconceptionId": "G8-IDENTITY:d3-A"
      },
      {
        "text": "\\(1\\,960\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,960\\). Added \\(1\\,000\\) and \\(960\\) to get \\(1\\,960\\) but left out the difference \\(1\\,000 − 960 = 40\\) that multiplies it. The value is \\(1\\,960 × 40 = 78\\,400\\).",
        "misconceptionId": "G8-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(40\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(40\\,000\\). Used \\(1\\,000\\) as the sum instead of \\(1\\,000 + 960 = 1\\,960\\), so \\(1\\,000 × 40 = 40\\,000\\). The factor is the whole sum: \\(1\\,960 × 40 = 78\\,400\\).",
        "misconceptionId": "G8-WRONGOP:d3-C"
      },
      {
        "text": "\\(78\\,400\\)",
        "correct": true,
        "feedback": "Correct. \\(612^{2} + 2 × 612 × 388 + 388^{2} = (612 + 388)^{2} = 1\\,000^{2}\\), so the chain is \\(1\\,000^{2} − 960^{2}\\). Then \\(1\\,000^{2} − 960^{2} = (1\\,000 + 960)(1\\,000 − 960) = 1\\,960 × 40 = 78\\,400\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-IDENTITY:d3-A",
        "description": "Chose \\(998\\,400\\)",
        "rootCause": "Algebraic Identity Misapplied — Squared the gap, \\(1\\,000 − 960 = 40\\) and \\(40^{2} = 1\\,600\\), and took that off \\(1\\,000\\,000\\) to get \\(998\\,400\\).",
        "remediation": "A difference of two squares is a sum times a difference: \\(1\\,000^{2} − 960^{2} = 1\\,960 × 40 = 78\\,400\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d3-B",
        "description": "Chose \\(1\\,960\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(1\\,000\\) and \\(960\\) to get \\(1\\,960\\) but left out the difference \\(1\\,000 − 960 = 40\\) that multiplies it.",
        "remediation": "The value is \\(1\\,960 × 40 = 78\\,400\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d3-C",
        "description": "Chose \\(40\\,000\\)",
        "rootCause": "Wrong Operation Substituted — Used \\(1\\,000\\) as the sum instead of \\(1\\,000 + 960 = 1\\,960\\), so \\(1\\,000 × 40 = 40\\,000\\).",
        "remediation": "The factor is the whole sum: \\(1\\,960 × 40 = 78\\,400\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Expand \\((x + 1)(y + 2)\\), add \\(3x + 2y + 13\\), then write the total as a product by grouping. Which product is it?",
    "options": [
      {
        "text": "\\((x + 5)(y + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 5)(y + 3)\\). Grouped correctly but paired the \\(5\\) with \\(y\\) and the \\(3\\) with \\(x\\) the wrong way round. Expanding it gives \\((x + 5)(y + 3) = xy + 3x + 5y + 15\\), which has \\(3x\\) and \\(5y\\) where \\(5x\\) and \\(3y\\) are needed.",
        "misconceptionId": "G8-ROUND:d4-A"
      },
      {
        "text": "\\((x + 3)(y + 15)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 3)(y + 15)\\). Used the constant \\(15\\) as a bracket term instead of the shared bracket. Expanding it gives \\((x + 3)(y + 15) = xy + 15x + 3y + 45\\), which is too large.",
        "misconceptionId": "G8-WRONGOP:d4-B"
      },
      {
        "text": "\\((x + 3)(y + 5)\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 1)(y + 2) = xy + 2x + y + 2\\), so the total is \\(xy + 2x + y + 2 + 3x + 2y + 13 = xy + 5x + 3y + 15\\). Grouping gives \\(xy + 5x + 3y + 15 = x(y + 5) + 3(y + 5) = (x + 3)(y + 5)\\)."
      },
      {
        "text": "\\((x + 3)(y + 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 3)(y + 2)\\). Kept the \\(y + 2\\) from the original bracket instead of finding the shared bracket \\(y + 5\\) after collecting. Expanding it gives \\((x + 3)(y + 2) = xy + 2x + 3y + 6\\), which does not match.",
        "misconceptionId": "G8-WRONGOP:d4-D"
      }
    ],
    "backward": "Stage 9 Chapter 2, expanding two linear brackets; grouping is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROUND:d4-A",
        "description": "Chose \\((x + 5)(y + 3)\\)",
        "rootCause": "Rounding or Significant Figures Error — Grouped correctly but paired the \\(5\\) with \\(y\\) and the \\(3\\) with \\(x\\) the wrong way round.",
        "remediation": "Expanding it gives \\((x + 5)(y + 3) = xy + 3x + 5y + 15\\), which has \\(3x\\) and \\(5y\\) where \\(5x\\) and \\(3y\\) are needed."
      },
      {
        "misconceptionId": "G8-WRONGOP:d4-B",
        "description": "Chose \\((x + 3)(y + 15)\\)",
        "rootCause": "Wrong Operation Substituted — Used the constant \\(15\\) as a bracket term instead of the shared bracket.",
        "remediation": "Expanding it gives \\((x + 3)(y + 15) = xy + 15x + 3y + 45\\), which is too large."
      },
      {
        "misconceptionId": "G8-WRONGOP:d4-D",
        "description": "Chose \\((x + 3)(y + 2)\\)",
        "rootCause": "Wrong Operation Substituted — Kept the \\(y + 2\\) from the original bracket instead of finding the shared bracket \\(y + 5\\) after collecting.",
        "remediation": "Expanding it gives \\((x + 3)(y + 2) = xy + 2x + 3y + 6\\), which does not match."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Simplify \\((xy − 4x + 3y − 12) ÷ (y − 4)\\). Write the quotient in its simplest form.",
    "options": [
      {
        "text": "\\(x\\)",
        "correct": false,
        "feedback": "Chose \\(x\\). Divided the first pair of terms by \\(y − 4\\) and dropped the second pair. Indeed \\(xy − 4x = x(y − 4)\\), which gives \\(x\\), but \\(3y − 12\\) is also part of the expression and gives a further \\(3\\).",
        "misconceptionId": "G8-SIMULT:d5-A"
      },
      {
        "text": "\\(x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(x − 3\\). Took out \\(−3\\) from the second pair \\(3y − 12\\) and wrote the bracket as \\(y − 4\\), but \\(−3(y − 4) = −3y + 12\\), so the sign is wrong. The second pair is +\\(3(y − 4)\\).",
        "misconceptionId": "G8-SIMULT:d5-B"
      },
      {
        "text": "\\(x + 3\\)",
        "correct": true,
        "feedback": "Correct. \\(xy − 4x + 3y − 12 = x(y − 4) + 3(y − 4) = (x + 3)(y − 4)\\), so the quotient is \\((x + 3)(y − 4) ÷ (y − 4) = x + 3\\)."
      },
      {
        "text": "\\(xy − 4x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(xy − 4x + 3\\). Divided only the last two terms by \\(y − 4\\) and left the first two unchanged. Indeed \\((3y − 12) ÷ (y − 4) = 3\\), but the first two terms need dividing too.",
        "misconceptionId": "G8-DEGREE:d5-D"
      }
    ],
    "backward": "Stage 9 Chapter 2 covers cancelling a common factor; extended here beyond Stage 9 for grouping, which no Stage 8 or \\(9\\) objective covers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIMULT:d5-A",
        "description": "Chose \\(x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Divided the first pair of terms by \\(y − 4\\) and dropped the second pair.",
        "remediation": "Indeed \\(xy − 4x = x(y − 4)\\), which gives \\(x\\), but \\(3y − 12\\) is also part of the expression and gives a further \\(3\\)."
      },
      {
        "misconceptionId": "G8-SIMULT:d5-B",
        "description": "Chose \\(x − 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Took out \\(−3\\) from the second pair \\(3y − 12\\) and wrote the bracket as \\(y − 4\\), but \\(−3(y − 4) = −3y + 12\\), so the sign is wrong.",
        "remediation": "The second pair is +\\(3(y − 4)\\)."
      },
      {
        "misconceptionId": "G8-DEGREE:d5-D",
        "description": "Chose \\(xy − 4x + 3\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Divided only the last two terms by \\(y − 4\\) and left the first two unchanged.",
        "remediation": "Indeed \\((3y − 12) ÷ (y − 4) = 3\\), but the first two terms need dividing too."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A learner factorises \\(2x^{2} − 20x + 48\\) completely. Which line contains the first mistake? Line \\(1\\): \\(2x^{2} − 20x + 48 = 2(x^{2} − 10x + 24)\\) Line \\(2\\): = \\(2(x − 3)(x − 8)\\) Line \\(3\\): = \\(2(x^{2} − 11x + 24)\\) Line \\(4\\): = \\(2x^{2} − 22x + 48\\)",
    "options": [
      {
        "text": "Line \\(2\\) (= \\(2(x − 3)(x − 8)\\))",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) is right, and \\(x^{2} − 10x + 24\\) needs two numbers with product \\(24\\) and sum \\(−10\\), which are \\(−4\\) and \\(−6\\), so \\(2(x^{2} − 10x + 24) = 2(x − 4)(x − 6)\\). Line \\(2\\) used \\(3\\) and \\(8\\), which multiply to \\(24\\) but add to \\(11\\)."
      },
      {
        "text": "Line \\(1\\) \\((2x^{2} − 20x + 48 = 2(x^{2} − 10x + 24))\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((2x^{2} − 20x + 48 = 2(x^{2} − 10x + 24))\\). Doubted that \\(2\\) can be taken out of all three terms, but \\(2 × 10 = 20\\) and \\(2 × 24 = 48\\), so \\(2(x^{2} − 10x + 24) = 2x^{2} − 20x + 48\\) and Line \\(1\\) is correct.",
        "misconceptionId": "G8-DEGREE:d6-B"
      },
      {
        "text": "Line \\(3\\) (= \\(2(x^{2} − 11x + 24)\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (= \\(2(x^{2} − 11x + 24)\\)). Took the expansion for the error, but \\((x − 3)(x − 8) = x^{2} − 8x − 3x + 24 = x^{2} − 11x + 24\\), so Line \\(3\\) follows from Line \\(2\\).",
        "misconceptionId": "G8-OTHER:d6-C"
      },
      {
        "text": "Line \\(4\\) (= \\(2x^{2} − 22x + 48\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (= \\(2x^{2} − 22x + 48\\)). Blamed the last line because it no longer matches the question, but \\(2(x^{2} − 11x + 24) = 2x^{2} − 22x + 48\\) is right arithmetic. The mismatch comes from Line \\(2\\).",
        "misconceptionId": "G8-ARITH:d6-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers factorising beyond the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:d6-B",
        "description": "Chose Line \\(1\\) \\((2x^{2} − 20x + 48 = 2(x^{2} − 10x + 24))\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Doubted that \\(2\\) can be taken out of all three terms, but \\(2 × 10 = 20\\) and \\(2 × 24 = 48\\), so \\(2(x^{2} − 10x + 24) = 2x^{2} − 20x + 48\\) and Line \\(1\\) is correct.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G8-OTHER:d6-C",
        "description": "Chose Line \\(3\\) (= \\(2(x^{2} − 11x + 24)\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the expansion for the error, but \\((x − 3)(x − 8) = x^{2} − 8x − 3x + 24 = x^{2} − 11x + 24\\), so Line \\(3\\) follows from Line \\(2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-ARITH:d6-D",
        "description": "Chose Line \\(4\\) (= \\(2x^{2} − 22x + 48\\))",
        "rootCause": "Computation Error — Blamed the last line because it no longer matches the question, but \\(2(x^{2} − 11x + 24) = 2x^{2} − 22x + 48\\) is right arithmetic.",
        "remediation": "The mismatch comes from Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Factorise \\(3x^{2} − 75\\) completely, then use the factorised form to find its value when \\(x = 11\\).",
    "options": [
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). Treated \\(x^{2} − 25\\) as the square of a difference, \\((x − 5)^{2}\\). But \\((x − 5)^{2} = x^{2} − 10x + 25\\), which has a middle term, so \\(x^{2} − 25\\) is a difference of two squares, \\((x − 5)(x + 5)\\), and the value is \\(3 × 6 × 16 = 288\\).",
        "misconceptionId": "G8-MIDDLE:d7-A"
      },
      {
        "text": "\\(288\\)",
        "correct": true,
        "feedback": "Correct. \\(3x^{2} − 75 = 3(x^{2} − 25) = 3(x − 5)(x + 5)\\). With \\(x = 11\\), the brackets \\(x − 5\\) and \\(x + 5\\) become \\(6\\) and \\(16\\), so the value is \\(3 × 6 × 16 = 288\\)."
      },
      {
        "text": "\\(138\\)",
        "correct": false,
        "feedback": "Chose \\(138\\). Took the \\(3\\) out of \\(3x^{2}\\) only and wrote \\(3(x^{2} − 75)\\), so the \\(75\\) was never divided by \\(3\\). Both terms divide by \\(3\\), so \\(3x^{2} − 75 = 3(x^{2} − 25) = 3(x − 5)(x + 5)\\), and the value is \\(3 × 6 × 16 = 288\\).",
        "misconceptionId": "G8-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\). Dropped the common factor \\(3\\) after taking it out, using only the two brackets, which become \\(6 × 16 = 96\\). The factor \\(3\\) still multiplies, so the value is \\(3 × 96 = 288\\).",
        "misconceptionId": "G8-FACTORISE:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d7-A",
        "description": "Chose \\(108\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Treated \\(x^{2} − 25\\) as the square of a difference, \\((x − 5)^{2}\\).",
        "remediation": "But \\((x − 5)^{2} = x^{2} − 10x + 25\\), which has a middle term, so \\(x^{2} − 25\\) is a difference of two squares, \\((x − 5)(x + 5)\\), and the value is \\(3 × 6 × 16 = 288\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d7-C",
        "description": "Chose \\(138\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the \\(3\\) out of \\(3x^{2}\\) only and wrote \\(3(x^{2} − 75)\\), so the \\(75\\) was never divided by \\(3\\).",
        "remediation": "Both terms divide by \\(3\\), so \\(3x^{2} − 75 = 3(x^{2} − 25) = 3(x − 5)(x + 5)\\), and the value is \\(3 × 6 × 16 = 288\\)."
      },
      {
        "misconceptionId": "G8-FACTORISE:d7-D",
        "description": "Chose \\(96\\)",
        "rootCause": "Factorisation Not Finished — Dropped the common factor \\(3\\) after taking it out, using only the two brackets, which become \\(6 × 16 = 96\\).",
        "remediation": "The factor \\(3\\) still multiplies, so the value is \\(3 × 96 = 288\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Expand \\((4p + 3)(4p − 3) − 7\\), then factorise the result completely.",
    "options": [
      {
        "text": "\\(4(p + 2)(p − 2)\\)",
        "correct": false,
        "feedback": "Chose \\(4(p + 2)(p − 2)\\). Squared only the \\(p\\) in \\(4p\\), so the expression became \\(4p^{2} − 9 − 7 = 4p^{2} − 16\\). The first term is \\((4p)^{2} = 16p^{2}\\), so the result is \\(16p^{2} − 16\\).",
        "misconceptionId": "G8-INCOMPLETE:d8-A"
      },
      {
        "text": "\\(16(p − 1)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(16(p − 1)^{2}\\). Treated \\(p^{2} − 1\\) as a perfect square after taking out \\(16\\). A square has a middle term: \\((p − 1)^{2} = p^{2} − 2p + 1\\), which differs from \\(p^{2} − 1\\).",
        "misconceptionId": "G8-IDENTITY:d8-B"
      },
      {
        "text": "\\(2(8p^{2} + 1)\\)",
        "correct": false,
        "feedback": "Chose \\(2(8p^{2} + 1)\\). Expanded the sum times the difference with a plus sign on the \\(9\\), giving \\(16p^{2} + 9\\), and then took away \\(7\\). The product has no plus: \\((4p + 3)(4p − 3) = 16p^{2} − 12p + 12p − 9 = 16p^{2} − 9\\).",
        "misconceptionId": "G8-SIGN:d8-C"
      },
      {
        "text": "\\(16(p + 1)(p − 1)\\)",
        "correct": true,
        "feedback": "Correct. \\((4p + 3)(4p − 3) − 7 = 16p^{2} − 9 − 7 = 16p^{2} − 16 = 16(p^{2} − 1) = 16(p + 1)(p − 1)\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d8-A",
        "description": "Chose \\(4(p + 2)(p − 2)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Squared only the \\(p\\) in \\(4p\\), so the expression became \\(4p^{2} − 9 − 7 = 4p^{2} − 16\\).",
        "remediation": "The first term is \\((4p)^{2} = 16p^{2}\\), so the result is \\(16p^{2} − 16\\)."
      },
      {
        "misconceptionId": "G8-IDENTITY:d8-B",
        "description": "Chose \\(16(p − 1)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treated \\(p^{2} − 1\\) as a perfect square after taking out \\(16\\).",
        "remediation": "A square has a middle term: \\((p − 1)^{2} = p^{2} − 2p + 1\\), which differs from \\(p^{2} − 1\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d8-C",
        "description": "Chose \\(2(8p^{2} + 1)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Expanded the sum times the difference with a plus sign on the \\(9\\), giving \\(16p^{2} + 9\\), and then took away \\(7\\).",
        "remediation": "The product has no plus: \\((4p + 3)(4p − 3) = 16p^{2} − 12p + 12p − 9 = 16p^{2} − 9\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "The sides \\(p\\) and \\(q\\) of a rectangle have perimeter \\(200\\) and \\(p^{2} + q^{2} = 5\\,800\\). What is the area of a square whose side is the difference of the sides?",
    "options": [
      {
        "text": "\\(4\\,200\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,200\\). Found \\(2pq\\) correctly, since \\(10\\,000 − 5\\,800 = 4\\,200\\), but gave that as the area. The square on the difference is \\(p^{2} + q^{2} − 2pq\\), which is \\(5\\,800 − 4\\,200 = 1\\,600\\).",
        "misconceptionId": "G8-AREA:d9-A"
      },
      {
        "text": "\\(3\\,700\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,700\\). Halved the cross term to \\(pq = 2\\,100\\) and subtracted that once, \\(5\\,800 − 2\\,100 = 3\\,700\\). The whole \\(2pq = 4\\,200\\) must come off, so \\(5\\,800 − 4\\,200 = 1\\,600\\).",
        "misconceptionId": "G8-MIDDLE:d9-B"
      },
      {
        "text": "\\(10\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,000\\). Added \\(2pq\\) instead of subtracting it, \\(5\\,800 + 4\\,200 = 10\\,000\\), which is the square on the sum, \\(100^{2} = 10\\,000\\). For the difference the cross term is subtracted: \\(5\\,800 − 4\\,200 = 1\\,600\\).",
        "misconceptionId": "G8-OPSWAP:d9-C"
      },
      {
        "text": "\\(1\\,600\\)",
        "correct": true,
        "feedback": "Correct. The perimeter \\(200\\) gives \\(p + q = 100\\), and \\((p + q)^{2} = p^{2} + 2pq + q^{2}\\) gives \\(100^{2} = 10\\,000\\), so \\(2pq\\) is \\(10\\,000 − 5\\,800 = 4\\,200\\). The square on the difference is \\((p − q)^{2} = p^{2} − 2pq + q^{2} = p^{2} + q^{2} − 2pq\\), which is \\(5\\,800 − 4\\,200 = 1\\,600\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREA:d9-A",
        "description": "Chose \\(4\\,200\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Found \\(2pq\\) correctly, since \\(10\\,000 − 5\\,800 = 4\\,200\\), but gave that as the area.",
        "remediation": "The square on the difference is \\(p^{2} + q^{2} − 2pq\\), which is \\(5\\,800 − 4\\,200 = 1\\,600\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d9-B",
        "description": "Chose \\(3\\,700\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Halved the cross term to \\(pq = 2\\,100\\) and subtracted that once, \\(5\\,800 − 2\\,100 = 3\\,700\\).",
        "remediation": "The whole \\(2pq = 4\\,200\\) must come off, so \\(5\\,800 − 4\\,200 = 1\\,600\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d9-C",
        "description": "Chose \\(10\\,000\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(2pq\\) instead of subtracting it, \\(5\\,800 + 4\\,200 = 10\\,000\\), which is the square on the sum, \\(100^{2} = 10\\,000\\).",
        "remediation": "For the difference the cross term is subtracted: \\(5\\,800 − 4\\,200 = 1\\,600\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Factorise \\(9x^{2} − 16 + 5(3x + 4)\\) as a single product, starting by writing \\(9x^{2} − 16\\) as a product of two brackets.",
    "options": [
      {
        "text": "\\((3x + 4)(3x − 9)\\)",
        "correct": false,
        "feedback": "Chose \\((3x + 4)(3x − 9)\\). Took out the common bracket \\(3x + 4\\) but then subtracted the \\(5\\) from \\(3x − 4\\) instead of adding it. Expanding it gives \\((3x + 4)(3x − 9) = 9x^{2} − 15x − 36\\).",
        "misconceptionId": "G8-OPSWAP:d10-A"
      },
      {
        "text": "\\((3x + 4)(3x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\((3x + 4)(3x − 1)\\). Combined \\(3x − 4 + 5\\) by counting \\(−4 + 5\\) as \\(−1\\). Since \\(−4 + 5 = 1\\), the bracket is \\(3x + 1\\). Expanding the wrong answer gives \\((3x + 4)(3x − 1) = 9x^{2} + 9x − 4\\).",
        "misconceptionId": "G8-COUNT:d10-B"
      },
      {
        "text": "\\((3x + 4)(3x + 1)\\)",
        "correct": true,
        "feedback": "Correct. \\(9x^{2} − 16 = (3x + 4)(3x − 4)\\), so the expression is \\((3x + 4)(3x − 4) + 5(3x + 4) = (3x + 4)(3x − 4 + 5) = (3x + 4)(3x + 1)\\)."
      },
      {
        "text": "\\((3x − 4)(3x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((3x − 4)(3x + 5)\\). Took the bracket \\(3x − 4\\) as the common one, though the \\(5\\) multiplies \\(3x + 4\\). Expanding it gives \\((3x − 4)(3x + 5) = 9x^{2} + 3x − 20\\).",
        "misconceptionId": "G8-WRONGOP:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a common bracket or the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d10-A",
        "description": "Chose \\((3x + 4)(3x − 9)\\)",
        "rootCause": "Wrong Operation Substituted — Took out the common bracket \\(3x + 4\\) but then subtracted the \\(5\\) from \\(3x − 4\\) instead of adding it.",
        "remediation": "Expanding it gives \\((3x + 4)(3x − 9) = 9x^{2} − 15x − 36\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d10-B",
        "description": "Chose \\((3x + 4)(3x − 1)\\)",
        "rootCause": "Counting Off-By-One — Combined \\(3x − 4 + 5\\) by counting \\(−4 + 5\\) as \\(−1\\).",
        "remediation": "Since \\(−4 + 5 = 1\\), the bracket is \\(3x + 1\\). Expanding the wrong answer gives \\((3x + 4)(3x − 1) = 9x^{2} + 9x − 4\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d10-D",
        "description": "Chose \\((3x − 4)(3x + 5)\\)",
        "rootCause": "Wrong Operation Substituted — Took the bracket \\(3x − 4\\) as the common one, though the \\(5\\) multiplies \\(3x + 4\\).",
        "remediation": "Expanding it gives \\((3x − 4)(3x + 5) = 9x^{2} + 3x − 20\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Factorise \\(3(x + 2)^{2} − 12\\) completely.",
    "options": [
      {
        "text": "\\(3x(x + 4)\\)",
        "correct": true,
        "feedback": "Correct. \\(3(x + 2)^{2} − 12 = 3(x^{2} + 4x + 4) − 12 = 3x^{2} + 12x = 3x(x + 4)\\)."
      },
      {
        "text": "\\(3x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2}\\). Expanded \\((x + 2)^{2}\\) as \\(x^{2} + 4\\) and lost the middle term \\(4x\\). That gives \\(3(x^{2} + 4) − 12 = 3x^{2}\\), but the correct expansion is \\((x + 2)^{2} = x^{2} + 4x + 4\\).",
        "misconceptionId": "G8-MIDDLE:d11-B"
      },
      {
        "text": "\\(3(x − 2)(x + 6)\\)",
        "correct": false,
        "feedback": "Chose \\(3(x − 2)(x + 6)\\). Split the difference of two squares using \\(4\\) instead of its square root \\(2\\), writing \\((x + 2 − 4)(x + 2 + 4)\\). Indeed \\(3(x − 2)(x + 6) = 3x^{2} + 12x − 36\\), which is not the expression.",
        "misconceptionId": "G8-IDENTITY:d11-C"
      },
      {
        "text": "\\(x(x + 4)\\)",
        "correct": false,
        "feedback": "Chose \\(x(x + 4)\\). Lost the common factor \\(3\\) at the end. Indeed \\(x(x + 4) = x^{2} + 4x\\), which is only one third of \\(3x^{2} + 12x\\).",
        "misconceptionId": "G8-FACTORISE:d11-D"
      }
    ],
    "backward": "Stage 9 Chapter 2 covers expanding a bracket and Stage 8 8Ae.03 covers taking out a common factor; extended here beyond Stage 9 for the square of a sum, which no Stage 8 or \\(9\\) objective covers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d11-B",
        "description": "Chose \\(3x^{2}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Expanded \\((x + 2)^{2}\\) as \\(x^{2} + 4\\) and lost the middle term \\(4x\\).",
        "remediation": "That gives \\(3(x^{2} + 4) − 12 = 3x^{2}\\), but the correct expansion is \\((x + 2)^{2} = x^{2} + 4x + 4\\)."
      },
      {
        "misconceptionId": "G8-IDENTITY:d11-C",
        "description": "Chose \\(3(x − 2)(x + 6)\\)",
        "rootCause": "Algebraic Identity Misapplied — Split the difference of two squares using \\(4\\) instead of its square root \\(2\\), writing \\((x + 2 − 4)(x + 2 + 4)\\).",
        "remediation": "Indeed \\(3(x − 2)(x + 6) = 3x^{2} + 12x − 36\\), which is not the expression."
      },
      {
        "misconceptionId": "G8-FACTORISE:d11-D",
        "description": "Chose \\(x(x + 4)\\)",
        "rootCause": "Factorisation Not Finished — Lost the common factor \\(3\\) at the end.",
        "remediation": "Indeed \\(x(x + 4) = x^{2} + 4x\\), which is only one third of \\(3x^{2} + 12x\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "\\(p\\) is any whole number from \\(1\\) upwards. Which ONE statement about \\((p + 5)^{2} − p^{2} − 25\\) must be true for every such \\(p\\)?",
    "options": [
      {
        "text": "It is a multiple of \\(20\\)",
        "correct": false,
        "feedback": "Chose It is a multiple of \\(20\\). Tried \\(p = 2\\) and \\(p = 4\\), which give \\(20\\) and \\(40\\), but \\(p = 1\\) gives \\(6^{2} − 1 − 25 = 36 − 1 − 25 = 10\\), which is not a multiple of \\(20\\).",
        "misconceptionId": "G8-OTHER:d12-A"
      },
      {
        "text": "It is a multiple of \\(10\\)",
        "correct": true,
        "feedback": "Correct. \\((p + 5)^{2} − p^{2} − 25 = p^{2} + 10p + 25 − p^{2} − 25 = 10p\\), so the result is always \\(10\\) times \\(p\\), a multiple of \\(10\\)."
      },
      {
        "text": "It is a square number",
        "correct": false,
        "feedback": "Chose It is a square number. Found that \\(p = 10\\) gives \\(100\\), a square, but \\(p = 1\\) gives \\(10\\), and \\(10\\) is not a square.",
        "misconceptionId": "G8-OTHER:d12-C"
      },
      {
        "text": "It is a multiple of \\(25\\)",
        "correct": false,
        "feedback": "Chose It is a multiple of \\(25\\). Read the \\(−25\\) in the expression as making the result a multiple of \\(25\\), but that \\(25\\) cancels with the \\(25\\) inside \\((p + 5)^{2}\\). The result is \\(10p\\), and \\(p = 1\\) gives \\(10\\).",
        "misconceptionId": "G8-CANCEL:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d12-A",
        "description": "Chose It is a multiple of \\(20\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Tried \\(p = 2\\) and \\(p = 4\\), which give \\(20\\) and \\(40\\), but \\(p = 1\\) gives \\(6^{2} − 1 − 25 = 36 − 1 − 25 = 10\\), which is not a multiple of \\(20\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:d12-C",
        "description": "Chose It is a square number",
        "rootCause": "Not Yet Grouped (Grade 8) — Found that \\(p = 10\\) gives \\(100\\), a square, but \\(p = 1\\) gives \\(10\\), and \\(10\\) is not a square.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-CANCEL:d12-D",
        "description": "Chose It is a multiple of \\(25\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Read the \\(−25\\) in the expression as making the result a multiple of \\(25\\), but that \\(25\\) cancels with the \\(25\\) inside \\((p + 5)^{2}\\).",
        "remediation": "The result is \\(10p\\), and \\(p = 1\\) gives \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Expand and collect \\(3y(y^{2} − 2y + 6) − 2y(y^{2} + y + 1)\\), then write the result as \\(y\\) times the square of a bracket.",
    "options": [
      {
        "text": "\\(y(y + 4)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y(y + 4)^{2}\\). Ignored the minus sign of the middle term \\(−8y\\). Expanding it gives \\(y(y + 4)^{2} = y^{3} + 8y^{2} + 16y\\), which has +\\(8y^{2}\\), so it is not the collected result.",
        "misconceptionId": "G8-MIDDLE:d13-A"
      },
      {
        "text": "\\(y(y − 8)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y(y − 8)^{2}\\). Put the middle number \\(8\\) inside the bracket. Expanding it gives \\(y(y − 8)^{2} = y^{3} − 16y^{2} + 64y\\), which does not match \\(y^{3} − 8y^{2} + 16y\\).",
        "misconceptionId": "G8-DEGREE:d13-B"
      },
      {
        "text": "\\(y(y − 4)^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(3y(y^{2} − 2y + 6) = 3y^{3} − 6y^{2} + 18y\\) and \\(2y(y^{2} + y + 1) = 2y^{3} + 2y^{2} + 2y\\), so the difference is \\(y^{3} − 8y^{2} + 16y = y(y^{2} − 8y + 16) = y(y − 4)^{2}\\)."
      },
      {
        "text": "\\(y(y − 4)(y + 4)\\)",
        "correct": false,
        "feedback": "Chose \\(y(y − 4)(y + 4)\\). Used \\(16 = 4^{2}\\) as a difference of two squares, but that has no middle term. Expanding it gives \\(y(y − 4)(y + 4) = y^{3} − 16y\\), which does not match \\(y^{3} − 8y^{2} + 16y\\).",
        "misconceptionId": "G8-MIDDLE:d13-D"
      }
    ],
    "backward": "Stage 8 8Ae.03, expanding with a single term, and Stage 9 Chapter 2, collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d13-A",
        "description": "Chose \\(y(y + 4)^{2}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Ignored the minus sign of the middle term \\(−8y\\).",
        "remediation": "Expanding it gives \\(y(y + 4)^{2} = y^{3} + 8y^{2} + 16y\\), which has +\\(8y^{2}\\), so it is not the collected result."
      },
      {
        "misconceptionId": "G8-DEGREE:d13-B",
        "description": "Chose \\(y(y − 8)^{2}\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Put the middle number \\(8\\) inside the bracket.",
        "remediation": "Expanding it gives \\(y(y − 8)^{2} = y^{3} − 16y^{2} + 64y\\), which does not match \\(y^{3} − 8y^{2} + 16y\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d13-D",
        "description": "Chose \\(y(y − 4)(y + 4)\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Used \\(16 = 4^{2}\\) as a difference of two squares, but that has no middle term.",
        "remediation": "Expanding it gives \\(y(y − 4)(y + 4) = y^{3} − 16y\\), which does not match \\(y^{3} − 8y^{2} + 16y\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Which expression equals \\((3p − 1)^{2} − (3p − 1)(3p + 1)\\) for every value of \\(p\\), written with its common factor taken out?",
    "options": [
      {
        "text": "\\(2(3p + 1)\\)",
        "correct": false,
        "feedback": "Chose \\(2(3p + 1)\\). Gave the middle term of the square a plus sign, \\(9p^{2} + 6p + 1\\), and then took away \\(9p^{2} − 1\\). That leaves \\(6p + 2\\), but the square of a difference has a middle term of \\(−6p\\).",
        "misconceptionId": "G8-MIDDLE:d14-A"
      },
      {
        "text": "\\(2(1 − 3p)\\)",
        "correct": true,
        "feedback": "Correct. \\((3p − 1)^{2} − (3p − 1)(3p + 1) = (9p^{2} − 6p + 1) − (9p^{2} − 1) = −6p + 2 = 2(1 − 3p)\\)."
      },
      {
        "text": "\\(2(3p − 1)\\)",
        "correct": false,
        "feedback": "Chose \\(2(3p − 1)\\). Took the product minus the square instead of the square minus the product, so every sign came out reversed. The order asked for gives \\((9p^{2} − 6p + 1) − (9p^{2} − 1) = −6p + 2\\).",
        "misconceptionId": "G8-REVERSE:d14-C"
      },
      {
        "text": "\\(2(1 − 3p − 3p^{2})\\)",
        "correct": false,
        "feedback": "Chose \\(2(1 − 3p − 3p^{2})\\). Squared only the \\(p\\) in \\(3p\\), so the square became \\(3p^{2} − 6p + 1\\), and then took away \\(9p^{2} − 1\\). That gives \\((3p^{2} − 6p + 1) − (9p^{2} − 1) = −6p^{2} − 6p + 2 = 2(1 − 3p − 3p^{2})\\). The first term is really \\((3p)^{2} = 9p^{2}\\), which cancels the \\(9p^{2}\\) of the product and leaves \\(−6p + 2 = 2(1 − 3p)\\).",
        "misconceptionId": "G8-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d14-A",
        "description": "Chose \\(2(3p + 1)\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Gave the middle term of the square a plus sign, \\(9p^{2} + 6p + 1\\), and then took away \\(9p^{2} − 1\\).",
        "remediation": "That leaves \\(6p + 2\\), but the square of a difference has a middle term of \\(−6p\\)."
      },
      {
        "misconceptionId": "G8-REVERSE:d14-C",
        "description": "Chose \\(2(3p − 1)\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — Took the product minus the square instead of the square minus the product, so every sign came out reversed.",
        "remediation": "The order asked for gives \\((9p^{2} − 6p + 1) − (9p^{2} − 1) = −6p + 2\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d14-D",
        "description": "Chose \\(2(1 − 3p − 3p^{2})\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Squared only the \\(p\\) in \\(3p\\), so the square became \\(3p^{2} − 6p + 1\\), and then took away \\(9p^{2} − 1\\).",
        "remediation": "That gives \\((3p^{2} − 6p + 1) − (9p^{2} − 1) = −6p^{2} − 6p + 2 = 2(1 − 3p − 3p^{2})\\). The first term is really \\((3p)^{2} = 9p^{2}\\), which cancels the \\(9p^{2}\\) of the product and leaves \\(−6p + 2 = 2(1 − 3p)\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Find \\((p + q)^{2} − (p − q)^{2}\\) when \\(p\\) is \\(3x\\) and \\(q\\) is \\(4y\\), taking \\(x = 5\\) and \\(y = 7\\).",
    "options": [
      {
        "text": "\\(1\\,680\\)",
        "correct": true,
        "feedback": "Correct. \\((p + q)^{2} − (p − q)^{2} = (p^{2} + 2pq + q^{2}) − (p^{2} − 2pq + q^{2}) = 4pq\\). Then \\(4pq\\) becomes \\(4 × 3x × 4y\\), which is \\(48xy\\), and \\(48 × 5 × 7 = 1\\,680\\)."
      },
      {
        "text": "\\(2\\,018\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,018\\). Added the two brackets instead of subtracting them, \\((p + q)^{2} + (p − q)^{2} = 2p^{2} + 2q^{2}\\), giving \\(2 × 15^{2} + 2 × 28^{2} = 450 + 1\\,568 = 2\\,018\\). In the difference the squares cancel and only \\(4pq\\) is left, which is \\(4 × 15 × 28 = 1\\,680\\).",
        "misconceptionId": "G8-OPSWAP:d15-B"
      },
      {
        "text": "\\(840\\)",
        "correct": false,
        "feedback": "Chose \\(840\\). Doubled the product of the two parts, \\(2 × 15 × 28 = 840\\), using one middle term only. Both middle terms count, so the difference is \\(4 × 15 × 28 = 1\\,680\\).",
        "misconceptionId": "G8-MIDDLE:d15-C"
      },
      {
        "text": "\\(112\\)",
        "correct": false,
        "feedback": "Chose \\(112\\). Multiplied only the second part by \\(4\\), \\(4 × 28 = 112\\), dropping the first part. The difference needs both parts: \\(4 × 15 × 28 = 1\\,680\\).",
        "misconceptionId": "G8-RATIO:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d15-B",
        "description": "Chose \\(2\\,018\\)",
        "rootCause": "Wrong Operation Substituted — Added the two brackets instead of subtracting them, \\((p + q)^{2} + (p − q)^{2} = 2p^{2} + 2q^{2}\\), giving \\(2 × 15^{2} + 2 × 28^{2} = 450 + 1\\,568 = 2\\,018\\).",
        "remediation": "In the difference the squares cancel and only \\(4pq\\) is left, which is \\(4 × 15 × 28 = 1\\,680\\)."
      },
      {
        "misconceptionId": "G8-MIDDLE:d15-C",
        "description": "Chose \\(840\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Doubled the product of the two parts, \\(2 × 15 × 28 = 840\\), using one middle term only.",
        "remediation": "Both middle terms count, so the difference is \\(4 × 15 × 28 = 1\\,680\\)."
      },
      {
        "misconceptionId": "G8-RATIO:d15-D",
        "description": "Chose \\(112\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Multiplied only the second part by \\(4\\), \\(4 × 28 = 112\\), dropping the first part.",
        "remediation": "The difference needs both parts: \\(4 × 15 × 28 = 1\\,680\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Expand \\((x + 3)(x − 2)\\), add \\(4x − 30\\) and collect. Which of these is the correct factorisation of the total?",
    "options": [
      {
        "text": "\\((x + 9)(x + 4)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 9)(x + 4)\\). Collected correctly to \\(x^{2} + 5x − 36\\) but then wrote +\\(4\\) for the second pair, ignoring the minus in \\(−4x − 36 = −4(x + 9)\\). Expanding it gives \\((x + 9)(x + 4) = x^{2} + 13x + 36\\).",
        "misconceptionId": "G8-SIMULT:d16-A"
      },
      {
        "text": "\\((x − 9)(x + 4)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 9)(x + 4)\\). Swapped the two signs, writing \\(−9\\) and +\\(4\\) in place of +\\(9\\) and \\(−4\\). Expanding it gives \\((x − 9)(x + 4) = x^{2} − 5x − 36\\), while the collected total is \\(x^{2} + 5x − 36\\).",
        "misconceptionId": "G8-SIGN:d16-B"
      },
      {
        "text": "\\((x + 18)(x − 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 18)(x − 2)\\). Found two numbers with product \\(−36\\) and ignored their sum. Expanding it gives \\((x + 18)(x − 2) = x^{2} + 16x − 36\\), so the middle term is wrong.",
        "misconceptionId": "G8-INCOMPLETE:d16-C"
      },
      {
        "text": "\\((x + 9)(x − 4)\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 3)(x − 2) + 4x − 30 = x^{2} + x − 6 + 4x − 30 = x^{2} + 5x − 36\\). Then \\(x^{2} + 5x − 36 = x^{2} + 9x − 4x − 36 = x(x + 9) − 4(x + 9) = (x + 9)(x − 4)\\). Check by expanding: \\((x + 9)(x − 4) = x^{2} − 4x + 9x − 36 = x^{2} + 5x − 36\\), which matches."
      }
    ],
    "backward": "Stage 9 Chapter 2, expanding two linear brackets; grouping is extended here beyond Stage 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIMULT:d16-A",
        "description": "Chose \\((x + 9)(x + 4)\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Collected correctly to \\(x^{2} + 5x − 36\\) but then wrote +\\(4\\) for the second pair, ignoring the minus in \\(−4x − 36 = −4(x + 9)\\).",
        "remediation": "Expanding it gives \\((x + 9)(x + 4) = x^{2} + 13x + 36\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d16-B",
        "description": "Chose \\((x − 9)(x + 4)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the two signs, writing \\(−9\\) and +\\(4\\) in place of +\\(9\\) and \\(−4\\).",
        "remediation": "Expanding it gives \\((x − 9)(x + 4) = x^{2} − 5x − 36\\), while the collected total is \\(x^{2} + 5x − 36\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d16-C",
        "description": "Chose \\((x + 18)(x − 2)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found two numbers with product \\(−36\\) and ignored their sum.",
        "remediation": "Expanding it gives \\((x + 18)(x − 2) = x^{2} + 16x − 36\\), so the middle term is wrong."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "Simplify \\(((p + 2)(p + 10) + 12) ÷ (p + 4)\\). Write the quotient in its simplest form.",
    "options": [
      {
        "text": "\\(p + 8\\)",
        "correct": true,
        "feedback": "Correct. \\((p + 2)(p + 10) + 12 = p^{2} + 12p + 20 + 12 = p^{2} + 12p + 32 = (p + 4)(p + 8)\\). Then \\((p + 4)(p + 8) ÷ (p + 4) = p + 8\\)."
      },
      {
        "text": "\\(p + 4\\)",
        "correct": false,
        "feedback": "Chose \\(p + 4\\). Gave the bracket that cancels instead of the one that is left. Since \\((p + 2)(p + 10) + 12 = (p + 4)(p + 8)\\), cancelling \\(p + 4\\) leaves \\(p + 8\\).",
        "misconceptionId": "G8-CANCEL:d17-B"
      },
      {
        "text": "\\(p + 16\\)",
        "correct": false,
        "feedback": "Chose \\(p + 16\\). Picked the pair \\(2\\) and \\(16\\), which multiply to \\(32\\) but add to \\(18\\), not \\(12\\), and took the second bracket. The pair that adds to \\(12\\) is \\(4\\) and \\(8\\), since \\(4 × 8 = 32\\) and \\(4 + 8 = 12\\).",
        "misconceptionId": "G8-FACTORPAIR:d17-C"
      },
      {
        "text": "\\(p^{2} + 12p + 32\\)",
        "correct": false,
        "feedback": "Chose \\(p^{2} + 12p + 32\\). Expanded the top and added the \\(12\\), then stopped before dividing. Indeed \\((p + 2)(p + 10) + 12 = p^{2} + 12p + 32\\), but the bracket \\(p + 4\\) must still be cancelled.",
        "misconceptionId": "G8-REARRANGE:d17-D"
      }
    ],
    "backward": "Stage 9 Chapter 2 covers expanding two linear brackets and cancelling a common factor; extended here beyond Stage 9 for factorising the trinomial, which no Stage 8 or \\(9\\) objective covers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CANCEL:d17-B",
        "description": "Chose \\(p + 4\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Gave the bracket that cancels instead of the one that is left.",
        "remediation": "Since \\((p + 2)(p + 10) + 12 = (p + 4)(p + 8)\\), cancelling \\(p + 4\\) leaves \\(p + 8\\)."
      },
      {
        "misconceptionId": "G8-FACTORPAIR:d17-C",
        "description": "Chose \\(p + 16\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Picked the pair \\(2\\) and \\(16\\), which multiply to \\(32\\) but add to \\(18\\), not \\(12\\), and took the second bracket.",
        "remediation": "The pair that adds to \\(12\\) is \\(4\\) and \\(8\\), since \\(4 × 8 = 32\\) and \\(4 + 8 = 12\\)."
      },
      {
        "misconceptionId": "G8-REARRANGE:d17-D",
        "description": "Chose \\(p^{2} + 12p + 32\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Expanded the top and added the \\(12\\), then stopped before dividing.",
        "remediation": "Indeed \\((p + 2)(p + 10) + 12 = p^{2} + 12p + 32\\), but the bracket \\(p + 4\\) must still be cancelled."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The squares of two consecutive whole numbers differ by \\(105\\). What is the smaller number?",
    "options": [
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). Found the larger number instead of the smaller one: \\(2n + 1 = 105\\) gives \\(n = 52\\), and the larger number is \\(n + 1 = 53\\).",
        "misconceptionId": "G8-COMPARE:d18-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Treated the difference \\(105\\) as \\(n^{2}\\), so \\(n^{2} = 105\\), and took \\(n = 10\\) as the nearest whole number. But the difference of consecutive squares is \\(2n + 1\\), not \\(n^{2}\\).",
        "misconceptionId": "G8-NUMSET:d18-B"
      },
      {
        "text": "\\(104\\)",
        "correct": false,
        "feedback": "Chose \\(104\\). Took the difference as \\(n + 1\\) and solved \\(n + 1 = 105\\) to get \\(n = 104\\). But \\((n + 1)^{2} − n^{2} = 2n + 1\\), which is \\(105\\) when \\(n = 52\\).",
        "misconceptionId": "G8-OTHER:d18-C"
      },
      {
        "text": "\\(52\\)",
        "correct": true,
        "feedback": "Correct. For \\(n\\) and \\(n + 1\\) we get \\((n + 1)^{2} − n^{2} = n^{2} + 2n + 1 − n^{2} = 2n + 1\\). Then \\(2n + 1 = 105\\), so \\(2n = 104\\) and \\(n = 52\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:d18-A",
        "description": "Chose \\(53\\)",
        "rootCause": "Values Not Actually Compared — Found the larger number instead of the smaller one: \\(2n + 1 = 105\\) gives \\(n = 52\\), and the larger number is \\(n + 1 = 53\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G8-NUMSET:d18-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Number Set Classification Confused — Treated the difference \\(105\\) as \\(n^{2}\\), so \\(n^{2} = 105\\), and took \\(n = 10\\) as the nearest whole number.",
        "remediation": "But the difference of consecutive squares is \\(2n + 1\\), not \\(n^{2}\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d18-C",
        "description": "Chose \\(104\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the difference as \\(n + 1\\) and solved \\(n + 1 = 105\\) to get \\(n = 104\\).",
        "remediation": "But \\((n + 1)^{2} − n^{2} = 2n + 1\\), which is \\(105\\) when \\(n = 52\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "Expand \\((y + 3)(y + 6) − y(y + 5)\\) and collect. What is the result called, and what is its degree?",
    "options": [
      {
        "text": "a binomial of degree \\(2\\)",
        "correct": false,
        "feedback": "Chose a binomial of degree \\(2\\). Read the degree as the number of terms. The degree is the highest power of \\(y\\) left after collecting, and the \\(y^{2}\\) terms cancel, so the degree is \\(1\\), not \\(2\\).",
        "misconceptionId": "G8-DEGREE:d19-A"
      },
      {
        "text": "a binomial of degree \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\((y + 3)(y + 6) = y^{2} + 9y + 18\\) and \\(y(y + 5) = y^{2} + 5y\\), so the difference is \\(y^{2} + 9y + 18 − y^{2} − 5y = 4y + 18\\). It has two terms, so it is a binomial, and the highest power of \\(y\\) is \\(1\\), so its degree is \\(1\\)."
      },
      {
        "text": "a monomial of degree \\(1\\)",
        "correct": false,
        "feedback": "Chose a monomial of degree \\(1\\). Combined \\(4y\\) and \\(18\\) into a single term, although they are unlike terms. The result \\(4y + 18\\) keeps two terms, so it is a binomial.",
        "misconceptionId": "G8-LIKETERMS:d19-C"
      },
      {
        "text": "a trinomial of degree \\(2\\)",
        "correct": false,
        "feedback": "Chose a trinomial of degree \\(2\\). Named \\(y^{2} + 9y + 18\\) and did not take \\(y(y + 5)\\) away. After subtracting, \\(y^{2} + 9y + 18 − y^{2} − 5y = 4y + 18\\), which is a binomial of degree \\(1\\).",
        "misconceptionId": "G8-DEGREE:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers naming a result by its terms and degree.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:d19-A",
        "description": "Chose a binomial of degree \\(2\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Read the degree as the number of terms.",
        "remediation": "The degree is the highest power of \\(y\\) left after collecting, and the \\(y^{2}\\) terms cancel, so the degree is \\(1\\), not \\(2\\)."
      },
      {
        "misconceptionId": "G8-LIKETERMS:d19-C",
        "description": "Chose a monomial of degree \\(1\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Combined \\(4y\\) and \\(18\\) into a single term, although they are unlike terms.",
        "remediation": "The result \\(4y + 18\\) keeps two terms, so it is a binomial."
      },
      {
        "misconceptionId": "G8-DEGREE:d19-D",
        "description": "Chose a trinomial of degree \\(2\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Named \\(y^{2} + 9y + 18\\) and did not take \\(y(y + 5)\\) away.",
        "remediation": "After subtracting, \\(y^{2} + 9y + 18 − y^{2} − 5y = 4y + 18\\), which is a binomial of degree \\(1\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Which ONE statement has an equation true for every value of \\(p\\) and a correct value for both sides at \\(p = 95\\)?",
    "options": [
      {
        "text": "\\((p + 5)^{2} − 25 = (p + 5)(p − 5)\\), and it equals \\(9\\,000\\) when \\(p = 95\\)",
        "correct": false,
        "feedback": "Chose \\((p + 5)^{2} − 25 = (p + 5)(p − 5)\\), and it equals \\(9\\,000\\) when \\(p = 95\\). Read the left side as a difference of two squares and dropped the middle term. The square keeps it: \\((p + 5)^{2} − 25 = p^{2} + 10p + 25 − 25 = p^{2} + 10p\\). For \\(p = 95\\): \\((95 + 5)(95 − 5) = 9\\,000\\) but \\(100^{2} − 25 = 9\\,975\\).",
        "misconceptionId": "G8-MIDDLE:d20-A"
      },
      {
        "text": "\\((p + 5)^{2} − 25 = p(p + 10)\\), and it equals \\(10\\,000\\) when \\(p = 95\\)",
        "correct": false,
        "feedback": "Chose \\((p + 5)^{2} − 25 = p(p + 10)\\), and it equals \\(10\\,000\\) when \\(p = 95\\). Left the \\(−25\\) out when working out the value, so \\((95 + 5)^{2}\\) gave the whole answer \\(10\\,000\\). The equation is true for every \\(p\\), but the value is \\(100^{2} − 25 = 9\\,975\\).",
        "misconceptionId": "G8-OTHER:d20-B"
      },
      {
        "text": "\\((p + 5)^{2} − 25 = p(p + 10)\\), and it equals \\(9\\,975\\) when \\(p = 95\\)",
        "correct": true,
        "feedback": "Correct. \\((p + 5)^{2} − 25 = p^{2} + 10p + 25 − 25 = p^{2} + 10p = p(p + 10)\\), so the equation holds for every \\(p\\). For \\(p = 95\\): \\((95 + 5)^{2} − 25 = 100^{2} − 25 = 9\\,975\\) and \\(95 × 105 = 9\\,975\\)."
      },
      {
        "text": "\\((p − 5)^{2} − 25 = p(p − 5)\\), and it equals \\(8\\,550\\) when \\(p = 95\\)",
        "correct": false,
        "feedback": "Chose \\((p − 5)^{2} − 25 = p(p − 5)\\), and it equals \\(8\\,550\\) when \\(p = 95\\). Counted the middle product \\(p × 5\\) once in the square, so the left side looked like \\(p^{2} − 5p\\). The square gives \\((p − 5)^{2} − 25 = p^{2} − 10p + 25 − 25 = p^{2} − 10p\\). For \\(p = 95\\): \\(95 × 90 = 8\\,550\\) is the false right side, but the left side is \\(90^{2} − 25 = 8\\,075\\).",
        "misconceptionId": "G8-COUNT:d20-D"
      }
    ],
    "backward": "Stage 9 Chapter 4, solving a linear equation, so that an equation is true for some values; extended here beyond Stage 9 for identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:d20-A",
        "description": "Chose \\((p + 5)^{2} − 25 = (p + 5)(p − 5)\\), and it equals \\(9\\,000\\) when \\(p = 95\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Read the left side as a difference of two squares and dropped the middle term.",
        "remediation": "The square keeps it: \\((p + 5)^{2} − 25 = p^{2} + 10p + 25 − 25 = p^{2} + 10p\\). For \\(p = 95\\): \\((95 + 5)(95 − 5) = 9\\,000\\) but \\(100^{2} − 25 = 9\\,975\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d20-B",
        "description": "Chose \\((p + 5)^{2} − 25 = p(p + 10)\\), and it equals \\(10\\,000\\) when \\(p = 95\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Left the \\(−25\\) out when working out the value, so \\((95 + 5)^{2}\\) gave the whole answer \\(10\\,000\\).",
        "remediation": "The equation is true for every \\(p\\), but the value is \\(100^{2} − 25 = 9\\,975\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d20-D",
        "description": "Chose \\((p − 5)^{2} − 25 = p(p − 5)\\), and it equals \\(8\\,550\\) when \\(p = 95\\)",
        "rootCause": "Counting Off-By-One — Counted the middle product \\(p × 5\\) once in the square, so the left side looked like \\(p^{2} − 5p\\).",
        "remediation": "The square gives \\((p − 5)^{2} − 25 = p^{2} − 10p + 25 − 25 = p^{2} − 10p\\). For \\(p = 95\\): \\(95 × 90 = 8\\,550\\) is the false right side, but the left side is \\(90^{2} − 25 = 8\\,075\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "A square field of side \\(315\\) metres has a square of side \\(285\\) metres cut from one corner. The L-shaped part left is split into \\(4\\) plots of equal area. How many square metres is each plot?",
    "options": [
      {
        "text": "\\(18\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(18\\,000\\). Worked out the whole L-shaped area, \\(315^{2} − 285^{2} = 600 × 30 = 18\\,000\\), but did not share it among the \\(4\\) plots. Each plot is \\(18\\,000 ÷ 4 = 4\\,500\\).",
        "misconceptionId": "G8-RATIO:d21-A"
      },
      {
        "text": "\\(4\\,500\\)",
        "correct": true,
        "feedback": "Correct. The L-shape has area \\(315^{2} − 285^{2} = (315 + 285)(315 − 285) = 600 × 30 = 18\\,000\\), and \\(18\\,000 ÷ 4 = 4\\,500\\)."
      },
      {
        "text": "\\(225\\)",
        "correct": false,
        "feedback": "Chose \\(225\\). Squared the difference of the sides, \\(30^{2} = 900\\), and shared that, \\(900 ÷ 4 = 225\\). The L-shape is a difference of two squares, \\(600 × 30 = 18\\,000\\), and \\(18\\,000 ÷ 4 = 4\\,500\\).",
        "misconceptionId": "G8-IDENTITY:d21-C"
      },
      {
        "text": "\\(2\\,250\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,250\\). Used the number halfway between, \\(300\\), in place of the sum \\(600\\), so the area came to \\(300 × 30 = 9\\,000\\) and \\(9\\,000 ÷ 4 = 2\\,250\\). The sum is \\(315 + 285 = 600\\), so the area is \\(600 × 30 = 18\\,000\\) and each plot is \\(18\\,000 ÷ 4 = 4\\,500\\).",
        "misconceptionId": "G8-TURNING:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the named identities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:d21-A",
        "description": "Chose \\(18\\,000\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Worked out the whole L-shaped area, \\(315^{2} − 285^{2} = 600 × 30 = 18\\,000\\), but did not share it among the \\(4\\) plots.",
        "remediation": "Each plot is \\(18\\,000 ÷ 4 = 4\\,500\\)."
      },
      {
        "misconceptionId": "G8-IDENTITY:d21-C",
        "description": "Chose \\(225\\)",
        "rootCause": "Algebraic Identity Misapplied — Squared the difference of the sides, \\(30^{2} = 900\\), and shared that, \\(900 ÷ 4 = 225\\).",
        "remediation": "The L-shape is a difference of two squares, \\(600 × 30 = 18\\,000\\), and \\(18\\,000 ÷ 4 = 4\\,500\\)."
      },
      {
        "misconceptionId": "G8-TURNING:d21-D",
        "description": "Chose \\(2\\,250\\)",
        "rootCause": "Turning Point Misidentified on a Graph — Used the number halfway between, \\(300\\), in place of the sum \\(600\\), so the area came to \\(300 × 30 = 9\\,000\\) and \\(9\\,000 ÷ 4 = 2\\,250\\).",
        "remediation": "The sum is \\(315 + 285 = 600\\), so the area is \\(600 × 30 = 18\\,000\\) and each plot is \\(18\\,000 ÷ 4 = 4\\,500\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Factorise \\(−12x^{2} + 75\\) completely, taking out a negative number first. Which answer also has the value \\(27\\) when \\(x = 2\\)?",
    "options": [
      {
        "text": "\\(−3(2x + 5)(2x − 5)\\)",
        "correct": true,
        "feedback": "Correct. \\(−12x^{2} + 75 = −3(4x^{2} − 25) = −3(2x + 5)(2x − 5)\\), since \\(4x^{2} = (2x)^{2}\\) and \\(25 = 5^{2}\\). At \\(x = 2\\) the factorised form gives \\(−3 × 9 × (−1) = 27\\), which matches \\(−12 × 4 + 75 = 27\\)."
      },
      {
        "text": "\\(−3(4x + 5)(4x − 5)\\)",
        "correct": false,
        "feedback": "Chose \\(−3(4x + 5)(4x − 5)\\). Took \\(4x\\) as the square root of \\(4x^{2}\\), but the root is \\(2x\\) since \\(2x × 2x = 4x^{2}\\). Expanding it gives \\(−3(4x + 5)(4x − 5) = −48x^{2} + 75\\), and at \\(x = 2\\) its value is \\(−117\\), not \\(27\\).",
        "misconceptionId": "G8-OTHER:d22-B"
      },
      {
        "text": "\\(3(2x + 5)(2x − 5)\\)",
        "correct": false,
        "feedback": "Chose \\(3(2x + 5)(2x − 5)\\). Dropped the negative sign, taking out +\\(3\\), so the whole answer is reversed. Expanding it gives \\(3(2x + 5)(2x − 5) = 12x^{2} − 75\\), and at \\(x = 2\\) its value is \\(−27\\), not \\(27\\).",
        "misconceptionId": "G8-REVERSE:d22-C"
      },
      {
        "text": "\\(−3(2x − 5)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−3(2x − 5)^{2}\\). Wrote a square of a difference, as in a perfect square, instead of a sum times a difference. Expanding it gives \\(−3(2x − 5)^{2} = −12x^{2} + 60x − 75\\), and at \\(x = 2\\) its value is \\(−3\\), not \\(27\\).",
        "misconceptionId": "G8-IDENTITY:d22-D"
      }
    ],
    "backward": "Stage 8 8Ae.03 covers taking out the common factor; the difference of two squares is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d22-B",
        "description": "Chose \\(−3(4x + 5)(4x − 5)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took \\(4x\\) as the square root of \\(4x^{2}\\), but the root is \\(2x\\) since \\(2x × 2x = 4x^{2}\\).",
        "remediation": "Expanding it gives \\(−3(4x + 5)(4x − 5) = −48x^{2} + 75\\), and at \\(x = 2\\) its value is \\(−117\\), not \\(27\\)."
      },
      {
        "misconceptionId": "G8-REVERSE:d22-C",
        "description": "Chose \\(3(2x + 5)(2x − 5)\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — Dropped the negative sign, taking out +\\(3\\), so the whole answer is reversed.",
        "remediation": "Expanding it gives \\(3(2x + 5)(2x − 5) = 12x^{2} − 75\\), and at \\(x = 2\\) its value is \\(−27\\), not \\(27\\)."
      },
      {
        "misconceptionId": "G8-IDENTITY:d22-D",
        "description": "Chose \\(−3(2x − 5)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Wrote a square of a difference, as in a perfect square, instead of a sum times a difference.",
        "remediation": "Expanding it gives \\(−3(2x − 5)^{2} = −12x^{2} + 60x − 75\\), and at \\(x = 2\\) its value is \\(−3\\), not \\(27\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "The expression \\(x^{2}\\) + ☐\\(x − 40\\) has the value \\(9\\,360\\) when \\(x = 100\\). Which product of brackets equals the expression for every \\(x\\)?",
    "options": [
      {
        "text": "\\((x + 10)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 10)(x − 4)\\). Dropped the minus sign when solving for ☐, getting +\\(6\\) instead of \\(−6\\), so the numbers are the wrong way round. Indeed \\((x + 10)(x − 4) = x^{2} + 6x − 40\\), and at \\(x = 100\\) it gives \\(110 × 96 = 10\\,560\\), not \\(9\\,360\\).",
        "misconceptionId": "G8-ROUND:d23-A"
      },
      {
        "text": "\\((x − 10)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 10)(x − 4)\\). Ignored the minus sign of the \\(40\\), so both numbers came out negative. At \\(x = 100\\) it gives \\(90 × 96 = 8\\,640\\), not \\(9\\,360\\).",
        "misconceptionId": "G8-SIGN:d23-B"
      },
      {
        "text": "\\((x − 10)(x + 4)\\)",
        "correct": true,
        "feedback": "Correct. At \\(x = 100\\) the \\(x^{2}\\) term is \\(100 × 100 = 10\\,000\\), so the middle term must be \\(9\\,360 − 10\\,000 + 40 = −600\\), and \\(−600 ÷ 100 = −6\\). Then \\(−10 × 4 = −40\\) and \\(−10 + 4 = −6\\), so \\(x^{2} − 6x − 40 = (x − 10)(x + 4)\\)."
      },
      {
        "text": "\\((x − 20)(x + 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 20)(x + 2)\\). Ignored the value \\(9\\,360\\) and picked any two numbers that multiply to \\(−40\\), here with sum \\(−18\\). At \\(x = 100\\) it gives \\(80 × 102 = 8\\,160\\), not \\(9\\,360\\).",
        "misconceptionId": "G8-INCOMPLETE:d23-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers factorising beyond the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROUND:d23-A",
        "description": "Chose \\((x + 10)(x − 4)\\)",
        "rootCause": "Rounding or Significant Figures Error — Dropped the minus sign when solving for ☐, getting +\\(6\\) instead of \\(−6\\), so the numbers are the wrong way round.",
        "remediation": "Indeed \\((x + 10)(x − 4) = x^{2} + 6x − 40\\), and at \\(x = 100\\) it gives \\(110 × 96 = 10\\,560\\), not \\(9\\,360\\)."
      },
      {
        "misconceptionId": "G8-SIGN:d23-B",
        "description": "Chose \\((x − 10)(x − 4)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignored the minus sign of the \\(40\\), so both numbers came out negative.",
        "remediation": "At \\(x = 100\\) it gives \\(90 × 96 = 8\\,640\\), not \\(9\\,360\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d23-D",
        "description": "Chose \\((x − 20)(x + 2)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the value \\(9\\,360\\) and picked any two numbers that multiply to \\(−40\\), here with sum \\(−18\\).",
        "remediation": "At \\(x = 100\\) it gives \\(80 × 102 = 8\\,160\\), not \\(9\\,360\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The constant term of \\(x^{2} + nx\\) + ☐ is a whole number from \\(10\\) to \\(22\\) inclusive. For how many such constants can the expression be written as \\((x + p)(x + q)\\), with \\(p\\) and \\(q\\) positive whole numbers, for exactly \\(2\\) different values of \\(n\\)?",
    "options": [
      {
        "text": "\\(13\\) integers",
        "correct": false,
        "feedback": "Chose \\(13\\) integers. Counted every whole number from \\(10\\) to \\(22\\) without testing any of them, but only a constant with exactly two pairs of factors gives exactly two values of \\(n\\).",
        "misconceptionId": "G8-NUMSET:d24-A"
      },
      {
        "text": "\\(4\\) integers",
        "correct": false,
        "feedback": "Chose \\(4\\) integers. Counted \\(p\\), \\(q\\) and \\(q\\), \\(p\\) as two different cases, so took exactly \\(2\\) values of \\(n\\) to mean a single pair written in both orders, which picks out the primes \\(11\\), \\(13\\), \\(17\\) and \\(19\\), but swapping \\(p\\) and \\(q\\) gives the same \\(n\\), so a prime gives only one value of \\(n\\), not two.",
        "misconceptionId": "G8-SIMULT:d24-B"
      },
      {
        "text": "\\(9\\) integers",
        "correct": false,
        "feedback": "Chose \\(9\\) integers. Read exactly \\(2\\) different values as at most \\(2\\), so added the primes \\(11\\), \\(13\\), \\(17\\) and \\(19\\) to the five right constants, but a prime has only one pair and so only one value of \\(n\\).",
        "misconceptionId": "G8-SIMULT:d24-C"
      },
      {
        "text": "\\(5\\) integers",
        "correct": true,
        "feedback": "Correct. Each pair of positive whole numbers multiplying to the constant gives one value of \\(n\\), which is \\(p + q\\). Exactly two pairs: \\(10 = 1 × 10 = 2 × 5\\), \\(14 = 1 × 14 = 2 × 7\\), \\(15 = 1 × 15 = 3 × 5\\), \\(21 = 1 × 21 = 3 × 7\\) and \\(22 = 1 × 22 = 2 × 11\\). The primes have one pair and \\(12\\), \\(16\\), \\(18\\) and \\(20\\) have three, so the answer is \\(5\\) integers."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers factorising beyond the highest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-NUMSET:d24-A",
        "description": "Chose \\(13\\) integers",
        "rootCause": "Number Set Classification Confused — Counted every whole number from \\(10\\) to \\(22\\) without testing any of them, but only a constant with exactly two pairs of factors gives exactly two values of \\(n\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G8-SIMULT:d24-B",
        "description": "Chose \\(4\\) integers",
        "rootCause": "Simultaneous Equations Substitution Error — Counted \\(p\\), \\(q\\) and \\(q\\), \\(p\\) as two different cases, so took exactly \\(2\\) values of \\(n\\) to mean a single pair written in both orders, which picks out the primes \\(11\\), \\(13\\), \\(17\\) and \\(19\\), but swapping \\(p\\) and \\(q\\) gives the same \\(n\\), so a prime gives only one value of \\(n\\), not two.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G8-SIMULT:d24-C",
        "description": "Chose \\(9\\) integers",
        "rootCause": "Simultaneous Equations Substitution Error — Read exactly \\(2\\) different values as at most \\(2\\), so added the primes \\(11\\), \\(13\\), \\(17\\) and \\(19\\) to the five right constants, but a prime has only one pair and so only one value of \\(n\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "A machine turns the input \\(x\\) into the output \\(5x^{2} + 20x + 20\\). Write this rule as a completely factorised product, then use it to find the output for the input \\(4\\).",
    "options": [
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Squared \\(x\\) and \\(2\\) separately, writing \\((x + 2)^{2}\\) as \\(x^{2} + 4\\) and so leaving out the middle term. In fact \\((x + 2)^{2} = x^{2} + 4x + 4\\), so the factorised form is \\(5(x + 2)^{2}\\) and the value is \\(5 × 6^{2} = 180\\).",
        "misconceptionId": "G8-MIDDLE:r1-A"
      },
      {
        "text": "\\(900\\)",
        "correct": false,
        "feedback": "Chose \\(900\\). Squared the \\(5\\) as well, working with \\((5(x + 2))^{2} = 25(x + 2)^{2}\\). Only the bracket is squared, so the value is \\(5 × 6^{2} = 5 × 36 = 180\\).",
        "misconceptionId": "G8-SQUAREBR:r1-B"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Wrote the factorised form as \\(5(x + 2)\\) and left out the square. Expanding \\(5(x + 2)\\) gives only \\(5x + 10\\), so the square must stay: \\(5(x + 2)^{2}\\) with the bracket equal to \\(6\\) gives \\(5 × 36 = 180\\).",
        "misconceptionId": "G8-FACTORISE:r1-C"
      },
      {
        "text": "\\(180\\)",
        "correct": true,
        "feedback": "Correct. \\(5x^{2} + 20x + 20 = 5(x^{2} + 4x + 4) = 5(x + 2)^{2}\\). With \\(x = 4\\), the bracket \\(x + 2\\) becomes \\(6\\), so the value is \\(5 × 6^{2} = 5 × 36 = 180\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for factorising completely and then finding a value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:r1-A",
        "description": "Chose \\(100\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squared \\(x\\) and \\(2\\) separately, writing \\((x + 2)^{2}\\) as \\(x^{2} + 4\\) and so leaving out the middle term.",
        "remediation": "In fact \\((x + 2)^{2} = x^{2} + 4x + 4\\), so the factorised form is \\(5(x + 2)^{2}\\) and the value is \\(5 × 6^{2} = 180\\)."
      },
      {
        "misconceptionId": "G8-SQUAREBR:r1-B",
        "description": "Chose \\(900\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Squared the \\(5\\) as well, working with \\((5(x + 2))^{2} = 25(x + 2)^{2}\\).",
        "remediation": "Only the bracket is squared, so the value is \\(5 × 6^{2} = 5 × 36 = 180\\)."
      },
      {
        "misconceptionId": "G8-FACTORISE:r1-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Factorisation Not Finished — Wrote the factorised form as \\(5(x + 2)\\) and left out the square.",
        "remediation": "Expanding \\(5(x + 2)\\) gives only \\(5x + 10\\), so the square must stay: \\(5(x + 2)^{2}\\) with the bracket equal to \\(6\\) gives \\(5 × 36 = 180\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "A rectangle measures \\(2q + 5\\) by \\(2q − 5\\). A square of area \\(11\\) is cut away. Write the area left as a product of factors that cannot be split further.",
    "options": [
      {
        "text": "\\(4(q + 9)(q − 9)\\)",
        "correct": false,
        "feedback": "Chose \\(4(q + 9)(q − 9)\\). Took \\(4\\) out correctly, leaving \\(q^{2} − 9\\), but then put \\(9\\) itself in the brackets instead of its square root \\(3\\). The brackets need \\(3\\): \\((q + 3)(q − 3) = q^{2} − 9\\), whereas \\((q + 9)(q − 9) = q^{2} − 81\\).",
        "misconceptionId": "G8-WRONGOP:r2-A"
      },
      {
        "text": "\\(4(q + 3)(q − 3)\\)",
        "correct": true,
        "feedback": "Correct. \\((2q + 5)(2q − 5) − 11 = 4q^{2} − 25 − 11 = 4q^{2} − 36 = 4(q^{2} − 9) = 4(q + 3)(q − 3)\\)."
      },
      {
        "text": "\\(2(2q^{2} − 7)\\)",
        "correct": false,
        "feedback": "Chose \\(2(2q^{2} − 7)\\). Added the removed \\(11\\) instead of taking it away, so \\(−25 + 11 = −14\\) and the area became \\(4q^{2} − 14\\). Taking it away gives \\(−25 − 11 = −36\\).",
        "misconceptionId": "G8-OPSWAP:r2-C"
      },
      {
        "text": "\\(4(q + 6)(q − 6)\\)",
        "correct": false,
        "feedback": "Chose \\(4(q + 6)(q − 6)\\). Took \\(4\\) out of the first term only and left the \\(−36\\) untouched, writing \\(4(q^{2} − 36)\\). Both terms divide by \\(4\\): \\(4q^{2} − 36 = 4(q^{2} − 9)\\).",
        "misconceptionId": "G8-INCOMPLETE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding a sum times a difference and factorising the result.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r2-A",
        "description": "Chose \\(4(q + 9)(q − 9)\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(4\\) out correctly, leaving \\(q^{2} − 9\\), but then put \\(9\\) itself in the brackets instead of its square root \\(3\\).",
        "remediation": "The brackets need \\(3\\): \\((q + 3)(q − 3) = q^{2} − 9\\), whereas \\((q + 9)(q − 9) = q^{2} − 81\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r2-C",
        "description": "Chose \\(2(2q^{2} − 7)\\)",
        "rootCause": "Wrong Operation Substituted — Added the removed \\(11\\) instead of taking it away, so \\(−25 + 11 = −14\\) and the area became \\(4q^{2} − 14\\).",
        "remediation": "Taking it away gives \\(−25 − 11 = −36\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r2-D",
        "description": "Chose \\(4(q + 6)(q − 6)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(4\\) out of the first term only and left the \\(−36\\) untouched, writing \\(4(q^{2} − 36)\\).",
        "remediation": "Both terms divide by \\(4\\): \\(4q^{2} − 36 = 4(q^{2} − 9)\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "Two numbers have a mean of \\(45\\) and the sum of their squares is \\(5\\,850\\). What is the square of their difference?",
    "options": [
      {
        "text": "\\(2\\,250\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,250\\). Found \\(2pq\\) correctly, \\(8\\,100 − 5\\,850 = 2\\,250\\), but gave that as the square of the difference. The square of the difference is \\(p^{2} + q^{2} − 2pq\\), which is \\(5\\,850 − 2\\,250 = 3\\,600\\).",
        "misconceptionId": "G8-OTHER:r3-A"
      },
      {
        "text": "\\(1\\,350\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,350\\). Took four times the product away from the sum of the squares, \\(5\\,850 − 4 × 1\\,125 = 5\\,850 − 4\\,500 = 1\\,350\\). Only \\(2pq\\) comes off \\(p^{2} + q^{2}\\), and \\(2pq\\) is \\(2\\,250\\), so \\(5\\,850 − 2\\,250 = 3\\,600\\).",
        "misconceptionId": "G8-WRONGOP:r3-B"
      },
      {
        "text": "\\(3\\,600\\)",
        "correct": true,
        "feedback": "Correct. A mean of \\(45\\) gives \\(p + q = 90\\) for the numbers \\(p\\) and \\(q\\), so the square of the sum is \\(90^{2} = 8\\,100\\), which is \\(5\\,850 + 2pq\\), and \\(2pq\\) is \\(8\\,100 − 5\\,850 = 2\\,250\\). Then \\((p − q)^{2} = p^{2} + q^{2} − 2pq\\), which is \\(5\\,850 − 2\\,250 = 3\\,600\\)."
      },
      {
        "text": "\\(6\\,975\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,975\\). Added \\(pq\\) to the sum of the squares, \\(5\\,850 + 1\\,125 = 6\\,975\\), instead of taking \\(2pq\\) away. Since \\(2pq\\) is \\(2\\,250\\), the square of the difference is \\(5\\,850 − 2\\,250 = 3\\,600\\).",
        "misconceptionId": "G8-WRONGOP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the square of a difference from a sum and other given values.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r3-A",
        "description": "Chose \\(2\\,250\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Found \\(2pq\\) correctly, \\(8\\,100 − 5\\,850 = 2\\,250\\), but gave that as the square of the difference.",
        "remediation": "The square of the difference is \\(p^{2} + q^{2} − 2pq\\), which is \\(5\\,850 − 2\\,250 = 3\\,600\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r3-B",
        "description": "Chose \\(1\\,350\\)",
        "rootCause": "Wrong Operation Substituted — Took four times the product away from the sum of the squares, \\(5\\,850 − 4 × 1\\,125 = 5\\,850 − 4\\,500 = 1\\,350\\).",
        "remediation": "Only \\(2pq\\) comes off \\(p^{2} + q^{2}\\), and \\(2pq\\) is \\(2\\,250\\), so \\(5\\,850 − 2\\,250 = 3\\,600\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r3-D",
        "description": "Chose \\(6\\,975\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(pq\\) to the sum of the squares, \\(5\\,850 + 1\\,125 = 6\\,975\\), instead of taking \\(2pq\\) away.",
        "remediation": "Since \\(2pq\\) is \\(2\\,250\\), the square of the difference is \\(5\\,850 − 2\\,250 = 3\\,600\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Factorise \\(5(p − q) + p^{2} − q^{2}\\) as a single product.",
    "options": [
      {
        "text": "\\((p − q)(p + q + 5)\\)",
        "correct": true,
        "feedback": "Correct. \\(p^{2} − q^{2} = (p − q)(p + q)\\), so \\(5(p − q) + p^{2} − q^{2} = 5(p − q) + (p − q)(p + q) = (p − q)(p + q + 5)\\)."
      },
      {
        "text": "\\(5(p + q)(p − q)\\)",
        "correct": false,
        "feedback": "Chose \\(5(p + q)(p − q)\\). Multiplied the \\(5\\) by the difference of two squares instead of adding it to the bracket. Expanding it gives \\(5(p + q)(p − q) = 5p^{2} − 5q^{2}\\).",
        "misconceptionId": "G8-OPSWAP:r4-B"
      },
      {
        "text": "\\((p − q)(p + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((p − q)(p + 5)\\). Lost the \\(q\\) while combining \\(p + q + 5\\), keeping only \\(p\\) and \\(5\\). Expanding it gives \\((p − q)(p + 5) = p^{2} + 5p − pq − 5q\\).",
        "misconceptionId": "G8-INCOMPLETE:r4-C"
      },
      {
        "text": "\\((p − q)(p + q − 5)\\)",
        "correct": false,
        "feedback": "Chose \\((p − q)(p + q − 5)\\). Subtracted the \\(5\\) when merging the bracket, though \\(5(p − q)\\) is added. Expanding it gives \\((p − q)(p + q − 5) = p^{2} − q^{2} − 5p + 5q\\).",
        "misconceptionId": "G8-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking out a common bracket.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:r4-B",
        "description": "Chose \\(5(p + q)(p − q)\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the \\(5\\) by the difference of two squares instead of adding it to the bracket.",
        "remediation": "Expanding it gives \\(5(p + q)(p − q) = 5p^{2} − 5q^{2}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r4-C",
        "description": "Chose \\((p − q)(p + 5)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Lost the \\(q\\) while combining \\(p + q + 5\\), keeping only \\(p\\) and \\(5\\).",
        "remediation": "Expanding it gives \\((p − q)(p + 5) = p^{2} + 5p − pq − 5q\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r4-D",
        "description": "Chose \\((p − q)(p + q − 5)\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Subtracted the \\(5\\) when merging the bracket, though \\(5(p − q)\\) is added.",
        "remediation": "Expanding it gives \\((p − q)(p + q − 5) = p^{2} − q^{2} − 5p + 5q\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "The area of a rectangle is \\(2(x − 3)^{2} − 18\\). Write the area as a completely factorised product.",
    "options": [
      {
        "text": "\\(2x(x − 6)\\)",
        "correct": true,
        "feedback": "Correct. \\(2(x − 3)^{2} − 18 = 2(x^{2} − 6x + 9) − 18 = 2x^{2} − 12x = 2x(x − 6)\\)."
      },
      {
        "text": "\\(2(2x^{2} − 12x + 9)\\)",
        "correct": false,
        "feedback": "Chose \\(2(2x^{2} − 12x + 9)\\). Squared the \\(2\\) along with the bracket, writing \\(2(x − 3)^{2}\\) as \\((2x − 6)^{2}\\). Indeed \\((2x − 6)^{2} − 18 = 4x^{2} − 24x + 18 = 2(2x^{2} − 12x + 9)\\), but the \\(2\\) multiplies the square and is not squared itself.",
        "misconceptionId": "G8-WRONGOP:r5-B"
      },
      {
        "text": "\\(2(x^{2} − 6x + 18)\\)",
        "correct": false,
        "feedback": "Chose \\(2(x^{2} − 6x + 18)\\). Added the \\(18\\) instead of subtracting it after expanding. Indeed \\(2(x^{2} − 6x + 9) + 18 = 2x^{2} − 12x + 36 = 2(x^{2} − 6x + 18)\\), but the area subtracts \\(18\\).",
        "misconceptionId": "G8-OPSWAP:r5-C"
      },
      {
        "text": "\\(2(x^{2} − 6x − 9)\\)",
        "correct": false,
        "feedback": "Chose \\(2(x^{2} − 6x − 9)\\). Took the \\(2\\) out of the squared bracket but left the \\(18\\) undivided. Indeed \\(2(x^{2} − 6x − 9) = 2x^{2} − 12x − 18\\), which is not the area.",
        "misconceptionId": "G8-AREA:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding a squared bracket and taking out a common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r5-B",
        "description": "Chose \\(2(2x^{2} − 12x + 9)\\)",
        "rootCause": "Wrong Operation Substituted — Squared the \\(2\\) along with the bracket, writing \\(2(x − 3)^{2}\\) as \\((2x − 6)^{2}\\).",
        "remediation": "Indeed \\((2x − 6)^{2} − 18 = 4x^{2} − 24x + 18 = 2(2x^{2} − 12x + 9)\\), but the \\(2\\) multiplies the square and is not squared itself."
      },
      {
        "misconceptionId": "G8-OPSWAP:r5-C",
        "description": "Chose \\(2(x^{2} − 6x + 18)\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(18\\) instead of subtracting it after expanding.",
        "remediation": "Indeed \\(2(x^{2} − 6x + 9) + 18 = 2x^{2} − 12x + 36 = 2(x^{2} − 6x + 18)\\), but the area subtracts \\(18\\)."
      },
      {
        "misconceptionId": "G8-AREA:r5-D",
        "description": "Chose \\(2(x^{2} − 6x − 9)\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Took the \\(2\\) out of the squared bracket but left the \\(18\\) undivided.",
        "remediation": "Indeed \\(2(x^{2} − 6x − 9) = 2x^{2} − 12x − 18\\), which is not the area."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A learner simplifies \\((x + 7)(x − 7) + (x − 3)^{2}\\) and then takes out a common factor. Which line contains the first mistake? Line \\(1\\): \\((x + 7)(x − 7) + (x − 3)^{2} = x^{2} − 49 + (x − 3)^{2}\\) Line \\(2\\): = \\(x^{2} − 49 + x^{2} − 6x + 9\\) Line \\(3\\): = \\(2x^{2} − 6x − 40\\) Line \\(4\\): = \\(2(x^{2} − 3x − 40)\\)",
    "options": [
      {
        "text": "Line \\(1\\) \\(((x + 7)(x − 7) + (x − 3)^{2} = x^{2} − 49 + (x − 3)^{2})\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\(((x + 7)(x − 7) + (x − 3)^{2} = x^{2} − 49 + (x − 3)^{2})\\). Thought the cross terms \\(7x\\) and \\(−7x\\) leave \\(14x\\), but \\(7x − 7x = 0\\), so \\((x + 7)(x − 7) = x^{2} − 49\\) and Line \\(1\\) is correct.",
        "misconceptionId": "G8-MIDDLE:r6-A"
      },
      {
        "text": "Line \\(4\\) (= \\(2(x^{2} − 3x − 40)\\))",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) is right, and \\(2\\) is a common factor of \\(2x^{2}\\), \\(−6x\\) and \\(−40\\), so \\(2x^{2} − 6x − 40 = 2(x^{2} − 3x − 20)\\). Line \\(4\\) left \\(−40\\) inside the bracket when it should be \\(−20\\)."
      },
      {
        "text": "Line \\(3\\) (= \\(2x^{2} − 6x − 40\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (= \\(2x^{2} − 6x − 40\\)). Doubted collecting the constants, but \\(−49 + 9 = −40\\) and \\(x^{2} + x^{2} = 2x^{2}\\), so Line \\(3\\) is correct.",
        "misconceptionId": "G8-OTHER:r6-C"
      },
      {
        "text": "Line \\(2\\) (= \\(x^{2} − 49 + x^{2} − 6x + 9\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (= \\(x^{2} − 49 + x^{2} − 6x + 9\\)). Expected \\((x − 3)^{2}\\) to be \\(x^{2} − 9\\), but \\((x − 3)^{2} = x^{2} − 3x − 3x + 9 = x^{2} − 6x + 9\\), so Line \\(2\\) is correct.",
        "misconceptionId": "G8-OTHER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a factorisation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:r6-A",
        "description": "Chose Line \\(1\\) \\(((x + 7)(x − 7) + (x − 3)^{2} = x^{2} − 49 + (x − 3)^{2})\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Thought the cross terms \\(7x\\) and \\(−7x\\) leave \\(14x\\), but \\(7x − 7x = 0\\), so \\((x + 7)(x − 7) = x^{2} − 49\\) and Line \\(1\\) is correct.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G8-OTHER:r6-C",
        "description": "Chose Line \\(3\\) (= \\(2x^{2} − 6x − 40\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted collecting the constants, but \\(−49 + 9 = −40\\) and \\(x^{2} + x^{2} = 2x^{2}\\), so Line \\(3\\) is correct.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:r6-D",
        "description": "Chose Line \\(2\\) (= \\(x^{2} − 49 + x^{2} − 6x + 9\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Expected \\((x − 3)^{2}\\) to be \\(x^{2} − 9\\), but \\((x − 3)^{2} = x^{2} − 3x − 3x + 9 = x^{2} − 6x + 9\\), so Line \\(2\\) is correct.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Terms and monomial products",
    "question": "After \\((x + 3)(x − 3) + x(x + 2)\\) is expanded and collected, which description of the result is correct?",
    "options": [
      {
        "text": "a trinomial of degree \\(3\\)",
        "correct": false,
        "feedback": "Chose a trinomial of degree \\(3\\). Read the degree as the number of terms, \\(3\\). The degree is the highest power of \\(x\\), which is \\(2\\), so the degree is \\(2\\).",
        "misconceptionId": "G8-DEGREE:r7-A"
      },
      {
        "text": "a trinomial of degree \\(4\\)",
        "correct": false,
        "feedback": "Chose a trinomial of degree \\(4\\). Added the degrees of the two products, \\(2\\) and \\(2\\). The \\(x^{2}\\) terms add to \\(2x^{2}\\) and do not multiply, so the highest power stays \\(x^{2}\\) and the degree is \\(2\\).",
        "misconceptionId": "G8-INDEX:r7-B"
      },
      {
        "text": "a trinomial of degree \\(2\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 3)(x − 3) = x^{2} − 9\\) and \\(x(x + 2) = x^{2} + 2x\\), so the sum is \\(x^{2} − 9 + x^{2} + 2x = 2x^{2} + 2x − 9\\). It has three terms, a trinomial, and the highest power is \\(2\\), so degree \\(2\\)."
      },
      {
        "text": "a binomial of degree \\(2\\)",
        "correct": false,
        "feedback": "Chose a binomial of degree \\(2\\). Named \\((x + 3)(x − 3) = x^{2} − 9\\) and left out \\(x(x + 2)\\). Adding \\(x^{2} + 2x\\) gives \\(2x^{2} + 2x − 9\\), which has three terms.",
        "misconceptionId": "G8-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a result by its terms and degree; extended here beyond Stage 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:r7-A",
        "description": "Chose a trinomial of degree \\(3\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Read the degree as the number of terms, \\(3\\).",
        "remediation": "The degree is the highest power of \\(x\\), which is \\(2\\), so the degree is \\(2\\)."
      },
      {
        "misconceptionId": "G8-INDEX:r7-B",
        "description": "Chose a trinomial of degree \\(4\\)",
        "rootCause": "Exponent Rule Confused — Added the degrees of the two products, \\(2\\) and \\(2\\).",
        "remediation": "The \\(x^{2}\\) terms add to \\(2x^{2}\\) and do not multiply, so the highest power stays \\(x^{2}\\) and the degree is \\(2\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r7-D",
        "description": "Chose a binomial of degree \\(2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Named \\((x + 3)(x − 3) = x^{2} − 9\\) and left out \\(x(x + 2)\\).",
        "remediation": "Adding \\(x^{2} + 2x\\) gives \\(2x^{2} + 2x − 9\\), which has three terms."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Expanding and the three identities",
    "question": "Think of a number \\(x\\). Double it, subtract \\(1\\), square the result, then add \\(4x\\). Which ONE expression gives the answer for every \\(x\\), with the correct value when \\(x = 50\\)?",
    "options": [
      {
        "text": "\\(4x^{2} + 8x + 1\\), so the answer is \\(10\\,401\\) when \\(x = 50\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{2} + 8x + 1\\), so the answer is \\(10\\,401\\) when \\(x = 50\\). Gave the middle term of the square a plus sign, \\(4x^{2} + 4x + 1\\), and then added \\(4x\\). The square has \\(−4x\\), which the added \\(4x\\) cancels. For \\(x = 50\\): \\(4 × 2\\,500 + 8 × 50 + 1 = 10\\,401\\) is the false value, but \\(99^{2} + 200 = 10\\,001\\).",
        "misconceptionId": "G8-MIDDLE:r8-A"
      },
      {
        "text": "\\(4x^{2} + 1\\), so the answer is \\(10\\,000\\) when \\(x = 50\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{2} + 1\\), so the answer is \\(10\\,000\\) when \\(x = 50\\). Left the +\\(1\\) out when working out the value, so only \\(4 × 2\\,500 = 10\\,000\\) was counted. The expression is right, but the value is \\(4 × 2\\,500 + 1 = 10\\,001\\).",
        "misconceptionId": "G8-COUNT:r8-B"
      },
      {
        "text": "\\(2x^{2} + 1\\), so the answer is \\(5\\,001\\) when \\(x = 50\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{2} + 1\\), so the answer is \\(5\\,001\\) when \\(x = 50\\). Squared the \\(x\\) but not the \\(2\\), getting \\(2x^{2} − 4x + 1\\), and then added \\(4x\\). The first term is \\((2x)^{2} = 4x^{2}\\). For \\(x = 50\\): \\(2 × 2\\,500 + 1 = 5\\,001\\) but \\(4 × 2\\,500 + 1 = 10\\,001\\).",
        "misconceptionId": "G8-PARTIAL:r8-C"
      },
      {
        "text": "\\(4x^{2} + 1\\), so the answer is \\(10\\,001\\) when \\(x = 50\\)",
        "correct": true,
        "feedback": "Correct. Doubling gives \\(2x\\) and subtracting \\(1\\) gives \\(2x − 1\\), so the answer is \\((2x − 1)^{2} + 4x = 4x^{2} − 4x + 1 + 4x = 4x^{2} + 1\\). For \\(x = 50\\): \\(4 × 2\\,500 + 1 = 10\\,001\\), which matches \\(99^{2} + 200 = 10\\,001\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling an identity from an equation true for some values and checking a value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MIDDLE:r8-A",
        "description": "Chose \\(4x^{2} + 8x + 1\\), so the answer is \\(10\\,401\\) when \\(x = 50\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Gave the middle term of the square a plus sign, \\(4x^{2} + 4x + 1\\), and then added \\(4x\\).",
        "remediation": "The square has \\(−4x\\), which the added \\(4x\\) cancels. For \\(x = 50\\): \\(4 × 2\\,500 + 8 × 50 + 1 = 10\\,401\\) is the false value, but \\(99^{2} + 200 = 10\\,001\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r8-B",
        "description": "Chose \\(4x^{2} + 1\\), so the answer is \\(10\\,000\\) when \\(x = 50\\)",
        "rootCause": "Counting Off-By-One — Left the +\\(1\\) out when working out the value, so only \\(4 × 2\\,500 = 10\\,000\\) was counted.",
        "remediation": "The expression is right, but the value is \\(4 × 2\\,500 + 1 = 10\\,001\\)."
      },
      {
        "misconceptionId": "G8-PARTIAL:r8-C",
        "description": "Chose \\(2x^{2} + 1\\), so the answer is \\(5\\,001\\) when \\(x = 50\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Squared the \\(x\\) but not the \\(2\\), getting \\(2x^{2} − 4x + 1\\), and then added \\(4x\\).",
        "remediation": "The first term is \\((2x)^{2} = 4x^{2}\\). For \\(x = 50\\): \\(2 × 2\\,500 + 1 = 5\\,001\\) but \\(4 × 2\\,500 + 1 = 10\\,001\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Identities on numbers",
    "question": "A square card of side \\(135\\) centimetres has a square of side \\(115\\) centimetres cut from its middle. What is one fifth of the area of the border left, in square centimetres?",
    "options": [
      {
        "text": "\\(1\\,000\\)",
        "correct": true,
        "feedback": "Correct. The area of the border is \\(135^{2} − 115^{2} = (135 + 115)(135 − 115) = 250 × 20 = 5\\,000\\), and one fifth of it is \\(5\\,000 ÷ 5 = 1\\,000\\)."
      },
      {
        "text": "\\(6\\,290\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,290\\). Added the areas of the two squares, \\(18\\,225 + 13\\,225 = 31\\,450\\), and took a fifth, \\(31\\,450 ÷ 5 = 6\\,290\\). The border is what is left after the cut, which is their difference, \\(18\\,225 − 13\\,225 = 5\\,000\\), and a fifth of it is \\(1\\,000\\).",
        "misconceptionId": "G8-OTHER:r9-B"
      },
      {
        "text": "\\(540\\)",
        "correct": false,
        "feedback": "Chose \\(540\\). Pictured the border as a single strip \\(135\\) long and \\(20\\) wide, \\(135 × 20 = 2\\,700\\), and took a fifth, \\(2\\,700 ÷ 5 = 540\\). The border is the whole card less the cut-out, \\(135^{2} − 115^{2} = 5\\,000\\), and a fifth of that is \\(1\\,000\\).",
        "misconceptionId": "G8-OTHER:r9-C"
      },
      {
        "text": "\\(2\\,645\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,645\\). Took a fifth of the piece that was cut out, \\(115^{2} = 13\\,225\\) and \\(13\\,225 ÷ 5 = 2\\,645\\), rather than of the border. The area of the border is \\(135^{2} − 115^{2} = 5\\,000\\), and \\(5\\,000 ÷ 5 = 1\\,000\\).",
        "misconceptionId": "G8-WRONGQ:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a square with a part cut off, found as a difference of two squares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r9-B",
        "description": "Chose \\(6\\,290\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the areas of the two squares, \\(18\\,225 + 13\\,225 = 31\\,450\\), and took a fifth, \\(31\\,450 ÷ 5 = 6\\,290\\).",
        "remediation": "The border is what is left after the cut, which is their difference, \\(18\\,225 − 13\\,225 = 5\\,000\\), and a fifth of it is \\(1\\,000\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r9-C",
        "description": "Chose \\(540\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Pictured the border as a single strip \\(135\\) long and \\(20\\) wide, \\(135 × 20 = 2\\,700\\), and took a fifth, \\(2\\,700 ÷ 5 = 540\\).",
        "remediation": "The border is the whole card less the cut-out, \\(135^{2} − 115^{2} = 5\\,000\\), and a fifth of that is \\(1\\,000\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:r9-D",
        "description": "Chose \\(2\\,645\\)",
        "rootCause": "Wrong Value Reported — Took a fifth of the piece that was cut out, \\(115^{2} = 13\\,225\\) and \\(13\\,225 ÷ 5 = 2\\,645\\), rather than of the border.",
        "remediation": "The area of the border is \\(135^{2} − 115^{2} = 5\\,000\\), and \\(5\\,000 ÷ 5 = 1\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Factorising I",
    "question": "Expand and collect the area \\((y + 4)(y − 1) + 2y − 20\\) of a rectangle. Which pair of side lengths gives this area?",
    "options": [
      {
        "text": "\\((y + 4)(y − 1)\\)",
        "correct": false,
        "feedback": "Chose \\((y + 4)(y − 1)\\). Left out the added \\(2y − 20\\) and gave the brackets already in the stem. Expanding it gives \\((y + 4)(y − 1) = y^{2} + 3y − 4\\), not the full area \\(y^{2} + 5y − 24\\).",
        "misconceptionId": "G8-INCOMPLETE:r10-A"
      },
      {
        "text": "\\((y + 24)(y − 1)\\)",
        "correct": false,
        "feedback": "Chose \\((y + 24)(y − 1)\\). Picked \\(24\\) and \\(−1\\) because \\(24 × (−1) = −24\\), without testing what they add to. Expanding it gives \\((y + 24)(y − 1) = y^{2} + 23y − 24\\), so the middle term is wrong.",
        "misconceptionId": "G8-INCOMPLETE:r10-B"
      },
      {
        "text": "\\((y + 8)(y − 3)\\)",
        "correct": true,
        "feedback": "Correct. \\((y + 4)(y − 1) + 2y − 20 = y^{2} + 3y − 4 + 2y − 20 = y^{2} + 5y − 24\\). Then \\(y^{2} + 5y − 24 = y^{2} + 8y − 3y − 24 = y(y + 8) − 3(y + 8) = (y + 8)(y − 3)\\). Check by expanding: \\((y + 8)(y − 3) = y^{2} − 3y + 8y − 24 = y^{2} + 5y − 24\\), which matches."
      },
      {
        "text": "\\((y − 8)(y − 3)\\)",
        "correct": false,
        "feedback": "Chose \\((y − 8)(y − 3)\\). Made both signs negative because the constant is negative. Expanding it gives \\((y − 8)(y − 3) = y^{2} − 11y + 24\\), which has the wrong middle term and constant.",
        "misconceptionId": "G8-SIGN:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a factorisation by expanding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r10-A",
        "description": "Chose \\((y + 4)(y − 1)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the added \\(2y − 20\\) and gave the brackets already in the stem.",
        "remediation": "Expanding it gives \\((y + 4)(y − 1) = y^{2} + 3y − 4\\), not the full area \\(y^{2} + 5y − 24\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r10-B",
        "description": "Chose \\((y + 24)(y − 1)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked \\(24\\) and \\(−1\\) because \\(24 × (−1) = −24\\), without testing what they add to.",
        "remediation": "Expanding it gives \\((y + 24)(y − 1) = y^{2} + 23y − 24\\), so the middle term is wrong."
      },
      {
        "misconceptionId": "G8-SIGN:r10-D",
        "description": "Chose \\((y − 8)(y − 3)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Made both signs negative because the constant is negative.",
        "remediation": "Expanding it gives \\((y − 8)(y − 3) = y^{2} − 11y + 24\\), which has the wrong middle term and constant."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Factorising II and division",
    "question": "The product \\((x + 4)\\) × ☐ equals \\((x + 5)(x + 8) − 4\\) for every \\(x\\). Which expression is ☐?",
    "options": [
      {
        "text": "\\(x + 8\\)",
        "correct": false,
        "feedback": "Chose \\(x + 8\\). Ignored the \\(−4\\) after expanding and took the second bracket of \\((x + 5)(x + 8)\\). Indeed \\((x + 5)(x + 8) = x^{2} + 13x + 40\\), but the expression is \\(x^{2} + 13x + 36\\).",
        "misconceptionId": "G8-INCOMPLETE:r11-A"
      },
      {
        "text": "\\(x + 9\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 5)(x + 8) − 4 = x^{2} + 13x + 40 − 4 = x^{2} + 13x + 36 = (x + 4)(x + 9)\\), so the missing bracket is \\(x + 9\\)."
      },
      {
        "text": "\\(x + 13\\)",
        "correct": false,
        "feedback": "Chose \\(x + 13\\). Read the coefficient \\(13\\) of \\(x\\) as the number in the bracket. Indeed \\((x + 4)(x + 13) = x^{2} + 17x + 52\\), which is not \\(x^{2} + 13x + 36\\).",
        "misconceptionId": "G8-DEGREE:r11-C"
      },
      {
        "text": "\\(x^{2} + 13x + 36\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 13x + 36\\). Expanded and subtracted the \\(4\\), then stopped before dividing. Indeed \\((x + 5)(x + 8) − 4 = x^{2} + 13x + 36\\), but this still has to be divided by \\(x + 4\\).",
        "misconceptionId": "G8-REARRANGE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing an expression by an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r11-A",
        "description": "Chose \\(x + 8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the \\(−4\\) after expanding and took the second bracket of \\((x + 5)(x + 8)\\).",
        "remediation": "Indeed \\((x + 5)(x + 8) = x^{2} + 13x + 40\\), but the expression is \\(x^{2} + 13x + 36\\)."
      },
      {
        "misconceptionId": "G8-DEGREE:r11-C",
        "description": "Chose \\(x + 13\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Read the coefficient \\(13\\) of \\(x\\) as the number in the bracket.",
        "remediation": "Indeed \\((x + 4)(x + 13) = x^{2} + 17x + 52\\), which is not \\(x^{2} + 13x + 36\\)."
      },
      {
        "misconceptionId": "G8-REARRANGE:r11-D",
        "description": "Chose \\(x^{2} + 13x + 36\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Expanded and subtracted the \\(4\\), then stopped before dividing.",
        "remediation": "Indeed \\((x + 5)(x + 8) − 4 = x^{2} + 13x + 36\\), but this still has to be divided by \\(x + 4\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Choose any whole number from \\(2\\) upwards. Square the number one more than it, square the number one less than it, then subtract the second square from the first. Which ONE statement about the answer must be true for every choice?",
    "options": [
      {
        "text": "It is an odd number",
        "correct": false,
        "feedback": "Chose It is an odd number. Carried over the fact that consecutive squares differ by an odd number, but these squares are two places apart, and a choice of \\(5\\) gives \\(6^{2} − 4^{2} = 36 − 16 = 20\\), which is even.",
        "misconceptionId": "G8-OTHER:r12-A"
      },
      {
        "text": "It is a multiple of \\(8\\)",
        "correct": false,
        "feedback": "Chose It is a multiple of \\(8\\). Tried \\(2\\) and \\(4\\), which give \\(3^{2} − 1^{2} = 8\\) and \\(5^{2} − 3^{2} = 16\\), both multiples of \\(8\\), but a choice of \\(3\\) gives \\(4^{2} − 2^{2} = 12\\), which is not a multiple of \\(8\\).",
        "misconceptionId": "G8-OTHER:r12-B"
      },
      {
        "text": "It is \\(2\\) times the number chosen",
        "correct": false,
        "feedback": "Chose It is \\(2\\) times the number chosen. Took the cross term of only one square and left out the other, but subtracting \\(−2n\\) adds \\(2n\\), so the answer is \\(2n + 2n = 4n\\).",
        "misconceptionId": "G8-MIDDLE:r12-C"
      },
      {
        "text": "It is \\(4\\) times the number chosen",
        "correct": true,
        "feedback": "Correct. With \\(n\\) as the number chosen, \\((n + 1)^{2} − (n − 1)^{2} = (n^{2} + 2n + 1) − (n^{2} − 2n + 1) = 4n\\), so the answer is \\(4\\) times the number chosen."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for settling a claim by a number trick.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r12-A",
        "description": "Chose It is an odd number",
        "rootCause": "Not Yet Grouped (Grade 8) — Carried over the fact that consecutive squares differ by an odd number, but these squares are two places apart, and a choice of \\(5\\) gives \\(6^{2} − 4^{2} = 36 − 16 = 20\\), which is even.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:r12-B",
        "description": "Chose It is a multiple of \\(8\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Tried \\(2\\) and \\(4\\), which give \\(3^{2} − 1^{2} = 8\\) and \\(5^{2} − 3^{2} = 16\\), both multiples of \\(8\\), but a choice of \\(3\\) gives \\(4^{2} − 2^{2} = 12\\), which is not a multiple of \\(8\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-MIDDLE:r12-C",
        "description": "Chose It is \\(2\\) times the number chosen",
        "rootCause": "Cross Term Lost When Expanding Brackets — Took the cross term of only one square and left out the other, but subtracting \\(−2n\\) adds \\(2n\\), so the answer is \\(2n + 2n = 4n\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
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
  title: "Identities and Factorisation — Synthesis",
  subtitle: "Grade 8 · Level 3 · Synthesis",
  description: "Terms and monomial products, expanding and the three identities, identities on numbers, factorising by common factors, factorising with identities and trinomials, division, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including finding the first mistake in a worked expansion or factorisation; and deciding whether an equation or claim is true for every value. Many questions join two ideas, so write your working before you choose. It is untimed. ≡ means identically equal: true for every value of the letters. Powers are written with ² and ³. A box ☐ is the unknown number. Numbers of four digits or more have commas, for example 10,201. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
