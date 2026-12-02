// Polynomials, Identities and Factorising — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-polynomials-identities-factorising-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch2PolynomialsIdentitiesFactorisingL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-2-polynomials-identities-factorising";
const CHAPTER_NAME = "Polynomials, Identities and Factorising";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Polynomial basics and substitution",
  "C2": "Collecting and expanding",
  "C3": "Factorising I: common factors, grouping, squares",
  "C4": "Factorising quadratics",
  "C5": "Identities",
  "C6": "Remainder and factor theorems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "tier": "S",
    "question": "If \\(p(x) = −3x^{2} + 3x − 3\\), find \\(p(4)\\).",
    "options": [
      {
        "text": "\\(153\\)",
        "correct": false,
        "feedback": "Chose \\(153\\), by applying the power \\(2\\) to the coefficient as well, as if the term were \\((−3x)^{2}\\). The power applies to \\(x\\) only: \\(−3 × (4)^{2}\\).",
        "misconceptionId": "G9-INDEX:w1-A"
      },
      {
        "text": "\\(−15\\)",
        "correct": false,
        "feedback": "Chose \\(−15\\), by reading each power as a multiplication by its index, so \\((4)^{2}\\) became \\(2 × (4) = 8\\), and the lower powers changed in the same way. A power means repeated multiplication: \\((4)^{2} = 16\\).",
        "misconceptionId": "G9-INDEX:w1-B"
      },
      {
        "text": "\\(−39\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = 4\\) into every term: \\(−3(4)^{2} + 3(4) − 3 = −39\\)."
      },
      {
        "text": "\\(−36\\)",
        "correct": false,
        "feedback": "Chose \\(−36\\), by leaving out the constant term \\(−3\\). Every term counts, including the number on its own.",
        "misconceptionId": "G9-DEGREE:w1-D"
      }
    ],
    "retryHint": "Replace every \\(x\\) by the number, work out the power first, then multiply and add.",
    "backward": "Substituting into expressions, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch9) you substitute values into polynomials like this to plot their graphs.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w1-A",
        "description": "Chose \\(153\\)",
        "rootCause": "Exponent Rule Confused — Applying the power \\(2\\) to the coefficient as well, as if the term were \\((−3x)^{2}\\).",
        "remediation": "The power applies to \\(x\\) only: \\(−3 × (4)^{2}\\)."
      },
      {
        "misconceptionId": "G9-INDEX:w1-B",
        "description": "Chose \\(−15\\)",
        "rootCause": "Exponent Rule Confused — Reading each power as a multiplication by its index, so \\((4)^{2}\\) became \\(2 × (4) = 8\\), and the lower powers changed in the same way.",
        "remediation": "A power means repeated multiplication: \\((4)^{2} = 16\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:w1-D",
        "description": "Chose \\(−36\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Leaving out the constant term \\(−3\\).",
        "remediation": "Every term counts, including the number on its own."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "tier": "S",
    "question": "\\(x^{2} + kx + 12 = (x + 3)(x + 4)\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\), by getting the sign wrong. The brackets give \\(3x + 4x = 7x\\).",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. Expanding gives \\(x^{2} + (3 + 4)x + 3 × 4\\). The coefficient of \\(x\\) is \\(3 + 4 = 7\\), so \\(k = 7\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), by subtracting the numbers. Both cross terms are added: \\(3x + 4x\\).",
        "misconceptionId": "G9-WRONGOP:w2-C"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\), by multiplying \\(3\\) and \\(4\\). The coefficient of \\(x\\) comes from adding the numbers.",
        "misconceptionId": "G9-WRONGOP:w2-D"
      }
    ],
    "retryHint": "Expand the two brackets and compare the coefficient of \\(x\\) with the one in the quadratic.",
    "backward": "Expanding two brackets, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you compare coefficients to solve problems about quadratics.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose \\(−7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "The brackets give \\(3x + 4x = 7x\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:w2-C",
        "description": "Chose \\(1\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting the numbers.",
        "remediation": "Both cross terms are added: \\(3x + 4x\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:w2-D",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying \\(3\\) and \\(4\\).",
        "remediation": "The coefficient of \\(x\\) comes from adding the numbers."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "tier": "S",
    "question": "Expand \\(3x^{2}(−6x^{2} − 5)\\).",
    "options": [
      {
        "text": "\\(−18x^{4} − 15x^{2}\\)",
        "correct": true,
        "feedback": "Correct. Multiply every term in the bracket by \\(3x^{2}\\): \\(3x^{2} × (−6x^{2}) = −18x^{4}\\); \\(3x^{2} × (−5) = −15x^{2}\\). The result is \\(−18x^{4} − 15x^{2}\\)."
      },
      {
        "text": "\\(−18x^{4} − 15\\)",
        "correct": false,
        "feedback": "Chose \\(−18x^{4} − 15\\), by writing the new powers as the product of the old ones. When you multiply by \\(x^{2}\\) you add \\(2\\) to each power.",
        "misconceptionId": "G9-INDEX:w3-B"
      },
      {
        "text": "\\(−18x^{4} − 5\\)",
        "correct": false,
        "feedback": "Chose \\(−18x^{4} − 5\\), by forgetting to multiply the last term. Every term inside the bracket is multiplied, including the last.",
        "misconceptionId": "G9-INCOMPLETE:w3-C"
      },
      {
        "text": "\\(−3x^{4} − 2x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−3x^{4} − 2x^{2}\\), by adding the coefficients instead of multiplying them. Multiply every term inside the bracket by \\(3x^{2}\\).",
        "misconceptionId": "G9-OPSWAP:w3-D"
      }
    ],
    "retryHint": "Multiply the term outside by every term inside the bracket, one at a time, and keep each sign.",
    "backward": "Multiplying a term over a bracket, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you expand brackets like these when you simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w3-B",
        "description": "Chose \\(−18x^{4} − 15\\)",
        "rootCause": "Exponent Rule Confused — Writing the new powers as the product of the old ones.",
        "remediation": "When you multiply by \\(x^{2}\\) you add \\(2\\) to each power."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w3-C",
        "description": "Chose \\(−18x^{4} − 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to multiply the last term.",
        "remediation": "Every term inside the bracket is multiplied, including the last."
      },
      {
        "misconceptionId": "G9-OPSWAP:w3-D",
        "description": "Chose \\(−3x^{4} − 2x^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Adding the coefficients instead of multiplying them.",
        "remediation": "Multiply every term inside the bracket by \\(3x^{2}\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Identities",
    "tier": "S",
    "question": "Expand \\((x − 2)^{2}\\).",
    "options": [
      {
        "text": "\\(x^{2} − 2x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 2x + 4\\), using \\(−2x\\) for the middle term. The middle term is twice the product, \\(−4x\\).",
        "misconceptionId": "G9-MIDDLE:w4-A"
      },
      {
        "text": "\\(x^{2} + 4x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 4x + 4\\), getting the sign of the middle term wrong. It has the same sign as the term \\(−2\\) in the bracket.",
        "misconceptionId": "G9-MIDDLE:w4-B"
      },
      {
        "text": "\\(x^{2} + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 4\\), squaring each term and leaving out the middle term. \\((x − 2)^{2}\\) means \\((x − 2)(x − 2)\\), so there is a middle term \\(−4x\\).",
        "misconceptionId": "G9-MIDDLE:w4-C"
      },
      {
        "text": "\\(x^{2} − 4x + 4\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a − b)^{2} = a^{2} − 2ab + b^{2}\\) with \\(a = x\\) and \\(b = 2\\) gives \\(x^{2} − 4x + 4\\)."
      }
    ],
    "retryHint": "The middle term of \\((a − b)^{2}\\) is negative and the last term is positive. Multiply the bracket by itself to check.",
    "backward": "Multiplying brackets that contain a minus, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you use the square identities when you complete the square.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:w4-A",
        "description": "Chose \\(x^{2} − 2x + 4\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using \\(−2x\\) for the middle term.",
        "remediation": "The middle term is twice the product, \\(−4x\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:w4-B",
        "description": "Chose \\(x^{2} + 4x + 4\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Getting the sign of the middle term wrong.",
        "remediation": "It has the same sign as the term \\(−2\\) in the bracket."
      },
      {
        "misconceptionId": "G9-MIDDLE:w4-C",
        "description": "Chose \\(x^{2} + 4\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squaring each term and leaving out the middle term.",
        "remediation": "\\((x − 2)^{2}\\) means \\((x − 2)(x − 2)\\), so there is a middle term \\(−4x\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "tier": "S",
    "question": "One of these expressions is a difference of two squares. Which one?",
    "options": [
      {
        "text": "\\(x^{3} − 16\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} − 16\\), but \\(x^{3}\\) is not a square term: its power is odd.",
        "misconceptionId": "G9-INDEX:w5-A"
      },
      {
        "text": "\\(25x^{2} − 16\\)",
        "correct": true,
        "feedback": "Correct. \\(25x^{2} − 16 = (5x)^{2} − 4^{2}\\), one square minus another square, so it is a difference of two squares."
      },
      {
        "text": "\\(25x^{2} + 16\\)",
        "correct": false,
        "feedback": "Chose \\(25x^{2} + 16\\), but it is a sum of two squares, not a difference. A difference of two squares has a minus sign between the squares.",
        "misconceptionId": "G9-IDENTITY:w5-C"
      },
      {
        "text": "\\(6x^{2} − 16\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2} − 16\\), but the coefficient \\(6\\) is not a perfect square, so \\(6x^{2}\\) is not a square term.",
        "misconceptionId": "G9-IDENTITY:w5-D"
      }
    ],
    "retryHint": "Check each option for two things: both terms are squares and there is a minus between them.",
    "backward": "Recognising square numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you factorise like this to simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w5-A",
        "description": "Chose \\(x^{3} − 16\\)",
        "rootCause": "Exponent Rule Confused — \\(x^{3}\\) is not a square term: its power is odd.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-IDENTITY:w5-C",
        "description": "Chose \\(25x^{2} + 16\\)",
        "rootCause": "Algebraic Identity Misapplied — It is a sum of two squares, not a difference.",
        "remediation": "A difference of two squares has a minus sign between the squares."
      },
      {
        "misconceptionId": "G9-IDENTITY:w5-D",
        "description": "Chose \\(6x^{2} − 16\\)",
        "rootCause": "Algebraic Identity Misapplied — The coefficient \\(6\\) is not a perfect square, so \\(6x^{2}\\) is not a square term.",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "tier": "S",
    "question": "When \\(f(x)\\) is divided by \\((x + 3)\\) the remainder is \\(0\\). Which statement must be true?",
    "options": [
      {
        "text": "\\(f(3) = 0\\)",
        "correct": false,
        "feedback": "Chose \\(f(3) = 0\\), but it uses \\(x = 3\\). The divisor \\((x + 3)\\) is zero when \\(x = −3\\).",
        "misconceptionId": "G9-FACTORTHM:w6-A"
      },
      {
        "text": "\\(f(−3) = 0\\)",
        "correct": true,
        "feedback": "Correct. The remainder when dividing by \\((x + 3)\\) is \\(f(−3)\\), so \\(f(−3) = 0\\). This also means \\((x + 3)\\) is a factor of \\(f(x)\\)."
      },
      {
        "text": "\\(f(0) = −3\\)",
        "correct": false,
        "feedback": "Chose \\(f(0) = −3\\), but it mixes up the divisor with the value of the polynomial. The remainder theorem is about \\(f\\) at the number that makes the divisor zero.",
        "misconceptionId": "G9-FACTORTHM:w6-C"
      },
      {
        "text": "\\(f(x) = −3\\)",
        "correct": false,
        "feedback": "Chose \\(f(x) = −3\\), but it confuses the number in the divisor with the value of the polynomial.",
        "misconceptionId": "G9-FACTORTHM:w6-D"
      }
    ],
    "retryHint": "Find the number that makes the divisor zero. The remainder equals the value of the polynomial at that number.",
    "backward": "What a zero remainder means in a division, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you use the factor theorem to find where a cubic graph meets the \\(x\\)-axis.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:w6-A",
        "description": "Chose \\(f(3) = 0\\)",
        "rootCause": "Factor Theorem Not Verified — It uses \\(x = 3\\).",
        "remediation": "The divisor \\((x + 3)\\) is zero when \\(x = −3\\)."
      },
      {
        "misconceptionId": "G9-FACTORTHM:w6-C",
        "description": "Chose \\(f(0) = −3\\)",
        "rootCause": "Factor Theorem Not Verified — It mixes up the divisor with the value of the polynomial.",
        "remediation": "The remainder theorem is about \\(f\\) at the number that makes the divisor zero."
      },
      {
        "misconceptionId": "G9-FACTORTHM:w6-D",
        "description": "Chose \\(f(x) = −3\\)",
        "rootCause": "Factor Theorem Not Verified — It confuses the number in the divisor with the value of the polynomial.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "tier": "S",
    "question": "Which of these values is a zero of \\(p(x) = x^{2} − 4x − 12\\)?",
    "options": [
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\), which has the wrong sign. \\(p(−6) = 48\\), not \\(0\\).",
        "misconceptionId": "G9-SIGN:w7-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\), which is the constant term with its sign changed. \\(p(12) = 84\\), not \\(0\\).",
        "misconceptionId": "G9-SIGN:w7-B"
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\), which is the constant term. \\(p(−12) = 180\\), not \\(0\\).",
        "misconceptionId": "G9-DEGREE:w7-C"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. A zero is a value of \\(x\\) that makes \\(p(x)\\) equal to \\(0\\). Substituting \\(x = 6\\) gives \\(p(6) = 0\\), so it is a zero."
      }
    ],
    "retryHint": "Substitute each value into the polynomial in turn. A zero is a value that gives exactly \\(0\\).",
    "backward": "Substituting values into polynomials (earlier in this chapter).",
    "forward": "In a later chapter (Ch9) you read the zeroes of a polynomial from its graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w7-A",
        "description": "Chose \\(−6\\)",
        "rootCause": "Sign Error (Negative Numbers) — It has the wrong sign.",
        "remediation": "\\(p(−6) = 48\\), not \\(0\\)."
      },
      {
        "misconceptionId": "G9-SIGN:w7-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Sign Error (Negative Numbers) — It is the constant term with its sign changed.",
        "remediation": "\\(p(12) = 84\\), not \\(0\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:w7-C",
        "description": "Chose \\(−12\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is the constant term.",
        "remediation": "\\(p(−12) = 180\\), not \\(0\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "tier": "S",
    "question": "\\(x^{2} + 12x + k = (x + 4)(x + 8)\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\), by adding \\(4\\) and \\(8\\). The last term comes from multiplying the numbers.",
        "misconceptionId": "G9-WRONGOP:w8-A"
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\), by adding the sum to the product. The last term is the product only.",
        "misconceptionId": "G9-WRONGOP:w8-B"
      },
      {
        "text": "\\(−32\\)",
        "correct": false,
        "feedback": "Chose \\(−32\\), by getting the sign wrong. Multiplying \\(4 × 8\\) gives \\(32\\).",
        "misconceptionId": "G9-SIGN:w8-C"
      },
      {
        "text": "\\(32\\)",
        "correct": true,
        "feedback": "Correct. Expanding gives \\(x^{2} + (4 + 8)x + 4 × 8\\). The constant term is \\(4 × 8 = 32\\), so \\(k = 32\\)."
      }
    ],
    "retryHint": "Expand the two brackets and compare the number term with the one in the quadratic. Multiply the two numbers, keeping their signs.",
    "backward": "Multiplying numbers with signs, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you use the same comparison of the number term to find unknown constants.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w8-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(4\\) and \\(8\\).",
        "remediation": "The last term comes from multiplying the numbers."
      },
      {
        "misconceptionId": "G9-WRONGOP:w8-B",
        "description": "Chose \\(44\\)",
        "rootCause": "Wrong Operation Substituted — Adding the sum to the product.",
        "remediation": "The last term is the product only."
      },
      {
        "misconceptionId": "G9-SIGN:w8-C",
        "description": "Chose \\(−32\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "Multiplying \\(4 × 8\\) gives \\(32\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "tier": "T",
    "question": "Which expression below is not a polynomial?",
    "options": [
      {
        "text": "\\(3x^{2} − 5x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2} − 5x + 3\\), but it is a polynomial. Its powers of \\(x\\) are \\(2\\), \\(1\\), \\(0\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule.",
        "misconceptionId": "G9-NUMSET:d1-A"
      },
      {
        "text": "\\(−x^{3} + 4x^{2} + 6\\)",
        "correct": false,
        "feedback": "Chose \\(−x^{3} + 4x^{2} + 6\\), but it is a polynomial. Its powers of \\(x\\) are \\(3\\), \\(2\\), \\(0\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule.",
        "misconceptionId": "G9-NUMSET:d1-B"
      },
      {
        "text": "\\(3x^{3} + 5^{x}\\)",
        "correct": true,
        "feedback": "Correct. A polynomial only has whole-number powers of \\(x\\), none below zero. Here \\(x\\) is in the exponent, not a whole-number power, so this is not a polynomial."
      },
      {
        "text": "\\(−2x^{4} + 4\\)",
        "correct": false,
        "feedback": "Chose \\(−2x^{4} + 4\\), but it is a polynomial. Its powers of \\(x\\) are \\(4\\), \\(0\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule.",
        "misconceptionId": "G9-NUMSET:d1-D"
      }
    ],
    "backward": "Whole-number powers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Ch9) you substitute values into polynomials like this to plot their graphs.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d1-A",
        "description": "Chose \\(3x^{2} − 5x + 3\\)",
        "rootCause": "Number Set Classification Confused — It is a polynomial.",
        "remediation": "Its powers of \\(x\\) are \\(2\\), \\(1\\), \\(0\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule."
      },
      {
        "misconceptionId": "G9-NUMSET:d1-B",
        "description": "Chose \\(−x^{3} + 4x^{2} + 6\\)",
        "rootCause": "Number Set Classification Confused — It is a polynomial.",
        "remediation": "Its powers of \\(x\\) are \\(3\\), \\(2\\), \\(0\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule."
      },
      {
        "misconceptionId": "G9-NUMSET:d1-D",
        "description": "Chose \\(−2x^{4} + 4\\)",
        "rootCause": "Number Set Classification Confused — It is a polynomial.",
        "remediation": "Its powers of \\(x\\) are \\(4\\), \\(0\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "tier": "T",
    "question": "Which of the following cannot be written as a product of two brackets with whole numbers?",
    "options": [
      {
        "text": "\\(x^{2} − 4x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4x + 3\\), but it does factorise: \\(x^{2} − 4x + 3 = (x − 3)(x − 1)\\).",
        "misconceptionId": "G9-FACTORISE:d2-A"
      },
      {
        "text": "\\(x^{2} + 2x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 2x − 3\\), but it does factorise: \\(x^{2} + 2x − 3 = (x − 1)(x + 3)\\).",
        "misconceptionId": "G9-FACTORISE:d2-B"
      },
      {
        "text": "\\(x^{2} − 7x − 2\\)",
        "correct": true,
        "feedback": "Correct. For \\(x^{2} − 7x − 2\\) you need two whole numbers that multiply to \\(−2\\) and add to \\(−7\\), and there are none, so it does not factorise with whole numbers."
      },
      {
        "text": "\\(x^{2} + 6x + 8\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 6x + 8\\), but it does factorise: \\(x^{2} + 6x + 8 = (x + 2)(x + 4)\\).",
        "misconceptionId": "G9-FACTORISE:d2-D"
      }
    ],
    "backward": "Factor pairs of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Ch6) you solve quadratics like this with the quadratic formula.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:d2-A",
        "description": "Chose \\(x^{2} − 4x + 3\\)",
        "rootCause": "Factorisation Not Finished — It does factorise: \\(x^{2} − 4x + 3 = (x − 3)(x − 1)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G9-FACTORISE:d2-B",
        "description": "Chose \\(x^{2} + 2x − 3\\)",
        "rootCause": "Factorisation Not Finished — It does factorise: \\(x^{2} + 2x − 3 = (x − 1)(x + 3)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G9-FACTORISE:d2-D",
        "description": "Chose \\(x^{2} + 6x + 8\\)",
        "rootCause": "Factorisation Not Finished — It does factorise: \\(x^{2} + 6x + 8 = (x + 2)(x + 4)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "tier": "T",
    "question": "Simplify \\((6x^{2} + 6x − 5) − (x^{2} + x + 2)\\).",
    "options": [
      {
        "text": "\\(−5x^{2} − 5x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(−5x^{2} − 5x + 7\\), by subtracting in the wrong order. The first polynomial comes first: (first) − (second).",
        "misconceptionId": "G9-WRONGOP:d3-A"
      },
      {
        "text": "\\(5x^{2} + 5x − 7\\)",
        "correct": true,
        "feedback": "Correct. The minus sign changes every term in the second bracket: \\(6 − 1 = 5\\) for \\(x^{2}\\), \\(6 − 1 = 5\\) for \\(x\\), and \\(−5 − 2 = −7\\) for the constants."
      },
      {
        "text": "\\(5x^{2} + 5x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2} + 5x − 3\\), by changing the signs of the first two terms of the second bracket but not the constant. The minus sign changes all three terms.",
        "misconceptionId": "G9-PARTIAL:d3-C"
      },
      {
        "text": "\\(5x^{2} + 7x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2} + 7x − 3\\), by changing the sign of the first term of the second bracket only. The minus in front of the bracket changes every term inside it.",
        "misconceptionId": "G9-SIGN:d3-D"
      }
    ],
    "backward": "Subtracting a bracket, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you expand brackets like these before you solve quadratic equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d3-A",
        "description": "Chose \\(−5x^{2} − 5x + 7\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting in the wrong order.",
        "remediation": "The first polynomial comes first: (first) − (second)."
      },
      {
        "misconceptionId": "G9-PARTIAL:d3-C",
        "description": "Chose \\(5x^{2} + 5x − 3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Changing the signs of the first two terms of the second bracket but not the constant.",
        "remediation": "The minus sign changes all three terms."
      },
      {
        "misconceptionId": "G9-SIGN:d3-D",
        "description": "Chose \\(5x^{2} + 7x − 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of the first term of the second bracket only.",
        "remediation": "The minus in front of the bracket changes every term inside it."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Identities",
    "tier": "T",
    "question": "If \\(p + q + r = 0\\), which of these is always equal to \\(p^{3} + q^{3} + r^{3}\\)?",
    "options": [
      {
        "text": "3pqr",
        "correct": true,
        "feedback": "Correct. \\(p^{3} + q^{3} + r^{3} − 3\\)pqr = \\((p + q + r)\\)(\\(p^{2} + q^{2} + r^{2}\\) − pq − qr − rp). When \\(p + q + r = 0\\) the right side is \\(0\\), so \\(p^{3} + q^{3} + r^{3} = 3\\)pqr. Check: \\(1\\), \\(1\\), \\(−2\\) give \\(−6 = 3 × 1 × 1 × (−2)\\)."
      },
      {
        "text": "pqr",
        "correct": false,
        "feedback": "Chose pqr, which is one third of the answer. The identity gives \\(p^{3} + q^{3} + r^{3} − 3\\)pqr = \\(0\\).",
        "misconceptionId": "G9-IDENTITY:d4-B"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\), assuming the cubes add to \\(0\\) because \\(p + q + r = 0\\). Try \\(p = 1\\), \\(q = 1\\), \\(r = −2\\): the cubes add to \\(−6\\), not \\(0\\).",
        "misconceptionId": "G9-FACTORPAIR:d4-C"
      },
      {
        "text": "\\((p + q + r)^{3}\\)",
        "correct": false,
        "feedback": "Chose \\((p + q + r)^{3}\\), which is \\(0\\) here. Try \\(p = 1\\), \\(q = 1\\), \\(r = −2\\): the cubes add to \\(−6\\), not \\(0\\).",
        "misconceptionId": "G9-FACTORPAIR:d4-D"
      }
    ],
    "backward": "The cube of a bracket (earlier in this chapter).",
    "forward": "In a later chapter (Ch11) you check short proofs and decide whether a statement is always true.",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:d4-B",
        "description": "Chose pqr",
        "rootCause": "Algebraic Identity Misapplied — It is one third of the answer.",
        "remediation": "The identity gives \\(p^{3} + q^{3} + r^{3} − 3\\)pqr = \\(0\\)."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:d4-C",
        "description": "Chose \\(0\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Assuming the cubes add to \\(0\\) because \\(p + q + r = 0\\).",
        "remediation": "Try \\(p = 1\\), \\(q = 1\\), \\(r = −2\\): the cubes add to \\(−6\\), not \\(0\\)."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:d4-D",
        "description": "Chose \\((p + q + r)^{3}\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It is \\(0\\) here.",
        "remediation": "Try \\(p = 1\\), \\(q = 1\\), \\(r = −2\\): the cubes add to \\(−6\\), not \\(0\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "tier": "T",
    "question": "Exactly one of these is a perfect square. Which one?",
    "options": [
      {
        "text": "\\(x^{2} − 8x + 17\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 8x + 17\\), but the last term \\(17\\) is not a perfect square.",
        "misconceptionId": "G9-IDENTITY:d5-A"
      },
      {
        "text": "\\(x^{2} − 8x + 16\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 8x + 16 = (x − 4)^{2}\\), because the end terms are squares and the middle term is twice the product of their roots."
      },
      {
        "text": "\\(x^{2} − 9x + 16\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 9x + 16\\), but the middle term should be twice the product of \\(x\\) and \\(−4\\), which is \\(−8x\\), not \\(−9x\\).",
        "misconceptionId": "G9-MIDDLE:d5-C"
      },
      {
        "text": "\\(x^{2} − 16x + 16\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 16x + 16\\), but the middle term should be \\(−8x\\). \\(−16x\\) is twice as large.",
        "misconceptionId": "G9-MIDDLE:d5-D"
      }
    ],
    "backward": "Checking a middle term against twice a product (earlier in this chapter).",
    "forward": "In a later chapter you complete the square, which builds a perfect square on purpose.",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:d5-A",
        "description": "Chose \\(x^{2} − 8x + 17\\)",
        "rootCause": "Algebraic Identity Misapplied — The last term \\(17\\) is not a perfect square.",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      },
      {
        "misconceptionId": "G9-MIDDLE:d5-C",
        "description": "Chose \\(x^{2} − 9x + 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The middle term should be twice the product of \\(x\\) and \\(−4\\), which is \\(−8x\\), not \\(−9x\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-MIDDLE:d5-D",
        "description": "Chose \\(x^{2} − 16x + 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The middle term should be \\(−8x\\).",
        "remediation": "\\(−16x\\) is twice as large."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "tier": "H",
    "question": "Which of these is a factor of \\(3x^{3} − 5x^{2} + 10x + 4\\)?",
    "options": [
      {
        "text": "\\(3x + 1\\)",
        "correct": true,
        "feedback": "Correct. The bracket \\((3x + 1)\\) is zero when \\(x = −\\frac{1}{3}\\). Substituting gives \\(0\\), so by the factor theorem \\((3x + 1)\\) is a factor."
      },
      {
        "text": "\\(x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(x − 1\\), but substituting the value that makes \\((x − 1)\\) zero gives \\(12\\), which is not \\(0\\), so \\((x − 1)\\) is not a factor.",
        "misconceptionId": "G9-FACTORTHM:d6-B"
      },
      {
        "text": "\\(x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x + 1\\), but substituting the value that makes \\((x + 1)\\) zero gives \\(−14\\), which is not \\(0\\), so \\((x + 1)\\) is not a factor.",
        "misconceptionId": "G9-FACTORTHM:d6-C"
      },
      {
        "text": "\\(3x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(3x − 1\\), but substituting the value that makes \\((3x − 1)\\) zero, \\(x = \\frac{1}{3}\\), gives \\(\\frac{62}{9}\\), which is not \\(0\\), so \\((3x − 1)\\) is not a factor.",
        "misconceptionId": "G9-FACTORTHM:d6-D"
      }
    ],
    "backward": "Finding the value that makes a bracket zero (earlier in this chapter).",
    "forward": "In a later chapter you use the factor theorem to solve cubic equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:d6-B",
        "description": "Chose \\(x − 1\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting the value that makes \\((x − 1)\\) zero gives \\(12\\), which is not \\(0\\), so \\((x − 1)\\) is not a factor.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d6-C",
        "description": "Chose \\(x + 1\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting the value that makes \\((x + 1)\\) zero gives \\(−14\\), which is not \\(0\\), so \\((x + 1)\\) is not a factor.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d6-D",
        "description": "Chose \\(3x − 1\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting the value that makes \\((3x − 1)\\) zero, \\(x = \\frac{1}{3}\\), gives \\(\\frac{62}{9}\\), which is not \\(0\\), so \\((3x − 1)\\) is not a factor.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "tier": "C",
    "question": "For \\(p(x) = 3x^{2} + x + 4\\), which statement is false?",
    "options": [
      {
        "text": "The degree of \\(p(x)\\) is \\(2\\)",
        "correct": false,
        "feedback": "Chose \"The degree of \\(p(x)\\) is \\(2\\)\", which is true: its degree is \\(2\\), the highest power of \\(x\\). The question asks for the false statement.",
        "misconceptionId": "G9-INDEX:d7-A"
      },
      {
        "text": "\\(p(0) = −4\\)",
        "correct": true,
        "feedback": "Correct. This statement is false. In fact \\(p(0)\\) is the constant term, \\(4\\), because every term with \\(x\\) becomes \\(0\\)."
      },
      {
        "text": "The leading coefficient of \\(p(x)\\) is \\(3\\)",
        "correct": false,
        "feedback": "Chose \"The leading coefficient of \\(p(x)\\) is \\(3\\)\", which is true: the leading coefficient is \\(3\\), the number multiplying \\(x^{2}\\). The question asks for the false statement.",
        "misconceptionId": "G9-DEGREE:d7-C"
      },
      {
        "text": "\\(p(1) = 8\\)",
        "correct": false,
        "feedback": "Chose \"\\(p(1) = 8\\)\", which is true: \\(p(1)\\) is the sum of the coefficients: \\(3 + 1 + 4 = 8\\). The question asks for the false statement.",
        "misconceptionId": "G9-DEGREE:d7-D"
      }
    ],
    "backward": "Testing statements one at a time, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch9) you read the zeroes of a polynomial from its graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d7-A",
        "description": "Chose The degree of \\(p(x)\\) is \\(2\\)",
        "rootCause": "Exponent Rule Confused — It is true: its degree is \\(2\\), the highest power of \\(x\\).",
        "remediation": "The question asks for the false statement."
      },
      {
        "misconceptionId": "G9-DEGREE:d7-C",
        "description": "Chose The leading coefficient of \\(p(x)\\) is \\(3\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is true: the leading coefficient is \\(3\\), the number multiplying \\(x^{2}\\).",
        "remediation": "The question asks for the false statement."
      },
      {
        "misconceptionId": "G9-DEGREE:d7-D",
        "description": "Chose \\(p(1) = 8\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is true: \\(p(1)\\) is the sum of the coefficients: \\(3 + 1 + 4 = 8\\).",
        "remediation": "The question asks for the false statement."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "tier": "C",
    "question": "Factorise \\(3x^{2} + 8x + 5\\) completely.",
    "options": [
      {
        "text": "\\((3x + 5)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\((3x + 5)(x − 1)\\), changing the sign of one number. Expanding gives \\(3x^{2} + 2x − 5\\), not the original.",
        "misconceptionId": "G9-SIGN:d8-A"
      },
      {
        "text": "\\((3x + 1)(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((3x + 1)(x + 5)\\), putting the numbers \\(5\\) and \\(1\\) in the wrong brackets. Expanding gives \\(3x^{2} + 16x + 5\\), not the original.",
        "misconceptionId": "G9-OTHER:d8-B"
      },
      {
        "text": "\\((3x + 5)(x + 1)\\)",
        "correct": true,
        "feedback": "Correct. Look for two numbers that multiply to \\(3 × 5 = 15\\) and add to \\(8\\): \\(3\\) and \\(5\\). Splitting the middle term and grouping gives \\(3x^{2} + 8x + 5 = (3x + 5)(x + 1)\\). Check by expanding."
      },
      {
        "text": "\\((3x − 5)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\((3x − 5)(x − 1)\\), the signs the wrong way round. Expanding gives \\(3x^{2} − 8x + 5\\), not the original.",
        "misconceptionId": "G9-ROUND:d8-D"
      }
    ],
    "backward": "Factor pairs of larger numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you solve quadratic equations by factorising them like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d8-A",
        "description": "Chose \\((3x + 5)(x − 1)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(3x^{2} + 2x − 5\\), not the original."
      },
      {
        "misconceptionId": "G9-OTHER:d8-B",
        "description": "Chose \\((3x + 1)(x + 5)\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Putting the numbers \\(5\\) and \\(1\\) in the wrong brackets.",
        "remediation": "Expanding gives \\(3x^{2} + 16x + 5\\), not the original."
      },
      {
        "misconceptionId": "G9-ROUND:d8-D",
        "description": "Chose \\((3x − 5)(x − 1)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(3x^{2} − 8x + 5\\), not the original."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "tier": "S",
    "question": "Expand and simplify \\((x − 6)(x − 1)\\).",
    "options": [
      {
        "text": "\\(x^{2} + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 6\\), by multiplying only the first terms and the last terms. The two cross products \\(−x\\) and \\(−6x\\) are missing.",
        "misconceptionId": "G9-PARTIAL:d9-A"
      },
      {
        "text": "\\(x^{2} − 7x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 7x − 6\\), by writing the last term as \\(−6\\). Multiplying the last terms gives \\(−6 × (−1) = 6\\).",
        "misconceptionId": "G9-OTHER:d9-B"
      },
      {
        "text": "\\(x^{2} − 7x + 6\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term in the first bracket by each term in the second: \\(x^{2} − x − 6x + 6\\). Collecting the \\(x\\) terms gives \\(x^{2} − 7x + 6\\)."
      },
      {
        "text": "\\(x^{2} − x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − x + 6\\), by including only one of the two cross products. Both must be added: \\(−x\\) and \\(−6x\\).",
        "misconceptionId": "G9-MIDDLE:d9-D"
      }
    ],
    "backward": "Multiplying two negative terms, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you expand brackets like these when you simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d9-A",
        "description": "Chose \\(x^{2} + 6\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplying only the first terms and the last terms.",
        "remediation": "The two cross products \\(−x\\) and \\(−6x\\) are missing."
      },
      {
        "misconceptionId": "G9-OTHER:d9-B",
        "description": "Chose \\(x^{2} − 7x − 6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Writing the last term as \\(−6\\).",
        "remediation": "Multiplying the last terms gives \\(−6 × (−1) = 6\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d9-D",
        "description": "Chose \\(x^{2} − x + 6\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Including only one of the two cross products.",
        "remediation": "Both must be added: \\(−x\\) and \\(−6x\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Identities",
    "tier": "C",
    "question": "\\(a − b = 1\\) and \\(ab = 12\\). Find \\(a^{2} + b^{2}\\).",
    "options": [
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. \\((a − b)^{2} = a^{2} − 2ab + b^{2}\\), so \\(a^{2} + b^{2} = (a − b)^{2} + 2ab = 1^{2} + 2 × 12 = 1 + 24 = 25\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), by squaring \\(a − b\\) and stopping. \\((a − b)^{2} = a^{2} − 2ab + b^{2}\\), so \\(2ab = 24\\) must be added.",
        "misconceptionId": "G9-PARTIAL:d10-B"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\), by adding \\(ab\\) once instead of \\(2ab\\). \\((a − b)^{2}\\) contains \\(−2ab\\).",
        "misconceptionId": "G9-WRONGOP:d10-C"
      },
      {
        "text": "\\(−23\\)",
        "correct": false,
        "feedback": "Chose \\(−23\\), by subtracting \\(2ab\\). \\((a − b)^{2} = a^{2} − 2ab + b^{2}\\), so \\(a^{2} + b^{2} = (a − b)^{2} + 2ab\\).",
        "misconceptionId": "G9-WRONGOP:d10-D"
      }
    ],
    "backward": "Squaring a difference (earlier in this chapter).",
    "forward": "In a later chapter you use these identities to simplify expressions before solving equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d10-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Squaring \\(a − b\\) and stopping.",
        "remediation": "\\((a − b)^{2} = a^{2} − 2ab + b^{2}\\), so \\(2ab = 24\\) must be added."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-C",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(ab\\) once instead of \\(2ab\\).",
        "remediation": "\\((a − b)^{2}\\) contains \\(−2ab\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-D",
        "description": "Chose \\(−23\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(2ab\\).",
        "remediation": "\\((a − b)^{2} = a^{2} − 2ab + b^{2}\\), so \\(a^{2} + b^{2} = (a − b)^{2} + 2ab\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "tier": "C",
    "question": "Factorise \\(4x^{2} − 36\\) completely.",
    "options": [
      {
        "text": "\\(4(x − 3)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(4(x − 3)^{2}\\), treating it as a perfect square. Expanding gives \\(4x^{2} − 24x + 36\\), which has a middle term the original does not have.",
        "misconceptionId": "G9-IDENTITY:d11-A"
      },
      {
        "text": "\\((4x − 3)(4x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((4x − 3)(4x + 3)\\), by dividing only the number \\(36\\) by \\(4\\) to get \\(9\\) and keeping \\(4x\\) in the brackets. Expanding gives \\(16x^{2} − 9\\), not the original. Take the common factor \\(4\\) out of both terms first.",
        "misconceptionId": "G9-INCOMPLETE:d11-B"
      },
      {
        "text": "\\(4(x^{2} − 9)\\)",
        "correct": false,
        "feedback": "Chose \\(4(x^{2} − 9)\\), taking out the \\(4\\) but stopping there. The bracket is a difference of two squares, so it factorises again.",
        "misconceptionId": "G9-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(4(x − 3)(x + 3)\\)",
        "correct": true,
        "feedback": "Correct. Take out the common factor \\(4\\) first: \\(4(x^{2} − 9)\\). Then \\(x^{2} − 9\\) is a difference of two squares, so it factorises as \\((x − 3)(x + 3)\\). The answer is \\(4(x − 3)(x + 3)\\)."
      }
    ],
    "backward": "Taking out a common factor first (earlier in this chapter).",
    "forward": "In a later chapter you factorise like this to cancel common factors in a fraction.",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:d11-A",
        "description": "Chose \\(4(x − 3)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating it as a perfect square.",
        "remediation": "Expanding gives \\(4x^{2} − 24x + 36\\), which has a middle term the original does not have."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d11-B",
        "description": "Chose \\((4x − 3)(4x + 3)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Dividing only the number \\(36\\) by \\(4\\) to get \\(9\\) and keeping \\(4x\\) in the brackets.",
        "remediation": "Expanding gives \\(16x^{2} − 9\\), not the original. Take the common factor \\(4\\) out of both terms first."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d11-C",
        "description": "Chose \\(4(x^{2} − 9)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Taking out the \\(4\\) but stopping there.",
        "remediation": "The bracket is a difference of two squares, so it factorises again."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "tier": "C",
    "question": "\\((x + 3)\\) is a factor of \\(x^{3} + x^{2} + kx + 12\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\), by leaving out the number term \\(12\\), so the equation became \\(−3k − 18 = 0\\). The whole polynomial must equal zero.",
        "misconceptionId": "G9-INCOMPLETE:d12-A"
      },
      {
        "text": "\\(−2\\)",
        "correct": true,
        "feedback": "Correct. Since \\((x + 3)\\) is a factor, \\(f(−3) = 0\\). Substituting \\(x = −3\\) gives \\(−3k − 6 = 0\\), so \\(k = −2\\)."
      },
      {
        "text": "\\(−16\\)",
        "correct": false,
        "feedback": "Chose \\(−16\\), by substituting \\(x = 3\\). The factor \\((x + 3)\\) is zero when \\(x = −3\\).",
        "misconceptionId": "G9-FACTORTHM:d12-C"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), by solving \\(−3k − 6 = 0\\) with a sign slip, so \\(k = 2\\). Move the number term to the other side and change its sign before dividing.",
        "misconceptionId": "G9-SIGN:d12-D"
      }
    ],
    "backward": "Substituting into a polynomial and solving for a letter (earlier in this chapter).",
    "forward": "In a later chapter (Ch6) you solve a pair of simultaneous equations to find two unknown coefficients.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d12-A",
        "description": "Chose \\(−6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Leaving out the number term \\(12\\), so the equation became \\(−3k − 18 = 0\\).",
        "remediation": "The whole polynomial must equal zero."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d12-C",
        "description": "Chose \\(−16\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = 3\\).",
        "remediation": "The factor \\((x + 3)\\) is zero when \\(x = −3\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d12-D",
        "description": "Chose \\(2\\)",
        "rootCause": "Sign Error (Negative Numbers) — Solving \\(−3k − 6 = 0\\) with a sign slip, so \\(k = 2\\).",
        "remediation": "Move the number term to the other side and change its sign before dividing."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "tier": "C",
    "question": "The polynomial \\(p(x) = x^{3} + kx^{2} + 2x + 2\\) satisfies \\(p(−2) = −22\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(−8\\), by moving \\(−10\\) across the equals sign without changing its sign, so \\(4k = −32\\) instead of \\(4k = −12\\).",
        "misconceptionId": "G9-SIGN:d13-A"
      },
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = −2\\) into \\(p(x)\\): \\(4k − 10 = −22\\). So \\(4k = −12\\) and \\(k = −3\\)."
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\), by stopping at \\(4k = −12\\) and not dividing by \\(4\\). Divide both sides by \\(4\\) to get \\(k\\).",
        "misconceptionId": "G9-INCOMPLETE:d13-C"
      },
      {
        "text": "\\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−9\\), by substituting \\(x = 2\\) instead of \\(x = −2\\). The condition \\(p(−2) = −22\\) says to use \\(x = −2\\).",
        "misconceptionId": "G9-FACTORTHM:d13-D"
      }
    ],
    "backward": "Solving a one-step equation after substituting, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch9) you substitute values into polynomials like this to plot their graphs.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d13-A",
        "description": "Chose \\(−8\\)",
        "rootCause": "Sign Error (Negative Numbers) — Moving \\(−10\\) across the equals sign without changing its sign, so \\(4k = −32\\) instead of \\(4k = −12\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d13-C",
        "description": "Chose \\(−12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopping at \\(4k = −12\\) and not dividing by \\(4\\).",
        "remediation": "Divide both sides by \\(4\\) to get \\(k\\)."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d13-D",
        "description": "Chose \\(−9\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = 2\\) instead of \\(x = −2\\).",
        "remediation": "The condition \\(p(−2) = −22\\) says to use \\(x = −2\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "tier": "C",
    "question": "A rectangle has area \\(x^{2} + 12x + 27\\) cm² and length \\((x + 9)\\) cm. Which expression gives its width in cm?",
    "options": [
      {
        "text": "\\(x + 3\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 12x + 27 = (x + 9)(x + 3)\\), because \\(9 × 3 = 27\\) and \\(9 + 3 = 12\\). The length is \\((x + 9)\\) cm, so the width is \\(x + 3\\) cm."
      },
      {
        "text": "\\(x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(x − 3\\), by getting the sign wrong. Check: \\((x + 9)(x − 3) = x^{2} + 6x − 27\\), not \\(x^{2} + 12x + 27\\).",
        "misconceptionId": "G9-SIGN:d14-B"
      },
      {
        "text": "\\(x + 12\\)",
        "correct": false,
        "feedback": "Chose \\(x + 12\\), by using the coefficient \\(12\\) of \\(x\\) as the second number. The number must multiply with \\(9\\) to make \\(27\\).",
        "misconceptionId": "G9-DEGREE:d14-C"
      },
      {
        "text": "\\(x + 27\\)",
        "correct": false,
        "feedback": "Chose \\(x + 27\\), by using the constant term \\(27\\) as the second number. It must multiply with \\(9\\) to make \\(27\\), so it is \\(3\\).",
        "misconceptionId": "G9-DEGREE:d14-D"
      }
    ],
    "backward": "Writing an area as a product of two lengths, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you use factorising to simplify fractions with quadratics in them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d14-B",
        "description": "Chose \\(x − 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "Check: \\((x + 9)(x − 3) = x^{2} + 6x − 27\\), not \\(x^{2} + 12x + 27\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:d14-C",
        "description": "Chose \\(x + 12\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Using the coefficient \\(12\\) of \\(x\\) as the second number.",
        "remediation": "The number must multiply with \\(9\\) to make \\(27\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:d14-D",
        "description": "Chose \\(x + 27\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Using the constant term \\(27\\) as the second number.",
        "remediation": "It must multiply with \\(9\\) to make \\(27\\), so it is \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "tier": "C",
    "question": "Expand and simplify \\((2x + 1)(x − 6)\\).",
    "options": [
      {
        "text": "\\(2x^{2} + 13x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{2} + 13x − 6\\), by ignoring the minus signs when adding the cross products. Keep the signs: \\(−12x\\) and \\(x\\).",
        "misconceptionId": "G9-MIDDLE:d15-A"
      },
      {
        "text": "\\(2x^{2} − 12x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{2} − 12x − 6\\), by including only one of the two cross products. Both must be added: \\(−12x\\) and \\(x\\).",
        "misconceptionId": "G9-MIDDLE:d15-B"
      },
      {
        "text": "\\(2x^{2} − 11x − 6\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term in the first bracket by each term in the second: \\(2x^{2} − 12x + x − 6\\). Collecting the \\(x\\) terms gives \\(2x^{2} − 11x − 6\\)."
      },
      {
        "text": "\\(3x^{2} − 11x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2} − 11x − 6\\), by adding \\(2\\) and \\(1\\) for the \\(x^{2}\\) term. Multiply them: \\(2 × 1 = 2\\).",
        "misconceptionId": "G9-WRONGOP:d15-D"
      }
    ],
    "backward": "Multiplying brackets with a number in front of \\(x\\), from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you expand brackets like these before you solve quadratic equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d15-A",
        "description": "Chose \\(2x^{2} + 13x − 6\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Ignoring the minus signs when adding the cross products.",
        "remediation": "Keep the signs: \\(−12x\\) and \\(x\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d15-B",
        "description": "Chose \\(2x^{2} − 12x − 6\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Including only one of the two cross products.",
        "remediation": "Both must be added: \\(−12x\\) and \\(x\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d15-D",
        "description": "Chose \\(3x^{2} − 11x − 6\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(2\\) and \\(1\\) for the \\(x^{2}\\) term.",
        "remediation": "Multiply them: \\(2 × 1 = 2\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Identities",
    "tier": "H",
    "question": "\\(a + b = 9\\) and \\(ab = 20\\). Find \\(a^{3} + b^{3}\\).",
    "options": [
      {
        "text": "\\(1269\\)",
        "correct": false,
        "feedback": "Chose \\(1269\\), by adding \\(3ab(a + b)\\) instead of subtracting it.",
        "misconceptionId": "G9-OPSWAP:d16-A"
      },
      {
        "text": "\\(729\\)",
        "correct": false,
        "feedback": "Chose \\(729\\), by cubing \\(a + b\\) and stopping. \\((a + b)^{3} = a^{3} + b^{3} + 3ab(a + b)\\), so \\(540\\) must be taken off.",
        "misconceptionId": "G9-INCOMPLETE:d16-B"
      },
      {
        "text": "\\(669\\)",
        "correct": false,
        "feedback": "Chose \\(669\\), by subtracting \\(3ab\\) instead of \\(3ab(a + b)\\). The term is \\(3ab × (a + b) = 540\\).",
        "misconceptionId": "G9-WRONGOP:d16-C"
      },
      {
        "text": "\\(189\\)",
        "correct": true,
        "feedback": "Correct. \\((a + b)^{3} = a^{3} + b^{3} + 3ab(a + b)\\), so \\(a^{3} + b^{3} = 9^{3} − 3 × 20 × 9 = 729 − 540 = 189\\)."
      }
    ],
    "backward": "The cube of a sum (earlier in this chapter).",
    "forward": "In a later chapter you use sums and products of roots to avoid solving a quadratic.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d16-A",
        "description": "Chose \\(1269\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(3ab(a + b)\\) instead of subtracting it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d16-B",
        "description": "Chose \\(729\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cubing \\(a + b\\) and stopping.",
        "remediation": "\\((a + b)^{3} = a^{3} + b^{3} + 3ab(a + b)\\), so \\(540\\) must be taken off."
      },
      {
        "misconceptionId": "G9-WRONGOP:d16-C",
        "description": "Chose \\(669\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(3ab\\) instead of \\(3ab(a + b)\\).",
        "remediation": "The term is \\(3ab × (a + b) = 540\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "tier": "H",
    "question": "Factorise completely \\(5x^{4} − 80\\).",
    "options": [
      {
        "text": "\\(5(x^{2} − 2)(x^{2} + 2)\\)",
        "correct": false,
        "feedback": "Chose \\(5(x^{2} − 2)(x^{2} + 2)\\), using \\(2\\) where the square root of \\(16\\) is needed, which is \\(4\\). Expanding gives \\(5x^{4} − 20\\), not the original.",
        "misconceptionId": "G9-OTHER:d17-A"
      },
      {
        "text": "\\(5(x^{2} + 4)(x − 2)(x + 2)\\)",
        "correct": true,
        "feedback": "Correct. Take out the common factor \\(5\\): \\(5(x^{4} − 16)\\). Then \\(x^{4} = (x^{2})^{2}\\) and \\(16 = 4^{2}\\), so \\(x^{4} − 16 = (x^{2} − 4)(x^{2} + 4)\\), and \\(x^{2} − 4 = (x − 2)(x + 2)\\). The answer is \\(5(x^{2} + 4)(x − 2)(x + 2)\\)."
      },
      {
        "text": "\\(5(x^{2} − 4)(x^{2} + 4)\\)",
        "correct": false,
        "feedback": "Chose \\(5(x^{2} − 4)(x^{2} + 4)\\), taking out the \\(5\\) and stopping after one difference of squares. \\(x^{2} − 4\\) is another difference of two squares, so it factorises again.",
        "misconceptionId": "G9-IDENTITY:d17-C"
      },
      {
        "text": "\\(5(x^{2} − 4)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(5(x^{2} − 4)^{2}\\), treating it as a perfect square. Expanding gives \\(5x^{4} − 40x^{2} + 80\\), not the original.",
        "misconceptionId": "G9-IDENTITY:d17-D"
      }
    ],
    "backward": "A common factor and writing \\(x^{4}\\) as a square (earlier in this chapter).",
    "forward": "In a later chapter you factorise like this to simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d17-A",
        "description": "Chose \\(5(x^{2} − 2)(x^{2} + 2)\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Using \\(2\\) where the square root of \\(16\\) is needed, which is \\(4\\).",
        "remediation": "Expanding gives \\(5x^{4} − 20\\), not the original."
      },
      {
        "misconceptionId": "G9-IDENTITY:d17-C",
        "description": "Chose \\(5(x^{2} − 4)(x^{2} + 4)\\)",
        "rootCause": "Algebraic Identity Misapplied — Taking out the \\(5\\) and stopping after one difference of squares.",
        "remediation": "\\(x^{2} − 4\\) is another difference of two squares, so it factorises again."
      },
      {
        "misconceptionId": "G9-IDENTITY:d17-D",
        "description": "Chose \\(5(x^{2} − 4)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating it as a perfect square.",
        "remediation": "Expanding gives \\(5x^{4} − 40x^{2} + 80\\), not the original."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "tier": "H",
    "question": "Show that \\((x − 2)\\) is a factor of \\(2x^{3} + 9x^{2} − 11x − 30\\), then factorise it completely. Which is the complete factorisation?",
    "options": [
      {
        "text": "\\((x − 2)(2x + 3)(x + 5)\\)",
        "correct": true,
        "feedback": "Correct. \\(f(2) = 0\\), so \\((x − 2)\\) is a factor. Dividing gives \\(2x^{2} + 13x + 15 = (2x + 3)(x + 5)\\). So \\(2x^{3} + 9x^{2} − 11x − 30 = (x − 2)(2x + 3)(x + 5)\\)."
      },
      {
        "text": "\\((x − 2)(2x − 3)(x − 5)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2)(2x − 3)(x − 5)\\), changing the signs of the last two factors. Expanding gives \\(2x^{3} − 17x^{2} + 41x − 30\\), not the original.",
        "misconceptionId": "G9-SIGN:d18-B"
      },
      {
        "text": "\\((x + 2)(2x + 3)(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 2)(2x + 3)(x + 5)\\), changing the sign of the first factor. Expanding gives \\(2x^{3} + 17x^{2} + 41x + 30\\), not the original.",
        "misconceptionId": "G9-SIGN:d18-C"
      },
      {
        "text": "\\((x − 2)(2x^{2} + 13x + 15)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2)(2x^{2} + 13x + 15)\\), stopping after one division. The quadratic factor can be factorised again.",
        "misconceptionId": "G9-INCOMPLETE:d18-D"
      }
    ],
    "backward": "Splitting the middle term of a quadratic with a number in front (earlier in this chapter).",
    "forward": "In a later chapter you find the roots of a cubic whose first term has a number in front.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d18-B",
        "description": "Chose \\((x − 2)(2x − 3)(x − 5)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the signs of the last two factors.",
        "remediation": "Expanding gives \\(2x^{3} − 17x^{2} + 41x − 30\\), not the original."
      },
      {
        "misconceptionId": "G9-SIGN:d18-C",
        "description": "Chose \\((x + 2)(2x + 3)(x + 5)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of the first factor.",
        "remediation": "Expanding gives \\(2x^{3} + 17x^{2} + 41x + 30\\), not the original."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d18-D",
        "description": "Chose \\((x − 2)(2x^{2} + 13x + 15)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopping after one division.",
        "remediation": "The quadratic factor can be factorised again."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "tier": "S",
    "question": "One zero of \\(x^{2} + 7x + 12\\) is \\(−4\\). What is the other zero?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), which is the other zero with its sign changed. The other factor is \\((x + 3)\\), which is \\(0\\) when \\(x = −3\\).",
        "misconceptionId": "G9-SIGN:d19-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), which is the coefficient of \\(x\\). The two zeroes add to \\(−7\\) and multiply to \\(12\\).",
        "misconceptionId": "G9-WRONGQ:d19-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\), by subtracting \\(−4\\) from the constant \\(12\\). The two zeroes multiply to \\(12\\), so divide instead.",
        "misconceptionId": "G9-WRONGOP:d19-C"
      },
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. The zeroes multiply to the constant term \\(12\\), so the other zero is \\(12\\) divided by \\(−4\\), which is \\(−3\\). Check: \\(x^{2} + 7x + 12 = (x + 4)(x + 3)\\)."
      }
    ],
    "backward": "Factorising quadratics and zeroes (earlier in this chapter).",
    "forward": "In a later chapter (Ch6) you solve quadratic equations and check that the roots multiply to the constant term.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d19-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Sign Error (Negative Numbers) — It is the other zero with its sign changed.",
        "remediation": "The other factor is \\((x + 3)\\), which is \\(0\\) when \\(x = −3\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d19-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Value Reported — It is the coefficient of \\(x\\).",
        "remediation": "The two zeroes add to \\(−7\\) and multiply to \\(12\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d19-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(−4\\) from the constant \\(12\\).",
        "remediation": "The two zeroes multiply to \\(12\\), so divide instead."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "tier": "C",
    "question": "Factorise \\(x^{2} + 2xy − 8y^{2}\\) completely.",
    "options": [
      {
        "text": "\\((x + 2y)(x + 4y)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 2y)(x + 4y)\\), changing the sign of one number. Expanding gives \\(x^{2} + 6xy + 8y^{2}\\), not the original.",
        "misconceptionId": "G9-SIGN:d20-A"
      },
      {
        "text": "\\((x − 4y)(x + 2y)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 4y)(x + 2y)\\), the signs the wrong way round. Expanding gives \\(x^{2} − 2xy − 8y^{2}\\), not the original.",
        "misconceptionId": "G9-ROUND:d20-B"
      },
      {
        "text": "\\((x − 8y)(x + y)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 8y)(x + y)\\), using \\(−8\\) and \\(1\\), which multiply to \\(−8\\) but add to \\(−7\\), not \\(2\\).",
        "misconceptionId": "G9-FACTORPAIR:d20-C"
      },
      {
        "text": "\\((x − 2y)(x + 4y)\\)",
        "correct": true,
        "feedback": "Correct. Find two numbers that multiply to \\(−8\\) and add to \\(2\\): \\(−2\\) and \\(4\\). So \\(x^{2} + 2xy − 8y^{2} = (x − 2y)(x + 4y)\\)."
      }
    ],
    "backward": "Expanding two brackets with two letters, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you use factorising like this to simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d20-A",
        "description": "Chose \\((x + 2y)(x + 4y)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(x^{2} + 6xy + 8y^{2}\\), not the original."
      },
      {
        "misconceptionId": "G9-ROUND:d20-B",
        "description": "Chose \\((x − 4y)(x + 2y)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(x^{2} − 2xy − 8y^{2}\\), not the original."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:d20-C",
        "description": "Chose \\((x − 8y)(x + y)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Using \\(−8\\) and \\(1\\), which multiply to \\(−8\\) but add to \\(−7\\), not \\(2\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "One zero of \\(x^{2} + 7x + 10\\) is \\(−5\\). What is the other zero?",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\), by subtracting \\(−5\\) from the constant \\(10\\). The two zeroes multiply to \\(10\\), so divide instead.",
        "misconceptionId": "G9-WRONGOP:r1-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), which is the coefficient of \\(x\\). The two zeroes add to \\(−7\\) and multiply to \\(10\\).",
        "misconceptionId": "G9-WRONGQ:r1-B"
      },
      {
        "text": "\\(−2\\)",
        "correct": true,
        "feedback": "Correct. The zeroes multiply to the constant term \\(10\\), so the other zero is \\(10\\) divided by \\(−5\\), which is \\(−2\\). Check: \\(x^{2} + 7x + 10 = (x + 5)(x + 2)\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), which is the other zero with its sign changed. The other factor is \\((x + 2)\\), which is \\(0\\) when \\(x = −2\\).",
        "misconceptionId": "G9-SIGN:r1-D"
      }
    ],
    "backward": "Factorising quadratics and zeroes (earlier in this chapter).",
    "forward": "In a later chapter (Ch6) you solve quadratic equations and check that the roots multiply to the constant term.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r1-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(−5\\) from the constant \\(10\\).",
        "remediation": "The two zeroes multiply to \\(10\\), so divide instead."
      },
      {
        "misconceptionId": "G9-WRONGQ:r1-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Value Reported — It is the coefficient of \\(x\\).",
        "remediation": "The two zeroes add to \\(−7\\) and multiply to \\(10\\)."
      },
      {
        "misconceptionId": "G9-SIGN:r1-D",
        "description": "Chose \\(2\\)",
        "rootCause": "Sign Error (Negative Numbers) — It is the other zero with its sign changed.",
        "remediation": "The other factor is \\((x + 2)\\), which is \\(0\\) when \\(x = −2\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Multiply out and simplify \\((2x − 3)(x + 1)\\).",
    "options": [
      {
        "text": "\\(2x^{2} − x − 3\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term in the first bracket by each term in the second: \\(2x^{2} + 2x − 3x − 3\\). Collecting the \\(x\\) terms gives \\(2x^{2} − x − 3\\)."
      },
      {
        "text": "\\(2x^{2} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{2} − 3\\), by multiplying only the first terms and the last terms. The two cross products \\(2x\\) and \\(−3x\\) are missing.",
        "misconceptionId": "G9-PARTIAL:r2-B"
      },
      {
        "text": "\\(2x^{2} − x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{2} − x + 3\\), by writing the last term as \\(3\\). Multiplying the last terms gives \\(−3 × 1 = −3\\).",
        "misconceptionId": "G9-OTHER:r2-C"
      },
      {
        "text": "\\(3x^{2} − x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2} − x − 3\\), by adding \\(2\\) and \\(1\\) for the \\(x^{2}\\) term. Multiply them: \\(2 × 1 = 2\\).",
        "misconceptionId": "G9-WRONGOP:r2-D"
      }
    ],
    "backward": "Multiplying brackets with a number in front of \\(x\\), from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you expand brackets like these when you simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r2-B",
        "description": "Chose \\(2x^{2} − 3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplying only the first terms and the last terms.",
        "remediation": "The two cross products \\(2x\\) and \\(−3x\\) are missing."
      },
      {
        "misconceptionId": "G9-OTHER:r2-C",
        "description": "Chose \\(2x^{2} − x + 3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Writing the last term as \\(3\\).",
        "remediation": "Multiplying the last terms gives \\(−3 × 1 = −3\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r2-D",
        "description": "Chose \\(3x^{2} − x − 3\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(2\\) and \\(1\\) for the \\(x^{2}\\) term.",
        "remediation": "Multiply them: \\(2 × 1 = 2\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(3x^{4} − 243\\).",
    "options": [
      {
        "text": "\\(3(x^{2} + 9)(x − 3)(x + 3)\\)",
        "correct": true,
        "feedback": "Correct. Take out the common factor \\(3\\): \\(3(x^{4} − 81)\\). Then \\(x^{4} = (x^{2})^{2}\\) and \\(81 = 9^{2}\\), so \\(x^{4} − 81 = (x^{2} − 9)(x^{2} + 9)\\), and \\(x^{2} − 9 = (x − 3)(x + 3)\\). The answer is \\(3(x^{2} + 9)(x − 3)(x + 3)\\)."
      },
      {
        "text": "\\(3(x − 3)^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3(x − 3)^{4}\\), treating it as a fourth power of one bracket. Expanding gives \\(3x^{4} − 36x^{3} + 162x^{2} − 324x + 243\\), which has extra terms.",
        "misconceptionId": "G9-INDEX:r3-B"
      },
      {
        "text": "\\(3(x^{2} − 9)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3(x^{2} − 9)^{2}\\), treating it as a perfect square. Expanding gives \\(3x^{4} − 54x^{2} + 243\\), not the original.",
        "misconceptionId": "G9-IDENTITY:r3-C"
      },
      {
        "text": "\\(3(x^{2} − 9)(x^{2} + 9)\\)",
        "correct": false,
        "feedback": "Chose \\(3(x^{2} − 9)(x^{2} + 9)\\), taking out the \\(3\\) and stopping after one difference of squares. \\(x^{2} − 9\\) is another difference of two squares, so it factorises again.",
        "misconceptionId": "G9-IDENTITY:r3-D"
      }
    ],
    "backward": "A common factor and writing \\(x^{4}\\) as a square (earlier in this chapter).",
    "forward": "In a later chapter you factorise like this to cancel common factors in a fraction.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r3-B",
        "description": "Chose \\(3(x − 3)^{4}\\)",
        "rootCause": "Exponent Rule Confused — Treating it as a fourth power of one bracket.",
        "remediation": "Expanding gives \\(3x^{4} − 36x^{3} + 162x^{2} − 324x + 243\\), which has extra terms."
      },
      {
        "misconceptionId": "G9-IDENTITY:r3-C",
        "description": "Chose \\(3(x^{2} − 9)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating it as a perfect square.",
        "remediation": "Expanding gives \\(3x^{4} − 54x^{2} + 243\\), not the original."
      },
      {
        "misconceptionId": "G9-IDENTITY:r3-D",
        "description": "Chose \\(3(x^{2} − 9)(x^{2} + 9)\\)",
        "rootCause": "Algebraic Identity Misapplied — Taking out the \\(3\\) and stopping after one difference of squares.",
        "remediation": "\\(x^{2} − 9\\) is another difference of two squares, so it factorises again."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Which expression below is a perfect square?",
    "options": [
      {
        "text": "\\(x^{2} + 16x + 16\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 16x + 16\\), but the middle term should be \\(8x\\). \\(16x\\) is twice as large.",
        "misconceptionId": "G9-MIDDLE:r4-A"
      },
      {
        "text": "\\(x^{2} + 8x − 16\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 8x − 16\\), but the last term \\(−16\\) is negative, and a square cannot be negative.",
        "misconceptionId": "G9-SIGN:r4-B"
      },
      {
        "text": "\\(x^{2} + 9x + 16\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 9x + 16\\), but the middle term should be twice the product of \\(x\\) and \\(4\\), which is \\(8x\\), not \\(9x\\).",
        "misconceptionId": "G9-MIDDLE:r4-C"
      },
      {
        "text": "\\(x^{2} + 8x + 16\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 8x + 16 = (x + 4)^{2}\\), because the end terms are squares and the middle term is twice the product of their roots."
      }
    ],
    "backward": "Checking a middle term against twice a product (earlier in this chapter).",
    "forward": "In a later chapter you complete the square, which builds a perfect square on purpose.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:r4-A",
        "description": "Chose \\(x^{2} + 16x + 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The middle term should be \\(8x\\).",
        "remediation": "\\(16x\\) is twice as large."
      },
      {
        "misconceptionId": "G9-SIGN:r4-B",
        "description": "Chose \\(x^{2} + 8x − 16\\)",
        "rootCause": "Sign Error (Negative Numbers) — The last term \\(−16\\) is negative, and a square cannot be negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-MIDDLE:r4-C",
        "description": "Chose \\(x^{2} + 9x + 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The middle term should be twice the product of \\(x\\) and \\(4\\), which is \\(8x\\), not \\(9x\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(x^{2} + 8xy + 15y^{2}\\).",
    "options": [
      {
        "text": "\\((x + 3y)(x + 5y)\\)",
        "correct": true,
        "feedback": "Correct. Find two numbers that multiply to \\(15\\) and add to \\(8\\): \\(3\\) and \\(5\\). So \\(x^{2} + 8xy + 15y^{2} = (x + 3y)(x + 5y)\\)."
      },
      {
        "text": "\\((x − 5y)(x − 3y)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 5y)(x − 3y)\\), the signs the wrong way round. Expanding gives \\(x^{2} − 8xy + 15y^{2}\\), not the original.",
        "misconceptionId": "G9-ROUND:r5-B"
      },
      {
        "text": "\\((x − 15y)(x − y)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 15y)(x − y)\\), using \\(−15\\) and \\(−1\\), which multiply to \\(15\\) but add to \\(−16\\), not \\(8\\).",
        "misconceptionId": "G9-FACTORPAIR:r5-C"
      },
      {
        "text": "\\((x − 3y)(x + 5y)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 3y)(x + 5y)\\), changing the sign of one number. Expanding gives \\(x^{2} + 2xy − 15y^{2}\\), not the original.",
        "misconceptionId": "G9-SIGN:r5-D"
      }
    ],
    "backward": "Expanding two brackets with two letters, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you use factorising like this to simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r5-B",
        "description": "Chose \\((x − 5y)(x − 3y)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(x^{2} − 8xy + 15y^{2}\\), not the original."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:r5-C",
        "description": "Chose \\((x − 15y)(x − y)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Using \\(−15\\) and \\(−1\\), which multiply to \\(15\\) but add to \\(−16\\), not \\(8\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-SIGN:r5-D",
        "description": "Chose \\((x − 3y)(x + 5y)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(x^{2} + 2xy − 15y^{2}\\), not the original."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Three of these quadratics factorise with whole numbers. Which one does not?",
    "options": [
      {
        "text": "\\(x^{2} − 2x − 9\\)",
        "correct": true,
        "feedback": "Correct. For \\(x^{2} − 2x − 9\\) you need two whole numbers that multiply to \\(−9\\) and add to \\(−2\\), and there are none, so it does not factorise with whole numbers."
      },
      {
        "text": "\\(x^{2} + 2x − 8\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 2x − 8\\), but it does factorise: \\(x^{2} + 2x − 8 = (x − 2)(x + 4)\\).",
        "misconceptionId": "G9-FACTORISE:r6-B"
      },
      {
        "text": "\\(x^{2} + 2x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 2x − 3\\), but it does factorise: \\(x^{2} + 2x − 3 = (x − 1)(x + 3)\\).",
        "misconceptionId": "G9-FACTORISE:r6-C"
      },
      {
        "text": "\\(x^{2} − 9x + 20\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 9x + 20\\), but it does factorise: \\(x^{2} − 9x + 20 = (x − 5)(x − 4)\\).",
        "misconceptionId": "G9-FACTORISE:r6-D"
      }
    ],
    "backward": "Factor pairs of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Ch6) you solve quadratics like this with the quadratic formula.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:r6-B",
        "description": "Chose \\(x^{2} + 2x − 8\\)",
        "rootCause": "Factorisation Not Finished — It does factorise: \\(x^{2} + 2x − 8 = (x − 2)(x + 4)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G9-FACTORISE:r6-C",
        "description": "Chose \\(x^{2} + 2x − 3\\)",
        "rootCause": "Factorisation Not Finished — It does factorise: \\(x^{2} + 2x − 3 = (x − 1)(x + 3)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G9-FACTORISE:r6-D",
        "description": "Chose \\(x^{2} − 9x + 20\\)",
        "rootCause": "Factorisation Not Finished — It does factorise: \\(x^{2} − 9x + 20 = (x − 5)(x − 4)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "\\(a + b = 6\\) and \\(ab = 5\\). Find \\(a^{3} + b^{3}\\).",
    "options": [
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\), by cubing \\(a + b\\) and stopping. \\((a + b)^{3} = a^{3} + b^{3} + 3ab(a + b)\\), so \\(90\\) must be taken off.",
        "misconceptionId": "G9-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(306\\)",
        "correct": false,
        "feedback": "Chose \\(306\\), by adding \\(3ab(a + b)\\) instead of subtracting it.",
        "misconceptionId": "G9-OPSWAP:r7-B"
      },
      {
        "text": "\\(126\\)",
        "correct": true,
        "feedback": "Correct. \\((a + b)^{3} = a^{3} + b^{3} + 3ab(a + b)\\), so \\(a^{3} + b^{3} = 6^{3} − 3 × 5 × 6 = 216 − 90 = 126\\)."
      },
      {
        "text": "\\(201\\)",
        "correct": false,
        "feedback": "Chose \\(201\\), by subtracting \\(3ab\\) instead of \\(3ab(a + b)\\). The term is \\(3ab × (a + b) = 90\\).",
        "misconceptionId": "G9-WRONGOP:r7-D"
      }
    ],
    "backward": "The cube of a sum (earlier in this chapter).",
    "forward": "In a later chapter you use sums and products of roots to avoid solving a quadratic.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r7-A",
        "description": "Chose \\(216\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cubing \\(a + b\\) and stopping.",
        "remediation": "\\((a + b)^{3} = a^{3} + b^{3} + 3ab(a + b)\\), so \\(90\\) must be taken off."
      },
      {
        "misconceptionId": "G9-OPSWAP:r7-B",
        "description": "Chose \\(306\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(3ab(a + b)\\) instead of subtracting it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:r7-D",
        "description": "Chose \\(201\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(3ab\\) instead of \\(3ab(a + b)\\).",
        "remediation": "The term is \\(3ab × (a + b) = 90\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "\\(a − b = 1\\) and \\(ab = 30\\). Find \\(a^{2} + b^{2}\\).",
    "options": [
      {
        "text": "\\(121\\)",
        "correct": false,
        "feedback": "Chose \\(121\\), by adding \\(4ab\\). That is the formula for \\((a + b)^{2}\\), not \\(a^{2} + b^{2}\\).",
        "misconceptionId": "G9-WRONGOP:r8-A"
      },
      {
        "text": "\\(61\\)",
        "correct": true,
        "feedback": "Correct. \\((a − b)^{2} = a^{2} − 2ab + b^{2}\\), so \\(a^{2} + b^{2} = (a − b)^{2} + 2ab = 1^{2} + 2 × 30 = 1 + 60 = 61\\)."
      },
      {
        "text": "\\(−59\\)",
        "correct": false,
        "feedback": "Chose \\(−59\\), by subtracting \\(2ab\\). \\((a − b)^{2} = a^{2} − 2ab + b^{2}\\), so \\(a^{2} + b^{2} = (a − b)^{2} + 2ab\\).",
        "misconceptionId": "G9-WRONGOP:r8-C"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), by squaring \\(a − b\\) and stopping. \\((a − b)^{2} = a^{2} − 2ab + b^{2}\\), so \\(2ab = 60\\) must be added.",
        "misconceptionId": "G9-PARTIAL:r8-D"
      }
    ],
    "backward": "Squaring a difference (earlier in this chapter).",
    "forward": "In a later chapter you use the square identities when you complete the square.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r8-A",
        "description": "Chose \\(121\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(4ab\\).",
        "remediation": "That is the formula for \\((a + b)^{2}\\), not \\(a^{2} + b^{2}\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r8-C",
        "description": "Chose \\(−59\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(2ab\\).",
        "remediation": "\\((a − b)^{2} = a^{2} − 2ab + b^{2}\\), so \\(a^{2} + b^{2} = (a − b)^{2} + 2ab\\)."
      },
      {
        "misconceptionId": "G9-PARTIAL:r8-D",
        "description": "Chose \\(1\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Squaring \\(a − b\\) and stopping.",
        "remediation": "\\((a − b)^{2} = a^{2} − 2ab + b^{2}\\), so \\(2ab = 60\\) must be added."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "\\((x + 2)\\) is a factor of \\(x^{3} + x^{2} + kx − 2\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\), by substituting \\(x = 2\\). The factor \\((x + 2)\\) is zero when \\(x = −2\\).",
        "misconceptionId": "G9-FACTORTHM:r9-A"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\), by leaving out the number term \\(−2\\), so the equation became \\(−2k − 4 = 0\\). The whole polynomial must equal zero.",
        "misconceptionId": "G9-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), by solving \\(−2k − 6 = 0\\) with a sign slip, so \\(k = 3\\). Move the number term to the other side and change its sign before dividing.",
        "misconceptionId": "G9-SIGN:r9-C"
      },
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. Since \\((x + 2)\\) is a factor, \\(f(−2) = 0\\). Substituting \\(x = −2\\) gives \\(−2k − 6 = 0\\), so \\(k = −3\\)."
      }
    ],
    "backward": "Substituting into a polynomial and solving for a letter (earlier in this chapter).",
    "forward": "In a later chapter (Ch6) you solve a pair of simultaneous equations to find two unknown coefficients.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:r9-A",
        "description": "Chose \\(−5\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = 2\\).",
        "remediation": "The factor \\((x + 2)\\) is zero when \\(x = −2\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r9-B",
        "description": "Chose \\(−2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Leaving out the number term \\(−2\\), so the equation became \\(−2k − 4 = 0\\).",
        "remediation": "The whole polynomial must equal zero."
      },
      {
        "misconceptionId": "G9-SIGN:r9-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Solving \\(−2k − 6 = 0\\) with a sign slip, so \\(k = 3\\).",
        "remediation": "Move the number term to the other side and change its sign before dividing."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Show that \\((x − 1)\\) is a factor of \\(2x^{3} − 7x^{2} + 2x + 3\\), then factorise it completely. Which is the complete factorisation?",
    "options": [
      {
        "text": "\\((x + 1)(2x + 1)(x − 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 1)(2x + 1)(x − 3)\\), changing the sign of the first factor. Expanding gives \\(2x^{3} − 3x^{2} − 8x − 3\\), not the original.",
        "misconceptionId": "G9-SIGN:r10-A"
      },
      {
        "text": "\\((x − 1)(2x^{2} − 5x − 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 1)(2x^{2} − 5x − 3)\\), stopping after one division. The quadratic factor can be factorised again.",
        "misconceptionId": "G9-INCOMPLETE:r10-B"
      },
      {
        "text": "\\((x − 1)(2x + 1)(x − 3)\\)",
        "correct": true,
        "feedback": "Correct. \\(f(1) = 0\\), so \\((x − 1)\\) is a factor. Dividing gives \\(2x^{2} − 5x − 3 = (2x + 1)(x − 3)\\). So \\(2x^{3} − 7x^{2} + 2x + 3 = (x − 1)(2x + 1)(x − 3)\\)."
      },
      {
        "text": "\\((x − 1)(2x − 3)(x + 1)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 1)(2x − 3)(x + 1)\\), putting the numbers \\(1\\) and \\(−3\\) in the wrong brackets. Expanding gives \\(2x^{3} − 3x^{2} − 2x + 3\\), not the original.",
        "misconceptionId": "G9-OTHER:r10-D"
      }
    ],
    "backward": "Splitting the middle term of a quadratic with a number in front (earlier in this chapter).",
    "forward": "In a later chapter you find the roots of a cubic whose first term has a number in front.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r10-A",
        "description": "Chose \\((x + 1)(2x + 1)(x − 3)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of the first factor.",
        "remediation": "Expanding gives \\(2x^{3} − 3x^{2} − 8x − 3\\), not the original."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r10-B",
        "description": "Chose \\((x − 1)(2x^{2} − 5x − 3)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopping after one division.",
        "remediation": "The quadratic factor can be factorised again."
      },
      {
        "misconceptionId": "G9-OTHER:r10-D",
        "description": "Chose \\((x − 1)(2x − 3)(x + 1)\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Putting the numbers \\(1\\) and \\(−3\\) in the wrong brackets.",
        "remediation": "Expanding gives \\(2x^{3} − 3x^{2} − 2x + 3\\), not the original."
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
  title: "Polynomials, Identities and Factorising — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every polynomials, identities and factorising cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic is timed: you have 25 minutes for its 20 questions, about 75 seconds each, so strategy matters. The re-check questions after it are not timed. Move quickly on the one-step questions. Slow down on traps, which look easy but hide a common pitfall: an expression that is not a polynomial, a quadratic that is not a perfect square, a minus sign in front of a bracket, a quadratic that does not factorise, cubes that add to 0 just because the numbers do. If a challenge question is eating your time, mark it, move on, and come back. A wrong answer here shows which pitfalls still catch you, so it is useful information.</p><p>You will meet all six topics, mixed together. The clock starts when you continue.</p>",
  timedSeconds: 1500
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
