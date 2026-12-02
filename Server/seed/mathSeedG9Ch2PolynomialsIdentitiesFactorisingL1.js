// Polynomials, Identities and Factorising — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-polynomials-identities-factorising-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch2PolynomialsIdentitiesFactorisingL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-2-polynomials-identities-factorising";
const CHAPTER_NAME = "Polynomials, Identities and Factorising";
const LEVEL = 1;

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
    "question": "What is the degree of \\(−2x^{3} − 3x^{2} + 4x − 2\\)?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), counting the powers from \\(0\\) up to \\(3\\). The degree is the highest power itself, \\(3\\).",
        "misconceptionId": "G9-INDEX:w1-A"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), adding all the powers: \\(3 + 2 + 1 + 0\\). The degree is only the largest power, \\(3\\).",
        "misconceptionId": "G9-INDEX:w1-B"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. The degree is the highest power of \\(x\\). The highest power here is \\(x^{3}\\), so the degree is \\(3\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), which is the power in the second term. The degree is the highest power, and that is \\(3\\).",
        "misconceptionId": "G9-WRONGQ:w1-D"
      }
    ],
    "retryHint": "Ignore the numbers in front and compare the powers of \\(x\\). The degree is the largest power, wherever that term is written.",
    "backward": "Powers of a letter, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the degree tells you how high the power of an expansion or a quotient will be.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w1-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Exponent Rule Confused — Counting the powers from \\(0\\) up to \\(3\\).",
        "remediation": "The degree is the highest power itself, \\(3\\)."
      },
      {
        "misconceptionId": "G9-INDEX:w1-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Exponent Rule Confused — Adding all the powers: \\(3 + 2 + 1 + 0\\).",
        "remediation": "The degree is only the largest power, \\(3\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:w1-D",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Value Reported — It is the power in the second term.",
        "remediation": "The degree is the highest power, and that is \\(3\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(x^{2} + 8x + 12\\) completely.",
    "options": [
      {
        "text": "\\((x + 3)(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 3)(x + 5)\\), using \\(3\\) and \\(5\\), which add to \\(8\\) but multiply to \\(15\\), not \\(12\\).",
        "misconceptionId": "G9-FACTORPAIR:w2-A"
      },
      {
        "text": "\\((x − 6)(x − 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 6)(x − 2)\\), the signs the wrong way round. Expanding gives \\(x^{2} − 8x + 12\\), not the original.",
        "misconceptionId": "G9-ROUND:w2-B"
      },
      {
        "text": "\\((x − 2)(x + 6)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2)(x + 6)\\), changing the sign of one number. Expanding gives \\(x^{2} + 4x − 12\\), not the original.",
        "misconceptionId": "G9-SIGN:w2-C"
      },
      {
        "text": "\\((x + 2)(x + 6)\\)",
        "correct": true,
        "feedback": "Correct. Find two numbers that multiply to \\(12\\) and add to \\(8\\): \\(2\\) and \\(6\\). So \\(x^{2} + 8x + 12 = (x + 2)(x + 6)\\)."
      }
    ],
    "retryHint": "Both numbers are positive here. List the factor pairs of the last term and pick the pair that adds to the number in front of \\(x\\).",
    "backward": "Factor pairs of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise quadratics with a number in front of \\(x^{2}\\) using the same idea.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORPAIR:w2-A",
        "description": "Chose \\((x + 3)(x + 5)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Using \\(3\\) and \\(5\\), which add to \\(8\\) but multiply to \\(15\\), not \\(12\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-ROUND:w2-B",
        "description": "Chose \\((x − 6)(x − 2)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(x^{2} − 8x + 12\\), not the original."
      },
      {
        "misconceptionId": "G9-SIGN:w2-C",
        "description": "Chose \\((x − 2)(x + 6)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(x^{2} + 4x − 12\\), not the original."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Simplify \\((−x^{2} − 6x − 2) + (6x^{2} − 5x + 3)\\).",
    "options": [
      {
        "text": "\\(5x^{2} − 11x\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2} − 11x\\), by leaving out the constants. They are added as well: \\(−2 + 3 = 1\\).",
        "misconceptionId": "G9-INCOMPLETE:w3-A"
      },
      {
        "text": "\\(−6x^{2} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(−6x^{2} + 1\\), by adding the \\(x^{2}\\) terms and the \\(x\\) terms together as if they were like terms. Only terms with the same power of \\(x\\) can be combined.",
        "misconceptionId": "G9-WRONGOP:w3-B"
      },
      {
        "text": "\\(5x^{4} − 11x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{4} − 11x + 1\\), by adding the powers as well, which turns \\(x^{2}\\) into \\(x^{4}\\). Adding like terms changes the coefficient, not the power, so the \\(x^{2}\\) terms give \\(5x^{2}\\).",
        "misconceptionId": "G9-INDEX:w3-C"
      },
      {
        "text": "\\(5x^{2} − 11x + 1\\)",
        "correct": true,
        "feedback": "Correct. Collect like terms: the \\(x^{2}\\) terms give \\(−1 + 6 = 5\\), the \\(x\\) terms give \\(−6 + (−5) = −11\\) and the constants give \\(−2 + 3 = 1\\)."
      }
    ],
    "retryHint": "Put the terms with the same power of \\(x\\) together and add their coefficients, keeping every sign.",
    "backward": "Collecting like terms, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you collect like terms after every expansion.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w3-A",
        "description": "Chose \\(5x^{2} − 11x\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Leaving out the constants.",
        "remediation": "They are added as well: \\(−2 + 3 = 1\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:w3-B",
        "description": "Chose \\(−6x^{2} + 1\\)",
        "rootCause": "Wrong Operation Substituted — Adding the \\(x^{2}\\) terms and the \\(x\\) terms together as if they were like terms.",
        "remediation": "Only terms with the same power of \\(x\\) can be combined."
      },
      {
        "misconceptionId": "G9-INDEX:w3-C",
        "description": "Chose \\(5x^{4} − 11x + 1\\)",
        "rootCause": "Exponent Rule Confused — Adding the powers as well, which turns \\(x^{2}\\) into \\(x^{4}\\).",
        "remediation": "Adding like terms changes the coefficient, not the power, so the \\(x^{2}\\) terms give \\(5x^{2}\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((x + 2)^{2}\\).",
    "options": [
      {
        "text": "\\(x^{2} + 2x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 2x + 4\\), using \\(2x\\) for the middle term. The middle term is twice the product, \\(4x\\).",
        "misconceptionId": "G9-MIDDLE:w4-A"
      },
      {
        "text": "\\(x^{2} + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 4\\), squaring each term and leaving out the middle term. \\((x + 2)^{2}\\) means \\((x + 2)(x + 2)\\), so there is a middle term \\(4x\\).",
        "misconceptionId": "G9-MIDDLE:w4-B"
      },
      {
        "text": "\\(x^{2} + 4x + 4\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a + b)^{2} = a^{2} + 2ab + b^{2}\\) with \\(a = x\\) and \\(b = 2\\) gives \\(x^{2} + 4x + 4\\)."
      },
      {
        "text": "\\(x^{2} − 4x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4x + 4\\), getting the sign of the middle term wrong. It has the same sign as the term \\(2\\) in the bracket.",
        "misconceptionId": "G9-MIDDLE:w4-D"
      }
    ],
    "retryHint": "Write the bracket twice and multiply term by term, or use the pattern for \\((a + b)^{2}\\). The middle term is twice the product of the two terms.",
    "backward": "Multiplying a bracket by itself, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you reverse this identity to factorise perfect squares.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:w4-A",
        "description": "Chose \\(x^{2} + 2x + 4\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using \\(2x\\) for the middle term.",
        "remediation": "The middle term is twice the product, \\(4x\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:w4-B",
        "description": "Chose \\(x^{2} + 4\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squaring each term and leaving out the middle term.",
        "remediation": "\\((x + 2)^{2}\\) means \\((x + 2)(x + 2)\\), so there is a middle term \\(4x\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:w4-D",
        "description": "Chose \\(x^{2} − 4x + 4\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Getting the sign of the middle term wrong.",
        "remediation": "It has the same sign as the term \\(2\\) in the bracket."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "What is the highest common factor of \\(20x^{3}\\) and \\(15x^{4}\\)?",
    "options": [
      {
        "text": "\\(20x^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(20x^{3}\\), by using the larger coefficient, \\(20\\). It does not divide the other term; the highest common factor of the numbers is \\(5\\).",
        "misconceptionId": "G9-DEGREE:w5-A"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\), by finding the common number but leaving out \\(x^{3}\\). Both terms contain \\(x^{3}\\).",
        "misconceptionId": "G9-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(5x^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{4}\\), by taking the larger power. The highest common factor uses the smaller power of \\(x\\), which is \\(x^{3}\\).",
        "misconceptionId": "G9-INDEX:w5-C"
      },
      {
        "text": "\\(5x^{3}\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor of the numbers \\(20\\) and \\(15\\) is \\(5\\). The highest power of \\(x\\) that divides both terms is \\(x^{3}\\). So the highest common factor is \\(5x^{3}\\)."
      }
    ],
    "retryHint": "Find the highest common factor of the two numbers, then the smaller of the two powers of \\(x\\).",
    "backward": "Highest common factor of two numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you take this factor out of a whole expression.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:w5-A",
        "description": "Chose \\(20x^{3}\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Using the larger coefficient, \\(20\\).",
        "remediation": "It does not divide the other term; the highest common factor of the numbers is \\(5\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w5-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Finding the common number but leaving out \\(x^{3}\\).",
        "remediation": "Both terms contain \\(x^{3}\\)."
      },
      {
        "misconceptionId": "G9-INDEX:w5-C",
        "description": "Chose \\(5x^{4}\\)",
        "rootCause": "Exponent Rule Confused — Taking the larger power.",
        "remediation": "The highest common factor uses the smaller power of \\(x\\), which is \\(x^{3}\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "In \\(−5x^{4} − 2x^{3} − 5x^{2} − 5x − 1\\), what is the coefficient of \\(x^{2}\\)?",
    "options": [
      {
        "text": "\\(−5\\)",
        "correct": true,
        "feedback": "Correct. The term in \\(x^{2}\\) is \\(−5x^{2}\\), so the coefficient is \\(−5\\), sign included."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), which is the power of \\(x\\), not the number in front. The coefficient is the number multiplying \\(x^{2}\\).",
        "misconceptionId": "G9-WRONGQ:w6-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\), dropping the minus sign. The sign belongs to the term, so the coefficient is \\(−5\\).",
        "misconceptionId": "G9-SIGN:w6-C"
      },
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\), which is the constant term, a number on its own. The coefficient of \\(x^{2}\\) is the number multiplying it.",
        "misconceptionId": "G9-PARTIAL:w6-D"
      }
    ],
    "retryHint": "Find the term with exactly that power of \\(x\\) and read the number in front of it, keeping its sign.",
    "backward": "Reading the terms of an expression, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you read one coefficient from an expansion to check your working.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w6-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Value Reported — It is the power of \\(x\\), not the number in front.",
        "remediation": "The coefficient is the number multiplying \\(x^{2}\\)."
      },
      {
        "misconceptionId": "G9-SIGN:w6-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropping the minus sign.",
        "remediation": "The sign belongs to the term, so the coefficient is \\(−5\\)."
      },
      {
        "misconceptionId": "G9-PARTIAL:w6-D",
        "description": "Chose \\(−1\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It is the constant term, a number on its own.",
        "remediation": "The coefficient of \\(x^{2}\\) is the number multiplying it."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Which pair of numbers has product \\(−6\\) and sum \\(1\\)?",
    "options": [
      {
        "text": "\\(4\\) and \\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(−3\\), which add to \\(1\\) but multiply to \\(−12\\), not \\(−6\\).",
        "misconceptionId": "G9-FACTORPAIR:w7-A"
      },
      {
        "text": "\\(1\\) and \\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) and \\(−6\\), which multiply to \\(−6\\) but add to \\(−5\\), not \\(1\\).",
        "misconceptionId": "G9-FACTORPAIR:w7-B"
      },
      {
        "text": "\\(−2\\) and \\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\) and \\(−3\\), which multiply to \\(6\\) and add to \\(−5\\). Neither matches.",
        "misconceptionId": "G9-FACTORPAIR:w7-C"
      },
      {
        "text": "\\(3\\) and \\(−2\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × (−2) = −6\\) and \\(3 + (−2) = 1\\), so the pair is \\(3\\) and \\(−2\\)."
      }
    ],
    "retryHint": "Check each pair twice: multiply the two numbers, then add them. Both results must match.",
    "backward": "Calculating with negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use this pair to split the middle term of harder quadratics.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORPAIR:w7-A",
        "description": "Chose \\(4\\) and \\(−3\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It add to \\(1\\) but multiply to \\(−12\\), not \\(−6\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:w7-B",
        "description": "Chose \\(1\\) and \\(−6\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It multiply to \\(−6\\) but add to \\(−5\\), not \\(1\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:w7-C",
        "description": "Chose \\(−2\\) and \\(−3\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It multiply to \\(6\\) and add to \\(−5\\).",
        "remediation": "Neither matches."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand and simplify \\((x − 9)(x + 9)\\).",
    "options": [
      {
        "text": "\\(x^{2} − 9\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 9\\), not squaring the second term. \\(9^{2} = 81\\).",
        "misconceptionId": "G9-PARTIAL:w8-A"
      },
      {
        "text": "\\(x^{2} + 81\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 81\\), adding the squares. The last term is \\(−9 × 9\\), which is negative: \\(−81\\).",
        "misconceptionId": "G9-WRONGOP:w8-B"
      },
      {
        "text": "\\(x^{2} − 18x + 81\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 18x + 81\\), treating it as a square. There are two different brackets, so the middle terms cancel.",
        "misconceptionId": "G9-MIDDLE:w8-C"
      },
      {
        "text": "\\(x^{2} − 81\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a − b)(a + b) = a^{2} − b^{2}\\) with \\(a = x\\) and \\(b = 9\\) gives \\(x^{2} − 81\\). The middle terms cancel."
      }
    ],
    "retryHint": "Multiply out and watch the two middle terms cancel. What is left is the first term squared minus the last term squared.",
    "backward": "Multiplying brackets that differ only in sign, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the same pattern to work out products such as \\(97 × 103\\) without a calculator.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w8-A",
        "description": "Chose \\(x^{2} − 9\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Not squaring the second term.",
        "remediation": "\\(9^{2} = 81\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:w8-B",
        "description": "Chose \\(x^{2} + 81\\)",
        "rootCause": "Wrong Operation Substituted — Adding the squares.",
        "remediation": "The last term is \\(−9 × 9\\), which is negative: \\(−81\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:w8-C",
        "description": "Chose \\(x^{2} − 18x + 81\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Treating it as a square.",
        "remediation": "There are two different brackets, so the middle terms cancel."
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
    "question": "One of these expressions is a binomial. Which is it?",
    "options": [
      {
        "text": "\\(−x^{2} − 6x\\)",
        "correct": true,
        "feedback": "Correct. A binomial is a polynomial with exactly \\(2\\) terms. This expression has \\(2\\)."
      },
      {
        "text": "\\(5x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2}\\), but it has \\(1\\) term, so it is a monomial. A binomial has exactly \\(2\\) terms.",
        "misconceptionId": "G9-OTHER:d1-B"
      },
      {
        "text": "\\(5x^{2} + \\frac{5}{x}\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2} + \\frac{5}{x}\\), but it has \\(x\\) in a denominator, which is a power of \\(x\\) below zero, so it is not a polynomial and cannot be called a binomial, even though it has two terms.",
        "misconceptionId": "G9-INDEX:d1-C"
      },
      {
        "text": "\\(6x^{4} − 2x^{3} + 3\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{4} − 2x^{3} + 3\\), but it has \\(3\\) terms, so it is a trinomial. A binomial has exactly \\(2\\) terms.",
        "misconceptionId": "G9-OTHER:d1-D"
      }
    ],
    "backward": "Counting the terms of an expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you factorise binomials and trinomials in the top and bottom of algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d1-B",
        "description": "Chose \\(5x^{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It has \\(1\\) term, so it is a monomial.",
        "remediation": "A binomial has exactly \\(2\\) terms."
      },
      {
        "misconceptionId": "G9-INDEX:d1-C",
        "description": "Chose \\(5x^{2} + \\frac{5}{x}\\)",
        "rootCause": "Exponent Rule Confused — It has \\(x\\) in a denominator, which is a power of \\(x\\) below zero, so it is not a polynomial and cannot be called a binomial, even though it has two terms.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-OTHER:d1-D",
        "description": "Chose \\(6x^{4} − 2x^{3} + 3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It has \\(3\\) terms, so it is a trinomial.",
        "remediation": "A binomial has exactly \\(2\\) terms."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(x^{2} + 7x − 18\\) completely.",
    "options": [
      {
        "text": "\\((x − 1)(x + 8)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 1)(x + 8)\\), using \\(−1\\) and \\(8\\), which add to \\(7\\) but multiply to \\(−8\\), not \\(−18\\).",
        "misconceptionId": "G9-FACTORPAIR:d2-A"
      },
      {
        "text": "\\((x + 2)(x + 9)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 2)(x + 9)\\), changing the sign of one number. Expanding gives \\(x^{2} + 11x + 18\\), not the original.",
        "misconceptionId": "G9-SIGN:d2-B"
      },
      {
        "text": "\\((x − 2)(x + 9)\\)",
        "correct": true,
        "feedback": "Correct. Find two numbers that multiply to \\(−18\\) and add to \\(7\\): \\(−2\\) and \\(9\\). So \\(x^{2} + 7x − 18 = (x − 2)(x + 9)\\)."
      },
      {
        "text": "\\((x − 18)(x + 1)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 18)(x + 1)\\), using \\(−18\\) and \\(1\\), which multiply to \\(−18\\) but add to \\(−17\\), not \\(7\\).",
        "misconceptionId": "G9-FACTORPAIR:d2-D"
      }
    ],
    "backward": "Adding numbers with different signs, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise mixed-sign quadratics that have a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORPAIR:d2-A",
        "description": "Chose \\((x − 1)(x + 8)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Using \\(−1\\) and \\(8\\), which add to \\(7\\) but multiply to \\(−8\\), not \\(−18\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-SIGN:d2-B",
        "description": "Chose \\((x + 2)(x + 9)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(x^{2} + 11x + 18\\), not the original."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:d2-D",
        "description": "Chose \\((x − 18)(x + 1)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Using \\(−18\\) and \\(1\\), which multiply to \\(−18\\) but add to \\(−17\\), not \\(7\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Expand \\(5x^{2}(−3x + 1)\\).",
    "options": [
      {
        "text": "\\(2x^{3} + 6x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{3} + 6x^{2}\\), by adding the coefficients instead of multiplying them. Multiply every term inside the bracket by \\(5x^{2}\\).",
        "misconceptionId": "G9-OPSWAP:d3-A"
      },
      {
        "text": "\\(−15x^{3} + 5x^{2}\\)",
        "correct": true,
        "feedback": "Correct. Multiply every term in the bracket by \\(5x^{2}\\): \\(5x^{2} × (−3x) = −15x^{3}\\); \\(5x^{2} × (1) = 5x^{2}\\). The result is \\(−15x^{3} + 5x^{2}\\)."
      },
      {
        "text": "\\(−15x^{3} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(−15x^{3} + 1\\), by forgetting to multiply the last term. Every term inside the bracket is multiplied, including the last.",
        "misconceptionId": "G9-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(−15x^{2} + 5\\)",
        "correct": false,
        "feedback": "Chose \\(−15x^{2} + 5\\), by writing the new powers as the product of the old ones. When you multiply by \\(x^{2}\\) you add \\(2\\) to each power.",
        "misconceptionId": "G9-INDEX:d3-D"
      }
    ],
    "backward": "Multiplying a term over a bracket, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you factorise by taking out a common factor, which is this step run backwards.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d3-A",
        "description": "Chose \\(2x^{3} + 6x^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Adding the coefficients instead of multiplying them.",
        "remediation": "Multiply every term inside the bracket by \\(5x^{2}\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d3-C",
        "description": "Chose \\(−15x^{3} + 1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to multiply the last term.",
        "remediation": "Every term inside the bracket is multiplied, including the last."
      },
      {
        "misconceptionId": "G9-INDEX:d3-D",
        "description": "Chose \\(−15x^{2} + 5\\)",
        "rootCause": "Exponent Rule Confused — Writing the new powers as the product of the old ones.",
        "remediation": "When you multiply by \\(x^{2}\\) you add \\(2\\) to each power."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((x − 8)^{2}\\).",
    "options": [
      {
        "text": "\\(x^{2} − 16x + 64\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a − b)^{2} = a^{2} − 2ab + b^{2}\\) with \\(a = x\\) and \\(b = 8\\) gives \\(x^{2} − 16x + 64\\)."
      },
      {
        "text": "\\(x^{2} + 16x + 64\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 16x + 64\\), getting the sign of the middle term wrong. It has the same sign as the term \\(−8\\) in the bracket.",
        "misconceptionId": "G9-MIDDLE:d4-B"
      },
      {
        "text": "\\(x^{2} − 8x + 64\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 8x + 64\\), using \\(−8x\\) for the middle term. The middle term is twice the product, \\(−16x\\).",
        "misconceptionId": "G9-MIDDLE:d4-C"
      },
      {
        "text": "\\(x^{2} + 64\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 64\\), squaring each term and leaving out the middle term. \\((x − 8)^{2}\\) means \\((x − 8)(x − 8)\\), so there is a middle term \\(−16x\\).",
        "misconceptionId": "G9-MIDDLE:d4-D"
      }
    ],
    "backward": "Multiplying brackets that contain a minus, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you meet the matching factorisation of a perfect square with a minus.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d4-B",
        "description": "Chose \\(x^{2} + 16x + 64\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Getting the sign of the middle term wrong.",
        "remediation": "It has the same sign as the term \\(−8\\) in the bracket."
      },
      {
        "misconceptionId": "G9-MIDDLE:d4-C",
        "description": "Chose \\(x^{2} − 8x + 64\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using \\(−8x\\) for the middle term.",
        "remediation": "The middle term is twice the product, \\(−16x\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d4-D",
        "description": "Chose \\(x^{2} + 64\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squaring each term and leaving out the middle term.",
        "remediation": "\\((x − 8)^{2}\\) means \\((x − 8)(x − 8)\\), so there is a middle term \\(−16x\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(6x^{3} + 12x^{2}\\).",
    "options": [
      {
        "text": "\\(6x^{2}(x + 12)\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2}(x + 12)\\), dividing the last term by \\(x^{2}\\) but not by \\(6\\). Every term must be divided by the whole common factor \\(6x^{2}\\).",
        "misconceptionId": "G9-WRONGOP:d5-A"
      },
      {
        "text": "\\(6x^{2}(x − 2)\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2}(x − 2)\\), getting a sign wrong inside the bracket. Expanding gives \\(6x^{3} − 12x^{2}\\), not the original.",
        "misconceptionId": "G9-SIGN:d5-B"
      },
      {
        "text": "\\(6(x^{3} + 2x^{2})\\)",
        "correct": false,
        "feedback": "Chose \\(6(x^{3} + 2x^{2})\\), taking out only the number \\(6\\). The bracket still has the common factor \\(x^{2}\\), so it is not fully factorised.",
        "misconceptionId": "G9-INCOMPLETE:d5-C"
      },
      {
        "text": "\\(6x^{2}(x + 2)\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor is \\(6x^{2}\\). Dividing each term by \\(6x^{2}\\) leaves \\(x + 2\\), so \\(6x^{3} + 12x^{2} = 6x^{2}(x + 2)\\)."
      }
    ],
    "backward": "Taking out a common factor, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you take out common factors before you use other methods.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d5-A",
        "description": "Chose \\(6x^{2}(x + 12)\\)",
        "rootCause": "Wrong Operation Substituted — Dividing the last term by \\(x^{2}\\) but not by \\(6\\).",
        "remediation": "Every term must be divided by the whole common factor \\(6x^{2}\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d5-B",
        "description": "Chose \\(6x^{2}(x − 2)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting a sign wrong inside the bracket.",
        "remediation": "Expanding gives \\(6x^{3} − 12x^{2}\\), not the original."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d5-C",
        "description": "Chose \\(6(x^{3} + 2x^{2})\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Taking out only the number \\(6\\).",
        "remediation": "The bracket still has the common factor \\(x^{2}\\), so it is not fully factorised."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Find the remainder when \\(f(x) = x^{4} − 2x^{2} − 5x + 3\\) is divided by \\((x − 2)\\).",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\), by substituting \\(x = −2\\) instead of \\(x = 2\\). The divisor is \\((x − 2)\\), which is zero when \\(x = 2\\).",
        "misconceptionId": "G9-FACTORTHM:d6-A"
      },
      {
        "text": "\\(1\\)",
        "correct": true,
        "feedback": "Correct. The divisor \\((x − 2)\\) is zero when \\(x = 2\\). By the remainder theorem the remainder is \\(f(2) = 1\\)."
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\), by substituting into the quotient instead. The remainder is the value of the original polynomial at \\(x = 2\\).",
        "misconceptionId": "G9-WRONGOP:d6-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), by adding the number from the divisor to the value. The remainder is \\(f(2)\\) exactly.",
        "misconceptionId": "G9-FACTORTHM:d6-D"
      }
    ],
    "backward": "Substituting into expressions, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use a zero remainder to prove that a bracket is a factor.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:d6-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = −2\\) instead of \\(x = 2\\).",
        "remediation": "The divisor is \\((x − 2)\\), which is zero when \\(x = 2\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d6-C",
        "description": "Chose \\(19\\)",
        "rootCause": "Wrong Operation Substituted — Substituting into the quotient instead.",
        "remediation": "The remainder is the value of the original polynomial at \\(x = 2\\)."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d6-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Factor Theorem Not Verified — Adding the number from the divisor to the value.",
        "remediation": "The remainder is \\(f(2)\\) exactly."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "Find the value of \\(3x^{2} + 3x + 5\\) when \\(x = 3\\).",
    "options": [
      {
        "text": "\\(41\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = 3\\) into every term: \\(3(3)^{2} + 3(3) + 5 = 41\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\), by leaving out the constant term \\(5\\). Every term counts, including the number on its own.",
        "misconceptionId": "G9-DEGREE:d7-B"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\), by reading each power as a multiplication by its index, so \\((3)^{2}\\) became \\(2 × (3) = 6\\), and the lower powers changed in the same way. A power means repeated multiplication: \\((3)^{2} = 9\\).",
        "misconceptionId": "G9-INDEX:d7-C"
      },
      {
        "text": "\\(95\\)",
        "correct": false,
        "feedback": "Chose \\(95\\), by applying the power \\(2\\) to the coefficient as well, as if the term were \\((3x)^{2}\\). The power applies to \\(x\\) only: \\(3 × (3)^{2}\\).",
        "misconceptionId": "G9-INDEX:d7-D"
      }
    ],
    "backward": "Substituting into expressions, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the remainder theorem turns division by \\((x − a)\\) into this kind of substitution.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:d7-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Leaving out the constant term \\(5\\).",
        "remediation": "Every term counts, including the number on its own."
      },
      {
        "misconceptionId": "G9-INDEX:d7-C",
        "description": "Chose \\(32\\)",
        "rootCause": "Exponent Rule Confused — Reading each power as a multiplication by its index, so \\((3)^{2}\\) became \\(2 × (3) = 6\\), and the lower powers changed in the same way.",
        "remediation": "A power means repeated multiplication: \\((3)^{2} = 9\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d7-D",
        "description": "Chose \\(95\\)",
        "rootCause": "Exponent Rule Confused — Applying the power \\(2\\) to the coefficient as well, as if the term were \\((3x)^{2}\\).",
        "remediation": "The power applies to \\(x\\) only: \\(3 × (3)^{2}\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(x^{2} − 9x + 20\\).",
    "options": [
      {
        "text": "\\((x − 5)(x − 4)\\)",
        "correct": true,
        "feedback": "Correct. Find two numbers that multiply to \\(20\\) and add to \\(−9\\): \\(−5\\) and \\(−4\\). So \\(x^{2} − 9x + 20 = (x − 5)(x − 4)\\)."
      },
      {
        "text": "\\((x + 4)(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 4)(x + 5)\\), the signs the wrong way round. Expanding gives \\(x^{2} + 9x + 20\\), not the original.",
        "misconceptionId": "G9-ROUND:d8-B"
      },
      {
        "text": "\\((x − 20)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 20)(x − 1)\\), using \\(−20\\) and \\(−1\\), which multiply to \\(20\\) but add to \\(−21\\), not \\(−9\\).",
        "misconceptionId": "G9-FACTORPAIR:d8-C"
      },
      {
        "text": "\\((x + 5)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 5)(x − 4)\\), changing the sign of one number. Expanding gives \\(x^{2} + x − 20\\), not the original.",
        "misconceptionId": "G9-SIGN:d8-D"
      }
    ],
    "backward": "Adding negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you meet the same sign pattern in quadratics with a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d8-B",
        "description": "Chose \\((x + 4)(x + 5)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(x^{2} + 9x + 20\\), not the original."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:d8-C",
        "description": "Chose \\((x − 20)(x − 1)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Using \\(−20\\) and \\(−1\\), which multiply to \\(20\\) but add to \\(−21\\), not \\(−9\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-SIGN:d8-D",
        "description": "Chose \\((x + 5)(x − 4)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(x^{2} + x − 20\\), not the original."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Multiply out and simplify \\((x − 3)(x + 2)\\).",
    "options": [
      {
        "text": "\\(x^{2} + 2x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 2x − 6\\), by including only one of the two cross products. Both must be added: \\(2x\\) and \\(−3x\\).",
        "misconceptionId": "G9-MIDDLE:d9-A"
      },
      {
        "text": "\\(x^{2} − x − 6\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term in the first bracket by each term in the second: \\(x^{2} + 2x − 3x − 6\\). Collecting the \\(x\\) terms gives \\(x^{2} − x − 6\\)."
      },
      {
        "text": "\\(x^{2} + 5x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 5x − 6\\), by ignoring the minus signs when adding the cross products. Keep the signs: \\(2x\\) and \\(−3x\\).",
        "misconceptionId": "G9-MIDDLE:d9-C"
      },
      {
        "text": "\\(x^{2} − 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 6\\), by multiplying only the first terms and the last terms. The two cross products \\(2x\\) and \\(−3x\\) are missing.",
        "misconceptionId": "G9-PARTIAL:d9-D"
      }
    ],
    "backward": "Multiplying two brackets, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you run this backwards to factorise quadratics.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d9-A",
        "description": "Chose \\(x^{2} + 2x − 6\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Including only one of the two cross products.",
        "remediation": "Both must be added: \\(2x\\) and \\(−3x\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d9-C",
        "description": "Chose \\(x^{2} + 5x − 6\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Ignoring the minus signs when adding the cross products.",
        "remediation": "Keep the signs: \\(2x\\) and \\(−3x\\)."
      },
      {
        "misconceptionId": "G9-PARTIAL:d9-D",
        "description": "Chose \\(x^{2} − 6\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplying only the first terms and the last terms.",
        "remediation": "The two cross products \\(2x\\) and \\(−3x\\) are missing."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Without a calculator, work out \\(52^{2}\\) using an identity.",
    "options": [
      {
        "text": "\\(104\\)",
        "correct": false,
        "feedback": "Chose \\(104\\), by doubling \\(52\\) instead of squaring it.",
        "misconceptionId": "G9-OPSWAP:d10-A"
      },
      {
        "text": "\\(2304\\)",
        "correct": false,
        "feedback": "Chose \\(2304\\), by getting the sign of the middle term wrong. For \\(52 = 50 + 2\\) the middle term is + \\(200\\).",
        "misconceptionId": "G9-MIDDLE:d10-B"
      },
      {
        "text": "\\(2504\\)",
        "correct": false,
        "feedback": "Chose \\(2504\\), by squaring each part and leaving out the middle term: \\(50^{2} + 2 × 50 × 2 + 2^{2}\\) has a middle term \\(200\\).",
        "misconceptionId": "G9-MIDDLE:d10-C"
      },
      {
        "text": "\\(2704\\)",
        "correct": true,
        "feedback": "Correct. Write \\(52 = 50 + 2\\). Then \\(52^{2} = 50^{2} + 2 × 50 × 2 + 2^{2} = 2500 + 200 + 4 = 2704\\)."
      }
    ],
    "backward": "Square numbers and mental calculation, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use these identities to work out products like \\(99 × 101\\) without a calculator.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d10-A",
        "description": "Chose \\(104\\)",
        "rootCause": "Wrong Operation Substituted — Doubling \\(52\\) instead of squaring it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-MIDDLE:d10-B",
        "description": "Chose \\(2304\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Getting the sign of the middle term wrong.",
        "remediation": "For \\(52 = 50 + 2\\) the middle term is + \\(200\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d10-C",
        "description": "Chose \\(2504\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squaring each part and leaving out the middle term: \\(50^{2} + 2 × 50 × 2 + 2^{2}\\) has a middle term \\(200\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise \\(x^{2} − 9\\).",
    "options": [
      {
        "text": "\\((x − 3)(x + 3)\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 9 = x^{2} − 3^{2}\\), a difference of two squares, so it equals \\((x − 3)(x + 3)\\)."
      },
      {
        "text": "\\((x − 3)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x − 3)^{2}\\), treating it as a perfect square. Expanding gives \\(x^{2} − 6x + 9\\), which has a middle term the original does not have.",
        "misconceptionId": "G9-IDENTITY:d11-B"
      },
      {
        "text": "\\((x + 3)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x + 3)^{2}\\), treating it as a perfect square. Expanding gives \\(x^{2} + 6x + 9\\), which has a middle term the original does not have.",
        "misconceptionId": "G9-IDENTITY:d11-C"
      },
      {
        "text": "\\((x − 9)(x + 9)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 9)(x + 9)\\), using \\(9\\) instead of its square root \\(3\\). Expanding gives \\(x^{2} − 81\\), not the original.",
        "misconceptionId": "G9-WRONGOP:d11-D"
      }
    ],
    "backward": "Square numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use this pattern to do arithmetic quickly, as in \\(97 × 103\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:d11-B",
        "description": "Chose \\((x − 3)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating it as a perfect square.",
        "remediation": "Expanding gives \\(x^{2} − 6x + 9\\), which has a middle term the original does not have."
      },
      {
        "misconceptionId": "G9-IDENTITY:d11-C",
        "description": "Chose \\((x + 3)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating it as a perfect square.",
        "remediation": "Expanding gives \\(x^{2} + 6x + 9\\), which has a middle term the original does not have."
      },
      {
        "misconceptionId": "G9-WRONGOP:d11-D",
        "description": "Chose \\((x − 9)(x + 9)\\)",
        "rootCause": "Wrong Operation Substituted — Using \\(9\\) instead of its square root \\(3\\).",
        "remediation": "Expanding gives \\(x^{2} − 81\\), not the original."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Exactly one of these brackets is a factor of \\(x^{3} + 5x^{2} − 16\\). Which one?",
    "options": [
      {
        "text": "\\(x + 4\\)",
        "correct": true,
        "feedback": "Correct. The bracket \\((x + 4)\\) is zero when \\(x = −4\\). Substituting gives \\(0\\), so by the factor theorem \\((x + 4)\\) is a factor."
      },
      {
        "text": "\\(x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(x − 4\\), but substituting: \\(f(4) = 128\\), which is not \\(0\\), so \\((x − 4)\\) is not a factor.",
        "misconceptionId": "G9-FACTORTHM:d12-B"
      },
      {
        "text": "\\(x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(x − 2\\), but substituting: \\(f(2) = 12\\), which is not \\(0\\), so \\((x − 2)\\) is not a factor.",
        "misconceptionId": "G9-FACTORTHM:d12-C"
      },
      {
        "text": "\\(x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(x + 2\\), but substituting: \\(f(−2) = −4\\), which is not \\(0\\), so \\((x + 2)\\) is not a factor.",
        "misconceptionId": "G9-FACTORTHM:d12-D"
      }
    ],
    "backward": "Trying values in turn, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use one known factor to factorise a cubic completely.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:d12-B",
        "description": "Chose \\(x − 4\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting: \\(f(4) = 128\\), which is not \\(0\\), so \\((x − 4)\\) is not a factor.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d12-C",
        "description": "Chose \\(x − 2\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting: \\(f(2) = 12\\), which is not \\(0\\), so \\((x − 2)\\) is not a factor.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d12-D",
        "description": "Chose \\(x + 2\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting: \\(f(−2) = −4\\), which is not \\(0\\), so \\((x + 2)\\) is not a factor.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "What is the constant term of \\(−4x − 6 + 2x^{2}\\)?",
    "options": [
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\), which is the coefficient of the first term written. The constant term is the number on its own, with no \\(x\\).",
        "misconceptionId": "G9-WRONGQ:d13-A"
      },
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. The constant term is the term with no \\(x\\). Here it is \\(−6\\), even though it is not written last."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), which is the leading coefficient. The constant term is the number on its own, with no \\(x\\).",
        "misconceptionId": "G9-DEGREE:d13-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), dropping the minus sign. The constant term keeps its sign: \\(−6\\).",
        "misconceptionId": "G9-SIGN:d13-D"
      }
    ],
    "backward": "Terms and their signs, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the constant term helps you guess factors when you factorise a quadratic.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d13-A",
        "description": "Chose \\(−4\\)",
        "rootCause": "Wrong Value Reported — It is the coefficient of the first term written.",
        "remediation": "The constant term is the number on its own, with no \\(x\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:d13-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is the leading coefficient.",
        "remediation": "The constant term is the number on its own, with no \\(x\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d13-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropping the minus sign.",
        "remediation": "The constant term keeps its sign: \\(−6\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "\\(x^{2} + kx − 28 = (x − 7)(x + 4)\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), by getting the sign wrong. The brackets give \\(−7x + 4x = −3x\\).",
        "misconceptionId": "G9-SIGN:d14-A"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\), by ignoring the minus signs. Add the numbers with their signs.",
        "misconceptionId": "G9-SIGN:d14-B"
      },
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. Expanding gives \\(x^{2} + (−7 + 4)x + (−7) × 4\\). The coefficient of \\(x\\) is \\(−7 + 4 = −3\\), so \\(k = −3\\)."
      },
      {
        "text": "\\(−28\\)",
        "correct": false,
        "feedback": "Chose \\(−28\\), by multiplying \\(−7\\) and \\(4\\). The coefficient of \\(x\\) comes from adding the numbers.",
        "misconceptionId": "G9-WRONGOP:d14-D"
      }
    ],
    "backward": "Expanding two brackets, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you compare coefficients to solve problems about quadratics.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d14-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "The brackets give \\(−7x + 4x = −3x\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d14-B",
        "description": "Chose \\(11\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignoring the minus signs.",
        "remediation": "Add the numbers with their signs."
      },
      {
        "misconceptionId": "G9-WRONGOP:d14-D",
        "description": "Chose \\(−28\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying \\(−7\\) and \\(4\\).",
        "remediation": "The coefficient of \\(x\\) comes from adding the numbers."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Simplify \\((−3x^{3})^{2}\\).",
    "options": [
      {
        "text": "\\(−9x^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(−9x^{6}\\), by getting the sign wrong: \\((−3)^{2} = 9\\). An even power of a negative number is positive.",
        "misconceptionId": "G9-SIGN:d15-A"
      },
      {
        "text": "\\(9x^{6}\\)",
        "correct": true,
        "feedback": "Correct. Raise every part of the bracket to the power \\(2\\): \\((−3)^{2} = 9\\) and \\((x^{3})^{2} = x^{6}\\), so the answer is \\(9x^{6}\\)."
      },
      {
        "text": "\\(−6x^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(−6x^{6}\\), by multiplying the coefficient by \\(2\\). Raise it to the power instead: \\((−3)^{2} = 9\\).",
        "misconceptionId": "G9-DEGREE:d15-C"
      },
      {
        "text": "\\(9x^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{5}\\), by adding the powers \\(3\\) and \\(2\\). A power of a power multiplies them: \\(3 × 2 = 6\\).",
        "misconceptionId": "G9-INDEX:d15-D"
      }
    ],
    "backward": "The power of a power, from the laws of indices (Ch1).",
    "forward": "Later in this chapter you meet cubes of brackets, such as \\((x + 2)^{3}\\), which need these index laws.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d15-A",
        "description": "Chose \\(−9x^{6}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong: \\((−3)^{2} = 9\\).",
        "remediation": "An even power of a negative number is positive."
      },
      {
        "misconceptionId": "G9-DEGREE:d15-C",
        "description": "Chose \\(−6x^{6}\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Multiplying the coefficient by \\(2\\).",
        "remediation": "Raise it to the power instead: \\((−3)^{2} = 9\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d15-D",
        "description": "Chose \\(9x^{5}\\)",
        "rootCause": "Exponent Rule Confused — Adding the powers \\(3\\) and \\(2\\).",
        "remediation": "A power of a power multiplies them: \\(3 × 2 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((3x − 3)(3x + 3)\\).",
    "options": [
      {
        "text": "\\(9x^{2} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} − 3\\), not squaring the second term. \\(3^{2} = 9\\).",
        "misconceptionId": "G9-PARTIAL:d16-A"
      },
      {
        "text": "\\(9x^{2} − 18x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} − 18x + 9\\), treating it as a square. There are two different brackets, so the middle terms cancel.",
        "misconceptionId": "G9-MIDDLE:d16-B"
      },
      {
        "text": "\\(9x^{2} − 9\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a − b)(a + b) = a^{2} − b^{2}\\) with \\(a = 3x\\) and \\(b = 3\\) gives \\(9x^{2} − 9\\). The middle terms cancel."
      },
      {
        "text": "\\(9x^{2} + 9\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} + 9\\), adding the squares. The last term is \\(−3 × 3\\), which is negative: \\(−9\\).",
        "misconceptionId": "G9-WRONGOP:d16-D"
      }
    ],
    "backward": "Squaring terms with a number in front, from the laws of indices (Ch1).",
    "forward": "Later in this chapter you reverse this pattern to factorise a difference of two squares with a number in front.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d16-A",
        "description": "Chose \\(9x^{2} − 3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Not squaring the second term.",
        "remediation": "\\(3^{2} = 9\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d16-B",
        "description": "Chose \\(9x^{2} − 18x + 9\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Treating it as a square.",
        "remediation": "There are two different brackets, so the middle terms cancel."
      },
      {
        "misconceptionId": "G9-WRONGOP:d16-D",
        "description": "Chose \\(9x^{2} + 9\\)",
        "rootCause": "Wrong Operation Substituted — Adding the squares.",
        "remediation": "The last term is \\(−3 × 3\\), which is negative: \\(−9\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise \\(x^{2} + 4x + 4\\).",
    "options": [
      {
        "text": "\\((x + 2)^{2}\\)",
        "correct": true,
        "feedback": "Correct. The first and last terms are squares, \\(x^{2}\\) and \\(4 = 2^{2}\\), and the middle term \\(4x\\) is twice the product of \\(x\\) and \\(2\\). So \\(x^{2} + 4x + 4 = (x + 2)^{2}\\)."
      },
      {
        "text": "\\((x + 2)(x − 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 2)(x − 2)\\), using the difference-of-squares pattern. Expanding gives \\(x^{2} − 4\\), which has no middle term.",
        "misconceptionId": "G9-MIDDLE:d17-B"
      },
      {
        "text": "\\((x − 2)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2)^{2}\\), getting the sign wrong. Expanding gives \\(x^{2} − 4x + 4\\), not the original.",
        "misconceptionId": "G9-SIGN:d17-C"
      },
      {
        "text": "\\((x + 4)(x + 1)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 4)(x + 1)\\), using the factor pair \\(4\\) and \\(1\\) of the last term. They add to \\(5\\), not \\(4\\), so the middle term is wrong.",
        "misconceptionId": "G9-SIMULT:d17-D"
      }
    ],
    "backward": "Squares and square roots, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise perfect squares with a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d17-B",
        "description": "Chose \\((x + 2)(x − 2)\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using the difference-of-squares pattern.",
        "remediation": "Expanding gives \\(x^{2} − 4\\), which has no middle term."
      },
      {
        "misconceptionId": "G9-SIGN:d17-C",
        "description": "Chose \\((x − 2)^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "Expanding gives \\(x^{2} − 4x + 4\\), not the original."
      },
      {
        "misconceptionId": "G9-SIMULT:d17-D",
        "description": "Chose \\((x + 4)(x + 1)\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Using the factor pair \\(4\\) and \\(1\\) of the last term.",
        "remediation": "They add to \\(5\\), not \\(4\\), so the middle term is wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "When \\(f(x)\\) is divided by \\((x − 4)\\) the remainder is \\(0\\). Which statement must be true?",
    "options": [
      {
        "text": "\\(f(4) = 0\\)",
        "correct": true,
        "feedback": "Correct. The remainder when dividing by \\((x − 4)\\) is \\(f(4)\\), so \\(f(4) = 0\\). This also means \\((x − 4)\\) is a factor of \\(f(x)\\)."
      },
      {
        "text": "\\(f(0) = 4\\)",
        "correct": false,
        "feedback": "Chose \\(f(0) = 4\\), but it mixes up the divisor with the value of the polynomial. The remainder theorem is about \\(f\\) at the number that makes the divisor zero.",
        "misconceptionId": "G9-FACTORTHM:d18-B"
      },
      {
        "text": "\\(f(x) = 4\\)",
        "correct": false,
        "feedback": "Chose \\(f(x) = 4\\), but it confuses the number in the divisor with the value of the polynomial.",
        "misconceptionId": "G9-FACTORTHM:d18-C"
      },
      {
        "text": "\\(f(−4) = 0\\)",
        "correct": false,
        "feedback": "Chose \\(f(−4) = 0\\), but it uses \\(x = −4\\). The divisor \\((x − 4)\\) is zero when \\(x = 4\\).",
        "misconceptionId": "G9-FACTORTHM:d18-D"
      }
    ],
    "backward": "What a zero remainder means in a division, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use statements like this to find unknown coefficients.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:d18-B",
        "description": "Chose \\(f(0) = 4\\)",
        "rootCause": "Factor Theorem Not Verified — It mixes up the divisor with the value of the polynomial.",
        "remediation": "The remainder theorem is about \\(f\\) at the number that makes the divisor zero."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d18-C",
        "description": "Chose \\(f(x) = 4\\)",
        "rootCause": "Factor Theorem Not Verified — It confuses the number in the divisor with the value of the polynomial.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d18-D",
        "description": "Chose \\(f(−4) = 0\\)",
        "rootCause": "Factor Theorem Not Verified — It uses \\(x = −4\\).",
        "remediation": "The divisor \\((x − 4)\\) is zero when \\(x = 4\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "For \\(p(x) = 2x^{3} − x^{2} − 6x − 3\\), which statement is true?",
    "options": [
      {
        "text": "\\(p(1) = −7\\)",
        "correct": false,
        "feedback": "Chose \"\\(p(1) = −7\\)\", which is false. In fact \\(p(1)\\) is the sum of the coefficients: \\(2 − 1 − 6 − 3 = −8\\).",
        "misconceptionId": "G9-DEGREE:d19-A"
      },
      {
        "text": "The leading coefficient of \\(p(x)\\) is \\(−2\\)",
        "correct": false,
        "feedback": "Chose \"The leading coefficient of \\(p(x)\\) is \\(−2\\)\", which is false. In fact the leading coefficient is \\(2\\), the number multiplying \\(x^{3}\\).",
        "misconceptionId": "G9-DEGREE:d19-B"
      },
      {
        "text": "The degree of \\(p(x)\\) is \\(3\\)",
        "correct": true,
        "feedback": "Correct. This statement is true: its degree is \\(3\\), the highest power of \\(x\\)."
      },
      {
        "text": "The constant term of \\(p(x)\\) is \\(−4\\)",
        "correct": false,
        "feedback": "Chose \"The constant term of \\(p(x)\\) is \\(−4\\)\", which is false. In fact the constant term is \\(−3\\), the number with no \\(x\\).",
        "misconceptionId": "G9-DEGREE:d19-D"
      }
    ],
    "backward": "Checking a claim by substitution, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use \\(p(1)\\), \\(p(0)\\) and the constant term to test possible factors quickly.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:d19-A",
        "description": "Chose \\(p(1) = −7\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is false.",
        "remediation": "In fact \\(p(1)\\) is the sum of the coefficients: \\(2 − 1 − 6 − 3 = −8\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:d19-B",
        "description": "Chose The leading coefficient of \\(p(x)\\) is \\(−2\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is false.",
        "remediation": "In fact the leading coefficient is \\(2\\), the number multiplying \\(x^{3}\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:d19-D",
        "description": "Chose The constant term of \\(p(x)\\) is \\(−4\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is false.",
        "remediation": "In fact the constant term is \\(−3\\), the number with no \\(x\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise completely \\(4x^{2} − 4x − 8\\).",
    "options": [
      {
        "text": "\\(4(x + 2)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\(4(x + 2)(x − 1)\\), the signs the wrong way round. Expanding gives \\(4x^{2} + 4x − 8\\), not the original.",
        "misconceptionId": "G9-ROUND:d20-A"
      },
      {
        "text": "\\(4(x − 2)(x + 1)\\)",
        "correct": true,
        "feedback": "Correct. Take out the common factor \\(4\\): \\(4(x^{2} − x − 2)\\). Then find two numbers that multiply to \\(−2\\) and add to \\(−1\\): \\(−2\\) and \\(1\\). The answer is \\(4(x − 2)(x + 1)\\)."
      },
      {
        "text": "\\((4x − 8)(x + 1)\\)",
        "correct": false,
        "feedback": "Chose \\((4x − 8)(x + 1)\\), multiplying the \\(4\\) into one bracket only. This equals the expression but is not fully factorised, because \\(4x − 8\\) still has the common factor \\(4\\).",
        "misconceptionId": "G9-INCOMPLETE:d20-C"
      },
      {
        "text": "\\(4(x^{2} − x − 2)\\)",
        "correct": false,
        "feedback": "Chose \\(4(x^{2} − x − 2)\\), taking out the \\(4\\) but stopping there. The bracket is a quadratic that factorises again.",
        "misconceptionId": "G9-INCOMPLETE:d20-D"
      }
    ],
    "backward": "Taking out a common factor, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you combine a common factor with a difference of two squares or a perfect square.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d20-A",
        "description": "Chose \\(4(x + 2)(x − 1)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(4x^{2} + 4x − 8\\), not the original."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d20-C",
        "description": "Chose \\((4x − 8)(x + 1)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplying the \\(4\\) into one bracket only.",
        "remediation": "This equals the expression but is not fully factorised, because \\(4x − 8\\) still has the common factor \\(4\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d20-D",
        "description": "Chose \\(4(x^{2} − x − 2)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Taking out the \\(4\\) but stopping there.",
        "remediation": "The bracket is a quadratic that factorises again."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "How many terms does \\((x − 3)(x − 1)(x + 3)\\) have after it is expanded and like terms are collected?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), by adding \\(2 + 2 + 2\\) for the terms in the three brackets. Expanding multiplies the brackets; it does not add their terms.",
        "misconceptionId": "G9-WRONGOP:d21-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), by counting the \\(2 × 2 × 2 = 8\\) products before collecting like terms. After collecting, fewer terms remain.",
        "misconceptionId": "G9-COUNT:d21-B"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. The expansion collects to \\(x^{3} − x^{2} − 9x + 9\\), which has \\(4\\) terms."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), by counting the brackets. The number of terms comes from the expanded and collected answer.",
        "misconceptionId": "G9-COUNT:d21-D"
      }
    ],
    "backward": "Collecting like terms after expanding, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the shape of an expansion to check a factorisation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d21-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(2 + 2 + 2\\) for the terms in the three brackets.",
        "remediation": "Expanding multiplies the brackets; it does not add their terms."
      },
      {
        "misconceptionId": "G9-COUNT:d21-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Counting Off-By-One — Counting the \\(2 × 2 × 2 = 8\\) products before collecting like terms.",
        "remediation": "After collecting, fewer terms remain."
      },
      {
        "misconceptionId": "G9-COUNT:d21-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Counting Off-By-One — Counting the brackets.",
        "remediation": "The number of terms comes from the expanded and collected answer."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Exactly one of these equations is true for every value of \\(x\\). Which one?",
    "options": [
      {
        "text": "\\((x + 6)^{2} = x^{2} + 36\\)",
        "correct": false,
        "feedback": "Chose \\((x + 6)^{2} = x^{2} + 36\\), but it is not an identity: the middle term \\(2 × 6 × x = 12x\\) is missing.",
        "misconceptionId": "G9-MIDDLE:d22-A"
      },
      {
        "text": "\\((x − 6)^{2} = x^{2} − 12x + 36\\)",
        "correct": true,
        "feedback": "Correct. \\((x − 6)^{2} = x^{2} − 12x + 36\\) is true for every value of \\(x\\) because the right side is the full expansion of the left side. Each of the other three has a term missing, an extra term or a wrong sign."
      },
      {
        "text": "\\((x + 6)^{3} = x^{3} + 216\\)",
        "correct": false,
        "feedback": "Chose \\((x + 6)^{3} = x^{3} + 216\\), but it is not an identity: cubing a bracket gives two extra middle terms.",
        "misconceptionId": "G9-MIDDLE:d22-C"
      },
      {
        "text": "\\((x − 6)(x + 6) = x^{2} − 12x + 36\\)",
        "correct": false,
        "feedback": "Chose \\((x − 6)(x + 6) = x^{2} − 12x + 36\\), but it is not an identity: the middle terms cancel, so there is no \\(x\\) term.",
        "misconceptionId": "G9-MIDDLE:d22-D"
      }
    ],
    "backward": "Testing an equation with a value, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch11) you decide whether a statement is always, sometimes or never true.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d22-A",
        "description": "Chose \\((x + 6)^{2} = x^{2} + 36\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It is not an identity: the middle term \\(2 × 6 × x = 12x\\) is missing.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-MIDDLE:d22-C",
        "description": "Chose \\((x + 6)^{3} = x^{3} + 216\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It is not an identity: cubing a bracket gives two extra middle terms.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-MIDDLE:d22-D",
        "description": "Chose \\((x − 6)(x + 6) = x^{2} − 12x + 36\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It is not an identity: the middle terms cancel, so there is no \\(x\\) term.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Which expression below is a difference of two squares?",
    "options": [
      {
        "text": "\\(x^{2} − 20\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 20\\), but \\(20\\) is not a perfect square, so this is not a difference of two squares.",
        "misconceptionId": "G9-IDENTITY:d23-A"
      },
      {
        "text": "\\(25x^{2} + 4\\)",
        "correct": false,
        "feedback": "Chose \\(25x^{2} + 4\\), but it is a sum of two squares, not a difference. A difference of two squares has a minus sign between the squares.",
        "misconceptionId": "G9-IDENTITY:d23-B"
      },
      {
        "text": "\\(25x^{2} − 20x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(25x^{2} − 20x + 4\\), but it has three terms. A difference of two squares has exactly two terms.",
        "misconceptionId": "G9-DEGREE:d23-C"
      },
      {
        "text": "\\(25x^{2} − 4\\)",
        "correct": true,
        "feedback": "Correct. \\(25x^{2} − 4 = (5x)^{2} − 2^{2}\\), one square minus another square, so it is a difference of two squares."
      }
    ],
    "backward": "Recognising square numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise any difference of two squares as \\((a − b)(a + b)\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:d23-A",
        "description": "Chose \\(x^{2} − 20\\)",
        "rootCause": "Algebraic Identity Misapplied — \\(20\\) is not a perfect square, so this is not a difference of two squares.",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      },
      {
        "misconceptionId": "G9-IDENTITY:d23-B",
        "description": "Chose \\(25x^{2} + 4\\)",
        "rootCause": "Algebraic Identity Misapplied — It is a sum of two squares, not a difference.",
        "remediation": "A difference of two squares has a minus sign between the squares."
      },
      {
        "misconceptionId": "G9-DEGREE:d23-C",
        "description": "Chose \\(25x^{2} − 20x + 4\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It has three terms.",
        "remediation": "A difference of two squares has exactly two terms."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Divide \\(x^{3} + x^{2} − 15x − 12\\) by \\((x + 4)\\). What is the quotient?",
    "options": [
      {
        "text": "\\(x^{2} − 3x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 3x + 3\\), by changing the sign of the constant term in the quotient. Multiplying back: \\((x + 4) × (x^{2} − 3x + 3) = x^{3} + x^{2} − 9x + 12\\), not \\(x^{3} + x^{2} − 15x − 12\\).",
        "misconceptionId": "G9-SIGN:d24-A"
      },
      {
        "text": "\\(x^{2} − 3x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 3x − 2\\), by a slip in the second subtraction of the long division, which gives the wrong \\(x\\) term to divide and so the wrong constant term. Multiplying back: \\((x + 4) × (x^{2} − 3x − 2) = x^{3} + x^{2} − 14x − 8\\), not \\(x^{3} + x^{2} − 15x − 12\\).",
        "misconceptionId": "G9-DEGREE:d24-B"
      },
      {
        "text": "\\(x^{2} + 5x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 5x + 5\\), by dividing by \\((x − 4)\\) instead of \\((x + 4)\\). Check by multiplying back: \\((x + 4) × (x^{2} + 5x + 5)\\) does not give \\(x^{3} + x^{2} − 15x − 12\\).",
        "misconceptionId": "G9-WRONGOP:d24-C"
      },
      {
        "text": "\\(x^{2} − 3x − 3\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{3} + x^{2} − 15x − 12 = (x + 4)(x^{2} − 3x − 3)\\), so the quotient is \\(x^{2} − 3x − 3\\). Check: expanding \\((x + 4)(x^{2} − 3x − 3)\\) gives \\(x^{3} + x^{2} − 15x − 12\\)."
      }
    ],
    "backward": "Long division of numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use division to factorise a cubic once one factor is known.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d24-A",
        "description": "Chose \\(x^{2} − 3x + 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of the constant term in the quotient.",
        "remediation": "Multiplying back: \\((x + 4) × (x^{2} − 3x + 3) = x^{3} + x^{2} − 9x + 12\\), not \\(x^{3} + x^{2} − 15x − 12\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:d24-B",
        "description": "Chose \\(x^{2} − 3x − 2\\)",
        "rootCause": "Coefficient, Term or Degree Misread — A slip in the second subtraction of the long division, which gives the wrong \\(x\\) term to divide and so the wrong constant term.",
        "remediation": "Multiplying back: \\((x + 4) × (x^{2} − 3x − 2) = x^{3} + x^{2} − 14x − 8\\), not \\(x^{3} + x^{2} − 15x − 12\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d24-C",
        "description": "Chose \\(x^{2} + 5x + 5\\)",
        "rootCause": "Wrong Operation Substituted — Dividing by \\((x − 4)\\) instead of \\((x + 4)\\).",
        "remediation": "Check by multiplying back: \\((x + 4) × (x^{2} + 5x + 5)\\) does not give \\(x^{3} + x^{2} − 15x − 12\\)."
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
    "question": "For \\(p(x) = 2x^{4} − 3x^{2} + 1\\), which statement is true?",
    "options": [
      {
        "text": "The degree of \\(p(x)\\) is \\(3\\)",
        "correct": false,
        "feedback": "Chose \"The degree of \\(p(x)\\) is \\(3\\)\", which is false. In fact its degree is \\(4\\), the highest power of \\(x\\).",
        "misconceptionId": "G9-INDEX:r1-A"
      },
      {
        "text": "\\(p(0) = 1\\)",
        "correct": true,
        "feedback": "Correct. This statement is true: \\(p(0)\\) is the constant term, \\(1\\), because every term with \\(x\\) becomes \\(0\\)."
      },
      {
        "text": "\\(p(1) = 2\\)",
        "correct": false,
        "feedback": "Chose \"\\(p(1) = 2\\)\", which is false. In fact \\(p(1)\\) is the sum of the coefficients: \\(2 − 3 + 1 = 0\\).",
        "misconceptionId": "G9-DEGREE:r1-C"
      },
      {
        "text": "\\(p(x)\\) has \\(4\\) terms",
        "correct": false,
        "feedback": "Chose \"\\(p(x)\\) has \\(4\\) terms\", which is false. In fact it has \\(3\\) terms.",
        "misconceptionId": "G9-OTHER:r1-D"
      }
    ],
    "backward": "Checking a claim by substitution, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use \\(p(1)\\), \\(p(0)\\) and the constant term to test possible factors quickly.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r1-A",
        "description": "Chose The degree of \\(p(x)\\) is \\(3\\)",
        "rootCause": "Exponent Rule Confused — It is false.",
        "remediation": "In fact its degree is \\(4\\), the highest power of \\(x\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:r1-C",
        "description": "Chose \\(p(1) = 2\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is false.",
        "remediation": "In fact \\(p(1)\\) is the sum of the coefficients: \\(2 − 3 + 1 = 0\\)."
      },
      {
        "misconceptionId": "G9-OTHER:r1-D",
        "description": "Chose \\(p(x)\\) has \\(4\\) terms",
        "rootCause": "Not Yet Grouped (Grade 9) — It is false.",
        "remediation": "In fact it has \\(3\\) terms."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "If \\(p(x) = −2x^{2} + 3x − 2\\), find \\(p(3)\\).",
    "options": [
      {
        "text": "\\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−9\\), by leaving out the constant term \\(−2\\). Every term counts, including the number on its own.",
        "misconceptionId": "G9-DEGREE:r2-A"
      },
      {
        "text": "\\(−11\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = 3\\) into every term: \\(−2(3)^{2} + 3(3) − 2 = −11\\)."
      },
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\), by applying the power \\(2\\) to the coefficient as well, as if the term were \\((−2x)^{2}\\). The power applies to \\(x\\) only: \\(−2 × (3)^{2}\\).",
        "misconceptionId": "G9-INDEX:r2-C"
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\), by reading each power as a multiplication by its index, so \\((3)^{2}\\) became \\(2 × (3) = 6\\), and the lower powers changed in the same way. A power means repeated multiplication: \\((3)^{2} = 9\\).",
        "misconceptionId": "G9-INDEX:r2-D"
      }
    ],
    "backward": "Substituting into expressions, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the remainder theorem turns division by \\((x − a)\\) into this kind of substitution.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:r2-A",
        "description": "Chose \\(−9\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Leaving out the constant term \\(−2\\).",
        "remediation": "Every term counts, including the number on its own."
      },
      {
        "misconceptionId": "G9-INDEX:r2-C",
        "description": "Chose \\(43\\)",
        "rootCause": "Exponent Rule Confused — Applying the power \\(2\\) to the coefficient as well, as if the term were \\((−2x)^{2}\\).",
        "remediation": "The power applies to \\(x\\) only: \\(−2 × (3)^{2}\\)."
      },
      {
        "misconceptionId": "G9-INDEX:r2-D",
        "description": "Chose \\(−5\\)",
        "rootCause": "Exponent Rule Confused — Reading each power as a multiplication by its index, so \\((3)^{2}\\) became \\(2 × (3) = 6\\), and the lower powers changed in the same way.",
        "remediation": "A power means repeated multiplication: \\((3)^{2} = 9\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Simplify \\((2x^{3})^{2}\\).",
    "options": [
      {
        "text": "\\(4x^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{5}\\), by adding the powers \\(3\\) and \\(2\\). A power of a power multiplies them: \\(3 × 2 = 6\\).",
        "misconceptionId": "G9-INDEX:r3-A"
      },
      {
        "text": "\\(2x^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{6}\\), by raising only \\(x^{3}\\) to the power \\(2\\) and leaving the coefficient \\(2\\) alone. The power \\(2\\) applies to the whole bracket, including \\(2\\).",
        "misconceptionId": "G9-INDEX:r3-B"
      },
      {
        "text": "\\(4x^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{3}\\), by leaving the power of \\(x\\) as \\(3\\). The power \\(2\\) also applies to \\(x^{3}\\), so the powers multiply: \\(3 × 2 = 6\\).",
        "misconceptionId": "G9-INDEX:r3-C"
      },
      {
        "text": "\\(4x^{6}\\)",
        "correct": true,
        "feedback": "Correct. Raise every part of the bracket to the power \\(2\\): \\(2^{2} = 4\\) and \\((x^{3})^{2} = x^{6}\\), so the answer is \\(4x^{6}\\)."
      }
    ],
    "backward": "The power of a power, from the laws of indices (Ch1).",
    "forward": "Later in this chapter you meet cubes of brackets, such as \\((x + 2)^{3}\\), which need these index laws.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r3-A",
        "description": "Chose \\(4x^{5}\\)",
        "rootCause": "Exponent Rule Confused — Adding the powers \\(3\\) and \\(2\\).",
        "remediation": "A power of a power multiplies them: \\(3 × 2 = 6\\)."
      },
      {
        "misconceptionId": "G9-INDEX:r3-B",
        "description": "Chose \\(2x^{6}\\)",
        "rootCause": "Exponent Rule Confused — Raising only \\(x^{3}\\) to the power \\(2\\) and leaving the coefficient \\(2\\) alone.",
        "remediation": "The power \\(2\\) applies to the whole bracket, including \\(2\\)."
      },
      {
        "misconceptionId": "G9-INDEX:r3-C",
        "description": "Chose \\(4x^{3}\\)",
        "rootCause": "Exponent Rule Confused — Leaving the power of \\(x\\) as \\(3\\).",
        "remediation": "The power \\(2\\) also applies to \\(x^{3}\\), so the powers multiply: \\(3 × 2 = 6\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "How many terms does \\((x − 2)(x − 1)(x + 1)\\) have after it is expanded and like terms are collected?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), by adding \\(2 + 2 + 2\\) for the terms in the three brackets. Expanding multiplies the brackets; it does not add their terms.",
        "misconceptionId": "G9-WRONGOP:r4-A"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. The expansion collects to \\(x^{3} − 2x^{2} − x + 2\\), which has \\(4\\) terms."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), by counting the brackets. The number of terms comes from the expanded and collected answer.",
        "misconceptionId": "G9-COUNT:r4-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\), by giving one term too many. The collected answer has the powers \\(x^{3}\\), \\(x^{2}\\), \\(x\\) and a constant: four terms.",
        "misconceptionId": "G9-INDEX:r4-D"
      }
    ],
    "backward": "Collecting like terms after expanding, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the shape of an expansion to check a factorisation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r4-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(2 + 2 + 2\\) for the terms in the three brackets.",
        "remediation": "Expanding multiplies the brackets; it does not add their terms."
      },
      {
        "misconceptionId": "G9-COUNT:r4-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Counting Off-By-One — Counting the brackets.",
        "remediation": "The number of terms comes from the expanded and collected answer."
      },
      {
        "misconceptionId": "G9-INDEX:r4-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Exponent Rule Confused — Giving one term too many.",
        "remediation": "The collected answer has the powers \\(x^{3}\\), \\(x^{2}\\), \\(x\\) and a constant: four terms."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Which of these is a difference of two squares?",
    "options": [
      {
        "text": "\\(x^{3} − 49\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} − 49\\), but \\(x^{3}\\) is not a square term: its power is odd.",
        "misconceptionId": "G9-INDEX:r5-A"
      },
      {
        "text": "\\(2x^{2} − 49\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{2} − 49\\), but the coefficient \\(2\\) is not a perfect square, so \\(2x^{2}\\) is not a square term.",
        "misconceptionId": "G9-IDENTITY:r5-B"
      },
      {
        "text": "\\(x^{2} − 49\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 49 = x^{2} − 7^{2}\\), one square minus another square, so it is a difference of two squares."
      },
      {
        "text": "\\(x^{2} − 28\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 28\\), but \\(28\\) is not a perfect square, so this is not a difference of two squares.",
        "misconceptionId": "G9-IDENTITY:r5-D"
      }
    ],
    "backward": "Recognising square numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise any difference of two squares as \\((a − b)(a + b)\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r5-A",
        "description": "Chose \\(x^{3} − 49\\)",
        "rootCause": "Exponent Rule Confused — \\(x^{3}\\) is not a square term: its power is odd.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-IDENTITY:r5-B",
        "description": "Chose \\(2x^{2} − 49\\)",
        "rootCause": "Algebraic Identity Misapplied — The coefficient \\(2\\) is not a perfect square, so \\(2x^{2}\\) is not a square term.",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      },
      {
        "misconceptionId": "G9-IDENTITY:r5-D",
        "description": "Chose \\(x^{2} − 28\\)",
        "rootCause": "Algebraic Identity Misapplied — \\(28\\) is not a perfect square, so this is not a difference of two squares.",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(x^{2} − 49\\).",
    "options": [
      {
        "text": "\\((x − 7)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x − 7)^{2}\\), treating it as a perfect square. Expanding gives \\(x^{2} − 14x + 49\\), which has a middle term the original does not have.",
        "misconceptionId": "G9-IDENTITY:r6-A"
      },
      {
        "text": "\\((x − 7)(x + 7)\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 49 = x^{2} − 7^{2}\\), a difference of two squares, so it equals \\((x − 7)(x + 7)\\)."
      },
      {
        "text": "\\((x − 49)(x + 49)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 49)(x + 49)\\), using \\(49\\) instead of its square root \\(7\\). Expanding gives \\(x^{2} − 2401\\), not the original.",
        "misconceptionId": "G9-WRONGOP:r6-C"
      },
      {
        "text": "\\((x + 7)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x + 7)^{2}\\), treating it as a perfect square. Expanding gives \\(x^{2} + 14x + 49\\), which has a middle term the original does not have.",
        "misconceptionId": "G9-IDENTITY:r6-D"
      }
    ],
    "backward": "Square numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use this pattern to do arithmetic quickly, as in \\(98 × 102\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:r6-A",
        "description": "Chose \\((x − 7)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating it as a perfect square.",
        "remediation": "Expanding gives \\(x^{2} − 14x + 49\\), which has a middle term the original does not have."
      },
      {
        "misconceptionId": "G9-WRONGOP:r6-C",
        "description": "Chose \\((x − 49)(x + 49)\\)",
        "rootCause": "Wrong Operation Substituted — Using \\(49\\) instead of its square root \\(7\\).",
        "remediation": "Expanding gives \\(x^{2} − 2401\\), not the original."
      },
      {
        "misconceptionId": "G9-IDENTITY:r6-D",
        "description": "Chose \\((x + 7)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating it as a perfect square.",
        "remediation": "Expanding gives \\(x^{2} + 14x + 49\\), which has a middle term the original does not have."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise completely \\(4x^{2} − 8x − 96\\).",
    "options": [
      {
        "text": "\\(4(x − 6)(x + 4)\\)",
        "correct": true,
        "feedback": "Correct. Take out the common factor \\(4\\): \\(4(x^{2} − 2x − 24)\\). Then find two numbers that multiply to \\(−24\\) and add to \\(−2\\): \\(−6\\) and \\(4\\). The answer is \\(4(x − 6)(x + 4)\\)."
      },
      {
        "text": "\\((4x − 24)(x + 4)\\)",
        "correct": false,
        "feedback": "Chose \\((4x − 24)(x + 4)\\), multiplying the \\(4\\) into one bracket only. This equals the expression but is not fully factorised, because \\(4x − 24\\) still has the common factor \\(4\\).",
        "misconceptionId": "G9-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(4(x + 6)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\(4(x + 6)(x − 4)\\), the signs the wrong way round. Expanding gives \\(4x^{2} + 8x − 96\\), not the original.",
        "misconceptionId": "G9-ROUND:r7-C"
      },
      {
        "text": "\\(4(x^{2} − 2x − 24)\\)",
        "correct": false,
        "feedback": "Chose \\(4(x^{2} − 2x − 24)\\), taking out the \\(4\\) but stopping there. The bracket is a quadratic that factorises again.",
        "misconceptionId": "G9-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Taking out a common factor, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you combine a common factor with a difference of two squares or a perfect square.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r7-B",
        "description": "Chose \\((4x − 24)(x + 4)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplying the \\(4\\) into one bracket only.",
        "remediation": "This equals the expression but is not fully factorised, because \\(4x − 24\\) still has the common factor \\(4\\)."
      },
      {
        "misconceptionId": "G9-ROUND:r7-C",
        "description": "Chose \\(4(x + 6)(x − 4)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(4x^{2} + 8x − 96\\), not the original."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r7-D",
        "description": "Chose \\(4(x^{2} − 2x − 24)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Taking out the \\(4\\) but stopping there.",
        "remediation": "The bracket is a quadratic that factorises again."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(x^{2} − 4x + 3\\) completely.",
    "options": [
      {
        "text": "\\((x − 2)(x − 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2)(x − 2)\\), using \\(−2\\) and \\(−2\\), which add to \\(−4\\) but multiply to \\(4\\), not \\(3\\).",
        "misconceptionId": "G9-FACTORPAIR:r8-A"
      },
      {
        "text": "\\((x + 1)(x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 1)(x + 3)\\), using \\(1\\) and \\(3\\), which multiply to \\(3\\) but add to \\(4\\), not \\(−4\\).",
        "misconceptionId": "G9-FACTORPAIR:r8-B"
      },
      {
        "text": "\\((x − 3)(x − 1)\\)",
        "correct": true,
        "feedback": "Correct. Find two numbers that multiply to \\(3\\) and add to \\(−4\\): \\(−3\\) and \\(−1\\). So \\(x^{2} − 4x + 3 = (x − 3)(x − 1)\\)."
      },
      {
        "text": "\\((x + 3)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 3)(x − 1)\\), changing the sign of one number. Expanding gives \\(x^{2} + 2x − 3\\), not the original.",
        "misconceptionId": "G9-SIGN:r8-D"
      }
    ],
    "backward": "Adding negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you meet the same sign pattern in quadratics with a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORPAIR:r8-A",
        "description": "Chose \\((x − 2)(x − 2)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Using \\(−2\\) and \\(−2\\), which add to \\(−4\\) but multiply to \\(4\\), not \\(3\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:r8-B",
        "description": "Chose \\((x + 1)(x + 3)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Using \\(1\\) and \\(3\\), which multiply to \\(3\\) but add to \\(4\\), not \\(−4\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-SIGN:r8-D",
        "description": "Chose \\((x + 3)(x − 1)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(x^{2} + 2x − 3\\), not the original."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((5x − 3)(5x + 3)\\).",
    "options": [
      {
        "text": "\\(25x^{2} − 9\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a − b)(a + b) = a^{2} − b^{2}\\) with \\(a = 5x\\) and \\(b = 3\\) gives \\(25x^{2} − 9\\). The middle terms cancel."
      },
      {
        "text": "\\(25x^{2} + 9\\)",
        "correct": false,
        "feedback": "Chose \\(25x^{2} + 9\\), adding the squares. The last term is \\(−3 × 3\\), which is negative: \\(−9\\).",
        "misconceptionId": "G9-WRONGOP:r9-B"
      },
      {
        "text": "\\(25x^{2} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(25x^{2} − 3\\), not squaring the second term. \\(3^{2} = 9\\).",
        "misconceptionId": "G9-PARTIAL:r9-C"
      },
      {
        "text": "\\(25x^{2} − 30x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(25x^{2} − 30x + 9\\), treating it as a square. There are two different brackets, so the middle terms cancel.",
        "misconceptionId": "G9-MIDDLE:r9-D"
      }
    ],
    "backward": "Squaring terms with a number in front, from the laws of indices (Ch1).",
    "forward": "Later in this chapter you reverse this pattern to factorise a difference of two squares with a number in front.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r9-B",
        "description": "Chose \\(25x^{2} + 9\\)",
        "rootCause": "Wrong Operation Substituted — Adding the squares.",
        "remediation": "The last term is \\(−3 × 3\\), which is negative: \\(−9\\)."
      },
      {
        "misconceptionId": "G9-PARTIAL:r9-C",
        "description": "Chose \\(25x^{2} − 3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Not squaring the second term.",
        "remediation": "\\(3^{2} = 9\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:r9-D",
        "description": "Chose \\(25x^{2} − 30x + 9\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Treating it as a square.",
        "remediation": "There are two different brackets, so the middle terms cancel."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Which statement is an identity?",
    "options": [
      {
        "text": "\\((x − 3)^{3} = x^{3} − 9x^{2} + 27x + 27\\)",
        "correct": false,
        "feedback": "Chose \\((x − 3)^{3} = x^{3} − 9x^{2} + 27x + 27\\), but it is not an identity: the last term should be \\(−27\\).",
        "misconceptionId": "G9-IDENTITY:r10-A"
      },
      {
        "text": "\\((x − 3)(x + 3) = x^{2} − 6x + 9\\)",
        "correct": false,
        "feedback": "Chose \\((x − 3)(x + 3) = x^{2} − 6x + 9\\), but it is not an identity: the middle terms cancel, so there is no \\(x\\) term.",
        "misconceptionId": "G9-MIDDLE:r10-B"
      },
      {
        "text": "\\((x − 3)^{2} = x^{2} − 9\\)",
        "correct": false,
        "feedback": "Chose \\((x − 3)^{2} = x^{2} − 9\\), but it is not an identity: it is \\((x − 3)^{2} = x^{2} − 6x + 9\\), not a difference of squares.",
        "misconceptionId": "G9-IDENTITY:r10-C"
      },
      {
        "text": "\\((x + 3)^{2} = x^{2} + 6x + 9\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 3)^{2} = x^{2} + 6x + 9\\) is true for every value of \\(x\\) because the right side is the full expansion of the left side. Each of the other three has a term missing, an extra term or a wrong sign."
      }
    ],
    "backward": "Testing an equation with a value, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch11) you decide whether a statement is always, sometimes or never true.",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:r10-A",
        "description": "Chose \\((x − 3)^{3} = x^{3} − 9x^{2} + 27x + 27\\)",
        "rootCause": "Algebraic Identity Misapplied — It is not an identity: the last term should be \\(−27\\).",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      },
      {
        "misconceptionId": "G9-MIDDLE:r10-B",
        "description": "Chose \\((x − 3)(x + 3) = x^{2} − 6x + 9\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It is not an identity: the middle terms cancel, so there is no \\(x\\) term.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-IDENTITY:r10-C",
        "description": "Chose \\((x − 3)^{2} = x^{2} − 9\\)",
        "rootCause": "Algebraic Identity Misapplied — It is not an identity: it is \\((x − 3)^{2} = x^{2} − 6x + 9\\), not a difference of squares.",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Divide \\(x^{3} + 4x^{2} + x + 4\\) by \\((x + 4)\\). What is the quotient?",
    "options": [
      {
        "text": "\\(x^{2} + 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 3\\), by a slip in the second subtraction of the long division, which gives the wrong \\(x\\) term to divide and so the wrong constant term. Multiplying back: \\((x + 4) × (x^{2} + 3) = x^{3} + 4x^{2} + 3x + 12\\), not \\(x^{3} + 4x^{2} + x + 4\\).",
        "misconceptionId": "G9-DEGREE:r11-A"
      },
      {
        "text": "\\(x^{2} + 8x + 33\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 8x + 33\\), by dividing by \\((x − 4)\\) instead of \\((x + 4)\\). Check by multiplying back: \\((x + 4) × (x^{2} + 8x + 33)\\) does not give \\(x^{3} + 4x^{2} + x + 4\\).",
        "misconceptionId": "G9-WRONGOP:r11-B"
      },
      {
        "text": "\\(x^{2} + 1\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{3} + 4x^{2} + x + 4 = (x + 4)(x^{2} + 1)\\), so the quotient is \\(x^{2} + 1\\). Check: expanding \\((x + 4)(x^{2} + 1)\\) gives \\(x^{3} + 4x^{2} + x + 4\\)."
      },
      {
        "text": "\\(x^{2} − 1\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 1\\), by changing the sign of the constant term in the quotient. Multiplying back: \\((x + 4) × (x^{2} − 1) = x^{3} + 4x^{2} − x − 4\\), not \\(x^{3} + 4x^{2} + x + 4\\).",
        "misconceptionId": "G9-SIGN:r11-D"
      }
    ],
    "backward": "Long division of numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use division to factorise a cubic once one factor is known.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:r11-A",
        "description": "Chose \\(x^{2} + 3\\)",
        "rootCause": "Coefficient, Term or Degree Misread — A slip in the second subtraction of the long division, which gives the wrong \\(x\\) term to divide and so the wrong constant term.",
        "remediation": "Multiplying back: \\((x + 4) × (x^{2} + 3) = x^{3} + 4x^{2} + 3x + 12\\), not \\(x^{3} + 4x^{2} + x + 4\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-B",
        "description": "Chose \\(x^{2} + 8x + 33\\)",
        "rootCause": "Wrong Operation Substituted — Dividing by \\((x − 4)\\) instead of \\((x + 4)\\).",
        "remediation": "Check by multiplying back: \\((x + 4) × (x^{2} + 8x + 33)\\) does not give \\(x^{3} + 4x^{2} + x + 4\\)."
      },
      {
        "misconceptionId": "G9-SIGN:r11-D",
        "description": "Chose \\(x^{2} − 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of the constant term in the quotient.",
        "remediation": "Multiplying back: \\((x + 4) × (x^{2} − 1) = x^{3} + 4x^{2} − x − 4\\), not \\(x^{3} + 4x^{2} + x + 4\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "When \\(f(x)\\) is divided by \\((x + 1)\\) the remainder is \\(0\\). Which statement must be true?",
    "options": [
      {
        "text": "\\(f(1) = 0\\)",
        "correct": false,
        "feedback": "Chose \\(f(1) = 0\\), but it uses \\(x = 1\\). The divisor \\((x + 1)\\) is zero when \\(x = −1\\).",
        "misconceptionId": "G9-FACTORTHM:r12-A"
      },
      {
        "text": "\\(f(x) = −1\\)",
        "correct": false,
        "feedback": "Chose \\(f(x) = −1\\), but it confuses the number in the divisor with the value of the polynomial.",
        "misconceptionId": "G9-FACTORTHM:r12-B"
      },
      {
        "text": "\\(f(−1) = 0\\)",
        "correct": true,
        "feedback": "Correct. The remainder when dividing by \\((x + 1)\\) is \\(f(−1)\\), so \\(f(−1) = 0\\). This also means \\((x + 1)\\) is a factor of \\(f(x)\\)."
      },
      {
        "text": "\\(f(0) = −1\\)",
        "correct": false,
        "feedback": "Chose \\(f(0) = −1\\), but it mixes up the divisor with the value of the polynomial. The remainder theorem is about \\(f\\) at the number that makes the divisor zero.",
        "misconceptionId": "G9-FACTORTHM:r12-D"
      }
    ],
    "backward": "What a zero remainder means in a division, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use statements like this to find unknown coefficients.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:r12-A",
        "description": "Chose \\(f(1) = 0\\)",
        "rootCause": "Factor Theorem Not Verified — It uses \\(x = 1\\).",
        "remediation": "The divisor \\((x + 1)\\) is zero when \\(x = −1\\)."
      },
      {
        "misconceptionId": "G9-FACTORTHM:r12-B",
        "description": "Chose \\(f(x) = −1\\)",
        "rootCause": "Factor Theorem Not Verified — It confuses the number in the divisor with the value of the polynomial.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-FACTORTHM:r12-D",
        "description": "Chose \\(f(0) = −1\\)",
        "rootCause": "Factor Theorem Not Verified — It mixes up the divisor with the value of the polynomial.",
        "remediation": "The remainder theorem is about \\(f\\) at the number that makes the divisor zero."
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
  title: "Polynomials, Identities and Factorising — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Polynomial basics and substitution, collecting and expanding, factorising, the standard identities, and the remainder and factor theorems — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It is a check on how secure your skills already are with: polynomial terms and degree, substituting values, collecting and expanding, factorising, the standard identities, and the remainder and factor theorems. No calculator is needed. For each question, ask yourself first what kind of expression you are looking at, then work it out on paper before you choose. If a question feels awkward, that tells us exactly where to look next, so it is useful, not a failure.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
