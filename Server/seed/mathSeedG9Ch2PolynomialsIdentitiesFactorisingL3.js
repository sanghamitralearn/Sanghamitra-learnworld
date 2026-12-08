// Polynomials, Identities and Factorising — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-polynomials-identities-factorising-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch2PolynomialsIdentitiesFactorisingL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-2-polynomials-identities-factorising";
const CHAPTER_NAME = "Polynomials, Identities and Factorising";
const LEVEL = 3;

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
    "question": "What is the degree of the term \\(7x^{3}y^{2}\\)?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), which is the power of \\(x\\) only. Both letters count: \\(3 + 2 = 5\\).",
        "misconceptionId": "G9-WRONGQ:w1-A"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), which is the number of terms. The degree is found from the powers.",
        "misconceptionId": "G9-WRONGQ:w1-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), multiplying the powers \\(3 × 2\\). The powers in a term are added, not multiplied: \\(3 + 2 = 5\\).",
        "misconceptionId": "G9-INDEX:w1-C"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. In a term with two letters, add the powers. The only term is \\(7x^{3}y^{2}\\), with \\(3 + 2 = 5\\), so the degree is \\(5\\)."
      }
    ],
    "retryHint": "Add the power of \\(x\\) to the power of \\(y\\) in each term. If there is more than one term, the degree is the largest of these totals.",
    "backward": "Adding powers when you multiply, from the laws of indices (Ch1).",
    "forward": "Later in this chapter you add powers in the same way when you expand products with two letters.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w1-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Wrong Value Reported — It is the power of \\(x\\) only.",
        "remediation": "Both letters count: \\(3 + 2 = 5\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:w1-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Wrong Value Reported — It is the number of terms.",
        "remediation": "The degree is found from the powers."
      },
      {
        "misconceptionId": "G9-INDEX:w1-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Exponent Rule Confused — Multiplying the powers \\(3 × 2\\).",
        "remediation": "The powers in a term are added, not multiplied: \\(3 + 2 = 5\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(x^{2} + x − 30\\) completely.",
    "options": [
      {
        "text": "\\((x − 4)(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 4)(x + 5)\\), using \\(−4\\) and \\(5\\), which add to \\(1\\) but multiply to \\(−20\\), not \\(−30\\).",
        "misconceptionId": "G9-FACTORPAIR:w2-A"
      },
      {
        "text": "\\((x − 5)(x + 6)\\)",
        "correct": true,
        "feedback": "Correct. Find two numbers that multiply to \\(−30\\) and add to \\(1\\): \\(−5\\) and \\(6\\). So \\(x^{2} + x − 30 = (x − 5)(x + 6)\\)."
      },
      {
        "text": "\\((x − 6)(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 6)(x + 5)\\), the signs the wrong way round. Expanding gives \\(x^{2} − x − 30\\), not the original.",
        "misconceptionId": "G9-ROUND:w2-C"
      },
      {
        "text": "\\((x + 5)(x + 6)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 5)(x + 6)\\), changing the sign of one number. Expanding gives \\(x^{2} + 11x + 30\\), not the original.",
        "misconceptionId": "G9-SIGN:w2-D"
      }
    ],
    "retryHint": "The last term is negative, so the two numbers have different signs. The one with the larger size takes the sign of the middle term; test factor pairs of the last term.",
    "backward": "Adding numbers with different signs, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise mixed-sign quadratics that have a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORPAIR:w2-A",
        "description": "Chose \\((x − 4)(x + 5)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Using \\(−4\\) and \\(5\\), which add to \\(1\\) but multiply to \\(−20\\), not \\(−30\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-ROUND:w2-C",
        "description": "Chose \\((x − 6)(x + 5)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(x^{2} − x − 30\\), not the original."
      },
      {
        "misconceptionId": "G9-SIGN:w2-D",
        "description": "Chose \\((x + 5)(x + 6)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(x^{2} + 11x + 30\\), not the original."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Simplify \\((3x^{2} + 4x − 4) + (−2x^{2} − 3x + 5) − (−2x^{2} + x − 1)\\).",
    "options": [
      {
        "text": "\\(3x^{2} + 2x\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2} + 2x\\), by changing the sign of the first term of the third bracket only. All three terms change.",
        "misconceptionId": "G9-SIGN:w3-A"
      },
      {
        "text": "\\(3x^{2} + 2\\)",
        "correct": true,
        "feedback": "Correct. Remove the brackets, changing every sign in the third one, then collect like terms. The \\(x^{2}\\) terms give \\(3 + (−2) − (−2) = 3\\), the \\(x\\) terms give \\(0\\) and the constants give \\(2\\)."
      },
      {
        "text": "\\(3x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2}\\), by changing the signs of the first two terms of the third bracket but not its constant. All three terms change.",
        "misconceptionId": "G9-SIGN:w3-C"
      },
      {
        "text": "\\(−x^{2} + 2x\\)",
        "correct": false,
        "feedback": "Chose \\(−x^{2} + 2x\\), by leaving the sign of the third bracket unchanged. The minus in front of it changes every term inside.",
        "misconceptionId": "G9-SIGN:w3-D"
      }
    ],
    "retryHint": "Deal with the bracket that follows a minus first by changing every sign inside it. Then collect like terms power by power.",
    "backward": "Collecting like terms across three brackets, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you collect like terms in the same way when you add algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w3-A",
        "description": "Chose \\(3x^{2} + 2x\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of the first term of the third bracket only.",
        "remediation": "All three terms change."
      },
      {
        "misconceptionId": "G9-SIGN:w3-C",
        "description": "Chose \\(3x^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the signs of the first two terms of the third bracket but not its constant.",
        "remediation": "All three terms change."
      },
      {
        "misconceptionId": "G9-SIGN:w3-D",
        "description": "Chose \\(−x^{2} + 2x\\)",
        "rootCause": "Sign Error (Negative Numbers) — Leaving the sign of the third bracket unchanged.",
        "remediation": "The minus in front of it changes every term inside."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand and simplify \\((3x + 4)^{2}\\).",
    "options": [
      {
        "text": "\\(9x^{2} + 24x + 16\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a + b)^{2} = a^{2} + 2ab + b^{2}\\) with \\(a = 3x\\) and \\(b = 4\\) gives \\(9x^{2} + 24x + 16\\)."
      },
      {
        "text": "\\(3x^{2} + 24x + 16\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2} + 24x + 16\\), not squaring the \\(3\\) in the first term. \\((3x)^{2} = 9x^{2}\\).",
        "misconceptionId": "G9-OTHER:w4-B"
      },
      {
        "text": "\\(9x^{2} + 12x + 16\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} + 12x + 16\\), using \\(12x\\) for the middle term. The middle term is twice the product, \\(24x\\).",
        "misconceptionId": "G9-MIDDLE:w4-C"
      },
      {
        "text": "\\(9x^{2} − 24x + 16\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} − 24x + 16\\), getting the sign of the middle term wrong. It has the same sign as the term \\(4\\) in the bracket.",
        "misconceptionId": "G9-MIDDLE:w4-D"
      }
    ],
    "retryHint": "The first term of the answer is the square of the first term in the bracket. The middle term is twice the product of the two terms.",
    "backward": "Squaring a product such as \\(3x\\), from the laws of indices (Ch1).",
    "forward": "Later in this chapter you factorise perfect squares that have a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w4-B",
        "description": "Chose \\(3x^{2} + 24x + 16\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Not squaring the \\(3\\) in the first term.",
        "remediation": "\\((3x)^{2} = 9x^{2}\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:w4-C",
        "description": "Chose \\(9x^{2} + 12x + 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using \\(12x\\) for the middle term.",
        "remediation": "The middle term is twice the product, \\(24x\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:w4-D",
        "description": "Chose \\(9x^{2} − 24x + 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Getting the sign of the middle term wrong.",
        "remediation": "It has the same sign as the term \\(4\\) in the bracket."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(6x^{3} + 24x^{2} − 6x\\).",
    "options": [
      {
        "text": "\\(6(x^{3} + 4x^{2} − x)\\)",
        "correct": false,
        "feedback": "Chose \\(6(x^{3} + 4x^{2} − x)\\), taking out only the number \\(6\\). The bracket still has the common factor \\(x\\), so it is not fully factorised.",
        "misconceptionId": "G9-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(6x(x^{2} + 4x − 6)\\)",
        "correct": false,
        "feedback": "Chose \\(6x(x^{2} + 4x − 6)\\), dividing the last term by \\(x\\) but not by \\(6\\). Every term must be divided by the whole common factor \\(6x\\).",
        "misconceptionId": "G9-WRONGOP:w5-B"
      },
      {
        "text": "\\(6x(x^{2} + 4x − 1)\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor is \\(6x\\). Dividing each term by \\(6x\\) leaves \\(x^{2} + 4x − 1\\), so \\(6x^{3} + 24x^{2} − 6x = 6x(x^{2} + 4x − 1)\\)."
      },
      {
        "text": "\\(x(6x^{2} + 24x − 6)\\)",
        "correct": false,
        "feedback": "Chose \\(x(6x^{2} + 24x − 6)\\), taking out only \\(x\\). The bracket still has the common factor \\(6\\), so it is not fully factorised.",
        "misconceptionId": "G9-INCOMPLETE:w5-D"
      }
    ],
    "retryHint": "The common factor must divide all three terms, so use the smallest power of \\(x\\) that appears in every term. The bracket should still have three terms.",
    "backward": "Common factors of three terms, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you take out a common factor before you cancel an algebraic fraction.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w5-A",
        "description": "Chose \\(6(x^{3} + 4x^{2} − x)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Taking out only the number \\(6\\).",
        "remediation": "The bracket still has the common factor \\(x\\), so it is not fully factorised."
      },
      {
        "misconceptionId": "G9-WRONGOP:w5-B",
        "description": "Chose \\(6x(x^{2} + 4x − 6)\\)",
        "rootCause": "Wrong Operation Substituted — Dividing the last term by \\(x\\) but not by \\(6\\).",
        "remediation": "Every term must be divided by the whole common factor \\(6x\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w5-D",
        "description": "Chose \\(x(6x^{2} + 24x − 6)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Taking out only \\(x\\).",
        "remediation": "The bracket still has the common factor \\(6\\), so it is not fully factorised."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Find the remainder when \\(f(x) = x^{4} + 7x^{3} + 8x^{2} − 3x − 6\\) is divided by \\((x + 2)\\).",
    "options": [
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\), by giving the constant term, which is the value at \\(x = 0\\). Substitute the number that makes the divisor zero.",
        "misconceptionId": "G9-DEGREE:w6-A"
      },
      {
        "text": "\\(−8\\)",
        "correct": true,
        "feedback": "Correct. The divisor \\((x + 2)\\) is zero when \\(x = −2\\). By the remainder theorem the remainder is \\(f(−2) = −8\\)."
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\), by substituting into the quotient instead. The remainder is the value of the original polynomial at \\(x = −2\\).",
        "misconceptionId": "G9-WRONGOP:w6-C"
      },
      {
        "text": "\\(92\\)",
        "correct": false,
        "feedback": "Chose \\(92\\), by substituting \\(x = 2\\) instead of \\(x = −2\\). The divisor is \\((x + 2)\\), which is zero when \\(x = −2\\).",
        "misconceptionId": "G9-FACTORTHM:w6-D"
      }
    ],
    "retryHint": "Find the value of \\(x\\) that makes the divisor zero, then substitute it into the polynomial.",
    "backward": "Substituting into expressions, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use a zero remainder to prove that a bracket is a factor.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:w6-A",
        "description": "Chose \\(−6\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Giving the constant term, which is the value at \\(x = 0\\).",
        "remediation": "Substitute the number that makes the divisor zero."
      },
      {
        "misconceptionId": "G9-WRONGOP:w6-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Wrong Operation Substituted — Substituting into the quotient instead.",
        "remediation": "The remainder is the value of the original polynomial at \\(x = −2\\)."
      },
      {
        "misconceptionId": "G9-FACTORTHM:w6-D",
        "description": "Chose \\(92\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = 2\\) instead of \\(x = −2\\).",
        "remediation": "The divisor is \\((x + 2)\\), which is zero when \\(x = −2\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "What is the coefficient of \\(x^{3}\\) in \\(4x^{4} − x^{3} + 6\\)?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), which is the power of \\(x\\). The coefficient is the number multiplying \\(x^{3}\\), here \\(−1\\).",
        "misconceptionId": "G9-WRONGQ:w7-A"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), taking the opposite sign. The term is \\(−x^{3}\\), so the coefficient is \\(−1\\).",
        "misconceptionId": "G9-SIGN:w7-B"
      },
      {
        "text": "\\(−1\\)",
        "correct": true,
        "feedback": "Correct. The term in \\(x^{3}\\) is \\(−x^{3}\\). A term with no number written has coefficient \\(1\\), and the sign is part of it, so the coefficient is \\(−1\\)."
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\), thinking no number is written, so there is none. A term such as \\(−x^{3}\\) has an unwritten coefficient of \\(−1\\).",
        "misconceptionId": "G9-DEGREE:w7-D"
      }
    ],
    "retryHint": "When no number is written in front of a power, the coefficient is \\(1\\) or minus \\(1\\). Look at the sign in front of the term.",
    "backward": "Terms with no number written in front, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you meet unwritten coefficients again when you collect like terms after an expansion.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w7-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Wrong Value Reported — It is the power of \\(x\\).",
        "remediation": "The coefficient is the number multiplying \\(x^{3}\\), here \\(−1\\)."
      },
      {
        "misconceptionId": "G9-SIGN:w7-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Taking the opposite sign.",
        "remediation": "The term is \\(−x^{3}\\), so the coefficient is \\(−1\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:w7-D",
        "description": "Chose \\(0\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Thinking no number is written, so there is none.",
        "remediation": "A term such as \\(−x^{3}\\) has an unwritten coefficient of \\(−1\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(2x^{2} + 11x + 12\\) completely.",
    "options": [
      {
        "text": "\\((2x + 3)(x + 4)\\)",
        "correct": true,
        "feedback": "Correct. Look for two numbers that multiply to \\(2 × 12 = 24\\) and add to \\(11\\): \\(8\\) and \\(3\\). Splitting the middle term and grouping gives \\(2x^{2} + 11x + 12 = (2x + 3)(x + 4)\\). Check by expanding."
      },
      {
        "text": "\\((2x + 4)(x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((2x + 4)(x + 3)\\), putting the numbers \\(3\\) and \\(4\\) in the wrong brackets. Expanding gives \\(2x^{2} + 10x + 12\\), not the original.",
        "misconceptionId": "G9-OTHER:w8-B"
      },
      {
        "text": "\\((2x − 3)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((2x − 3)(x − 4)\\), the signs the wrong way round. Expanding gives \\(2x^{2} − 11x + 12\\), not the original.",
        "misconceptionId": "G9-ROUND:w8-C"
      },
      {
        "text": "\\((2x + 3)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((2x + 3)(x − 4)\\), changing the sign of one number. Expanding gives \\(2x^{2} − 5x − 12\\), not the original.",
        "misconceptionId": "G9-SIGN:w8-D"
      }
    ],
    "retryHint": "Multiply the number in front of \\(x^{2}\\) by the last term. Find two numbers with that product that add to the middle number, split the middle term, then group.",
    "backward": "Factor pairs of larger numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you solve quadratic equations by factorising them like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w8-B",
        "description": "Chose \\((2x + 4)(x + 3)\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Putting the numbers \\(3\\) and \\(4\\) in the wrong brackets.",
        "remediation": "Expanding gives \\(2x^{2} + 10x + 12\\), not the original."
      },
      {
        "misconceptionId": "G9-ROUND:w8-C",
        "description": "Chose \\((2x − 3)(x − 4)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(2x^{2} − 11x + 12\\), not the original."
      },
      {
        "misconceptionId": "G9-SIGN:w8-D",
        "description": "Chose \\((2x + 3)(x − 4)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(2x^{2} − 5x − 12\\), not the original."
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
    "question": "The polynomial \\(p(x) = x^{2} + kx + 4\\) satisfies \\(p(−2) = 18\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), by using \\(p(−2) = 0\\) instead of \\(p(−2) = 18\\). The right-hand side is \\(18\\).",
        "misconceptionId": "G9-WRONGOP:d1-A"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\), by substituting \\(x = 2\\) instead of \\(x = −2\\). The condition \\(p(−2) = 18\\) says to use \\(x = −2\\).",
        "misconceptionId": "G9-FACTORTHM:d1-B"
      },
      {
        "text": "\\(−5\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = −2\\) into \\(p(x)\\): \\(−2k + 8 = 18\\). So \\(−2k = 10\\) and \\(k = −5\\)."
      },
      {
        "text": "\\(−13\\)",
        "correct": false,
        "feedback": "Chose \\(−13\\), by moving \\(8\\) across the equals sign without changing its sign, so \\(−2k = 26\\) instead of \\(−2k = 10\\).",
        "misconceptionId": "G9-SIGN:d1-D"
      }
    ],
    "backward": "Solving a one-step equation after substituting, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter you solve equations for unknown constants in exactly this way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d1-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Using \\(p(−2) = 0\\) instead of \\(p(−2) = 18\\).",
        "remediation": "The right-hand side is \\(18\\)."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d1-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = 2\\) instead of \\(x = −2\\).",
        "remediation": "The condition \\(p(−2) = 18\\) says to use \\(x = −2\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d1-D",
        "description": "Chose \\(−13\\)",
        "rootCause": "Sign Error (Negative Numbers) — Moving \\(8\\) across the equals sign without changing its sign, so \\(−2k = 26\\) instead of \\(−2k = 10\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(6x^{2} − 19x − 7\\) completely.",
    "options": [
      {
        "text": "\\((3x + 1)(2x − 7)\\)",
        "correct": true,
        "feedback": "Correct. Look for two numbers that multiply to \\(6 × (−7) = −42\\) and add to \\(−19\\): \\(−21\\) and \\(2\\). Splitting the middle term and grouping gives \\(6x^{2} − 19x − 7 = (3x + 1)(2x − 7)\\). Check by expanding."
      },
      {
        "text": "\\((3x − 1)(2x + 7)\\)",
        "correct": false,
        "feedback": "Chose \\((3x − 1)(2x + 7)\\), the signs the wrong way round. Expanding gives \\(6x^{2} + 19x − 7\\), not the original.",
        "misconceptionId": "G9-ROUND:d2-B"
      },
      {
        "text": "\\((3x − 7)(2x + 1)\\)",
        "correct": false,
        "feedback": "Chose \\((3x − 7)(2x + 1)\\), putting the numbers \\(1\\) and \\(−7\\) in the wrong brackets. Expanding gives \\(6x^{2} − 11x − 7\\), not the original.",
        "misconceptionId": "G9-OTHER:d2-C"
      },
      {
        "text": "\\((3x + 1)(2x + 7)\\)",
        "correct": false,
        "feedback": "Chose \\((3x + 1)(2x + 7)\\), changing the sign of one number. Expanding gives \\(6x^{2} + 23x + 7\\), not the original.",
        "misconceptionId": "G9-SIGN:d2-D"
      }
    ],
    "backward": "Factor pairs of larger numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you solve harder quadratic equations by factorising them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d2-B",
        "description": "Chose \\((3x − 1)(2x + 7)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(6x^{2} + 19x − 7\\), not the original."
      },
      {
        "misconceptionId": "G9-OTHER:d2-C",
        "description": "Chose \\((3x − 7)(2x + 1)\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Putting the numbers \\(1\\) and \\(−7\\) in the wrong brackets.",
        "remediation": "Expanding gives \\(6x^{2} − 11x − 7\\), not the original."
      },
      {
        "misconceptionId": "G9-SIGN:d2-D",
        "description": "Chose \\((3x + 1)(2x + 7)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(6x^{2} + 23x + 7\\), not the original."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "An open box is made from a square sheet of side \\(10\\) cm by cutting a square of side \\(x\\) cm from each corner and folding up the sides \\((0 &lt; x &lt; 5)\\). Which expression gives its volume in cm³?",
    "options": [
      {
        "text": "\\(4x^{3} − 20x^{2} + 100x\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{3} − 20x^{2} + 100x\\), by using \\(2 × 10 × x\\) for the middle term of \\((10 − 2x)^{2}\\). The middle term is \\(2 × 10 × 2x = 40x\\).",
        "misconceptionId": "G9-MIDDLE:d3-A"
      },
      {
        "text": "\\(4x^{3} − 40x^{2} + 100x\\)",
        "correct": true,
        "feedback": "Correct. The base is \\((10 − 2x)\\) by \\((10 − 2x)\\) and the height is \\(x\\), so \\(V = x(10 − 2x)^{2} = x(100 − 40x + 4x^{2}) = 4x^{3} − 40x^{2} + 100x\\)."
      },
      {
        "text": "\\(4x^{2} − 40x + 100\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{2} − 40x + 100\\), which is the area of the base. The volume is the base times the height \\(x\\).",
        "misconceptionId": "G9-WRONGQ:d3-C"
      },
      {
        "text": "\\(x^{3} − 20x^{2} + 100x\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} − 20x^{2} + 100x\\), by cutting \\(x\\) from one side only. A square of side \\(x\\) is cut from every corner, so each side loses \\(2x\\): the base is \\((10 − 2x)\\) by \\((10 − 2x)\\).",
        "misconceptionId": "G9-INCOMPLETE:d3-D"
      }
    ],
    "backward": "Volume of a cuboid, from earlier years.",
    "forward": "In a later chapter you find the size of cut that gives the largest box.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d3-A",
        "description": "Chose \\(4x^{3} − 20x^{2} + 100x\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using \\(2 × 10 × x\\) for the middle term of \\((10 − 2x)^{2}\\).",
        "remediation": "The middle term is \\(2 × 10 × 2x = 40x\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d3-C",
        "description": "Chose \\(4x^{2} − 40x + 100\\)",
        "rootCause": "Wrong Value Reported — It is the area of the base.",
        "remediation": "The volume is the base times the height \\(x\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d3-D",
        "description": "Chose \\(x^{3} − 20x^{2} + 100x\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cutting \\(x\\) from one side only.",
        "remediation": "A square of side \\(x\\) is cut from every corner, so each side loses \\(2x\\): the base is \\((10 − 2x)\\) by \\((10 − 2x)\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Which working gives \\(64 × 76\\) correctly, using an identity instead of long multiplication?",
    "options": [
      {
        "text": "\\(70^{2} + 6^{2} = 4900 + 36 = 4936\\)",
        "correct": false,
        "feedback": "Chose \\(70^{2} + 6^{2} = 4900 + 36 = 4936\\). The identity is \\((a − b)(a + b) = a^{2} − b^{2}\\), with a minus sign: the middle terms cancel and \\(−6^{2}\\) is left.",
        "misconceptionId": "G9-MIDDLE:d4-A"
      },
      {
        "text": "\\(70^{2} − 6 = 4894\\)",
        "correct": false,
        "feedback": "Chose \\(70^{2} − 6 = 4894\\). It takes away \\(6\\), not \\(6^{2} = 36\\). The identity gives \\(a^{2} − b^{2}\\).",
        "misconceptionId": "G9-IDENTITY:d4-B"
      },
      {
        "text": "\\(70^{2} − 6^{2} = 4900 − 36 = 4864\\)",
        "correct": true,
        "feedback": "Correct. \\(64 = 70 − 6\\) and \\(76 = 70 + 6\\), so \\(64 × 76 = (70 − 6)(70 + 6) = 70^{2} − 6^{2} = 4864\\)."
      },
      {
        "text": "\\(70^{2} − 2 × 6 = 4888\\)",
        "correct": false,
        "feedback": "Chose \\(70^{2} − 2 × 6 = 4888\\). It adds the two gaps of \\(6\\) instead of squaring one of them. The product is \\(70^{2} − 6^{2}\\).",
        "misconceptionId": "G9-OPSWAP:d4-D"
      }
    ],
    "backward": "Multiplying whole numbers without a calculator, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same identity to factorise expressions such as \\(4x^{2} − 9\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d4-A",
        "description": "Chose \\(70^{2} + 6^{2} = 4900 + 36 = 4936\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The identity is \\((a − b)(a + b) = a^{2} − b^{2}\\), with a minus sign: the middle terms cancel and \\(−6^{2}\\) is left.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-IDENTITY:d4-B",
        "description": "Chose \\(70^{2} − 6 = 4894\\)",
        "rootCause": "Algebraic Identity Misapplied — It takes away \\(6\\), not \\(6^{2} = 36\\).",
        "remediation": "The identity gives \\(a^{2} − b^{2}\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:d4-D",
        "description": "Chose \\(70^{2} − 2 × 6 = 4888\\)",
        "rootCause": "Wrong Operation Substituted — It adds the two gaps of \\(6\\) instead of squaring one of them.",
        "remediation": "The product is \\(70^{2} − 6^{2}\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "A square card has side \\((x + 8)\\) cm. A square of side \\(5\\) cm is cut from one corner. Which expression gives the area of card that is left, fully factorised?",
    "options": [
      {
        "text": "\\((x + 3)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x + 3)^{2}\\), by taking \\(5\\) off the side before squaring. The cut-out is a whole square of area \\(5^{2} = 25\\) cm², taken off the big square.",
        "misconceptionId": "G9-AREA:d5-A"
      },
      {
        "text": "\\((x + 3)(x + 13)\\)",
        "correct": true,
        "feedback": "Correct. The area left is \\((x + 8)^{2} − 5^{2}\\), a difference of two squares: \\((x + 8 − 5)(x + 8 + 5) = (x + 3)(x + 13)\\)."
      },
      {
        "text": "\\((x − 5)(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 5)(x + 5)\\), by using \\(x\\) as the side of the card. The side is \\((x + 8)\\), so the area left is \\((x + 8)^{2} − 5^{2}\\).",
        "misconceptionId": "G9-AREA:d5-C"
      },
      {
        "text": "\\(x^{2} + 16x + 59\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 16x + 59\\), by taking away \\(5\\) instead of \\(5^{2} = 25\\). The cut-out square has side \\(5\\) cm, so its area is \\(25\\) cm².",
        "misconceptionId": "G9-WRONGOP:d5-D"
      }
    ],
    "backward": "The difference of two squares (earlier in this chapter).",
    "forward": "In a later chapter you factorise like this to simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d5-A",
        "description": "Chose \\((x + 3)^{2}\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Taking \\(5\\) off the side before squaring.",
        "remediation": "The cut-out is a whole square of area \\(5^{2} = 25\\) cm², taken off the big square."
      },
      {
        "misconceptionId": "G9-AREA:d5-C",
        "description": "Chose \\((x − 5)(x + 5)\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Using \\(x\\) as the side of the card.",
        "remediation": "The side is \\((x + 8)\\), so the area left is \\((x + 8)^{2} − 5^{2}\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d5-D",
        "description": "Chose \\(x^{2} + 16x + 59\\)",
        "rootCause": "Wrong Operation Substituted — Taking away \\(5\\) instead of \\(5^{2} = 25\\).",
        "remediation": "The cut-out square has side \\(5\\) cm, so its area is \\(25\\) cm²."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "\\(f(x) = (x + 5)^{2} − (x − 5)^{2}\\) is divided by \\((x − 7)\\). What is the remainder?",
    "options": [
      {
        "text": "\\(148\\)",
        "correct": false,
        "feedback": "Chose \\(148\\), by adding the two squares. \\(f(7) = (7 + 5)^{2} − (7 − 5)^{2}\\): the second square is taken away.",
        "misconceptionId": "G9-WRONGOP:d6-A"
      },
      {
        "text": "\\(−140\\)",
        "correct": false,
        "feedback": "Chose \\(−140\\), by working out \\(f(−7)\\). Dividing by \\((x − 7)\\) gives the remainder \\(f(7)\\).",
        "misconceptionId": "G9-FACTORTHM:d6-B"
      },
      {
        "text": "\\(140\\)",
        "correct": true,
        "feedback": "Correct. Simplify first: \\(f(x) = 20x\\). By the remainder theorem the remainder is \\(f(7) = 20 × 7 = 140\\)."
      },
      {
        "text": "\\(190\\)",
        "correct": false,
        "feedback": "Chose \\(190\\), by keeping the \\(25s\\). In \\((x + 5)^{2} − (x − 5)^{2}\\) the \\(5^{2}\\) terms cancel, leaving \\(20x\\).",
        "misconceptionId": "G9-CANCEL:d6-D"
      }
    ],
    "backward": "The remainder theorem (earlier in this chapter).",
    "forward": "In a later chapter you use the factor theorem to find where a cubic graph meets the \\(x\\)-axis.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d6-A",
        "description": "Chose \\(148\\)",
        "rootCause": "Wrong Operation Substituted — Adding the two squares.",
        "remediation": "\\(f(7) = (7 + 5)^{2} − (7 − 5)^{2}\\): the second square is taken away."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d6-B",
        "description": "Chose \\(−140\\)",
        "rootCause": "Factor Theorem Not Verified — Working out \\(f(−7)\\).",
        "remediation": "Dividing by \\((x − 7)\\) gives the remainder \\(f(7)\\)."
      },
      {
        "misconceptionId": "G9-CANCEL:d6-D",
        "description": "Chose \\(190\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Keeping the \\(25s\\).",
        "remediation": "In \\((x + 5)^{2} − (x − 5)^{2}\\) the \\(5^{2}\\) terms cancel, leaving \\(20x\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "A ball is thrown straight up from the ground. Its height after \\(t\\) seconds is \\(h = 20t − 5t^{2}\\) metres. By factorising, find when it lands.",
    "options": [
      {
        "text": "\\(0\\) seconds",
        "correct": false,
        "feedback": "Chose \\(0\\) seconds, which is when the ball is thrown. \\(h = 5t(4 − t)\\) is also \\(0\\) at \\(t = 4\\), when it lands.",
        "misconceptionId": "G9-OTHER:d7-A"
      },
      {
        "text": "\\(2\\) seconds",
        "correct": false,
        "feedback": "Chose \\(2\\) seconds, which is when the ball is highest, halfway through the flight. It lands when \\(h = 0\\) again, at \\(t = 4\\).",
        "misconceptionId": "G9-OTHER:d7-B"
      },
      {
        "text": "\\(20\\) seconds",
        "correct": false,
        "feedback": "Chose \\(20\\) seconds, which is the coefficient of \\(t\\). Factorise first: \\(20t − 5t^{2} = 5t(4 − t)\\), so \\(h = 0\\) when \\(t = 4\\).",
        "misconceptionId": "G9-WRONGQ:d7-C"
      },
      {
        "text": "\\(4\\) seconds",
        "correct": true,
        "feedback": "Correct. \\(20t − 5t^{2} = 5t(4 − t)\\). This is \\(0\\) when \\(t = 0\\) (the throw) or \\(t = 4\\), so it lands after \\(4\\) seconds."
      }
    ],
    "backward": "Zeroes of a polynomial (earlier in this chapter).",
    "forward": "In a later chapter you solve quadratic equations by factorising in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d7-A",
        "description": "Chose \\(0\\) seconds",
        "rootCause": "Not Yet Grouped (Grade 9) — It is when the ball is thrown.",
        "remediation": "\\(h = 5t(4 − t)\\) is also \\(0\\) at \\(t = 4\\), when it lands."
      },
      {
        "misconceptionId": "G9-OTHER:d7-B",
        "description": "Chose \\(2\\) seconds",
        "rootCause": "Not Yet Grouped (Grade 9) — It is when the ball is highest, halfway through the flight.",
        "remediation": "It lands when \\(h = 0\\) again, at \\(t = 4\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d7-C",
        "description": "Chose \\(20\\) seconds",
        "rootCause": "Wrong Value Reported — It is the coefficient of \\(t\\).",
        "remediation": "Factorise first: \\(20t − 5t^{2} = 5t(4 − t)\\), so \\(h = 0\\) when \\(t = 4\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "A rectangle has area \\(x^{2} + 8x + 7\\) cm² and length \\((x + 7)\\) cm. Which expression gives its perimeter in cm?",
    "options": [
      {
        "text": "\\(4x + 16\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 8x + 7 = (x + 7)(x + 1)\\), so the width is \\((x + 1)\\). Perimeter = \\(2(x + 7) + 2(x + 1) = 4x + 16\\)."
      },
      {
        "text": "\\(x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x + 1\\), which is the width. The question asks for the perimeter, \\(2(x + 7) + 2(x + 1)\\).",
        "misconceptionId": "G9-WRONGQ:d8-B"
      },
      {
        "text": "\\(2x + 8\\)",
        "correct": false,
        "feedback": "Chose \\(2x + 8\\), by adding the length and the width once. The perimeter goes all the way round: twice the length plus twice the width.",
        "misconceptionId": "G9-WRONGOP:d8-C"
      },
      {
        "text": "\\(4x + 28\\)",
        "correct": false,
        "feedback": "Chose \\(4x + 28\\), by using the length \\((x + 7)\\) for all four sides. The other side is \\((x + 1)\\), because \\(7 × 1 = 7\\).",
        "misconceptionId": "G9-REARRANGE:d8-D"
      }
    ],
    "backward": "Factorising quadratics (earlier in this chapter).",
    "forward": "In a later chapter (Ch3) you simplify algebraic fractions by factorising and cancelling in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d8-B",
        "description": "Chose \\(x + 1\\)",
        "rootCause": "Wrong Value Reported — It is the width.",
        "remediation": "The question asks for the perimeter, \\(2(x + 7) + 2(x + 1)\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d8-C",
        "description": "Chose \\(2x + 8\\)",
        "rootCause": "Wrong Operation Substituted — Adding the length and the width once.",
        "remediation": "The perimeter goes all the way round: twice the length plus twice the width."
      },
      {
        "misconceptionId": "G9-REARRANGE:d8-D",
        "description": "Chose \\(4x + 28\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Using the length \\((x + 7)\\) for all four sides.",
        "remediation": "The other side is \\((x + 1)\\), because \\(7 × 1 = 7\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "A wooden cube has side \\(x\\) cm. More of the same material is added to it so that it becomes a cube of side \\((x + 3)\\) cm. Which expression gives the volume added, in cm³?",
    "options": [
      {
        "text": "\\(9x^{2} + 27x + 27\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 3)^{2} = x^{2} + 6x + 9\\), so \\((x + 3)^{3} = (x^{2} + 6x + 9)(x + 3) = x^{3} + 9x^{2} + 27x + 27\\). Taking away \\(x^{3}\\) leaves \\(9x^{2} + 27x + 27\\)."
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\), by cubing each term: \\((x + 3)^{3}\\) is not \\(x^{3} + 27\\). Expand \\((x + 3)^{2}\\) first, then multiply by \\((x + 3)\\).",
        "misconceptionId": "G9-PARTIAL:d9-B"
      },
      {
        "text": "\\(x^{3} + 9x^{2} + 27x + 27\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 9x^{2} + 27x + 27\\), which is the whole volume of the new cube. The question asks for the volume added, so take away \\(x^{3}\\).",
        "misconceptionId": "G9-WRONGQ:d9-C"
      },
      {
        "text": "\\(3x^{2} + 9x + 27\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2} + 9x + 27\\), by squaring each term to get \\(x^{2} + 9\\) before multiplying by \\((x + 3)\\). That drops the middle term: \\((x + 3)^{2} = x^{2} + 6x + 9\\).",
        "misconceptionId": "G9-MIDDLE:d9-D"
      }
    ],
    "backward": "Expanding the product of two brackets (earlier in this chapter).",
    "forward": "In a later chapter (Ch18) you find volumes of compound solids by adding and subtracting.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d9-B",
        "description": "Chose \\(27\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Cubing each term: \\((x + 3)^{3}\\) is not \\(x^{3} + 27\\).",
        "remediation": "Expand \\((x + 3)^{2}\\) first, then multiply by \\((x + 3)\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d9-C",
        "description": "Chose \\(x^{3} + 9x^{2} + 27x + 27\\)",
        "rootCause": "Wrong Value Reported — It is the whole volume of the new cube.",
        "remediation": "The question asks for the volume added, so take away \\(x^{3}\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d9-D",
        "description": "Chose \\(3x^{2} + 9x + 27\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squaring each term to get \\(x^{2} + 9\\) before multiplying by \\((x + 3)\\).",
        "remediation": "That drops the middle term: \\((x + 3)^{2} = x^{2} + 6x + 9\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "The identity \\(a^{3} + b^{3} + c^{3} − 3abc = (a + b + c)(a^{2} + b^{2} + c^{2} − ab − bc − ca)\\) holds for all numbers \\(a\\), \\(b\\) and \\(c\\). Use it to find \\(12^{3} + (−20)^{3} + 8^{3}\\) without working out any of the cubes.",
    "options": [
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\), using \\(a + b + c = 0\\) to say that the cubes also add to \\(0\\). The identity gives \\(a^{3} + b^{3} + c^{3} − 3abc = 0\\), so the cubes add to \\(3abc\\).",
        "misconceptionId": "G9-IDENTITY:d10-A"
      },
      {
        "text": "\\(5760\\)",
        "correct": false,
        "feedback": "Chose \\(5760\\), which has the wrong sign. One of the three numbers is negative, so the product \\(3abc\\) is negative.",
        "misconceptionId": "G9-SIGN:d10-B"
      },
      {
        "text": "\\(−1920\\)",
        "correct": false,
        "feedback": "Chose \\(−1920\\), which is \\(abc\\). When \\(a + b + c = 0\\), \\(a^{3} + b^{3} + c^{3} = 3abc\\), three times this product.",
        "misconceptionId": "G9-WRONGOP:d10-C"
      },
      {
        "text": "\\(−5760\\)",
        "correct": true,
        "feedback": "Correct. The numbers add to \\(0\\): \\(12 + (−20) + 8 = 0\\). Since \\(a^{3} + b^{3} + c^{3} − 3abc = (a + b + c)(a^{2} + b^{2} + c^{2} − ab − bc − ca)\\), when \\(a + b + c = 0\\) the cubes add to \\(3abc\\): \\(3 × 12 × (−20) × 8 = −5760\\)."
      }
    ],
    "backward": "Multiplying numbers with signs, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Ch11) you check short proofs and decide whether a statement is always true.",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:d10-A",
        "description": "Chose \\(0\\)",
        "rootCause": "Algebraic Identity Misapplied — Using \\(a + b + c = 0\\) to say that the cubes also add to \\(0\\).",
        "remediation": "The identity gives \\(a^{3} + b^{3} + c^{3} − 3abc = 0\\), so the cubes add to \\(3abc\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d10-B",
        "description": "Chose \\(5760\\)",
        "rootCause": "Sign Error (Negative Numbers) — It has the wrong sign.",
        "remediation": "One of the three numbers is negative, so the product \\(3abc\\) is negative."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-C",
        "description": "Chose \\(−1920\\)",
        "rootCause": "Wrong Operation Substituted — It is \\(abc\\).",
        "remediation": "When \\(a + b + c = 0\\), \\(a^{3} + b^{3} + c^{3} = 3abc\\), three times this product."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(x^{2} + xy + 3x + 3y\\).",
    "options": [
      {
        "text": "\\((x − y)(x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x − y)(x + 3)\\), getting the sign of \\(y\\) wrong in the first bracket. Expanding gives \\(x^{2} − xy + 3x − 3y\\), not the original.",
        "misconceptionId": "G9-SIGN:d11-A"
      },
      {
        "text": "\\((x + y)(x + 3)\\)",
        "correct": true,
        "feedback": "Correct. Group in pairs: \\(x(x + y) + 3(x + y)\\). The bracket \\((x + y)\\) is common, so \\(x^{2} + xy + 3x + 3y = (x + y)(x + 3)\\)."
      },
      {
        "text": "\\(x(x + y) + 3(x + y)\\)",
        "correct": false,
        "feedback": "Chose \\(x(x + y) + 3(x + y)\\), stopping half-way. The expression is a sum of two products, not yet one product.",
        "misconceptionId": "G9-INCOMPLETE:d11-C"
      },
      {
        "text": "\\((x + 3)(y + 1)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 3)(y + 1)\\), pairing the wrong terms. Expanding gives \\(xy + x + 3y + 3\\), not the original.",
        "misconceptionId": "G9-OTHER:d11-D"
      }
    ],
    "backward": "Common factors with two letters, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you factorise like this to simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d11-A",
        "description": "Chose \\((x − y)(x + 3)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of \\(y\\) wrong in the first bracket.",
        "remediation": "Expanding gives \\(x^{2} − xy + 3x − 3y\\), not the original."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d11-C",
        "description": "Chose \\(x(x + y) + 3(x + y)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopping half-way.",
        "remediation": "The expression is a sum of two products, not yet one product."
      },
      {
        "misconceptionId": "G9-OTHER:d11-D",
        "description": "Chose \\((x + 3)(y + 1)\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Pairing the wrong terms.",
        "remediation": "Expanding gives \\(xy + x + 3y + 3\\), not the original."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "The remainder when \\(x^{3} + 3x^{2} + kx + 5\\) is divided by \\((x + 2)\\) is \\(15\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\), by substituting \\(x = 2\\). The divisor \\((x + 2)\\) is zero when \\(x = −2\\).",
        "misconceptionId": "G9-FACTORTHM:d12-A"
      },
      {
        "text": "\\(−\\frac{11}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{11}{2}\\), by leaving out the constant \\(5\\) when forming the equation. The whole polynomial is evaluated.",
        "misconceptionId": "G9-INCOMPLETE:d12-B"
      },
      {
        "text": "\\(\\frac{9}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{2}\\), by setting the value at \\(x = −2\\) equal to \\(0\\) instead of to the remainder \\(15\\).",
        "misconceptionId": "G9-FACTORTHM:d12-C"
      },
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. The remainder is \\(f(−2) = 15\\). Substituting \\(x = −2\\) gives \\(−2k + 9 = 15\\), so \\(k = −3\\)."
      }
    ],
    "backward": "The remainder theorem (earlier in this chapter).",
    "forward": "In a later chapter (Ch6) you solve a pair of simultaneous equations, which lets you find two unknown coefficients from two remainders.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:d12-A",
        "description": "Chose \\(−5\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = 2\\).",
        "remediation": "The divisor \\((x + 2)\\) is zero when \\(x = −2\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d12-B",
        "description": "Chose \\(−\\frac{11}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Leaving out the constant \\(5\\) when forming the equation.",
        "remediation": "The whole polynomial is evaluated."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d12-C",
        "description": "Chose \\(\\frac{9}{2}\\)",
        "rootCause": "Factor Theorem Not Verified — Setting the value at \\(x = −2\\) equal to \\(0\\) instead of to the remainder \\(15\\).",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "Three of these values are zeroes of \\(p(x) = x^{3} + 2x^{2} − x − 2\\). Which one is not a zero?",
    "options": [
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. \\(p(−3) = −8\\), which is not \\(0\\), so \\(−3\\) is not a zero. The other three each give \\(p = 0\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), but \\(p(1) = 1 + 2 − 1 − 2 = 0\\), so \\(1\\) is a zero. The question asks for the value that is not a zero.",
        "misconceptionId": "G9-WRONGQ:d13-B"
      },
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\), but \\(p(−1) = −1 + 2 + 1 − 2 = 0\\), so \\(−1\\) is a zero. The question asks for the value that is not a zero.",
        "misconceptionId": "G9-WRONGQ:d13-C"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\), but \\(p(−2) = −8 + 8 + 2 − 2 = 0\\), so \\(−2\\) is a zero. The question asks for the value that is not a zero.",
        "misconceptionId": "G9-WRONGQ:d13-D"
      }
    ],
    "backward": "Trying several values in turn, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use zeroes like these to build the factors of a cubic.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d13-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Wrong Value Reported — \\(p(1) = 1 + 2 − 1 − 2 = 0\\), so \\(1\\) is a zero.",
        "remediation": "The question asks for the value that is not a zero."
      },
      {
        "misconceptionId": "G9-WRONGQ:d13-C",
        "description": "Chose \\(−1\\)",
        "rootCause": "Wrong Value Reported — \\(p(−1) = −1 + 2 + 1 − 2 = 0\\), so \\(−1\\) is a zero.",
        "remediation": "The question asks for the value that is not a zero."
      },
      {
        "misconceptionId": "G9-WRONGQ:d13-D",
        "description": "Chose \\(−2\\)",
        "rootCause": "Wrong Value Reported — \\(p(−2) = −8 + 8 + 2 − 2 = 0\\), so \\(−2\\) is a zero.",
        "remediation": "The question asks for the value that is not a zero."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Exactly one of these quadratics cannot be factorised using whole numbers. Which one?",
    "options": [
      {
        "text": "\\(x^{2} + 3x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 3x − 4\\), but it does factorise: \\(x^{2} + 3x − 4 = (x − 1)(x + 4)\\).",
        "misconceptionId": "G9-FACTORISE:d14-A"
      },
      {
        "text": "\\(x^{2} − x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − x − 2\\), but it does factorise: \\(x^{2} − x − 2 = (x − 2)(x + 1)\\).",
        "misconceptionId": "G9-FACTORISE:d14-B"
      },
      {
        "text": "\\(x^{2} + 2x − 5\\)",
        "correct": true,
        "feedback": "Correct. For \\(x^{2} + 2x − 5\\) you need two whole numbers that multiply to \\(−5\\) and add to \\(2\\), and there are none, so it does not factorise with whole numbers."
      },
      {
        "text": "\\(x^{2} − 5x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 5x + 6\\), but it does factorise: \\(x^{2} − 5x + 6 = (x − 3)(x − 2)\\).",
        "misconceptionId": "G9-FACTORISE:d14-D"
      }
    ],
    "backward": "Factor pairs of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Ch6) you solve quadratics like this with the quadratic formula.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:d14-A",
        "description": "Chose \\(x^{2} + 3x − 4\\)",
        "rootCause": "Factorisation Not Finished — It does factorise: \\(x^{2} + 3x − 4 = (x − 1)(x + 4)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G9-FACTORISE:d14-B",
        "description": "Chose \\(x^{2} − x − 2\\)",
        "rootCause": "Factorisation Not Finished — It does factorise: \\(x^{2} − x − 2 = (x − 2)(x + 1)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G9-FACTORISE:d14-D",
        "description": "Chose \\(x^{2} − 5x + 6\\)",
        "rootCause": "Factorisation Not Finished — It does factorise: \\(x^{2} − 5x + 6 = (x − 3)(x − 2)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Three consecutive whole numbers are \\(x − 1\\), \\(x\\) and \\(x + 1\\). Multiply the three numbers together, then subtract \\(5x\\). Simplify the result.",
    "options": [
      {
        "text": "\\(x^{3} + 4x\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 4x\\), by adding \\(5x\\) instead of taking it away.",
        "misconceptionId": "G9-OPSWAP:d15-A"
      },
      {
        "text": "\\(x^{2} − 5x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 5x − 1\\), by leaving out the middle number \\(x\\). The product is \\((x − 1) × x × (x + 1)\\), three factors.",
        "misconceptionId": "G9-DEGREE:d15-B"
      },
      {
        "text": "\\(x^{3} − 6x\\)",
        "correct": true,
        "feedback": "Correct. \\((x − 1)(x + 1) = x^{2} − 1\\), so the product is \\(x(x^{2} − 1) = x^{3} − x\\). Taking away \\(5x\\) gives \\(x^{3} − 6x\\)."
      },
      {
        "text": "\\(x^{3} − 4x\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} − 4x\\), by expanding \\((x − 1)(x + 1)\\) as \\(x^{2} + 1\\). It is \\(x^{2} − 1\\), because +\\(x − x = 0\\) and \\(1 × (−1) = −1\\).",
        "misconceptionId": "G9-OTHER:d15-D"
      }
    ],
    "backward": "The difference of two squares (earlier in this chapter).",
    "forward": "In a later chapter you use expressions like this to prove facts about consecutive numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d15-A",
        "description": "Chose \\(x^{3} + 4x\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(5x\\) instead of taking it away.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-DEGREE:d15-B",
        "description": "Chose \\(x^{2} − 5x − 1\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Leaving out the middle number \\(x\\).",
        "remediation": "The product is \\((x − 1) × x × (x + 1)\\), three factors."
      },
      {
        "misconceptionId": "G9-OTHER:d15-D",
        "description": "Chose \\(x^{3} − 4x\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Expanding \\((x − 1)(x + 1)\\) as \\(x^{2} + 1\\).",
        "remediation": "It is \\(x^{2} − 1\\), because +\\(x − x = 0\\) and \\(1 × (−1) = −1\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Two numbers \\(a\\) and \\(b\\), where \\(a\\) is the larger, have \\(a + b = 16\\) and \\(ab = 60\\). Without finding \\(a\\) and \\(b\\), work out \\(a − b\\).",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\((a − b)^{2} = (a + b)^{2} − 4ab = 256 − 240 = 16\\). As \\(a\\) is the larger number, \\(a − b = 4\\)."
      },
      {
        "text": "\\(136\\)",
        "correct": false,
        "feedback": "Chose \\(136\\), which is \\(a^{2} + b^{2} = (a + b)^{2} − 2ab\\). For \\(a − b\\) use \\((a − b)^{2} = (a + b)^{2} − 4ab\\), then take the square root.",
        "misconceptionId": "G9-SURD:d16-B"
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\), which is the negative square root. \\(a\\) is the larger number, so \\(a − b\\) is positive.",
        "misconceptionId": "G9-SIGN:d16-C"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\), which is \\((a − b)^{2} = 16^{2} − 4 × 60\\). Take the square root: \\(a − b = 4\\).",
        "misconceptionId": "G9-SURD:d16-D"
      }
    ],
    "backward": "The identity \\((a + b)^{2} = a^{2} + 2ab + b^{2}\\) (earlier in this chapter).",
    "forward": "In a later chapter (Ch6) you solve a pair of equations like these to find the two numbers themselves.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d16-B",
        "description": "Chose \\(136\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It is \\(a^{2} + b^{2} = (a + b)^{2} − 2ab\\).",
        "remediation": "For \\(a − b\\) use \\((a − b)^{2} = (a + b)^{2} − 4ab\\), then take the square root."
      },
      {
        "misconceptionId": "G9-SIGN:d16-C",
        "description": "Chose \\(−4\\)",
        "rootCause": "Sign Error (Negative Numbers) — It is the negative square root.",
        "remediation": "\\(a\\) is the larger number, so \\(a − b\\) is positive."
      },
      {
        "misconceptionId": "G9-SURD:d16-D",
        "description": "Chose \\(16\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It is \\((a − b)^{2} = 16^{2} − 4 × 60\\).",
        "remediation": "Take the square root: \\(a − b = 4\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(x^{4} − 81\\).",
    "options": [
      {
        "text": "\\((x^{2} − 9)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x^{2} − 9)^{2}\\), treating it as a perfect square. Expanding gives \\(x^{4} − 18x^{2} + 81\\), not the original.",
        "misconceptionId": "G9-IDENTITY:d17-A"
      },
      {
        "text": "\\((x^{2} + 9)(x − 3)(x + 3)\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{4} = (x^{2})^{2}\\) and \\(81 = 9^{2}\\), so \\(x^{4} − 81 = (x^{2} − 9)(x^{2} + 9)\\). Then \\(x^{2} − 9 = (x − 3)(x + 3)\\), which gives \\((x^{2} + 9)(x − 3)(x + 3)\\). The factor \\(x^{2} + 9\\) cannot be factorised."
      },
      {
        "text": "\\((x − 3)^{4}\\)",
        "correct": false,
        "feedback": "Chose \\((x − 3)^{4}\\), treating it as a fourth power of one bracket. Expanding gives \\(x^{4} − 12x^{3} + 54x^{2} − 108x + 81\\), which has extra terms.",
        "misconceptionId": "G9-INDEX:d17-C"
      },
      {
        "text": "\\((x^{2} − 3)(x^{2} + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x^{2} − 3)(x^{2} + 3)\\), using \\(3\\) where the square root of \\(81\\) is needed, which is \\(9\\). Expanding gives \\(x^{4} − 9\\), not the original.",
        "misconceptionId": "G9-OTHER:d17-D"
      }
    ],
    "backward": "The power of a power, from the laws of indices (Ch1).",
    "forward": "Later in this chapter you use repeated differences of squares to factorise higher powers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:d17-A",
        "description": "Chose \\((x^{2} − 9)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating it as a perfect square.",
        "remediation": "Expanding gives \\(x^{4} − 18x^{2} + 81\\), not the original."
      },
      {
        "misconceptionId": "G9-INDEX:d17-C",
        "description": "Chose \\((x − 3)^{4}\\)",
        "rootCause": "Exponent Rule Confused — Treating it as a fourth power of one bracket.",
        "remediation": "Expanding gives \\(x^{4} − 12x^{3} + 54x^{2} − 108x + 81\\), which has extra terms."
      },
      {
        "misconceptionId": "G9-OTHER:d17-D",
        "description": "Chose \\((x^{2} − 3)(x^{2} + 3)\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Using \\(3\\) where the square root of \\(81\\) is needed, which is \\(9\\).",
        "remediation": "Expanding gives \\(x^{4} − 9\\), not the original."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Show that \\((x + 2)\\) is a factor of \\(x^{3} − 3x^{2} − 6x + 8\\), then factorise it completely. Which is the complete factorisation?",
    "options": [
      {
        "text": "\\((x + 2)(x^{2} − 5x + 4)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 2)(x^{2} − 5x + 4)\\), stopping after one division. The quadratic factor can be factorised again.",
        "misconceptionId": "G9-INCOMPLETE:d18-A"
      },
      {
        "text": "\\((x + 2)(x − 5)(x)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 2)(x − 5)(x)\\), a slip when finding the factors of the quadratic. Expanding gives \\(x^{3} − 3x^{2} − 10x\\), not the original.",
        "misconceptionId": "G9-QUADRATIC:d18-B"
      },
      {
        "text": "\\((x + 2)(x − 4)(x − 1)\\)",
        "correct": true,
        "feedback": "Correct. \\(f(−2) = 0\\), so \\((x + 2)\\) is a factor. Dividing gives \\(x^{2} − 5x + 4 = (x − 4)(x − 1)\\). So \\(x^{3} − 3x^{2} − 6x + 8 = (x + 2)(x − 4)(x − 1)\\)."
      },
      {
        "text": "\\((x − 2)(x − 4)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2)(x − 4)(x − 1)\\), changing the sign of the first factor. Expanding gives \\(x^{3} − 7x^{2} + 14x − 8\\), not the original.",
        "misconceptionId": "G9-SIGN:d18-D"
      }
    ],
    "backward": "Testing a factor and then dividing (earlier in this chapter).",
    "forward": "In a later chapter you solve cubic equations by factorising them in this way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d18-A",
        "description": "Chose \\((x + 2)(x^{2} − 5x + 4)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopping after one division.",
        "remediation": "The quadratic factor can be factorised again."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d18-B",
        "description": "Chose \\((x + 2)(x − 5)(x)\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — A slip when finding the factors of the quadratic.",
        "remediation": "Expanding gives \\(x^{3} − 3x^{2} − 10x\\), not the original."
      },
      {
        "misconceptionId": "G9-SIGN:d18-D",
        "description": "Chose \\((x − 2)(x − 4)(x − 1)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of the first factor.",
        "remediation": "Expanding gives \\(x^{3} − 7x^{2} + 14x − 8\\), not the original."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "A car brakes. The distance \\(d\\) metres it has travelled after \\(t\\) seconds is \\(d = 24t − 3t^{2}\\). Find \\(d\\) when \\(t = 4\\).",
    "options": [
      {
        "text": "\\(336\\)",
        "correct": false,
        "feedback": "Chose \\(336\\), by subtracting \\(3\\) from \\(24\\) first and then squaring \\(t\\). Square \\(t\\) first, then subtract: \\(24t − 3t^{2} = 96 − 48\\).",
        "misconceptionId": "G9-WRONGOP:d19-A"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\), by reading \\(3t^{2}\\) as \\(3 × 2t = 24\\). The power means \\(t × t\\): \\(3 × 4^{2} = 48\\).",
        "misconceptionId": "G9-INDEX:d19-B"
      },
      {
        "text": "\\(144\\)",
        "correct": false,
        "feedback": "Chose \\(144\\), by adding the terms. The formula has a minus sign: \\(96 − 48\\).",
        "misconceptionId": "G9-WRONGOP:d19-C"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. \\(d = 24 × 4 − 3 × 4^{2} = 96 − 48 = 48\\)."
      }
    ],
    "backward": "Substituting into a formula, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you use formulae like this when you draw graphs of curves.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d19-A",
        "description": "Chose \\(336\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(3\\) from \\(24\\) first and then squaring \\(t\\).",
        "remediation": "Square \\(t\\) first, then subtract: \\(24t − 3t^{2} = 96 − 48\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d19-B",
        "description": "Chose \\(72\\)",
        "rootCause": "Exponent Rule Confused — Reading \\(3t^{2}\\) as \\(3 × 2t = 24\\).",
        "remediation": "The power means \\(t × t\\): \\(3 × 4^{2} = 48\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d19-C",
        "description": "Chose \\(144\\)",
        "rootCause": "Wrong Operation Substituted — Adding the terms.",
        "remediation": "The formula has a minus sign: \\(96 − 48\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "A learner factorises \\(2x^{2} − 9x − 5\\) and checks the answer by expanding. Step 1: \\(2x^{2} − 9x − 5 = (2x + 1)(x − 5)\\); Step 2: \\((2x + 1)(x − 5) = 2x^{2} − 10x + x + 5\\); Step 3: \\(2x^{2} − 10x + x + 5 = 2x^{2} − 9x + 5\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: \\(1 × (−5) = −5\\), but the last term was written as \\(5\\).",
        "misconceptionId": "G9-STEP:d20-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it collects the like terms correctly. The first line that does not follow is Step 2.",
        "misconceptionId": "G9-STEP:d20-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it gives two brackets that multiply to the right quadratic. The first line that does not follow is Step 2.",
        "misconceptionId": "G9-STEP:d20-C"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. Step 2 is where the working goes wrong: \\(1 × (−5) = −5\\), but the last term was written as \\(5\\). This is the first line that does not follow from the line before it."
      }
    ],
    "backward": "Checking a factorisation by expanding, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you factorise first and then cancel when you simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d20-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: \\(1 × (−5) = −5\\), but the last term was written as \\(5\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d20-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it collects the like terms correctly.",
        "remediation": "The first line that does not follow is Step 2."
      },
      {
        "misconceptionId": "G9-STEP:d20-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it gives two brackets that multiply to the right quadratic.",
        "remediation": "The first line that does not follow is Step 2."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "A square of side \\((2x + 3)\\) cm has a square of side \\((x − 3)\\) cm cut from one corner (\\(x\\) is large enough for the cut-out to fit). Which expression gives the area that is left, in cm²?",
    "options": [
      {
        "text": "\\(3x^{2} + 18x\\)",
        "correct": true,
        "feedback": "Correct. Area left = \\((2x + 3)^{2} − (x − 3)^{2} = 4x^{2} + 12x + 9 − (x^{2} − 6x + 9) = 3x^{2} + 18x\\) cm²."
      },
      {
        "text": "\\(x^{2} + 12x + 36\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 12x + 36\\), by subtracting the side lengths first and squaring that. The areas are subtracted, not the sides.",
        "misconceptionId": "G9-WRONGOP:d21-B"
      },
      {
        "text": "\\(3x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2}\\), by squaring each bracket as if it were \\((2x)^{2} + 3^{2}\\) and \\(x^{2} + 3^{2}\\). Squaring a bracket also gives a middle term.",
        "misconceptionId": "G9-WRONGOP:d21-C"
      },
      {
        "text": "\\(3x^{2} + 6x + 18\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2} + 6x + 18\\), by changing the sign of the first term of the expanded second square only. The minus sign changes every term of it.",
        "misconceptionId": "G9-SIGN:d21-D"
      }
    ],
    "backward": "Subtracting one algebraic area from another, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch16) you find areas of compound shapes by subtracting one area from another.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d21-B",
        "description": "Chose \\(x^{2} + 12x + 36\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting the side lengths first and squaring that.",
        "remediation": "The areas are subtracted, not the sides."
      },
      {
        "misconceptionId": "G9-WRONGOP:d21-C",
        "description": "Chose \\(3x^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Squaring each bracket as if it were \\((2x)^{2} + 3^{2}\\) and \\(x^{2} + 3^{2}\\).",
        "remediation": "Squaring a bracket also gives a middle term."
      },
      {
        "misconceptionId": "G9-SIGN:d21-D",
        "description": "Chose \\(3x^{2} + 6x + 18\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of the first term of the expanded second square only.",
        "remediation": "The minus sign changes every term of it."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Let \\(x\\) be any whole number. Simplify \\((2x + 5)^{2} − (2x − 5)^{2}\\). What is the result?",
    "options": [
      {
        "text": "\\(40x + 50\\)",
        "correct": false,
        "feedback": "Chose \\(40x + 50\\), by adding the \\(25s\\). The \\(5^{2} = 25\\) in each square cancels: \\(25 − 25 = 0\\).",
        "misconceptionId": "G9-WRONGOP:d22-A"
      },
      {
        "text": "\\(20x\\)",
        "correct": false,
        "feedback": "Chose \\(20x\\), by using \\(2 × 2x × 5\\) once. Each square has a middle term of ±\\(20x\\), and subtracting them gives \\(20x − (−20x) = 40x\\).",
        "misconceptionId": "G9-MIDDLE:d22-B"
      },
      {
        "text": "\\(40x\\)",
        "correct": true,
        "feedback": "Correct. \\((2x + 5)^{2} = 4x^{2} + 20x + 25\\) and \\((2x − 5)^{2} = 4x^{2} − 20x + 25\\). Subtracting leaves \\(40x\\), so the difference is always a multiple of \\(40\\)."
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\), by subtracting inside the brackets first and then squaring: \\((2x + 5 − 2x + 5)^{2}\\). Square each bracket first, then subtract.",
        "misconceptionId": "G9-WRONGOP:d22-D"
      }
    ],
    "backward": "The identity \\((a + b)^{2} = a^{2} + 2ab + b^{2}\\) (earlier in this chapter).",
    "forward": "In a later chapter you use algebra like this to prove that a statement is always true.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d22-A",
        "description": "Chose \\(40x + 50\\)",
        "rootCause": "Wrong Operation Substituted — Adding the \\(25s\\).",
        "remediation": "The \\(5^{2} = 25\\) in each square cancels: \\(25 − 25 = 0\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d22-B",
        "description": "Chose \\(20x\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using \\(2 × 2x × 5\\) once.",
        "remediation": "Each square has a middle term of ±\\(20x\\), and subtracting them gives \\(20x − (−20x) = 40x\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d22-D",
        "description": "Chose \\(100\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting inside the brackets first and then squaring: \\((2x + 5 − 2x + 5)^{2}\\).",
        "remediation": "Square each bracket first, then subtract."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(2x^{2} + 24x + 72\\).",
    "options": [
      {
        "text": "\\((2x + 12)(x + 6)\\)",
        "correct": false,
        "feedback": "Chose \\((2x + 12)(x + 6)\\), multiplying the \\(2\\) into one bracket only. This equals the expression but is not fully factorised, because \\(2x + 12\\) still has the common factor \\(2\\).",
        "misconceptionId": "G9-INCOMPLETE:d23-A"
      },
      {
        "text": "\\(2(x + 6)^{2}\\)",
        "correct": true,
        "feedback": "Correct. Take out the common factor \\(2\\): \\(2(x^{2} + 12x + 36)\\). The bracket is a perfect square, \\((x + 6)^{2}\\), so the answer is \\(2(x + 6)^{2}\\)."
      },
      {
        "text": "\\(2(x − 6)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2(x − 6)^{2}\\), getting the sign wrong. Expanding gives \\(2x^{2} − 24x + 72\\), not the original.",
        "misconceptionId": "G9-SIGN:d23-C"
      },
      {
        "text": "\\((2x + 6)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((2x + 6)^{2}\\), squaring the \\(2\\) into the bracket. Expanding gives \\(4x^{2} + 24x + 36\\), not the original.",
        "misconceptionId": "G9-WRONGOP:d23-D"
      }
    ],
    "backward": "Taking out a common factor first (earlier in this chapter).",
    "forward": "Later in this chapter you combine a common factor with another method in this way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d23-A",
        "description": "Chose \\((2x + 12)(x + 6)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplying the \\(2\\) into one bracket only.",
        "remediation": "This equals the expression but is not fully factorised, because \\(2x + 12\\) still has the common factor \\(2\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d23-C",
        "description": "Chose \\(2(x − 6)^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "Expanding gives \\(2x^{2} − 24x + 72\\), not the original."
      },
      {
        "misconceptionId": "G9-WRONGOP:d23-D",
        "description": "Chose \\((2x + 6)^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Squaring the \\(2\\) into the bracket.",
        "remediation": "Expanding gives \\(4x^{2} + 24x + 36\\), not the original."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Find the remainder when \\((x + 3)^{2}(x − 4)\\) is divided by \\((x − 1)\\). You do not need to expand the brackets.",
    "options": [
      {
        "text": "\\(−36\\)",
        "correct": false,
        "feedback": "Chose \\(−36\\), by substituting \\(x = 0\\), which gives the constant term.",
        "misconceptionId": "G9-FACTORTHM:d24-A"
      },
      {
        "text": "\\(−20\\)",
        "correct": false,
        "feedback": "Chose \\(−20\\), by substituting \\(x = −1\\) instead of \\(x = 1\\).",
        "misconceptionId": "G9-FACTORTHM:d24-B"
      },
      {
        "text": "\\(−48\\)",
        "correct": true,
        "feedback": "Correct. The remainder is the value at \\(x = 1\\): \\((1 + 3)^{2} × (1 − 4) = 4^{2} × (−3) = −48\\)."
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\), by forgetting to square \\((x + 3)\\).",
        "misconceptionId": "G9-INCOMPLETE:d24-D"
      }
    ],
    "backward": "Products of brackets (earlier in this chapter).",
    "forward": "In a later chapter you use the same substitution to test roots of polynomial equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:d24-A",
        "description": "Chose \\(−36\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = 0\\), which gives the constant term.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d24-B",
        "description": "Chose \\(−20\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = −1\\) instead of \\(x = 1\\).",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d24-D",
        "description": "Chose \\(−12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to square \\((x + 3)\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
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
    "question": "A ball is thrown upwards. Its height \\(h\\) metres after \\(t\\) seconds is \\(h = 15t − 5t^{2}\\). Find \\(h\\) when \\(t = 2\\).",
    "options": [
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\), by adding the terms. The formula has a minus sign: \\(30 − 20\\).",
        "misconceptionId": "G9-WRONGOP:r1-A"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(h = 15 × 2 − 5 × 2^{2} = 30 − 20 = 10\\)."
      },
      {
        "text": "\\(−70\\)",
        "correct": false,
        "feedback": "Chose \\(−70\\), by squaring the whole of \\(5t\\), as in \\((5t)^{2} = 100\\). Only \\(t\\) is squared: \\(5 × 2^{2} = 20\\).",
        "misconceptionId": "G9-PARTIAL:r1-C"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\), by subtracting \\(5\\) from \\(15\\) first and then squaring \\(t\\). Square \\(t\\) first, then subtract: \\(15t − 5t^{2} = 30 − 20\\).",
        "misconceptionId": "G9-WRONGOP:r1-D"
      }
    ],
    "backward": "Substituting into a formula, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you use formulae like this when you draw graphs of curves.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r1-A",
        "description": "Chose \\(50\\)",
        "rootCause": "Wrong Operation Substituted — Adding the terms.",
        "remediation": "The formula has a minus sign: \\(30 − 20\\)."
      },
      {
        "misconceptionId": "G9-PARTIAL:r1-C",
        "description": "Chose \\(−70\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Squaring the whole of \\(5t\\), as in \\((5t)^{2} = 100\\).",
        "remediation": "Only \\(t\\) is squared: \\(5 × 2^{2} = 20\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r1-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(5\\) from \\(15\\) first and then squaring \\(t\\).",
        "remediation": "Square \\(t\\) first, then subtract: \\(15t − 5t^{2} = 30 − 20\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "Three of these values are zeroes of \\(p(x) = x^{3} − 4x^{2} + 3x\\). Which one is not a zero?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), but \\(p(3) = 27 − 36 + 9 = 0\\), so \\(3\\) is a zero. The question asks for the value that is not a zero.",
        "misconceptionId": "G9-WRONGQ:r2-A"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), but \\(p(1) = 1 − 4 + 3 = 0\\), so \\(1\\) is a zero. The question asks for the value that is not a zero.",
        "misconceptionId": "G9-WRONGQ:r2-B"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\), but every term of \\(p(x)\\) contains \\(x\\), so \\(p(0) = 0\\) and \\(0\\) is a zero. The question asks for the value that is not a zero.",
        "misconceptionId": "G9-PARTIAL:r2-C"
      },
      {
        "text": "\\(−4\\)",
        "correct": true,
        "feedback": "Correct. \\(p(−4) = −140\\), which is not \\(0\\), so \\(−4\\) is not a zero. The other three each give \\(p = 0\\)."
      }
    ],
    "backward": "Trying several values in turn, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use zeroes like these to build the factors of a cubic.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r2-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Wrong Value Reported — \\(p(3) = 27 − 36 + 9 = 0\\), so \\(3\\) is a zero.",
        "remediation": "The question asks for the value that is not a zero."
      },
      {
        "misconceptionId": "G9-WRONGQ:r2-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Wrong Value Reported — \\(p(1) = 1 − 4 + 3 = 0\\), so \\(1\\) is a zero.",
        "remediation": "The question asks for the value that is not a zero."
      },
      {
        "misconceptionId": "G9-PARTIAL:r2-C",
        "description": "Chose \\(0\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Every term of \\(p(x)\\) contains \\(x\\), so \\(p(0) = 0\\) and \\(0\\) is a zero.",
        "remediation": "The question asks for the value that is not a zero."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "A wooden cube has side \\(x\\) cm. More of the same material is added to it so that it becomes a cube of side \\((x + 1)\\) cm. Which expression gives the volume added, in cm³?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), by cubing each term: \\((x + 1)^{3}\\) is not \\(x^{3} + 1\\). Expand \\((x + 1)^{2}\\) first, then multiply by \\((x + 1)\\).",
        "misconceptionId": "G9-PARTIAL:r3-A"
      },
      {
        "text": "\\(3x^{2} + 3x + 1\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 1)^{2} = x^{2} + 2x + 1\\), so \\((x + 1)^{3} = (x^{2} + 2x + 1)(x + 1) = x^{3} + 3x^{2} + 3x + 1\\). Taking away \\(x^{3}\\) leaves \\(3x^{2} + 3x + 1\\)."
      },
      {
        "text": "\\(x^{2} + x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + x + 1\\), by squaring each term to get \\(x^{2} + 1\\) before multiplying by \\((x + 1)\\). That drops the middle term: \\((x + 1)^{2} = x^{2} + 2x + 1\\).",
        "misconceptionId": "G9-MIDDLE:r3-C"
      },
      {
        "text": "\\(x^{3} + 3x^{2} + 3x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 3x^{2} + 3x + 1\\), which is the whole volume of the new cube. The question asks for the volume added, so take away \\(x^{3}\\).",
        "misconceptionId": "G9-WRONGQ:r3-D"
      }
    ],
    "backward": "Expanding the product of two brackets (earlier in this chapter).",
    "forward": "In a later chapter (Ch18) you find volumes of compound solids by adding and subtracting.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r3-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Cubing each term: \\((x + 1)^{3}\\) is not \\(x^{3} + 1\\).",
        "remediation": "Expand \\((x + 1)^{2}\\) first, then multiply by \\((x + 1)\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:r3-C",
        "description": "Chose \\(x^{2} + x + 1\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squaring each term to get \\(x^{2} + 1\\) before multiplying by \\((x + 1)\\).",
        "remediation": "That drops the middle term: \\((x + 1)^{2} = x^{2} + 2x + 1\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:r3-D",
        "description": "Chose \\(x^{3} + 3x^{2} + 3x + 1\\)",
        "rootCause": "Wrong Value Reported — It is the whole volume of the new cube.",
        "remediation": "The question asks for the volume added, so take away \\(x^{3}\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Three consecutive whole numbers are \\(x − 1\\), \\(x\\) and \\(x + 1\\). Multiply the three numbers together, then subtract \\(2x\\). Simplify the result.",
    "options": [
      {
        "text": "\\(x^{3} + x\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + x\\), by adding \\(2x\\) instead of taking it away.",
        "misconceptionId": "G9-OPSWAP:r4-A"
      },
      {
        "text": "\\(x^{2} − 2x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 2x − 1\\), by leaving out the middle number \\(x\\). The product is \\((x − 1) × x × (x + 1)\\), three factors.",
        "misconceptionId": "G9-DEGREE:r4-B"
      },
      {
        "text": "\\(x^{3} − x\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} − x\\), by expanding \\((x − 1)(x + 1)\\) as \\(x^{2} + 1\\). It is \\(x^{2} − 1\\), because +\\(x − x = 0\\) and \\(1 × (−1) = −1\\).",
        "misconceptionId": "G9-OTHER:r4-C"
      },
      {
        "text": "\\(x^{3} − 3x\\)",
        "correct": true,
        "feedback": "Correct. \\((x − 1)(x + 1) = x^{2} − 1\\), so the product is \\(x(x^{2} − 1) = x^{3} − x\\). Taking away \\(2x\\) gives \\(x^{3} − 3x\\)."
      }
    ],
    "backward": "The difference of two squares (earlier in this chapter).",
    "forward": "In a later chapter you use expressions like this to prove facts about consecutive numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r4-A",
        "description": "Chose \\(x^{3} + x\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(2x\\) instead of taking it away.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-DEGREE:r4-B",
        "description": "Chose \\(x^{2} − 2x − 1\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Leaving out the middle number \\(x\\).",
        "remediation": "The product is \\((x − 1) × x × (x + 1)\\), three factors."
      },
      {
        "misconceptionId": "G9-OTHER:r4-C",
        "description": "Chose \\(x^{3} − x\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Expanding \\((x − 1)(x + 1)\\) as \\(x^{2} + 1\\).",
        "remediation": "It is \\(x^{2} − 1\\), because +\\(x − x = 0\\) and \\(1 × (−1) = −1\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(x^{4} − 16\\).",
    "options": [
      {
        "text": "\\((x^{2} + 4)(x − 2)(x + 2)\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{4} = (x^{2})^{2}\\) and \\(16 = 4^{2}\\), so \\(x^{4} − 16 = (x^{2} − 4)(x^{2} + 4)\\). Then \\(x^{2} − 4 = (x − 2)(x + 2)\\), which gives \\((x^{2} + 4)(x − 2)(x + 2)\\). The factor \\(x^{2} + 4\\) cannot be factorised."
      },
      {
        "text": "\\((x^{2} − 4)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x^{2} − 4)^{2}\\), treating it as a perfect square. Expanding gives \\(x^{4} − 8x^{2} + 16\\), not the original.",
        "misconceptionId": "G9-IDENTITY:r5-B"
      },
      {
        "text": "\\((x^{2} − 2)(x^{2} + 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x^{2} − 2)(x^{2} + 2)\\), using \\(2\\) where the square root of \\(16\\) is needed, which is \\(4\\). Expanding gives \\(x^{4} − 4\\), not the original.",
        "misconceptionId": "G9-OTHER:r5-C"
      },
      {
        "text": "\\((x − 2)^{4}\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2)^{4}\\), treating it as a fourth power of one bracket. Expanding gives \\(x^{4} − 8x^{3} + 24x^{2} − 32x + 16\\), which has extra terms.",
        "misconceptionId": "G9-INDEX:r5-D"
      }
    ],
    "backward": "The power of a power, from the laws of indices (Ch1).",
    "forward": "Later in this chapter you use repeated differences of squares to factorise higher powers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:r5-B",
        "description": "Chose \\((x^{2} − 4)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating it as a perfect square.",
        "remediation": "Expanding gives \\(x^{4} − 8x^{2} + 16\\), not the original."
      },
      {
        "misconceptionId": "G9-OTHER:r5-C",
        "description": "Chose \\((x^{2} − 2)(x^{2} + 2)\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Using \\(2\\) where the square root of \\(16\\) is needed, which is \\(4\\).",
        "remediation": "Expanding gives \\(x^{4} − 4\\), not the original."
      },
      {
        "misconceptionId": "G9-INDEX:r5-D",
        "description": "Chose \\((x − 2)^{4}\\)",
        "rootCause": "Exponent Rule Confused — Treating it as a fourth power of one bracket.",
        "remediation": "Expanding gives \\(x^{4} − 8x^{3} + 24x^{2} − 32x + 16\\), which has extra terms."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "A square card has side \\((x + 8)\\) cm. A square of side \\(2\\) cm is cut from one corner. Which expression gives the area of card that is left, fully factorised?",
    "options": [
      {
        "text": "\\((x − 2)(x + 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2)(x + 2)\\), by using \\(x\\) as the side of the card. The side is \\((x + 8)\\), so the area left is \\((x + 8)^{2} − 2^{2}\\).",
        "misconceptionId": "G9-AREA:r6-A"
      },
      {
        "text": "\\((x + 6)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x + 6)^{2}\\), by taking \\(2\\) off the side before squaring. The cut-out is a whole square of area \\(2^{2} = 4\\) cm², taken off the big square.",
        "misconceptionId": "G9-AREA:r6-B"
      },
      {
        "text": "\\(x^{2} + 16x + 62\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 16x + 62\\), by taking away \\(2\\) instead of \\(2^{2} = 4\\). The cut-out square has side \\(2\\) cm, so its area is \\(4\\) cm².",
        "misconceptionId": "G9-WRONGOP:r6-C"
      },
      {
        "text": "\\((x + 6)(x + 10)\\)",
        "correct": true,
        "feedback": "Correct. The area left is \\((x + 8)^{2} − 2^{2}\\), a difference of two squares: \\((x + 8 − 2)(x + 8 + 2) = (x + 6)(x + 10)\\)."
      }
    ],
    "backward": "The difference of two squares (earlier in this chapter).",
    "forward": "In a later chapter you factorise like this to simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:r6-A",
        "description": "Chose \\((x − 2)(x + 2)\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Using \\(x\\) as the side of the card.",
        "remediation": "The side is \\((x + 8)\\), so the area left is \\((x + 8)^{2} − 2^{2}\\)."
      },
      {
        "misconceptionId": "G9-AREA:r6-B",
        "description": "Chose \\((x + 6)^{2}\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Taking \\(2\\) off the side before squaring.",
        "remediation": "The cut-out is a whole square of area \\(2^{2} = 4\\) cm², taken off the big square."
      },
      {
        "misconceptionId": "G9-WRONGOP:r6-C",
        "description": "Chose \\(x^{2} + 16x + 62\\)",
        "rootCause": "Wrong Operation Substituted — Taking away \\(2\\) instead of \\(2^{2} = 4\\).",
        "remediation": "The cut-out square has side \\(2\\) cm, so its area is \\(4\\) cm²."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "A rectangle has area \\(x^{2} + 6x + 5\\) cm² and width \\((x + 1)\\) cm. Which expression gives its perimeter in cm?",
    "options": [
      {
        "text": "\\(2x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(2x + 6\\), by adding the length and the width once. The perimeter goes all the way round: twice the length plus twice the width.",
        "misconceptionId": "G9-WRONGOP:r7-A"
      },
      {
        "text": "\\(4x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(4x + 4\\), by using the width \\((x + 1)\\) for all four sides. The other side is \\((x + 5)\\), because \\(1 × 5 = 5\\).",
        "misconceptionId": "G9-REARRANGE:r7-B"
      },
      {
        "text": "\\(x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(x + 5\\), which is the length. The question asks for the perimeter, \\(2(x + 1) + 2(x + 5)\\).",
        "misconceptionId": "G9-WRONGQ:r7-C"
      },
      {
        "text": "\\(4x + 12\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 6x + 5 = (x + 1)(x + 5)\\), so the length is \\((x + 5)\\). Perimeter = \\(2(x + 1) + 2(x + 5) = 4x + 12\\)."
      }
    ],
    "backward": "Factorising quadratics (earlier in this chapter).",
    "forward": "In a later chapter (Ch3) you simplify algebraic fractions by factorising and cancelling in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r7-A",
        "description": "Chose \\(2x + 6\\)",
        "rootCause": "Wrong Operation Substituted — Adding the length and the width once.",
        "remediation": "The perimeter goes all the way round: twice the length plus twice the width."
      },
      {
        "misconceptionId": "G9-REARRANGE:r7-B",
        "description": "Chose \\(4x + 4\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Using the width \\((x + 1)\\) for all four sides.",
        "remediation": "The other side is \\((x + 5)\\), because \\(1 × 5 = 5\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:r7-C",
        "description": "Chose \\(x + 5\\)",
        "rootCause": "Wrong Value Reported — It is the length.",
        "remediation": "The question asks for the perimeter, \\(2(x + 1) + 2(x + 5)\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "A learner factorises \\(2x^{2} + 5x + 2\\) and checks the answer by expanding. Step 1: \\(2x^{2} + 5x + 2 = (2x + 1)(x + 2)\\); Step 2: \\((2x + 1)(x + 2) = 2x^{2} + 4x + x + 2\\); Step 3: \\(2x^{2} + 4x + x + 2 = 2x^{2} + 3x + 2\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: the \\(x\\) terms \\(4x\\) and \\(x\\) add to \\(5x\\), not \\(3x\\). The mistake is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it gives two brackets that multiply to the right quadratic. The first line that does not follow is Step 3.",
        "misconceptionId": "G9-STEP:r8-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the \\(x\\) terms \\(4x\\) and \\(x\\) add to \\(5x\\), not \\(3x\\).",
        "misconceptionId": "G9-STEP:r8-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it multiplies out the two brackets correctly. The first line that does not follow is Step 3.",
        "misconceptionId": "G9-STEP:r8-D"
      }
    ],
    "backward": "Checking a factorisation by expanding, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you factorise first and then cancel when you simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r8-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it gives two brackets that multiply to the right quadratic.",
        "remediation": "The first line that does not follow is Step 3."
      },
      {
        "misconceptionId": "G9-STEP:r8-C",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the \\(x\\) terms \\(4x\\) and \\(x\\) add to \\(5x\\), not \\(3x\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r8-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it multiplies out the two brackets correctly.",
        "remediation": "The first line that does not follow is Step 3."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Let \\(x\\) be any whole number. Simplify \\((2x + 1)^{2} − (2x − 1)^{2}\\). What is the result?",
    "options": [
      {
        "text": "\\(8x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(8x + 2\\), by adding the \\(1s\\). The \\(1^{2} = 1\\) in each square cancels: \\(1 − 1 = 0\\).",
        "misconceptionId": "G9-WRONGOP:r9-A"
      },
      {
        "text": "\\(4x\\)",
        "correct": false,
        "feedback": "Chose \\(4x\\), by using \\(2 × 2x × 1\\) once. Each square has a middle term of ±\\(4x\\), and subtracting them gives \\(4x − (−4x) = 8x\\).",
        "misconceptionId": "G9-MIDDLE:r9-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), by subtracting inside the brackets first and then squaring: \\((2x + 1 − 2x + 1)^{2}\\). Square each bracket first, then subtract.",
        "misconceptionId": "G9-WRONGOP:r9-C"
      },
      {
        "text": "\\(8x\\)",
        "correct": true,
        "feedback": "Correct. \\((2x + 1)^{2} = 4x^{2} + 4x + 1\\) and \\((2x − 1)^{2} = 4x^{2} − 4x + 1\\). Subtracting leaves \\(8x\\), so the difference is always a multiple of \\(8\\)."
      }
    ],
    "backward": "The identity \\((a + b)^{2} = a^{2} + 2ab + b^{2}\\) (earlier in this chapter).",
    "forward": "In a later chapter you use algebra like this to prove that a statement is always true.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r9-A",
        "description": "Chose \\(8x + 2\\)",
        "rootCause": "Wrong Operation Substituted — Adding the \\(1s\\).",
        "remediation": "The \\(1^{2} = 1\\) in each square cancels: \\(1 − 1 = 0\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:r9-B",
        "description": "Chose \\(4x\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using \\(2 × 2x × 1\\) once.",
        "remediation": "Each square has a middle term of ±\\(4x\\), and subtracting them gives \\(4x − (−4x) = 8x\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r9-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting inside the brackets first and then squaring: \\((2x + 1 − 2x + 1)^{2}\\).",
        "remediation": "Square each bracket first, then subtract."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "The identity \\(a^{3} + b^{3} + c^{3} − 3abc = (a + b + c)(a^{2} + b^{2} + c^{2} − ab − bc − ca)\\) holds for all numbers \\(a\\), \\(b\\) and \\(c\\). Use it to find \\((−16)^{3} + 9^{3} + 7^{3}\\) without working out any of the cubes.",
    "options": [
      {
        "text": "\\(−1008\\)",
        "correct": false,
        "feedback": "Chose \\(−1008\\), which is \\(abc\\). When \\(a + b + c = 0\\), \\(a^{3} + b^{3} + c^{3} = 3abc\\), three times this product.",
        "misconceptionId": "G9-WRONGOP:r10-A"
      },
      {
        "text": "\\(3024\\)",
        "correct": false,
        "feedback": "Chose \\(3024\\), which has the wrong sign. One of the three numbers is negative, so the product \\(3abc\\) is negative.",
        "misconceptionId": "G9-SIGN:r10-B"
      },
      {
        "text": "\\(−3024\\)",
        "correct": true,
        "feedback": "Correct. The numbers add to \\(0\\): \\((−16) + 9 + 7 = 0\\). Since \\(a^{3} + b^{3} + c^{3} − 3abc = (a + b + c)(a^{2} + b^{2} + c^{2} − ab − bc − ca)\\), when \\(a + b + c = 0\\) the cubes add to \\(3abc\\): \\(3 × (−16) × 9 × 7 = −3024\\)."
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\), using \\(a + b + c = 0\\) to say that the cubes also add to \\(0\\). The identity gives \\(a^{3} + b^{3} + c^{3} − 3abc = 0\\), so the cubes add to \\(3abc\\).",
        "misconceptionId": "G9-IDENTITY:r10-D"
      }
    ],
    "backward": "Multiplying numbers with signs, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Ch11) you check short proofs and decide whether a statement is always true.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r10-A",
        "description": "Chose \\(−1008\\)",
        "rootCause": "Wrong Operation Substituted — It is \\(abc\\).",
        "remediation": "When \\(a + b + c = 0\\), \\(a^{3} + b^{3} + c^{3} = 3abc\\), three times this product."
      },
      {
        "misconceptionId": "G9-SIGN:r10-B",
        "description": "Chose \\(3024\\)",
        "rootCause": "Sign Error (Negative Numbers) — It has the wrong sign.",
        "remediation": "One of the three numbers is negative, so the product \\(3abc\\) is negative."
      },
      {
        "misconceptionId": "G9-IDENTITY:r10-D",
        "description": "Chose \\(0\\)",
        "rootCause": "Algebraic Identity Misapplied — Using \\(a + b + c = 0\\) to say that the cubes also add to \\(0\\).",
        "remediation": "The identity gives \\(a^{3} + b^{3} + c^{3} − 3abc = 0\\), so the cubes add to \\(3abc\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "\\(f(x) = (x + 2)^{2} − (x − 2)^{2}\\) is divided by \\((x − 7)\\). What is the remainder?",
    "options": [
      {
        "text": "\\(−56\\)",
        "correct": false,
        "feedback": "Chose \\(−56\\), by working out \\(f(−7)\\). Dividing by \\((x − 7)\\) gives the remainder \\(f(7)\\).",
        "misconceptionId": "G9-FACTORTHM:r11-A"
      },
      {
        "text": "\\(56\\)",
        "correct": true,
        "feedback": "Correct. Simplify first: \\(f(x) = 8x\\). By the remainder theorem the remainder is \\(f(7) = 8 × 7 = 56\\)."
      },
      {
        "text": "\\(106\\)",
        "correct": false,
        "feedback": "Chose \\(106\\), by adding the two squares. \\(f(7) = (7 + 2)^{2} − (7 − 2)^{2}\\): the second square is taken away.",
        "misconceptionId": "G9-WRONGOP:r11-C"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\), by keeping the \\(4s\\). In \\((x + 2)^{2} − (x − 2)^{2}\\) the \\(2^{2}\\) terms cancel, leaving \\(8x\\).",
        "misconceptionId": "G9-CANCEL:r11-D"
      }
    ],
    "backward": "The remainder theorem (earlier in this chapter).",
    "forward": "In a later chapter you use the factor theorem to find where a cubic graph meets the \\(x\\)-axis.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:r11-A",
        "description": "Chose \\(−56\\)",
        "rootCause": "Factor Theorem Not Verified — Working out \\(f(−7)\\).",
        "remediation": "Dividing by \\((x − 7)\\) gives the remainder \\(f(7)\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-C",
        "description": "Chose \\(106\\)",
        "rootCause": "Wrong Operation Substituted — Adding the two squares.",
        "remediation": "\\(f(7) = (7 + 2)^{2} − (7 − 2)^{2}\\): the second square is taken away."
      },
      {
        "misconceptionId": "G9-CANCEL:r11-D",
        "description": "Chose \\(64\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Keeping the \\(4s\\).",
        "remediation": "In \\((x + 2)^{2} − (x − 2)^{2}\\) the \\(2^{2}\\) terms cancel, leaving \\(8x\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "The remainder when \\(x^{3} − 3x^{2} + kx − 4\\) is divided by \\((x + 3)\\) is \\(−40\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. The remainder is \\(f(−3) = −40\\). Substituting \\(x = −3\\) gives \\(−3k − 58 = −40\\), so \\(k = −6\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), by solving \\(−3k − 58 = −40\\) with a sign slip, so \\(k = 6\\). Move the number term to the other side and change its sign before dividing.",
        "misconceptionId": "G9-SIGN:r12-B"
      },
      {
        "text": "\\(−\\frac{58}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{58}{3}\\), by setting the value at \\(x = −3\\) equal to \\(0\\) instead of to the remainder \\(−40\\).",
        "misconceptionId": "G9-FACTORTHM:r12-C"
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\), by substituting \\(x = 3\\). The divisor \\((x + 3)\\) is zero when \\(x = −3\\).",
        "misconceptionId": "G9-FACTORTHM:r12-D"
      }
    ],
    "backward": "The remainder theorem (earlier in this chapter).",
    "forward": "In a later chapter (Ch6) you solve a pair of simultaneous equations, which lets you find two unknown coefficients from two remainders.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r12-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Solving \\(−3k − 58 = −40\\) with a sign slip, so \\(k = 6\\).",
        "remediation": "Move the number term to the other side and change its sign before dividing."
      },
      {
        "misconceptionId": "G9-FACTORTHM:r12-C",
        "description": "Chose \\(−\\frac{58}{3}\\)",
        "rootCause": "Factor Theorem Not Verified — Setting the value at \\(x = −3\\) equal to \\(0\\) instead of to the remainder \\(−40\\).",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-FACTORTHM:r12-D",
        "description": "Chose \\(−12\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = 3\\).",
        "remediation": "The divisor \\((x + 3)\\) is zero when \\(x = −3\\)."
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
  title: "Polynomials, Identities and Factorising — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Polynomial basics and substitution, collecting and expanding, factorising, the standard identities, and the remainder and factor theorems — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This diagnostic mixes the ideas. Some questions describe a situation, such as a card, a box or a ball, and you write the expression yourself. Some ask you to choose the quickest method, and some give you a result and ask you to work backwards. Before you calculate, decide what the question is really asking and which topics it needs, then plan the order of your steps. There is no calculator and no time limit: the thinking is the point. If you get stuck, look for the common factor or the pattern you can see first.</p><p>A question may show a learner's working: look for the first line that is not equal to the line before it. You will meet all six topics, mixed together, and some items need two of them at once.</p>",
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
