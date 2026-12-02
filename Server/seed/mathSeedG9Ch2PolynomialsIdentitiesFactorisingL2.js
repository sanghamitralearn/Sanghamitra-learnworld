// Polynomials, Identities and Factorising — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-polynomials-identities-factorising-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch2PolynomialsIdentitiesFactorisingL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-2-polynomials-identities-factorising";
const CHAPTER_NAME = "Polynomials, Identities and Factorising";
const LEVEL = 2;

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
    "question": "Which expression below has degree \\(5\\)?",
    "options": [
      {
        "text": "\\(−4x^{5} − 4\\)",
        "correct": true,
        "feedback": "Correct. The degree is the highest power of \\(x\\). In this polynomial the highest power is \\(x^{5}\\)."
      },
      {
        "text": "\\(−4 − x^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−4 − x^{4}\\), but its highest power is \\(x^{4}\\), so its degree is \\(4\\), not \\(5\\).",
        "misconceptionId": "G9-INDEX:w1-B"
      },
      {
        "text": "\\(x^{6} + x^{3} + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{6} + x^{3} + 6\\), but its highest power is \\(x^{6}\\), so its degree is \\(6\\), not \\(5\\).",
        "misconceptionId": "G9-INDEX:w1-C"
      },
      {
        "text": "\\(−3x^{2} − 4\\)",
        "correct": false,
        "feedback": "Chose \\(−3x^{2} − 4\\), but its highest power is \\(x^{2}\\), so its degree is \\(2\\), not \\(5\\).",
        "misconceptionId": "G9-INDEX:w1-D"
      }
    ],
    "retryHint": "Find the highest power of \\(x\\) in each option, wherever it is written. That power is the degree.",
    "backward": "Powers of a letter, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you name quadratics and cubics by their degree when you factorise and divide.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w1-B",
        "description": "Chose \\(−4 − x^{4}\\)",
        "rootCause": "Exponent Rule Confused — Its highest power is \\(x^{4}\\), so its degree is \\(4\\), not \\(5\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w1-C",
        "description": "Chose \\(x^{6} + x^{3} + 6\\)",
        "rootCause": "Exponent Rule Confused — Its highest power is \\(x^{6}\\), so its degree is \\(6\\), not \\(5\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w1-D",
        "description": "Chose \\(−3x^{2} − 4\\)",
        "rootCause": "Exponent Rule Confused — Its highest power is \\(x^{2}\\), so its degree is \\(2\\), not \\(5\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(x^{2} − 12x + 32\\).",
    "options": [
      {
        "text": "\\((x − 32)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 32)(x − 1)\\), using \\(−32\\) and \\(−1\\), which multiply to \\(32\\) but add to \\(−33\\), not \\(−12\\).",
        "misconceptionId": "G9-FACTORPAIR:w2-A"
      },
      {
        "text": "\\((x − 8)(x − 4)\\)",
        "correct": true,
        "feedback": "Correct. Find two numbers that multiply to \\(32\\) and add to \\(−12\\): \\(−8\\) and \\(−4\\). So \\(x^{2} − 12x + 32 = (x − 8)(x − 4)\\)."
      },
      {
        "text": "\\((x + 8)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 8)(x − 4)\\), changing the sign of one number. Expanding gives \\(x^{2} + 4x − 32\\), not the original.",
        "misconceptionId": "G9-SIGN:w2-C"
      },
      {
        "text": "\\((x + 4)(x + 8)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 4)(x + 8)\\), the signs the wrong way round. Expanding gives \\(x^{2} + 12x + 32\\), not the original.",
        "misconceptionId": "G9-ROUND:w2-D"
      }
    ],
    "retryHint": "The last term is positive and the middle term is negative, so both numbers are negative. List the factor pairs of the last term and test their sum.",
    "backward": "Adding negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you meet the same sign pattern in quadratics with a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORPAIR:w2-A",
        "description": "Chose \\((x − 32)(x − 1)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Using \\(−32\\) and \\(−1\\), which multiply to \\(32\\) but add to \\(−33\\), not \\(−12\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-SIGN:w2-C",
        "description": "Chose \\((x + 8)(x − 4)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(x^{2} + 4x − 32\\), not the original."
      },
      {
        "misconceptionId": "G9-ROUND:w2-D",
        "description": "Chose \\((x + 4)(x + 8)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(x^{2} + 12x + 32\\), not the original."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Expand \\(−2x(−5x^{2} − 3x + 3)\\).",
    "options": [
      {
        "text": "\\(10x^{3} − 3x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{3} − 3x + 3\\), by multiplying the first term only and leaving the others as they were. Every term inside the bracket is multiplied.",
        "misconceptionId": "G9-INCOMPLETE:w3-A"
      },
      {
        "text": "\\(10x^{2} + 6x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{2} + 6x − 6\\), by writing the new powers as the product of the old ones. When you multiply by \\(x\\) you add \\(1\\) to each power.",
        "misconceptionId": "G9-INDEX:w3-B"
      },
      {
        "text": "\\(10x^{3} + 6x^{2} − 6x\\)",
        "correct": true,
        "feedback": "Correct. Multiply every term in the bracket by \\(−2x\\): \\(−2x × (−5x^{2}) = 10x^{3}\\); \\(−2x × (−3x) = 6x^{2}\\); \\(−2x × (3) = −6x\\). The result is \\(10x^{3} + 6x^{2} − 6x\\)."
      },
      {
        "text": "\\(10x^{3} + 6x^{2} + 3\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{3} + 6x^{2} + 3\\), by forgetting to multiply the last term. Every term inside the bracket is multiplied, including the last.",
        "misconceptionId": "G9-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Multiply every term in the bracket by the term outside, one at a time. A negative times a negative is positive.",
    "backward": "Multiplying by a negative term, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you take out a negative common factor when you simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w3-A",
        "description": "Chose \\(10x^{3} − 3x + 3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplying the first term only and leaving the others as they were.",
        "remediation": "Every term inside the bracket is multiplied."
      },
      {
        "misconceptionId": "G9-INDEX:w3-B",
        "description": "Chose \\(10x^{2} + 6x − 6\\)",
        "rootCause": "Exponent Rule Confused — Writing the new powers as the product of the old ones.",
        "remediation": "When you multiply by \\(x\\) you add \\(1\\) to each power."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w3-D",
        "description": "Chose \\(10x^{3} + 6x^{2} + 3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to multiply the last term.",
        "remediation": "Every term inside the bracket is multiplied, including the last."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((4x − 5)^{2}\\).",
    "options": [
      {
        "text": "\\(16x^{2} − 40x + 25\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a − b)^{2} = a^{2} − 2ab + b^{2}\\) with \\(a = 4x\\) and \\(b = 5\\) gives \\(16x^{2} − 40x + 25\\)."
      },
      {
        "text": "\\(4x^{2} − 40x + 25\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{2} − 40x + 25\\), not squaring the \\(4\\) in the first term. \\((4x)^{2} = 16x^{2}\\).",
        "misconceptionId": "G9-OTHER:w4-B"
      },
      {
        "text": "\\(16x^{2} + 40x + 25\\)",
        "correct": false,
        "feedback": "Chose \\(16x^{2} + 40x + 25\\), getting the sign of the middle term wrong. It has the same sign as the term \\(−5\\) in the bracket.",
        "misconceptionId": "G9-MIDDLE:w4-C"
      },
      {
        "text": "\\(16x^{2} − 20x + 25\\)",
        "correct": false,
        "feedback": "Chose \\(16x^{2} − 20x + 25\\), using \\(−20x\\) for the middle term. The middle term is twice the product, \\(−40x\\).",
        "misconceptionId": "G9-MIDDLE:w4-D"
      }
    ],
    "retryHint": "Square the whole first term, including its number. Then find twice the product of the two terms, and square the last term.",
    "backward": "Squaring a product such as \\(4x\\), from the laws of indices (Ch1).",
    "forward": "Later in this chapter you factorise perfect squares that have a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w4-B",
        "description": "Chose \\(4x^{2} − 40x + 25\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Not squaring the \\(4\\) in the first term.",
        "remediation": "\\((4x)^{2} = 16x^{2}\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:w4-C",
        "description": "Chose \\(16x^{2} + 40x + 25\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Getting the sign of the middle term wrong.",
        "remediation": "It has the same sign as the term \\(−5\\) in the bracket."
      },
      {
        "misconceptionId": "G9-MIDDLE:w4-D",
        "description": "Chose \\(16x^{2} − 20x + 25\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using \\(−20x\\) for the middle term.",
        "remediation": "The middle term is twice the product, \\(−40x\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(5x^{3} − 15x^{2}\\).",
    "options": [
      {
        "text": "\\(5x^{2}(x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2}(x + 3)\\), getting a sign wrong inside the bracket. Expanding gives \\(5x^{3} + 15x^{2}\\), not the original.",
        "misconceptionId": "G9-SIGN:w5-A"
      },
      {
        "text": "\\(5x^{2}(x − 3)\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor is \\(5x^{2}\\). Dividing each term by \\(5x^{2}\\) leaves \\(x − 3\\), so \\(5x^{3} − 15x^{2} = 5x^{2}(x − 3)\\)."
      },
      {
        "text": "\\(5x^{2}(x − 15)\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2}(x − 15)\\), dividing the last term by \\(x^{2}\\) but not by \\(5\\). Every term must be divided by the whole common factor \\(5x^{2}\\).",
        "misconceptionId": "G9-WRONGOP:w5-C"
      },
      {
        "text": "\\(x^{2}(5x − 15)\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2}(5x − 15)\\), taking out only \\(x^{2}\\). The bracket still has the common factor \\(5\\), so it is not fully factorised.",
        "misconceptionId": "G9-INCOMPLETE:w5-D"
      }
    ],
    "retryHint": "Find the largest number and the highest power of \\(x\\) that divide both terms. Take them out, then expand to check.",
    "backward": "Taking out a common factor, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you take out common factors before you use other methods.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w5-A",
        "description": "Chose \\(5x^{2}(x + 3)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting a sign wrong inside the bracket.",
        "remediation": "Expanding gives \\(5x^{3} + 15x^{2}\\), not the original."
      },
      {
        "misconceptionId": "G9-WRONGOP:w5-C",
        "description": "Chose \\(5x^{2}(x − 15)\\)",
        "rootCause": "Wrong Operation Substituted — Dividing the last term by \\(x^{2}\\) but not by \\(5\\).",
        "remediation": "Every term must be divided by the whole common factor \\(5x^{2}\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w5-D",
        "description": "Chose \\(x^{2}(5x − 15)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Taking out only \\(x^{2}\\).",
        "remediation": "The bracket still has the common factor \\(5\\), so it is not fully factorised."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "What is the leading coefficient of \\(−3 + x^{4} + 6x^{2}\\)?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": true,
        "feedback": "Correct. The highest power is \\(x^{4}\\), in the term \\(x^{4}\\), so the leading coefficient is \\(1\\), even though that term is not written first."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), which is the highest power, not the number in front of it. The leading coefficient is the number multiplying \\(x^{4}\\).",
        "misconceptionId": "G9-WRONGQ:w6-B"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\), which is the coefficient of the first term written. The leading term is the one with the highest power, wherever it is written.",
        "misconceptionId": "G9-WRONGQ:w6-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), which is the coefficient of the last term written. The leading term is the one with the highest power.",
        "misconceptionId": "G9-WRONGQ:w6-D"
      }
    ],
    "retryHint": "The leading term has the highest power of \\(x\\), wherever it is written. Its coefficient is the number in front of it.",
    "backward": "Writing a polynomial in order of powers, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch9) you use the leading term to describe the shape of the graph of a polynomial.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w6-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Value Reported — It is the highest power, not the number in front of it.",
        "remediation": "The leading coefficient is the number multiplying \\(x^{4}\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:w6-C",
        "description": "Chose \\(−3\\)",
        "rootCause": "Wrong Value Reported — It is the coefficient of the first term written.",
        "remediation": "The leading term is the one with the highest power, wherever it is written."
      },
      {
        "misconceptionId": "G9-WRONGQ:w6-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Value Reported — It is the coefficient of the last term written.",
        "remediation": "The leading term is the one with the highest power."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Which two numbers multiply to \\(−54\\) and add to \\(−3\\)?",
    "options": [
      {
        "text": "\\(5\\) and \\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(−8\\), which add to \\(−3\\) but multiply to \\(−40\\), not \\(−54\\).",
        "misconceptionId": "G9-FACTORPAIR:w7-A"
      },
      {
        "text": "\\(6\\) and \\(−9\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × (−9) = −54\\) and \\(6 + (−9) = −3\\), so the pair is \\(6\\) and \\(−9\\)."
      },
      {
        "text": "\\(−6\\) and \\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\) and \\(−9\\), which multiply to \\(54\\) and add to \\(−15\\). Neither matches.",
        "misconceptionId": "G9-FACTORPAIR:w7-C"
      },
      {
        "text": "\\(9\\) and \\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) and \\(−6\\), which multiply to \\(−54\\) but add to \\(3\\), not \\(−3\\). The signs are the wrong way round.",
        "misconceptionId": "G9-FACTORPAIR:w7-D"
      }
    ],
    "retryHint": "Rule out pairs by their product first. Then add the pairs that are left and look for the sum you need.",
    "backward": "Calculating with negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use this pair to split the middle term of harder quadratics.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORPAIR:w7-A",
        "description": "Chose \\(5\\) and \\(−8\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It add to \\(−3\\) but multiply to \\(−40\\), not \\(−54\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:w7-C",
        "description": "Chose \\(−6\\) and \\(−9\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It multiply to \\(54\\) and add to \\(−15\\).",
        "remediation": "Neither matches."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:w7-D",
        "description": "Chose \\(9\\) and \\(−6\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It multiply to \\(−54\\) but add to \\(3\\), not \\(−3\\).",
        "remediation": "The signs are the wrong way round."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand and simplify \\((3x − 8)(3x + 8)\\).",
    "options": [
      {
        "text": "\\(9x^{2} − 48x + 64\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} − 48x + 64\\), treating it as a square. There are two different brackets, so the middle terms cancel.",
        "misconceptionId": "G9-MIDDLE:w8-A"
      },
      {
        "text": "\\(9x^{2} − 8\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} − 8\\), not squaring the second term. \\(8^{2} = 64\\).",
        "misconceptionId": "G9-PARTIAL:w8-B"
      },
      {
        "text": "\\(9x^{2} + 64\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} + 64\\), adding the squares. The last term is \\(−8 × 8\\), which is negative: \\(−64\\).",
        "misconceptionId": "G9-WRONGOP:w8-C"
      },
      {
        "text": "\\(9x^{2} − 64\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a − b)(a + b) = a^{2} − b^{2}\\) with \\(a = 3x\\) and \\(b = 8\\) gives \\(9x^{2} − 64\\). The middle terms cancel."
      }
    ],
    "retryHint": "The two brackets differ only in the sign between the terms. Square each term and put a minus between the squares.",
    "backward": "Squaring terms with a number in front, from the laws of indices (Ch1).",
    "forward": "Later in this chapter you reverse this pattern to factorise a difference of two squares with a number in front.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:w8-A",
        "description": "Chose \\(9x^{2} − 48x + 64\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Treating it as a square.",
        "remediation": "There are two different brackets, so the middle terms cancel."
      },
      {
        "misconceptionId": "G9-PARTIAL:w8-B",
        "description": "Chose \\(9x^{2} − 8\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Not squaring the second term.",
        "remediation": "\\(8^{2} = 64\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:w8-C",
        "description": "Chose \\(9x^{2} + 64\\)",
        "rootCause": "Wrong Operation Substituted — Adding the squares.",
        "remediation": "The last term is \\(−8 × 8\\), which is negative: \\(−64\\)."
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
    "question": "Find the value of \\(2x^{3} − 2x + 2\\) when \\(x = −2\\).",
    "options": [
      {
        "text": "\\(−10\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = −2\\) into every term: \\(2(−2)^{3} − 2(−2) + 2 = −10\\)."
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\), by reading each power as a multiplication by its index, so \\((−2)^{3}\\) became \\(3 × (−2) = −6\\), and the lower powers changed in the same way. A power means repeated multiplication: \\((−2)^{3} = −8\\).",
        "misconceptionId": "G9-INDEX:d1-B"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\), by ignoring the minus sign and substituting \\(2\\) instead of \\(−2\\). Substitute exactly the value given, keeping its sign.",
        "misconceptionId": "G9-SIGN:d1-C"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\), by reading \\((−2)^{3}\\) as \\(8\\). A negative number to an odd power stays negative: \\((−2)^{3} = −8\\).",
        "misconceptionId": "G9-INDEX:d1-D"
      }
    ],
    "backward": "Powers of negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you find remainders by putting negative numbers into cubics.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d1-B",
        "description": "Chose \\(−6\\)",
        "rootCause": "Exponent Rule Confused — Reading each power as a multiplication by its index, so \\((−2)^{3}\\) became \\(3 × (−2) = −6\\), and the lower powers changed in the same way.",
        "remediation": "A power means repeated multiplication: \\((−2)^{3} = −8\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d1-C",
        "description": "Chose \\(14\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignoring the minus sign and substituting \\(2\\) instead of \\(−2\\).",
        "remediation": "Substitute exactly the value given, keeping its sign."
      },
      {
        "misconceptionId": "G9-INDEX:d1-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Exponent Rule Confused — Reading \\((−2)^{3}\\) as \\(8\\).",
        "remediation": "A negative number to an odd power stays negative: \\((−2)^{3} = −8\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(2x^{2} + 13x + 20\\) completely.",
    "options": [
      {
        "text": "\\((2x + 4)(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((2x + 4)(x + 5)\\), putting the numbers \\(5\\) and \\(4\\) in the wrong brackets. Expanding gives \\(2x^{2} + 14x + 20\\), not the original.",
        "misconceptionId": "G9-OTHER:d2-A"
      },
      {
        "text": "\\((2x − 5)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((2x − 5)(x − 4)\\), the signs the wrong way round. Expanding gives \\(2x^{2} − 13x + 20\\), not the original.",
        "misconceptionId": "G9-ROUND:d2-B"
      },
      {
        "text": "\\((2x + 5)(x + 4)\\)",
        "correct": true,
        "feedback": "Correct. Look for two numbers that multiply to \\(2 × 20 = 40\\) and add to \\(13\\): \\(8\\) and \\(5\\). Splitting the middle term and grouping gives \\(2x^{2} + 13x + 20 = (2x + 5)(x + 4)\\). Check by expanding."
      },
      {
        "text": "\\((2x + 5)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((2x + 5)(x − 4)\\), changing the sign of one number. Expanding gives \\(2x^{2} − 3x − 20\\), not the original.",
        "misconceptionId": "G9-SIGN:d2-D"
      }
    ],
    "backward": "Factor pairs of larger numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you solve quadratic equations by factorising them like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d2-A",
        "description": "Chose \\((2x + 4)(x + 5)\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Putting the numbers \\(5\\) and \\(4\\) in the wrong brackets.",
        "remediation": "Expanding gives \\(2x^{2} + 14x + 20\\), not the original."
      },
      {
        "misconceptionId": "G9-ROUND:d2-B",
        "description": "Chose \\((2x − 5)(x − 4)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(2x^{2} − 13x + 20\\), not the original."
      },
      {
        "misconceptionId": "G9-SIGN:d2-D",
        "description": "Chose \\((2x + 5)(x − 4)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(2x^{2} − 3x − 20\\), not the original."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Multiply out and simplify \\((2x + 1)(3x − 5)\\).",
    "options": [
      {
        "text": "\\(6x^{2} + 13x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2} + 13x − 5\\), by ignoring the minus signs when adding the cross products. Keep the signs: \\(−10x\\) and \\(3x\\).",
        "misconceptionId": "G9-MIDDLE:d3-A"
      },
      {
        "text": "\\(6x^{2} − 7x − 5\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term in the first bracket by each term in the second: \\(6x^{2} − 10x + 3x − 5\\). Collecting the \\(x\\) terms gives \\(6x^{2} − 7x − 5\\)."
      },
      {
        "text": "\\(6x^{2} − 7x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2} − 7x + 5\\), by writing the last term as \\(5\\). Multiplying the last terms gives \\(1 × (−5) = −5\\).",
        "misconceptionId": "G9-OTHER:d3-C"
      },
      {
        "text": "\\(5x^{2} − 7x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2} − 7x − 5\\), by adding \\(2\\) and \\(3\\) for the \\(x^{2}\\) term. Multiply them: \\(2 × 3 = 6\\).",
        "misconceptionId": "G9-WRONGOP:d3-D"
      }
    ],
    "backward": "Multiplying brackets with a number in front of \\(x\\), from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you factorise quadratics with a number in front of \\(x^{2}\\), which is this expansion run backwards.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d3-A",
        "description": "Chose \\(6x^{2} + 13x − 5\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Ignoring the minus signs when adding the cross products.",
        "remediation": "Keep the signs: \\(−10x\\) and \\(3x\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d3-C",
        "description": "Chose \\(6x^{2} − 7x + 5\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Writing the last term as \\(5\\).",
        "remediation": "Multiplying the last terms gives \\(1 × (−5) = −5\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d3-D",
        "description": "Chose \\(5x^{2} − 7x − 5\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(2\\) and \\(3\\) for the \\(x^{2}\\) term.",
        "remediation": "Multiply them: \\(2 × 3 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((x + 1)^{3}\\).",
    "options": [
      {
        "text": "\\(x^{3} + 3x^{2} + 3x + 1\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a + b)^{3} = a^{3} + 3a^{2}b + 3ab^{2} + b^{3}\\) with \\(a = x\\) and \\(b = 1\\) gives \\(x^{3} + 3x^{2} + 3x + 1\\)."
      },
      {
        "text": "\\(x^{3} + 2x^{2} + 2x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 2x^{2} + 2x + 1\\), using \\(2\\) as the coefficient of both middle terms. They are \\(3a^{2}b\\) and \\(3ab^{2}\\).",
        "misconceptionId": "G9-MIDDLE:d4-B"
      },
      {
        "text": "\\(x^{3} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 1\\), cubing each term and leaving out the middle terms. \\((x + 1)^{3}\\) has two more terms.",
        "misconceptionId": "G9-MIDDLE:d4-C"
      },
      {
        "text": "\\(x^{3} + 3x^{2} − 3x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 3x^{2} − 3x + 1\\), getting the sign of the third term wrong. When the bracket has a plus sign, every term of the expansion is added.",
        "misconceptionId": "G9-SIGN:d4-D"
      }
    ],
    "backward": "Expanding two brackets and then a third, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the cube identities in problems about numbers such as \\(a^{3} + b^{3}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d4-B",
        "description": "Chose \\(x^{3} + 2x^{2} + 2x + 1\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using \\(2\\) as the coefficient of both middle terms.",
        "remediation": "They are \\(3a^{2}b\\) and \\(3ab^{2}\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d4-C",
        "description": "Chose \\(x^{3} + 1\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Cubing each term and leaving out the middle terms.",
        "remediation": "\\((x + 1)^{3}\\) has two more terms."
      },
      {
        "misconceptionId": "G9-SIGN:d4-D",
        "description": "Chose \\(x^{3} + 3x^{2} − 3x + 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of the third term wrong.",
        "remediation": "When the bracket has a plus sign, every term of the expansion is added."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise \\(25x^{2} − 36\\).",
    "options": [
      {
        "text": "\\((5x − 6)(5x + 6)\\)",
        "correct": true,
        "feedback": "Correct. \\(25x^{2} − 36 = (5x)^{2} − 6^{2}\\), a difference of two squares, so it equals \\((5x − 6)(5x + 6)\\)."
      },
      {
        "text": "\\((25x − 6)(25x + 6)\\)",
        "correct": false,
        "feedback": "Chose \\((25x − 6)(25x + 6)\\), using \\(25x\\) instead of its square root \\(5x\\). Expanding gives \\(625x^{2} − 36\\), not the original.",
        "misconceptionId": "G9-WRONGOP:d5-B"
      },
      {
        "text": "\\((5x + 6)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((5x + 6)^{2}\\), treating it as a perfect square. Expanding gives \\(25x^{2} + 60x + 36\\), which has a middle term the original does not have.",
        "misconceptionId": "G9-IDENTITY:d5-C"
      },
      {
        "text": "\\((5x − 6)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((5x − 6)^{2}\\), treating it as a perfect square. Expanding gives \\(25x^{2} − 60x + 36\\), which has a middle term the original does not have.",
        "misconceptionId": "G9-IDENTITY:d5-D"
      }
    ],
    "backward": "Square numbers and their square roots, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise a difference of two squares that has a common factor as well.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d5-B",
        "description": "Chose \\((25x − 6)(25x + 6)\\)",
        "rootCause": "Wrong Operation Substituted — Using \\(25x\\) instead of its square root \\(5x\\).",
        "remediation": "Expanding gives \\(625x^{2} − 36\\), not the original."
      },
      {
        "misconceptionId": "G9-IDENTITY:d5-C",
        "description": "Chose \\((5x + 6)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating it as a perfect square.",
        "remediation": "Expanding gives \\(25x^{2} + 60x + 36\\), which has a middle term the original does not have."
      },
      {
        "misconceptionId": "G9-IDENTITY:d5-D",
        "description": "Chose \\((5x − 6)^{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating it as a perfect square.",
        "remediation": "Expanding gives \\(25x^{2} − 60x + 36\\), which has a middle term the original does not have."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Find the remainder when \\(f(x) = 3x^{3} + 14x^{2} + 5x − 11\\) is divided by \\((3x + 2)\\).",
    "options": [
      {
        "text": "\\(79\\)",
        "correct": false,
        "feedback": "Chose \\(79\\), by substituting \\(x = 2\\). The divisor \\((3x + 2)\\) is zero when \\(x = −\\frac{2}{3}\\).",
        "misconceptionId": "G9-FACTORTHM:d6-A"
      },
      {
        "text": "\\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(−11\\), by giving the constant term, which is the value at \\(x = 0\\). Substitute the number that makes the divisor zero.",
        "misconceptionId": "G9-DEGREE:d6-B"
      },
      {
        "text": "\\(−9\\)",
        "correct": true,
        "feedback": "Correct. The divisor \\((3x + 2)\\) is zero when \\(x = −\\frac{2}{3}\\). By the remainder theorem the remainder is \\(f(−\\frac{2}{3}) = −9\\)."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\), by substituting \\(x = −2\\). The divisor \\((3x + 2)\\) is zero when \\(x = −\\frac{2}{3}\\), not when \\(x = −2\\).",
        "misconceptionId": "G9-FACTORTHM:d6-D"
      }
    ],
    "backward": "Solving a simple equation for \\(x\\), from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you use a zero remainder to prove that a bracket with a number in front of \\(x\\) is a factor.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:d6-A",
        "description": "Chose \\(79\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = 2\\).",
        "remediation": "The divisor \\((3x + 2)\\) is zero when \\(x = −\\frac{2}{3}\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:d6-B",
        "description": "Chose \\(−11\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Giving the constant term, which is the value at \\(x = 0\\).",
        "remediation": "Substitute the number that makes the divisor zero."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d6-D",
        "description": "Chose \\(11\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = −2\\).",
        "remediation": "The divisor \\((3x + 2)\\) is zero when \\(x = −\\frac{2}{3}\\), not when \\(x = −2\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "Which option is not a polynomial?",
    "options": [
      {
        "text": "\\(−5x^{4} − 5x^{2} − 6x\\)",
        "correct": false,
        "feedback": "Chose \\(−5x^{4} − 5x^{2} − 6x\\), but it is a polynomial. Its powers of \\(x\\) are \\(4\\), \\(2\\), \\(1\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule.",
        "misconceptionId": "G9-NUMSET:d7-A"
      },
      {
        "text": "\\(3x^{3} − 2x^{2} + x\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{3} − 2x^{2} + x\\), but it is a polynomial. Its powers of \\(x\\) are \\(3\\), \\(2\\), \\(1\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule.",
        "misconceptionId": "G9-NUMSET:d7-B"
      },
      {
        "text": "\\(6x^{2} − 4x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2} − 4x − 2\\), but it is a polynomial. Its powers of \\(x\\) are \\(2\\), \\(1\\), \\(0\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule.",
        "misconceptionId": "G9-NUMSET:d7-C"
      },
      {
        "text": "\\(x^{3} − \\frac{2}{x^{2}}\\)",
        "correct": true,
        "feedback": "Correct. A polynomial only has whole-number powers of \\(x\\), none below zero. Here it has \\(x\\) in a denominator, so this is not a polynomial."
      }
    ],
    "backward": "Whole-number powers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you find the zeroes and remainders of polynomials like these.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d7-A",
        "description": "Chose \\(−5x^{4} − 5x^{2} − 6x\\)",
        "rootCause": "Number Set Classification Confused — It is a polynomial.",
        "remediation": "Its powers of \\(x\\) are \\(4\\), \\(2\\), \\(1\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule."
      },
      {
        "misconceptionId": "G9-NUMSET:d7-B",
        "description": "Chose \\(3x^{3} − 2x^{2} + x\\)",
        "rootCause": "Number Set Classification Confused — It is a polynomial.",
        "remediation": "Its powers of \\(x\\) are \\(3\\), \\(2\\), \\(1\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule."
      },
      {
        "misconceptionId": "G9-NUMSET:d7-C",
        "description": "Chose \\(6x^{2} − 4x − 2\\)",
        "rootCause": "Number Set Classification Confused — It is a polynomial.",
        "remediation": "Its powers of \\(x\\) are \\(2\\), \\(1\\), \\(0\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(x^{2} − 4xy − 12y^{2}\\).",
    "options": [
      {
        "text": "\\((x + 6y)(x + 2y)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 6y)(x + 2y)\\), changing the sign of one number. Expanding gives \\(x^{2} + 8xy + 12y^{2}\\), not the original.",
        "misconceptionId": "G9-SIGN:d8-A"
      },
      {
        "text": "\\((x − 2y)(x + 6y)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2y)(x + 6y)\\), the signs the wrong way round. Expanding gives \\(x^{2} + 4xy − 12y^{2}\\), not the original.",
        "misconceptionId": "G9-ROUND:d8-B"
      },
      {
        "text": "\\((x − 5y)(x + y)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 5y)(x + y)\\), using \\(−5\\) and \\(1\\), which add to \\(−4\\) but multiply to \\(−5\\), not \\(−12\\).",
        "misconceptionId": "G9-FACTORPAIR:d8-C"
      },
      {
        "text": "\\((x − 6y)(x + 2y)\\)",
        "correct": true,
        "feedback": "Correct. Find two numbers that multiply to \\(−12\\) and add to \\(−4\\): \\(−6\\) and \\(2\\). So \\(x^{2} − 4xy − 12y^{2} = (x − 6y)(x + 2y)\\)."
      }
    ],
    "backward": "Expanding two brackets with two letters, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you use factorising like this to simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d8-A",
        "description": "Chose \\((x + 6y)(x + 2y)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of one number.",
        "remediation": "Expanding gives \\(x^{2} + 8xy + 12y^{2}\\), not the original."
      },
      {
        "misconceptionId": "G9-ROUND:d8-B",
        "description": "Chose \\((x − 2y)(x + 6y)\\)",
        "rootCause": "Rounding or Significant Figures Error — The signs the wrong way round.",
        "remediation": "Expanding gives \\(x^{2} + 4xy − 12y^{2}\\), not the original."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:d8-C",
        "description": "Chose \\((x − 5y)(x + y)\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — Using \\(−5\\) and \\(1\\), which add to \\(−4\\) but multiply to \\(−5\\), not \\(−12\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Expand and simplify \\((−2x^{2} − 4x − 2)(x − 1)\\).",
    "options": [
      {
        "text": "\\(−2x^{3} − 4x^{2} − 2x\\)",
        "correct": false,
        "feedback": "Chose \\(−2x^{3} − 4x^{2} − 2x\\), by multiplying only by the first term of \\((x − 1)\\) and leaving out \\(−1\\). Both terms of the second bracket are used.",
        "misconceptionId": "G9-INCOMPLETE:d9-A"
      },
      {
        "text": "\\(−x^{3} − 2x^{2} + 2x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(−x^{3} − 2x^{2} + 2x + 2\\), by adding the coefficients \\(−2\\) and \\(1\\) for the \\(x^{3}\\) term. Multiply them: \\(−2\\).",
        "misconceptionId": "G9-DEGREE:d9-B"
      },
      {
        "text": "\\(−2x^{3} − 2x^{2} + 2x + 2\\)",
        "correct": true,
        "feedback": "Correct. Multiply each of the three terms in the first bracket by each term in the second: \\(−2x^{3} − 4x^{2} − 2x + 2x^{2} + 4x + 2\\). Collecting like terms gives \\(−2x^{3} − 2x^{2} + 2x + 2\\)."
      },
      {
        "text": "\\(−2x^{3} − 2x^{2} − 6x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(−2x^{3} − 2x^{2} − 6x + 2\\), by a sign slip in the product \\(−1 × −4x\\). Check the sign of each of the six products.",
        "misconceptionId": "G9-SIGN:d9-D"
      }
    ],
    "backward": "Multiplying a longer bracket, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you divide cubics by linear factors, which undoes a product like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d9-A",
        "description": "Chose \\(−2x^{3} − 4x^{2} − 2x\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplying only by the first term of \\((x − 1)\\) and leaving out \\(−1\\).",
        "remediation": "Both terms of the second bracket are used."
      },
      {
        "misconceptionId": "G9-DEGREE:d9-B",
        "description": "Chose \\(−x^{3} − 2x^{2} + 2x + 2\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Adding the coefficients \\(−2\\) and \\(1\\) for the \\(x^{3}\\) term.",
        "remediation": "Multiply them: \\(−2\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d9-D",
        "description": "Chose \\(−2x^{3} − 2x^{2} − 6x + 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — A sign slip in the product \\(−1 × −4x\\).",
        "remediation": "Check the sign of each of the six products."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Use \\(a^{2} − b^{2} = (a − b)(a + b)\\) to work out \\(43^{2} − 7^{2}\\) without a calculator.",
    "options": [
      {
        "text": "\\(180\\)",
        "correct": false,
        "feedback": "Chose \\(180\\), by working out \\(36 × 5\\) instead of \\(36 × 50\\): \\(43 + 7 = 50\\), not \\(5\\).",
        "misconceptionId": "G9-WRONGOP:d10-A"
      },
      {
        "text": "\\(1800\\)",
        "correct": true,
        "feedback": "Correct. \\(43^{2} − 7^{2} = (43 − 7)(43 + 7) = 36 × 50 = 1800\\)."
      },
      {
        "text": "\\(1842\\)",
        "correct": false,
        "feedback": "Chose \\(1842\\), by not squaring \\(7\\). Both numbers are squared before subtracting.",
        "misconceptionId": "G9-OTHER:d10-C"
      },
      {
        "text": "\\(1296\\)",
        "correct": false,
        "feedback": "Chose \\(1296\\), by squaring the difference. \\(43^{2} − 7^{2} = (43 − 7)(43 + 7)\\), not \\((43 − 7)^{2}\\).",
        "misconceptionId": "G9-WRONGOP:d10-D"
      }
    ],
    "backward": "Factors and products of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise a difference of squares with letters in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d10-A",
        "description": "Chose \\(180\\)",
        "rootCause": "Wrong Operation Substituted — Working out \\(36 × 5\\) instead of \\(36 × 50\\): \\(43 + 7 = 50\\), not \\(5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d10-C",
        "description": "Chose \\(1842\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Not squaring \\(7\\).",
        "remediation": "Both numbers are squared before subtracting."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-D",
        "description": "Chose \\(1296\\)",
        "rootCause": "Wrong Operation Substituted — Squaring the difference.",
        "remediation": "\\(43^{2} − 7^{2} = (43 − 7)(43 + 7)\\), not \\((43 − 7)^{2}\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(x^{3} − 4x^{2} + 3x − 12\\).",
    "options": [
      {
        "text": "\\((x + 4)(x^{2} + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 4)(x^{2} + 3)\\), getting the sign of \\(−4\\) wrong in the common bracket. Expanding gives \\(x^{3} + 4x^{2} + 3x + 12\\), not the original.",
        "misconceptionId": "G9-SIGN:d11-A"
      },
      {
        "text": "\\((x^{2} − 4)(x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x^{2} − 4)(x + 3)\\), swapping the two numbers \\(−4\\) and \\(3\\). Expanding gives \\(x^{3} + 3x^{2} − 4x − 12\\), not the original.",
        "misconceptionId": "G9-SWAP:d11-B"
      },
      {
        "text": "\\((x − 4)(x^{2} + 3)\\)",
        "correct": true,
        "feedback": "Correct. Group in pairs: \\(x^{2}(x − 4) + 3(x − 4)\\). The bracket \\((x − 4)\\) is common, so \\(x^{3} − 4x^{2} + 3x − 12 = (x − 4)(x^{2} + 3)\\)."
      },
      {
        "text": "\\((x − 4)(x^{2} − 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 4)(x^{2} − 3)\\), getting the sign of \\(3\\) wrong when taking out the second common factor. Expanding gives \\(x^{3} − 4x^{2} − 3x + 12\\), not the original.",
        "misconceptionId": "G9-FACTORISE:d11-D"
      }
    ],
    "backward": "Common factors of pairs of terms, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use grouping again when you factorise quadratics with a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d11-A",
        "description": "Chose \\((x + 4)(x^{2} + 3)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of \\(−4\\) wrong in the common bracket.",
        "remediation": "Expanding gives \\(x^{3} + 4x^{2} + 3x + 12\\), not the original."
      },
      {
        "misconceptionId": "G9-SWAP:d11-B",
        "description": "Chose \\((x^{2} − 4)(x + 3)\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapping the two numbers \\(−4\\) and \\(3\\).",
        "remediation": "Expanding gives \\(x^{3} + 3x^{2} − 4x − 12\\), not the original."
      },
      {
        "misconceptionId": "G9-FACTORISE:d11-D",
        "description": "Chose \\((x − 4)(x^{2} − 3)\\)",
        "rootCause": "Factorisation Not Finished — Getting the sign of \\(3\\) wrong when taking out the second common factor.",
        "remediation": "Expanding gives \\(x^{3} − 4x^{2} − 3x + 12\\), not the original."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Divide \\(x^{3} + 2x^{2} − 5x − 10\\) by \\((x + 2)\\). What is the quotient?",
    "options": [
      {
        "text": "\\(x^{2} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 3\\), by a slip in the second subtraction of the long division, which gives the wrong \\(x\\) term to divide and so the wrong constant term. Multiplying back: \\((x + 2) × (x^{2} − 3) = x^{3} + 2x^{2} − 3x − 6\\), not \\(x^{3} + 2x^{2} − 5x − 10\\).",
        "misconceptionId": "G9-DEGREE:d12-A"
      },
      {
        "text": "\\(x^{2} + 4x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 4x + 3\\), by dividing by \\((x − 2)\\) instead of \\((x + 2)\\). Check by multiplying back: \\((x + 2) × (x^{2} + 4x + 3)\\) does not give \\(x^{3} + 2x^{2} − 5x − 10\\).",
        "misconceptionId": "G9-WRONGOP:d12-B"
      },
      {
        "text": "\\(x^{2} − 5\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{3} + 2x^{2} − 5x − 10 = (x + 2)(x^{2} − 5)\\), so the quotient is \\(x^{2} − 5\\). Check: expanding \\((x + 2)(x^{2} − 5)\\) gives \\(x^{3} + 2x^{2} − 5x − 10\\)."
      },
      {
        "text": "\\(x^{2} + 5\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 5\\), by changing the sign of the constant term in the quotient. Multiplying back: \\((x + 2) × (x^{2} + 5) = x^{3} + 2x^{2} + 5x + 10\\), not \\(x^{3} + 2x^{2} − 5x − 10\\).",
        "misconceptionId": "G9-SIGN:d12-D"
      }
    ],
    "backward": "Long division of numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use division to factorise a cubic once one factor is known.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:d12-A",
        "description": "Chose \\(x^{2} − 3\\)",
        "rootCause": "Coefficient, Term or Degree Misread — A slip in the second subtraction of the long division, which gives the wrong \\(x\\) term to divide and so the wrong constant term.",
        "remediation": "Multiplying back: \\((x + 2) × (x^{2} − 3) = x^{3} + 2x^{2} − 3x − 6\\), not \\(x^{3} + 2x^{2} − 5x − 10\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d12-B",
        "description": "Chose \\(x^{2} + 4x + 3\\)",
        "rootCause": "Wrong Operation Substituted — Dividing by \\((x − 2)\\) instead of \\((x + 2)\\).",
        "remediation": "Check by multiplying back: \\((x + 2) × (x^{2} + 4x + 3)\\) does not give \\(x^{3} + 2x^{2} − 5x − 10\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d12-D",
        "description": "Chose \\(x^{2} + 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of the constant term in the quotient.",
        "remediation": "Multiplying back: \\((x + 2) × (x^{2} + 5) = x^{3} + 2x^{2} + 5x + 10\\), not \\(x^{3} + 2x^{2} − 5x − 10\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "Which of these values is a zero of \\(p(x) = x^{2} − 4\\)?",
    "options": [
      {
        "text": "\\(−2\\)",
        "correct": true,
        "feedback": "Correct. A zero is a value of \\(x\\) that makes \\(p(x)\\) equal to \\(0\\). Substituting \\(x = −2\\) gives \\(p(−2) = 0\\), so it is a zero."
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\), which is the constant term. \\(p(−4) = 12\\), not \\(0\\).",
        "misconceptionId": "G9-DEGREE:d13-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), which is the constant term with its sign changed. \\(p(4) = 12\\), not \\(0\\).",
        "misconceptionId": "G9-SIGN:d13-C"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\), which is the coefficient of \\(x\\). \\(p(0) = −4\\), not \\(0\\).",
        "misconceptionId": "G9-WRONGQ:d13-D"
      }
    ],
    "backward": "Substituting into expressions, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter a zero of a polynomial gives you a factor, and a factor gives you a zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:d13-B",
        "description": "Chose \\(−4\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is the constant term.",
        "remediation": "\\(p(−4) = 12\\), not \\(0\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d13-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Sign Error (Negative Numbers) — It is the constant term with its sign changed.",
        "remediation": "\\(p(4) = 12\\), not \\(0\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d13-D",
        "description": "Chose \\(0\\)",
        "rootCause": "Wrong Value Reported — It is the coefficient of \\(x\\).",
        "remediation": "\\(p(0) = −4\\), not \\(0\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "\\(x^{2} + 5x + k = (x − 3)(x + 8)\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−19\\)",
        "correct": false,
        "feedback": "Chose \\(−19\\), by adding the sum to the product. The last term is the product only.",
        "misconceptionId": "G9-WRONGOP:d14-A"
      },
      {
        "text": "\\(−24\\)",
        "correct": true,
        "feedback": "Correct. Expanding gives \\(x^{2} + (−3 + 8)x + (−3) × 8\\). The constant term is \\(−3 × 8 = −24\\), so \\(k = −24\\)."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\), by ignoring the signs. A positive times a negative is negative; two of the same sign give a positive.",
        "misconceptionId": "G9-SIGN:d14-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\), by adding \\(−3\\) and \\(8\\). The last term comes from multiplying the numbers.",
        "misconceptionId": "G9-WRONGOP:d14-D"
      }
    ],
    "backward": "Multiplying numbers with signs, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you use the same comparison of the number term to find unknown constants.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d14-A",
        "description": "Chose \\(−19\\)",
        "rootCause": "Wrong Operation Substituted — Adding the sum to the product.",
        "remediation": "The last term is the product only."
      },
      {
        "misconceptionId": "G9-SIGN:d14-C",
        "description": "Chose \\(24\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignoring the signs.",
        "remediation": "A positive times a negative is negative; two of the same sign give a positive."
      },
      {
        "misconceptionId": "G9-WRONGOP:d14-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(−3\\) and \\(8\\).",
        "remediation": "The last term comes from multiplying the numbers."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Simplify \\((4x^{2} − 5x + 5) + (3x^{2} − 2x − 1) − (3x^{2} + x + 3)\\).",
    "options": [
      {
        "text": "\\(4x^{2} − 8x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{2} − 8x + 7\\), by changing the signs of the first two terms of the third bracket but not its constant. All three terms change.",
        "misconceptionId": "G9-SIGN:d15-A"
      },
      {
        "text": "\\(−2x^{2} − 4x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(−2x^{2} − 4x + 3\\), by applying the minus sign to the second bracket as well. Only the third bracket has a minus in front.",
        "misconceptionId": "G9-SIGN:d15-B"
      },
      {
        "text": "\\(10x^{2} − 6x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{2} − 6x + 7\\), by leaving the sign of the third bracket unchanged. The minus in front of it changes every term inside.",
        "misconceptionId": "G9-SIGN:d15-C"
      },
      {
        "text": "\\(4x^{2} − 8x + 1\\)",
        "correct": true,
        "feedback": "Correct. Remove the brackets, changing every sign in the third one, then collect like terms. The \\(x^{2}\\) terms give \\(4 + 3 − 3 = 4\\), the \\(x\\) terms give \\(−8\\) and the constants give \\(1\\)."
      }
    ],
    "backward": "Collecting like terms across three brackets, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you collect like terms in the same way when you add algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d15-A",
        "description": "Chose \\(4x^{2} − 8x + 7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the signs of the first two terms of the third bracket but not its constant.",
        "remediation": "All three terms change."
      },
      {
        "misconceptionId": "G9-SIGN:d15-B",
        "description": "Chose \\(−2x^{2} − 4x + 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Applying the minus sign to the second bracket as well.",
        "remediation": "Only the third bracket has a minus in front."
      },
      {
        "misconceptionId": "G9-SIGN:d15-C",
        "description": "Chose \\(10x^{2} − 6x + 7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Leaving the sign of the third bracket unchanged.",
        "remediation": "The minus in front of it changes every term inside."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "\\(x^{2} + kx + 121\\) is a perfect square and \\(k\\) is positive. Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(22\\)",
        "correct": true,
        "feedback": "Correct. A perfect square has the form \\((x + 11)^{2} = x^{2} + 22x + 121\\). So \\(k = 2 × 11 = 22\\)."
      },
      {
        "text": "\\(242\\)",
        "correct": false,
        "feedback": "Chose \\(242\\), by doubling the last term. The middle term is twice the square root, not twice the last term.",
        "misconceptionId": "G9-WRONGOP:d16-B"
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\), by doubling twice. The middle term is \\(2 × 11 = 22\\) only.",
        "misconceptionId": "G9-WRONGOP:d16-C"
      },
      {
        "text": "\\(121\\)",
        "correct": false,
        "feedback": "Chose \\(121\\), by using the last term. The middle term is twice the square root of the last term.",
        "misconceptionId": "G9-MIDDLE:d16-D"
      }
    ],
    "backward": "Square roots and doubling, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you complete the square, which builds a perfect square on purpose.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d16-B",
        "description": "Chose \\(242\\)",
        "rootCause": "Wrong Operation Substituted — Doubling the last term.",
        "remediation": "The middle term is twice the square root, not twice the last term."
      },
      {
        "misconceptionId": "G9-WRONGOP:d16-C",
        "description": "Chose \\(44\\)",
        "rootCause": "Wrong Operation Substituted — Doubling twice.",
        "remediation": "The middle term is \\(2 × 11 = 22\\) only."
      },
      {
        "misconceptionId": "G9-MIDDLE:d16-D",
        "description": "Chose \\(121\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using the last term.",
        "remediation": "The middle term is twice the square root of the last term."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise \\(9x^{2} + 30x + 25\\).",
    "options": [
      {
        "text": "\\((9x + 5)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((9x + 5)^{2}\\), using \\(9x\\) instead of \\(3x\\), the square root of \\(9x^{2}\\). Expanding gives \\(81x^{2} + 90x + 25\\), not the original.",
        "misconceptionId": "G9-WRONGOP:d17-A"
      },
      {
        "text": "\\((3x + 5)(3x − 5)\\)",
        "correct": false,
        "feedback": "Chose \\((3x + 5)(3x − 5)\\), using the difference-of-squares pattern. Expanding gives \\(9x^{2} − 25\\), which has no middle term.",
        "misconceptionId": "G9-MIDDLE:d17-B"
      },
      {
        "text": "\\((3x + 5)^{2}\\)",
        "correct": true,
        "feedback": "Correct. The first and last terms are squares: \\(9x^{2} = (3x)^{2}\\) and \\(25 = 5^{2}\\), and the middle term \\(30x\\) is twice \\(3x × 5\\). So \\(9x^{2} + 30x + 25 = (3x + 5)^{2}\\)."
      },
      {
        "text": "\\((3x − 5)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((3x − 5)^{2}\\), getting the sign wrong. Expanding gives \\(9x^{2} − 30x + 25\\), not the original.",
        "misconceptionId": "G9-SIGN:d17-D"
      }
    ],
    "backward": "Square roots of numbers and twice a product, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise other quadratics with a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d17-A",
        "description": "Chose \\((9x + 5)^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Using \\(9x\\) instead of \\(3x\\), the square root of \\(9x^{2}\\).",
        "remediation": "Expanding gives \\(81x^{2} + 90x + 25\\), not the original."
      },
      {
        "misconceptionId": "G9-MIDDLE:d17-B",
        "description": "Chose \\((3x + 5)(3x − 5)\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using the difference-of-squares pattern.",
        "remediation": "Expanding gives \\(9x^{2} − 25\\), which has no middle term."
      },
      {
        "misconceptionId": "G9-SIGN:d17-D",
        "description": "Chose \\((3x − 5)^{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "Expanding gives \\(9x^{2} − 30x + 25\\), not the original."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Exactly one of these brackets is a factor of \\(3x^{3} + 17x^{2} + 25x + 10\\). Which one?",
    "options": [
      {
        "text": "\\(x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(x − 2\\), but substituting the value that makes \\((x − 2)\\) zero gives \\(152\\), which is not \\(0\\), so \\((x − 2)\\) is not a factor.",
        "misconceptionId": "G9-FACTORTHM:d18-A"
      },
      {
        "text": "\\(3x + 2\\)",
        "correct": true,
        "feedback": "Correct. The bracket \\((3x + 2)\\) is zero when \\(x = −\\frac{2}{3}\\). Substituting gives \\(0\\), so by the factor theorem \\((3x + 2)\\) is a factor."
      },
      {
        "text": "\\(x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(x + 2\\), but substituting the value that makes \\((x + 2)\\) zero gives \\(4\\), which is not \\(0\\), so \\((x + 2)\\) is not a factor.",
        "misconceptionId": "G9-FACTORTHM:d18-C"
      },
      {
        "text": "\\(3x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(3x − 2\\), but substituting the value that makes \\((3x − 2)\\) zero, \\(x = \\frac{2}{3}\\), gives \\(\\frac{316}{9}\\), which is not \\(0\\), so \\((3x − 2)\\) is not a factor.",
        "misconceptionId": "G9-FACTORTHM:d18-D"
      }
    ],
    "backward": "Finding the value that makes a bracket zero (earlier in this chapter).",
    "forward": "Later in this chapter you factorise cubics whose first term has a number in front.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:d18-A",
        "description": "Chose \\(x − 2\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting the value that makes \\((x − 2)\\) zero gives \\(152\\), which is not \\(0\\), so \\((x − 2)\\) is not a factor.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d18-C",
        "description": "Chose \\(x + 2\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting the value that makes \\((x + 2)\\) zero gives \\(4\\), which is not \\(0\\), so \\((x + 2)\\) is not a factor.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d18-D",
        "description": "Chose \\(3x − 2\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting the value that makes \\((3x − 2)\\) zero, \\(x = \\frac{2}{3}\\), gives \\(\\frac{316}{9}\\), which is not \\(0\\), so \\((3x − 2)\\) is not a factor.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "A rectangle has length \\((x + 4)\\) cm and width \\((x − 3)\\) cm. Find its perimeter when \\(x = 9\\).",
    "options": [
      {
        "text": "\\(32\\) cm",
        "correct": false,
        "feedback": "Chose \\(32\\) cm, by doubling the length but not the width: \\(2 × 13 + 6\\). Both pairs of sides count.",
        "misconceptionId": "G9-PARTIAL:d19-A"
      },
      {
        "text": "\\(78\\) cm",
        "correct": false,
        "feedback": "Chose \\(78\\) cm, by multiplying \\(13 × 6\\), which is the area. The perimeter adds the four sides.",
        "misconceptionId": "G9-WRONGOP:d19-B"
      },
      {
        "text": "\\(44\\) cm",
        "correct": false,
        "feedback": "Chose \\(44\\) cm, by using \\(x = 9\\) as the width instead of \\(6\\). The width is \\((x − 3)\\), which is \\(6\\).",
        "misconceptionId": "G9-WRONGOP:d19-C"
      },
      {
        "text": "\\(38\\) cm",
        "correct": true,
        "feedback": "Correct. Length = \\(9 + 4 = 13\\) cm and width = \\(9 − 3 = 6\\) cm. Perimeter = \\(2 × (13 + 6) = 38\\) cm."
      }
    ],
    "backward": "Writing a perimeter as an algebraic expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch16) you write the perimeters and areas of shapes as expressions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d19-A",
        "description": "Chose \\(32\\) cm",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Doubling the length but not the width: \\(2 × 13 + 6\\).",
        "remediation": "Both pairs of sides count."
      },
      {
        "misconceptionId": "G9-WRONGOP:d19-B",
        "description": "Chose \\(78\\) cm",
        "rootCause": "Wrong Operation Substituted — Multiplying \\(13 × 6\\), which is the area.",
        "remediation": "The perimeter adds the four sides."
      },
      {
        "misconceptionId": "G9-WRONGOP:d19-C",
        "description": "Chose \\(44\\) cm",
        "rootCause": "Wrong Operation Substituted — Using \\(x = 9\\) as the width instead of \\(6\\).",
        "remediation": "The width is \\((x − 3)\\), which is \\(6\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "A learner factorises \\(x^{2} − 7x + 10\\) and checks the answer by expanding. Step 1: \\(x^{2} − 7x + 10 = (x − 5)(x − 2)\\); Step 2: \\((x − 5)(x − 2) = x^{2} − 2x − 5x + 10\\); Step 3: \\(x^{2} − 2x − 5x + 10 = x^{2} − 7x + 10\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step 1 writes the factorised form; step 2 multiplies out the two brackets correctly; step 3 collects the like terms correctly."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it multiplies out the two brackets correctly. Every line follows from the one before it.",
        "misconceptionId": "G9-STEP:d20-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it collects the like terms correctly. Every line follows from the one before it.",
        "misconceptionId": "G9-STEP:d20-C"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it writes the factorised form. Every line follows from the one before it.",
        "misconceptionId": "G9-STEP:d20-D"
      }
    ],
    "backward": "Checking a factorisation by expanding, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you factorise first and then cancel when you simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d20-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it multiplies out the two brackets correctly.",
        "remediation": "Every line follows from the one before it."
      },
      {
        "misconceptionId": "G9-STEP:d20-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it collects the like terms correctly.",
        "remediation": "Every line follows from the one before it."
      },
      {
        "misconceptionId": "G9-STEP:d20-D",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it writes the factorised form.",
        "remediation": "Every line follows from the one before it."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "A learner expands \\((x − 6)(x − 5)\\) like this. Step 1: \\((x − 6)(x − 5) = x(x − 5) − 6(x + 5)\\); Step 2: \\(x(x − 5) − 6(x + 5) = x^{2} − 5x − 6x − 30\\); Step 3: \\(x^{2} − 5x − 6x − 30 = x^{2} − 11x − 30\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: the bracket after \\(−6\\) should be \\((x − 5)\\), the same as in the first part, but its sign was changed to \\((x + 5)\\).",
        "misconceptionId": "G9-STEP:d21-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it collects the like terms correctly. The first line that does not follow is Step 1.",
        "misconceptionId": "G9-STEP:d21-B"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: the bracket after \\(−6\\) should be \\((x − 5)\\), the same as in the first part, but its sign was changed to \\((x + 5)\\). This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it multiplies out each part correctly. The first line that does not follow is Step 1.",
        "misconceptionId": "G9-STEP:d21-D"
      }
    ],
    "backward": "Expanding two brackets term by term, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you check factorisations by expanding in the same careful steps.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d21-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: the bracket after \\(−6\\) should be \\((x − 5)\\), the same as in the first part, but its sign was changed to \\((x + 5)\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d21-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it collects the like terms correctly.",
        "remediation": "The first line that does not follow is Step 1."
      },
      {
        "misconceptionId": "G9-STEP:d21-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it multiplies out each part correctly.",
        "remediation": "The first line that does not follow is Step 1."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((3x + y)^{2}\\).",
    "options": [
      {
        "text": "\\(9x^{2} + 6xy + y^{2}\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a + b)^{2} = a^{2} + 2ab + b^{2}\\) with \\(a = 3x\\) and \\(b = y\\) gives \\(9x^{2} + 6xy + y^{2}\\)."
      },
      {
        "text": "\\(9x^{2} − 6xy + y^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} − 6xy + y^{2}\\), getting the sign of the middle term wrong. It has the same sign as the term \\(y\\) in the bracket.",
        "misconceptionId": "G9-MIDDLE:d22-B"
      },
      {
        "text": "\\(9x^{2} + 3xy + y^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} + 3xy + y^{2}\\), using \\(3xy\\) for the middle term. The middle term is twice the product, \\(6xy\\).",
        "misconceptionId": "G9-MIDDLE:d22-C"
      },
      {
        "text": "\\(9x^{2} + y^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} + y^{2}\\), squaring each term and leaving out the middle term. \\((3x + y)^{2}\\) means \\((3x + y)(3x + y)\\), so there is a middle term \\(6xy\\).",
        "misconceptionId": "G9-MIDDLE:d22-D"
      }
    ],
    "backward": "Squaring a bracket with two letters, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you expand squares of two-letter brackets when you work with the identities.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d22-B",
        "description": "Chose \\(9x^{2} − 6xy + y^{2}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Getting the sign of the middle term wrong.",
        "remediation": "It has the same sign as the term \\(y\\) in the bracket."
      },
      {
        "misconceptionId": "G9-MIDDLE:d22-C",
        "description": "Chose \\(9x^{2} + 3xy + y^{2}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using \\(3xy\\) for the middle term.",
        "remediation": "The middle term is twice the product, \\(6xy\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d22-D",
        "description": "Chose \\(9x^{2} + y^{2}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squaring each term and leaving out the middle term.",
        "remediation": "\\((3x + y)^{2}\\) means \\((3x + y)(3x + y)\\), so there is a middle term \\(6xy\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "A learner factorises \\(−9x^{2} + 15x\\) and checks the answer by expanding. Step 1: \\(−9x^{2} + 15x = 3(−3x^{2} + 5x)\\); Step 2: \\(3(−3x^{2} + 5x) = 3x(−3x + 5)\\); Step 3: \\(3x(−3x + 5) = −9x^{2} + 5x\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it takes out the common number correctly. The first line that does not follow is Step 3.",
        "misconceptionId": "G9-STEP:d23-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it takes the common \\(x\\) out of the bracket correctly. The first line that does not follow is Step 3.",
        "misconceptionId": "G9-STEP:d23-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: multiplying \\(3x\\) by \\(5\\) gives \\(15x\\), but the last term was written as \\(5x\\).",
        "misconceptionId": "G9-STEP:d23-C"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: multiplying \\(3x\\) by \\(5\\) gives \\(15x\\), but the last term was written as \\(5x\\). This is the first line that does not follow from the line before it."
      }
    ],
    "backward": "Taking out a common factor and checking by expanding, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you factorise first and then cancel when you simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d23-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it takes out the common number correctly.",
        "remediation": "The first line that does not follow is Step 3."
      },
      {
        "misconceptionId": "G9-STEP:d23-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it takes the common \\(x\\) out of the bracket correctly.",
        "remediation": "The first line that does not follow is Step 3."
      },
      {
        "misconceptionId": "G9-STEP:d23-C",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: multiplying \\(3x\\) by \\(5\\) gives \\(15x\\), but the last term was written as \\(5x\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "\\((x − 2)\\) is a factor of \\(x^{3} + 4x^{2} + kx − 12\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\), by substituting \\(x = −2\\). The factor \\((x − 2)\\) is zero when \\(x = 2\\).",
        "misconceptionId": "G9-FACTORTHM:d24-A"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), by solving \\(2k + 12 = 0\\) with a sign slip, so \\(k = 6\\). Move the number term to the other side and change its sign before dividing.",
        "misconceptionId": "G9-SIGN:d24-B"
      },
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. Since \\((x − 2)\\) is a factor, \\(f(2) = 0\\). Substituting \\(x = 2\\) gives \\(2k + 12 = 0\\), so \\(k = −6\\)."
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\), by leaving out the number term \\(−12\\), so the equation became \\(2k + 24 = 0\\). The whole polynomial must equal zero.",
        "misconceptionId": "G9-INCOMPLETE:d24-D"
      }
    ],
    "backward": "Substituting into a polynomial and solving for a letter (earlier in this chapter).",
    "forward": "In a later chapter (Ch6) you solve a pair of simultaneous equations to find two unknown coefficients.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:d24-A",
        "description": "Chose \\(−2\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = −2\\).",
        "remediation": "The factor \\((x − 2)\\) is zero when \\(x = 2\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d24-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Solving \\(2k + 12 = 0\\) with a sign slip, so \\(k = 6\\).",
        "remediation": "Move the number term to the other side and change its sign before dividing."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d24-D",
        "description": "Chose \\(−12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Leaving out the number term \\(−12\\), so the equation became \\(2k + 24 = 0\\).",
        "remediation": "The whole polynomial must equal zero."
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
    "question": "Which of these values is a zero of \\(p(x) = x^{2} − x − 12\\)?",
    "options": [
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\), which is the constant term. \\(p(−12) = 144\\), not \\(0\\).",
        "misconceptionId": "G9-DEGREE:r1-A"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. A zero is a value of \\(x\\) that makes \\(p(x)\\) equal to \\(0\\). Substituting \\(x = 4\\) gives \\(p(4) = 0\\), so it is a zero."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), which is the coefficient of \\(x\\) with its sign changed. \\(p(1) = −12\\), not \\(0\\).",
        "misconceptionId": "G9-WRONGQ:r1-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), which has the wrong sign. \\(p(3) = −6\\), not \\(0\\).",
        "misconceptionId": "G9-SIGN:r1-D"
      }
    ],
    "backward": "Substituting into expressions, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter a zero of a polynomial gives you a factor, and a factor gives you a zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:r1-A",
        "description": "Chose \\(−12\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is the constant term.",
        "remediation": "\\(p(−12) = 144\\), not \\(0\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:r1-C",
        "description": "Chose \\(1\\)",
        "rootCause": "Wrong Value Reported — It is the coefficient of \\(x\\) with its sign changed.",
        "remediation": "\\(p(1) = −12\\), not \\(0\\)."
      },
      {
        "misconceptionId": "G9-SIGN:r1-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Sign Error (Negative Numbers) — It has the wrong sign.",
        "remediation": "\\(p(3) = −6\\), not \\(0\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "If \\(p(x) = −3x^{3} − x^{2} − 2\\), find \\(p(2)\\).",
    "options": [
      {
        "text": "\\(−222\\)",
        "correct": false,
        "feedback": "Chose \\(−222\\), by applying the power \\(3\\) to the coefficient as well, as if the term were \\((−3x)^{3}\\). The power applies to \\(x\\) only: \\(−3 × (2)^{3}\\).",
        "misconceptionId": "G9-INDEX:r2-A"
      },
      {
        "text": "\\(−24\\)",
        "correct": false,
        "feedback": "Chose \\(−24\\), by reading each power as a multiplication by its index, so \\((2)^{3}\\) became \\(3 × (2) = 6\\), and the lower powers changed in the same way. A power means repeated multiplication: \\((2)^{3} = 8\\).",
        "misconceptionId": "G9-INDEX:r2-B"
      },
      {
        "text": "\\(−28\\)",
        "correct": false,
        "feedback": "Chose \\(−28\\), by leaving out the constant term \\(−2\\). Every term counts, including the number on its own.",
        "misconceptionId": "G9-DEGREE:r2-C"
      },
      {
        "text": "\\(−30\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = 2\\) into every term: \\(−3(2)^{3} − (2)^{2} − 2 = −30\\)."
      }
    ],
    "backward": "Powers of negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you find remainders by putting negative numbers into cubics.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r2-A",
        "description": "Chose \\(−222\\)",
        "rootCause": "Exponent Rule Confused — Applying the power \\(3\\) to the coefficient as well, as if the term were \\((−3x)^{3}\\).",
        "remediation": "The power applies to \\(x\\) only: \\(−3 × (2)^{3}\\)."
      },
      {
        "misconceptionId": "G9-INDEX:r2-B",
        "description": "Chose \\(−24\\)",
        "rootCause": "Exponent Rule Confused — Reading each power as a multiplication by its index, so \\((2)^{3}\\) became \\(3 × (2) = 6\\), and the lower powers changed in the same way.",
        "remediation": "A power means repeated multiplication: \\((2)^{3} = 8\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:r2-C",
        "description": "Chose \\(−28\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Leaving out the constant term \\(−2\\).",
        "remediation": "Every term counts, including the number on its own."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "A learner expands \\((x + 5)(x − 3)\\) like this. Step 1: \\((x + 5)(x − 3) = x(x − 3) + 5(x − 3)\\); Step 2: \\(x(x − 3) + 5(x − 3) = x^{2} − 3x + 5x + 15\\); Step 3: \\(x^{2} − 3x + 5x + 15 = x^{2} + 2x + 15\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: \\(5 × (−3) = −15\\), but the last term was written as \\(15\\).",
        "misconceptionId": "G9-STEP:r3-A"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. Step 2 is where the working goes wrong: \\(5 × (−3) = −15\\), but the last term was written as \\(15\\). This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it collects the like terms correctly. The first line that does not follow is Step 2.",
        "misconceptionId": "G9-STEP:r3-C"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it splits the first bracket over the second correctly. The first line that does not follow is Step 2.",
        "misconceptionId": "G9-STEP:r3-D"
      }
    ],
    "backward": "Expanding two brackets term by term, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you check factorisations by expanding in the same careful steps.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r3-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: \\(5 × (−3) = −15\\), but the last term was written as \\(15\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r3-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it collects the like terms correctly.",
        "remediation": "The first line that does not follow is Step 2."
      },
      {
        "misconceptionId": "G9-STEP:r3-D",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it splits the first bracket over the second correctly.",
        "remediation": "The first line that does not follow is Step 2."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Expand and simplify \\((3x − 1)(3x − 1)\\).",
    "options": [
      {
        "text": "\\(6x^{2} − 6x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2} − 6x + 1\\), by adding \\(3\\) and \\(3\\) for the \\(x^{2}\\) term. Multiply them: \\(3 × 3 = 9\\).",
        "misconceptionId": "G9-WRONGOP:r4-A"
      },
      {
        "text": "\\(9x^{2} + 6x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} + 6x + 1\\), by ignoring the minus signs when adding the cross products. Keep the signs: \\(−3x\\) and \\(−3x\\).",
        "misconceptionId": "G9-MIDDLE:r4-B"
      },
      {
        "text": "\\(9x^{2} − 6x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} − 6x − 1\\), by writing the last term as \\(−1\\). Multiplying the last terms gives \\(−1 × (−1) = 1\\).",
        "misconceptionId": "G9-OTHER:r4-C"
      },
      {
        "text": "\\(9x^{2} − 6x + 1\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term in the first bracket by each term in the second: \\(9x^{2} − 3x − 3x + 1\\). Collecting the \\(x\\) terms gives \\(9x^{2} − 6x + 1\\)."
      }
    ],
    "backward": "Multiplying brackets with a number in front of \\(x\\), from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you factorise quadratics with a number in front of \\(x^{2}\\), which is this expansion run backwards.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r4-A",
        "description": "Chose \\(6x^{2} − 6x + 1\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(3\\) and \\(3\\) for the \\(x^{2}\\) term.",
        "remediation": "Multiply them: \\(3 × 3 = 9\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:r4-B",
        "description": "Chose \\(9x^{2} + 6x + 1\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Ignoring the minus signs when adding the cross products.",
        "remediation": "Keep the signs: \\(−3x\\) and \\(−3x\\)."
      },
      {
        "misconceptionId": "G9-OTHER:r4-C",
        "description": "Chose \\(9x^{2} − 6x − 1\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Writing the last term as \\(−1\\).",
        "remediation": "Multiplying the last terms gives \\(−1 × (−1) = 1\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "A learner factorises \\(−15x^{2} + 25x\\) and checks the answer by expanding. Step 1: \\(−15x^{2} + 25x = 5(−3x^{2} + 25x)\\); Step 2: \\(5(−3x^{2} + 25x) = 5x(−3x + 25)\\); Step 3: \\(5x(−3x + 25) = −15x^{2} + 125x\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: only the first term was divided by \\(5\\): the second term \\(25x\\) should become \\(5x\\), not stay as \\(25x\\). This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it expands the factorised form correctly to check it. The first line that does not follow is Step 1.",
        "misconceptionId": "G9-STEP:r5-B"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it takes the common \\(x\\) out of the bracket correctly. The first line that does not follow is Step 1.",
        "misconceptionId": "G9-STEP:r5-C"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: only the first term was divided by \\(5\\): the second term \\(25x\\) should become \\(5x\\), not stay as \\(25x\\).",
        "misconceptionId": "G9-STEP:r5-D"
      }
    ],
    "backward": "Taking out a common factor and checking by expanding, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you factorise first and then cancel when you simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r5-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it expands the factorised form correctly to check it.",
        "remediation": "The first line that does not follow is Step 1."
      },
      {
        "misconceptionId": "G9-STEP:r5-C",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it takes the common \\(x\\) out of the bracket correctly.",
        "remediation": "The first line that does not follow is Step 1."
      },
      {
        "misconceptionId": "G9-STEP:r5-D",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: only the first term was divided by \\(5\\): the second term \\(25x\\) should become \\(5x\\), not stay as \\(25x\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(x^{3} + 5x^{2} + 2x + 10\\).",
    "options": [
      {
        "text": "\\((x + 5)(x^{2} − 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 5)(x^{2} − 2)\\), getting the sign of \\(2\\) wrong when taking out the second common factor. Expanding gives \\(x^{3} + 5x^{2} − 2x − 10\\), not the original.",
        "misconceptionId": "G9-FACTORISE:r6-A"
      },
      {
        "text": "\\((x + 5)(x^{2} + 2)\\)",
        "correct": true,
        "feedback": "Correct. Group in pairs: \\(x^{2}(x + 5) + 2(x + 5)\\). The bracket \\((x + 5)\\) is common, so \\(x^{3} + 5x^{2} + 2x + 10 = (x + 5)(x^{2} + 2)\\)."
      },
      {
        "text": "\\(x^{2}(x + 5) + 2(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2}(x + 5) + 2(x + 5)\\), stopping half-way. The expression \\(x^{2}\\)(...) + ... is not a product until the common bracket is taken out as a factor.",
        "misconceptionId": "G9-INCOMPLETE:r6-C"
      },
      {
        "text": "\\((x − 5)(x^{2} + 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 5)(x^{2} + 2)\\), getting the sign of \\(5\\) wrong in the common bracket. Expanding gives \\(x^{3} − 5x^{2} + 2x − 10\\), not the original.",
        "misconceptionId": "G9-SIGN:r6-D"
      }
    ],
    "backward": "Common factors of pairs of terms, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use grouping again when you factorise quadratics with a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:r6-A",
        "description": "Chose \\((x + 5)(x^{2} − 2)\\)",
        "rootCause": "Factorisation Not Finished — Getting the sign of \\(2\\) wrong when taking out the second common factor.",
        "remediation": "Expanding gives \\(x^{3} + 5x^{2} − 2x − 10\\), not the original."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r6-C",
        "description": "Chose \\(x^{2}(x + 5) + 2(x + 5)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopping half-way.",
        "remediation": "The expression \\(x^{2}\\)(...) + ... is not a product until the common bracket is taken out as a factor."
      },
      {
        "misconceptionId": "G9-SIGN:r6-D",
        "description": "Chose \\((x − 5)(x^{2} + 2)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of \\(5\\) wrong in the common bracket.",
        "remediation": "Expanding gives \\(x^{3} − 5x^{2} + 2x − 10\\), not the original."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "A learner factorises \\(x^{2} + 2x − 15\\) and checks the answer by expanding. Step 1: \\(x^{2} + 2x − 15 = (x − 3)(x + 5)\\); Step 2: \\((x − 3)(x + 5) = x^{2} + 5x − 3x + 15\\); Step 3: \\(x^{2} + 5x − 3x + 15 = x^{2} + 2x + 15\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it gives two brackets that multiply to the right quadratic. The first line that does not follow is Step 2.",
        "misconceptionId": "G9-STEP:r7-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: \\((−3) × 5 = −15\\), but the last term was written as \\(15\\).",
        "misconceptionId": "G9-STEP:r7-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it collects the like terms correctly. The first line that does not follow is Step 2.",
        "misconceptionId": "G9-STEP:r7-C"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. Step 2 is where the working goes wrong: \\((−3) × 5 = −15\\), but the last term was written as \\(15\\). The mistake is the first line that does not follow from the line before it."
      }
    ],
    "backward": "Checking a factorisation by expanding, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you factorise first and then cancel when you simplify algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r7-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it gives two brackets that multiply to the right quadratic.",
        "remediation": "The first line that does not follow is Step 2."
      },
      {
        "misconceptionId": "G9-STEP:r7-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: \\((−3) × 5 = −15\\), but the last term was written as \\(15\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r7-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it collects the like terms correctly.",
        "remediation": "The first line that does not follow is Step 2."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "\\(x^{2} − 5x + k = (x − 3)(x − 2)\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\), by getting the sign wrong. Multiplying \\(−3 × (−2)\\) gives \\(6\\).",
        "misconceptionId": "G9-SIGN:r8-A"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), by adding the sum to the product. The last term is the product only.",
        "misconceptionId": "G9-WRONGOP:r8-B"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. Expanding gives \\(x^{2} + (−3 + (−2))x + (−3) × (−2)\\). The constant term is \\(−3 × (−2) = 6\\), so \\(k = 6\\)."
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\), by adding \\(−3\\) and \\(−2\\). The last term comes from multiplying the numbers.",
        "misconceptionId": "G9-WRONGOP:r8-D"
      }
    ],
    "backward": "Multiplying numbers with signs, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you use the same comparison of the number term to find unknown constants.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r8-A",
        "description": "Chose \\(−6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "Multiplying \\(−3 × (−2)\\) gives \\(6\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r8-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Wrong Operation Substituted — Adding the sum to the product.",
        "remediation": "The last term is the product only."
      },
      {
        "misconceptionId": "G9-WRONGOP:r8-D",
        "description": "Chose \\(−5\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(−3\\) and \\(−2\\).",
        "remediation": "The last term comes from multiplying the numbers."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((x + 3)^{3}\\).",
    "options": [
      {
        "text": "\\(x^{3} + 6x^{2} + 18x + 27\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 6x^{2} + 18x + 27\\), using \\(2\\) as the coefficient of both middle terms. They are \\(3a^{2}b\\) and \\(3ab^{2}\\).",
        "misconceptionId": "G9-MIDDLE:r9-A"
      },
      {
        "text": "\\(x^{3} + 9x^{2} + 27x + 27\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a + b)^{3} = a^{3} + 3a^{2}b + 3ab^{2} + b^{3}\\) with \\(a = x\\) and \\(b = 3\\) gives \\(x^{3} + 9x^{2} + 27x + 27\\)."
      },
      {
        "text": "\\(x^{3} + 27\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 27\\), cubing each term and leaving out the middle terms. \\((x + 3)^{3}\\) has two more terms.",
        "misconceptionId": "G9-MIDDLE:r9-C"
      },
      {
        "text": "\\(x^{3} + 9x^{2} − 27x + 27\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 9x^{2} − 27x + 27\\), getting the sign of the third term wrong. When the bracket has a plus sign, every term of the expansion is added.",
        "misconceptionId": "G9-SIGN:r9-D"
      }
    ],
    "backward": "Expanding two brackets and then a third, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the cube identities in problems about numbers such as \\(a^{3} + b^{3}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:r9-A",
        "description": "Chose \\(x^{3} + 6x^{2} + 18x + 27\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Using \\(2\\) as the coefficient of both middle terms.",
        "remediation": "They are \\(3a^{2}b\\) and \\(3ab^{2}\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:r9-C",
        "description": "Chose \\(x^{3} + 27\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Cubing each term and leaving out the middle terms.",
        "remediation": "\\((x + 3)^{3}\\) has two more terms."
      },
      {
        "misconceptionId": "G9-SIGN:r9-D",
        "description": "Chose \\(x^{3} + 9x^{2} − 27x + 27\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of the third term wrong.",
        "remediation": "When the bracket has a plus sign, every term of the expansion is added."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Use \\(a^{2} − b^{2} = (a − b)(a + b)\\) to work out \\(23^{2} − 7^{2}\\) without a calculator.",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\), by a place-value slip in \\(16 × 30\\). Check the multiplication.",
        "misconceptionId": "G9-ARITH:r10-A"
      },
      {
        "text": "\\(256\\)",
        "correct": false,
        "feedback": "Chose \\(256\\), by squaring the difference. \\(23^{2} − 7^{2} = (23 − 7)(23 + 7)\\), not \\((23 − 7)^{2}\\).",
        "misconceptionId": "G9-WRONGOP:r10-B"
      },
      {
        "text": "\\(480\\)",
        "correct": true,
        "feedback": "Correct. \\(23^{2} − 7^{2} = (23 − 7)(23 + 7) = 16 × 30 = 480\\)."
      },
      {
        "text": "\\(900\\)",
        "correct": false,
        "feedback": "Chose \\(900\\), by squaring the sum only. \\(23^{2} − 7^{2} = (23 − 7)(23 + 7)\\), so the sum \\(30\\) is multiplied by the difference \\(16\\).",
        "misconceptionId": "G9-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Factors and products of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise a difference of squares with letters in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:r10-A",
        "description": "Chose \\(48\\)",
        "rootCause": "Computation Error — A place-value slip in \\(16 × 30\\).",
        "remediation": "Check the multiplication."
      },
      {
        "misconceptionId": "G9-WRONGOP:r10-B",
        "description": "Chose \\(256\\)",
        "rootCause": "Wrong Operation Substituted — Squaring the difference.",
        "remediation": "\\(23^{2} − 7^{2} = (23 − 7)(23 + 7)\\), not \\((23 − 7)^{2}\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r10-D",
        "description": "Chose \\(900\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Squaring the sum only.",
        "remediation": "\\(23^{2} − 7^{2} = (23 − 7)(23 + 7)\\), so the sum \\(30\\) is multiplied by the difference \\(16\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Divide \\(x^{3} − 7x^{2} + 14x − 6\\) by \\((x − 3)\\). What is the quotient?",
    "options": [
      {
        "text": "\\(x^{2} − 4x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4x + 3\\), by a slip in the second subtraction of the long division, which gives the wrong \\(x\\) term to divide and so the wrong constant term. Multiplying back: \\((x − 3) × (x^{2} − 4x + 3) = x^{3} − 7x^{2} + 15x − 9\\), not \\(x^{3} − 7x^{2} + 14x − 6\\).",
        "misconceptionId": "G9-DEGREE:r11-A"
      },
      {
        "text": "\\(x^{2} − 4x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4x − 2\\), by changing the sign of the constant term in the quotient. Multiplying back: \\((x − 3) × (x^{2} − 4x − 2) = x^{3} − 7x^{2} + 10x + 6\\), not \\(x^{3} − 7x^{2} + 14x − 6\\).",
        "misconceptionId": "G9-SIGN:r11-B"
      },
      {
        "text": "\\(x^{2} − 10x + 44\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 10x + 44\\), by dividing by \\((x + 3)\\) instead of \\((x − 3)\\). Check by multiplying back: \\((x − 3) × (x^{2} − 10x + 44)\\) does not give \\(x^{3} − 7x^{2} + 14x − 6\\).",
        "misconceptionId": "G9-WRONGOP:r11-C"
      },
      {
        "text": "\\(x^{2} − 4x + 2\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{3} − 7x^{2} + 14x − 6 = (x − 3)(x^{2} − 4x + 2)\\), so the quotient is \\(x^{2} − 4x + 2\\). Check: expanding \\((x − 3)(x^{2} − 4x + 2)\\) gives \\(x^{3} − 7x^{2} + 14x − 6\\)."
      }
    ],
    "backward": "Long division of numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use division to factorise a cubic once one factor is known.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:r11-A",
        "description": "Chose \\(x^{2} − 4x + 3\\)",
        "rootCause": "Coefficient, Term or Degree Misread — A slip in the second subtraction of the long division, which gives the wrong \\(x\\) term to divide and so the wrong constant term.",
        "remediation": "Multiplying back: \\((x − 3) × (x^{2} − 4x + 3) = x^{3} − 7x^{2} + 15x − 9\\), not \\(x^{3} − 7x^{2} + 14x − 6\\)."
      },
      {
        "misconceptionId": "G9-SIGN:r11-B",
        "description": "Chose \\(x^{2} − 4x − 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of the constant term in the quotient.",
        "remediation": "Multiplying back: \\((x − 3) × (x^{2} − 4x − 2) = x^{3} − 7x^{2} + 10x + 6\\), not \\(x^{3} − 7x^{2} + 14x − 6\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-C",
        "description": "Chose \\(x^{2} − 10x + 44\\)",
        "rootCause": "Wrong Operation Substituted — Dividing by \\((x + 3)\\) instead of \\((x − 3)\\).",
        "remediation": "Check by multiplying back: \\((x − 3) × (x^{2} − 10x + 44)\\) does not give \\(x^{3} − 7x^{2} + 14x − 6\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "\\((x + 1)\\) is a factor of \\(x^{3} − 2x^{2} + kx + 5\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\), by solving \\(−k + 2 = 0\\) with a sign slip, so \\(k = −2\\). Move the number term to the other side and change its sign before dividing.",
        "misconceptionId": "G9-SIGN:r12-A"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\), by leaving out the number term \\(5\\), so the equation became \\(−k − 3 = 0\\). The whole polynomial must equal zero.",
        "misconceptionId": "G9-INCOMPLETE:r12-B"
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\), by substituting \\(x = 1\\). The factor \\((x + 1)\\) is zero when \\(x = −1\\).",
        "misconceptionId": "G9-FACTORTHM:r12-C"
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. Since \\((x + 1)\\) is a factor, \\(f(−1) = 0\\). Substituting \\(x = −1\\) gives \\(−k + 2 = 0\\), so \\(k = 2\\)."
      }
    ],
    "backward": "Substituting into a polynomial and solving for a letter (earlier in this chapter).",
    "forward": "In a later chapter (Ch6) you solve a pair of simultaneous equations to find two unknown coefficients.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r12-A",
        "description": "Chose \\(−2\\)",
        "rootCause": "Sign Error (Negative Numbers) — Solving \\(−k + 2 = 0\\) with a sign slip, so \\(k = −2\\).",
        "remediation": "Move the number term to the other side and change its sign before dividing."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r12-B",
        "description": "Chose \\(−3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Leaving out the number term \\(5\\), so the equation became \\(−k − 3 = 0\\).",
        "remediation": "The whole polynomial must equal zero."
      },
      {
        "misconceptionId": "G9-FACTORTHM:r12-C",
        "description": "Chose \\(−4\\)",
        "rootCause": "Factor Theorem Not Verified — Substituting \\(x = 1\\).",
        "remediation": "The factor \\((x + 1)\\) is zero when \\(x = −1\\)."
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
  title: "Polynomials, Identities and Factorising — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Polynomial basics and substitution, collecting and expanding, factorising, the standard identities, and the remainder and factor theorems — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, expand and then collect, or take out a common factor and then factorise what is left. Write each step on paper before you choose. Some options are a half-finished step, so check that a factorisation is complete. Some questions show a learner's working and ask for the first step that goes wrong. Most wrong options come from a common mistake, and the feedback names it, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
