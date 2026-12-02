// Equations and Inequalities — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-equations-inequalities-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch6EquationsInequalitiesL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-6-equations-inequalities";
const CHAPTER_NAME = "Equations and Inequalities";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Linear equations in one unknown",
  "C2": "Fractional equations",
  "C3": "Two unknowns and simultaneous linear equations",
  "C4": "Quadratic equations by factorising",
  "C5": "Completing the square, the formula and non-linear simultaneous equations",
  "C6": "Inequalities"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "\\(x = 6\\) is a solution of \\(4x + k = 20\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It uses \\(x = 1\\) by mistake: \\(k = 20 − 4 = 16\\).",
        "misconceptionId": "G9-OTHER:w1-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It works out \\(24 − 20 = 4\\) instead of \\(20 − 24\\), so \\(k\\) has the wrong sign.",
        "misconceptionId": "G9-SIGN:w1-B"
      },
      {
        "text": "\\(−4\\)",
        "correct": true,
        "feedback": "Correct. Put \\(x = 6\\) into the equation: \\(4 × 6 + k = 20\\), so \\(24 + k = 20\\) and \\(k = 20 − 24 = −4\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). It forgets the \\(4x\\) term: \\(k = 20\\).",
        "misconceptionId": "G9-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "Put the given value in place of the unknown. This leaves an equation with only the missing constant, which you can then solve.",
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the equation of a straight line is rearranged into \\(y\\) = mx + c to read its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w1-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses \\(x = 1\\) by mistake: \\(k = 20 − 4 = 16\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIGN:w1-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Sign Error (Negative Numbers) — It works out \\(24 − 20 = 4\\) instead of \\(20 − 24\\), so \\(k\\) has the wrong sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w1-D",
        "description": "Chose \\(20\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets the \\(4x\\) term: \\(k = 20\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve the equation \\(v^{2} − 12v + 35 = 0\\).",
    "options": [
      {
        "text": "\\(v = −7\\) or \\(v = −5\\)",
        "correct": false,
        "feedback": "Chose \\(v = −7\\) or \\(v = −5\\). It reads the numbers in the brackets as the solutions without changing their signs: \\((v − 5)(v − 7) = 0\\) gives \\(v = −5\\) or \\(v = −7\\).",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(v = 1\\) or \\(v = 11\\)",
        "correct": false,
        "feedback": "Chose \\(v = 1\\) or \\(v = 11\\). It picks the pair \\(−11\\) and \\(−1\\), which add to \\(−12\\) but multiply to \\(11\\), not \\(35\\): \\(v = 11\\) or \\(v = 1\\).",
        "misconceptionId": "G9-FACTORPAIR:w2-B"
      },
      {
        "text": "\\(v = −35\\) or \\(v = −1\\)",
        "correct": false,
        "feedback": "Chose \\(v = −35\\) or \\(v = −1\\). It picks the pair \\(1\\) and \\(35\\), which multiply to \\(35\\) but add to \\(36\\), not \\(−12\\): \\(v = −1\\) or \\(v = −35\\).",
        "misconceptionId": "G9-FACTORPAIR:w2-C"
      },
      {
        "text": "\\(v = 5\\) or \\(v = 7\\)",
        "correct": true,
        "feedback": "Correct. \\(v^{2} − 12v + 35 = 0\\). Factorise: \\((v − 5)(v − 7) = 0\\), because \\(−5\\) and \\(−7\\) multiply to \\(35\\) and add to \\(−12\\). So \\(v = 5\\) or \\(v = 7\\)."
      }
    ],
    "retryHint": "Move every term to one side so that the other side is zero. Find two numbers that multiply to the last number and add to the middle number. Put each factor equal to zero.",
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "Later in this chapter the same skill returns in solving a quadratic that factorises with \\(1\\) in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose \\(v = −7\\) or \\(v = −5\\)",
        "rootCause": "Sign Error (Negative Numbers) — It reads the numbers in the brackets as the solutions without changing their signs: \\((v − 5)(v − 7) = 0\\) gives \\(v = −5\\) or \\(v = −7\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:w2-B",
        "description": "Chose \\(v = 1\\) or \\(v = 11\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It picks the pair \\(−11\\) and \\(−1\\), which add to \\(−12\\) but multiply to \\(11\\), not \\(35\\): \\(v = 11\\) or \\(v = 1\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:w2-C",
        "description": "Chose \\(v = −35\\) or \\(v = −1\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It picks the pair \\(1\\) and \\(35\\), which multiply to \\(35\\) but add to \\(36\\), not \\(−12\\): \\(v = −1\\) or \\(v = −35\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "To clear the fractions in \\(\\frac{x}{6} + \\frac{(x − 2)}{9} = 5\\), both sides are multiplied by one number. What is the smallest whole number that works?",
    "options": [
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). It uses the product \\(6 × 9 = 54\\), which works but is not the smallest.",
        "misconceptionId": "G9-OTHER:w3-A"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). It uses the larger denominator, \\(9\\), which does not clear the other fraction.",
        "misconceptionId": "G9-FRACTION:w3-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It uses the smaller denominator, \\(6\\), which does not clear the other fraction.",
        "misconceptionId": "G9-FRACTION:w3-C"
      },
      {
        "text": "\\(18\\)",
        "correct": true,
        "feedback": "Correct. The smallest number that both \\(6\\) and \\(9\\) divide into is \\(18\\), so multiply every term by \\(18\\)."
      }
    ],
    "retryHint": "Find the smallest number that every denominator divides into exactly.",
    "backward": "Finding the lowest common multiple of two numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter a function such as \\(f(x) = 3x − 5\\) is set equal to a number and solved for \\(x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w3-A",
        "description": "Chose \\(54\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses the product \\(6 × 9 = 54\\), which works but is not the smallest.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-FRACTION:w3-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It uses the larger denominator, \\(9\\), which does not clear the other fraction.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:w3-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It uses the smaller denominator, \\(6\\), which does not clear the other fraction.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Which of these equations can be solved by factorising with whole numbers?",
    "options": [
      {
        "text": "\\(x^{2} − 7x − 12 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 7x − 12 = 0\\). It does not factorise: the pairs of whole numbers that multiply to \\(−12\\) add to \\(−11\\), \\(−4\\), \\(−1\\), \\(1\\), \\(4\\), \\(11\\), never \\(−7\\).",
        "misconceptionId": "G9-FACTORPAIR:w4-A"
      },
      {
        "text": "\\(x^{2} − 4x − 7 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4x − 7 = 0\\). It does not factorise: the pairs of whole numbers that multiply to \\(−7\\) add to \\(−6\\), \\(6\\), never \\(−4\\).",
        "misconceptionId": "G9-FACTORPAIR:w4-B"
      },
      {
        "text": "\\(x^{2} + 5x − 24 = 0\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 5x − 24 = (x + 8)(x − 3)\\), because \\(8\\) and \\(−3\\) multiply to \\(−24\\) and add to \\(5\\)."
      },
      {
        "text": "\\(x^{2} − 3x − 5 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 3x − 5 = 0\\). It does not factorise: the pairs of whole numbers that multiply to \\(−5\\) add to \\(−4\\), \\(4\\), never \\(−3\\).",
        "misconceptionId": "G9-FACTORPAIR:w4-D"
      }
    ],
    "retryHint": "For each equation look for two whole numbers that multiply to the last number and add to the middle number. The equation where such numbers exist factorises.",
    "backward": "Adding, subtracting and multiplying negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter the quadratic formula finds where a curve crosses the \\(x\\)-axis when the answers are not whole numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORPAIR:w4-A",
        "description": "Chose \\(x^{2} − 7x − 12 = 0\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It does not factorise: the pairs of whole numbers that multiply to \\(−12\\) add to \\(−11\\), \\(−4\\), \\(−1\\), \\(1\\), \\(4\\), \\(11\\), never \\(−7\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:w4-B",
        "description": "Chose \\(x^{2} − 4x − 7 = 0\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It does not factorise: the pairs of whole numbers that multiply to \\(−7\\) add to \\(−6\\), \\(6\\), never \\(−4\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:w4-D",
        "description": "Chose \\(x^{2} − 3x − 5 = 0\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It does not factorise: the pairs of whole numbers that multiply to \\(−5\\) add to \\(−4\\), \\(4\\), never \\(−3\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Which equation has the solution \\(x = 3\\), \\(y = 5\\)?",
    "options": [
      {
        "text": "\\(x + 3y = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x + 3y = 8\\). It adds the two values, \\(3 + 5 = 8\\), instead of putting them into \\(x + 3y\\).",
        "misconceptionId": "G9-WRONGOP:w5-A"
      },
      {
        "text": "\\(x − 3y = 18\\)",
        "correct": false,
        "feedback": "Chose \\(x − 3y = 18\\). It has the wrong sign on \\(y\\): with \\(x = 3\\), \\(y = 5\\) the left side is \\(−12\\), not \\(18\\).",
        "misconceptionId": "G9-SIGN:w5-B"
      },
      {
        "text": "\\(x + 3y = 14\\)",
        "correct": false,
        "feedback": "Chose \\(x + 3y = 14\\). It swaps the values of \\(x\\) and \\(y\\): it is true for \\(x = 5\\), \\(y = 3\\) instead.",
        "misconceptionId": "G9-SWAP:w5-C"
      },
      {
        "text": "\\(x + 3y = 18\\)",
        "correct": true,
        "feedback": "Correct. Put in \\(x = 3\\), \\(y = 5\\): \\(3 + 3 × 5 = 18\\), so \\(x + 3y = 18\\) is true."
      }
    ],
    "retryHint": "Put the two values into each equation in turn. The right equation is true when you do.",
    "backward": "The meaning of \\(x\\) and \\(y\\) in a pair of values, from earlier years.",
    "forward": "In a later chapter a pair of values is tested in the equation of a line to see whether the point lies on the line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w5-A",
        "description": "Chose \\(x + 3y = 8\\)",
        "rootCause": "Wrong Operation Substituted — It adds the two values, \\(3 + 5 = 8\\), instead of putting them into \\(x + 3y\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:w5-B",
        "description": "Chose \\(x − 3y = 18\\)",
        "rootCause": "Sign Error (Negative Numbers) — It has the wrong sign on \\(y\\): with \\(x = 3\\), \\(y = 5\\) the left side is \\(−12\\), not \\(18\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SWAP:w5-C",
        "description": "Chose \\(x + 3y = 14\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the values of \\(x\\) and \\(y\\): it is true for \\(x = 5\\), \\(y = 3\\) instead.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Solve \\(t + 14 &gt; 6\\).",
    "options": [
      {
        "text": "\\(t &gt; −8\\)",
        "correct": true,
        "feedback": "Correct. \\(t + 14 &gt; 6\\). Take away \\(14\\) on both sides: \\(t &gt; 6 − 14 = −8\\)."
      },
      {
        "text": "\\(t ≥ −8\\)",
        "correct": false,
        "feedback": "Chose \\(t ≥ −8\\). It gets the right boundary \\(−8\\) but treats \\(&gt;\\) as \\(≥\\), so the boundary value is included.",
        "misconceptionId": "G9-INEQUALITY:w6-B"
      },
      {
        "text": "\\(t &gt; 20\\)",
        "correct": false,
        "feedback": "Chose \\(t &gt; 20\\). It moves \\(14\\) across without changing its sign: \\(t &gt; 6 + 14 = 20\\).",
        "misconceptionId": "G9-REARRANGE:w6-C"
      },
      {
        "text": "\\(t &gt; 8\\)",
        "correct": false,
        "feedback": "Chose \\(t &gt; 8\\). It takes \\(6\\) from \\(14\\) the wrong way round: \\(8\\).",
        "misconceptionId": "G9-ROUND:w6-D"
      }
    ],
    "retryHint": "Treat the inequality like an equation: do the opposite operation to both sides. The sign stays the same.",
    "backward": "Solving a simple inequality, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you use the same skill again for solving a one-step inequality.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:w6-B",
        "description": "Chose \\(t ≥ −8\\)",
        "rootCause": "Inequality Direction Reversed — It gets the right boundary \\(−8\\) but treats \\(&gt;\\) as \\(≥\\), so the boundary value is included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-REARRANGE:w6-C",
        "description": "Chose \\(t &gt; 20\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves \\(14\\) across without changing its sign: \\(t &gt; 6 + 14 = 20\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-ROUND:w6-D",
        "description": "Chose \\(t &gt; 8\\)",
        "rootCause": "Rounding or Significant Figures Error — It takes \\(6\\) from \\(14\\) the wrong way round: \\(8\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve \\(w^{2} + 10w = 0\\).",
    "options": [
      {
        "text": "\\(w = 0\\) or \\(w = 10\\)",
        "correct": false,
        "feedback": "Chose \\(w = 0\\) or \\(w = 10\\). It factorises as \\(w(w + 10) = 0\\) but reads the bracket without changing the sign: \\(w = 10\\).",
        "misconceptionId": "G9-FACTORISE:w7-A"
      },
      {
        "text": "\\(w = 10\\)",
        "correct": false,
        "feedback": "Chose \\(w = 10\\). It divides by w, which loses the root \\(w = 0\\), and then does not change the sign of \\(10\\): \\(w = 10\\).",
        "misconceptionId": "G9-QUADRATIC:w7-B"
      },
      {
        "text": "\\(w = −10\\)",
        "correct": false,
        "feedback": "Chose \\(w = −10\\). It divides both sides by w and loses the solution \\(w = 0\\): \\(w = −10\\).",
        "misconceptionId": "G9-REARRANGE:w7-C"
      },
      {
        "text": "\\(w = −10\\) or \\(w = 0\\)",
        "correct": true,
        "feedback": "Correct. \\(w^{2} + 10w = 0\\). Factorise: \\(w(w + 10) = 0\\), so \\(w = 0\\) or \\(w = −10\\)."
      }
    ],
    "retryHint": "Take the common factor out of both terms. Then put each factor equal to zero and solve.",
    "backward": "Taking out a common factor, from Chapter 2 (Ch2).",
    "forward": "In a later chapter the factorised form of a quadratic shows where its graph crosses the \\(x\\)-axis.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:w7-A",
        "description": "Chose \\(w = 0\\) or \\(w = 10\\)",
        "rootCause": "Factorisation Not Finished — It factorises as \\(w(w + 10) = 0\\) but reads the bracket without changing the sign: \\(w = 10\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G9-QUADRATIC:w7-B",
        "description": "Chose \\(w = 10\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It divides by w, which loses the root \\(w = 0\\), and then does not change the sign of \\(10\\): \\(w = 10\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-REARRANGE:w7-C",
        "description": "Chose \\(w = −10\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It divides both sides by w and loses the solution \\(w = 0\\): \\(w = −10\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Write \\(x^{2} − 2x + 6\\) in the form \\((x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\((x − 2)^{2} + 2\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2)^{2} + 2\\). It uses \\(p = −2\\) instead of half of \\(−2\\): \\((x − 2)^{2}\\) would give an \\(x\\)-term of \\(−4x\\).",
        "misconceptionId": "G9-WRONGOP:w8-A"
      },
      {
        "text": "\\((x − 1)^{2} + 6\\)",
        "correct": false,
        "feedback": "Chose \\((x − 1)^{2} + 6\\). It leaves \\(q\\) as \\(6\\) and forgets to take away \\(1\\).",
        "misconceptionId": "G9-INCOMPLETE:w8-B"
      },
      {
        "text": "\\((x − 1)^{2} + 7\\)",
        "correct": false,
        "feedback": "Chose \\((x − 1)^{2} + 7\\). It adds \\(1\\) to \\(6\\) instead of taking it away: \\(q = 7\\).",
        "misconceptionId": "G9-OPSWAP:w8-C"
      },
      {
        "text": "\\((x − 1)^{2} + 5\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(−2\\) is \\(−1\\), so \\((x − 1)^{2} = x^{2} − 2x + 1\\). To get \\(x^{2} − 2x + 6\\), take away \\(1\\) and add \\(6\\): \\(q = 5\\)."
      }
    ],
    "retryHint": "Halve the number in front of the unknown. Write it inside a bracket squared, then correct for the extra square by taking it away.",
    "backward": "Completing the square, from Chapter 3 (Ch3).",
    "forward": "In a later chapter the \\(x\\)-values where a curve crosses the \\(x\\)-axis are found by solving a quadratic equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w8-A",
        "description": "Chose \\((x − 2)^{2} + 2\\)",
        "rootCause": "Wrong Operation Substituted — It uses \\(p = −2\\) instead of half of \\(−2\\): \\((x − 2)^{2}\\) would give an \\(x\\)-term of \\(−4x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w8-B",
        "description": "Chose \\((x − 1)^{2} + 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It leaves \\(q\\) as \\(6\\) and forgets to take away \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OPSWAP:w8-C",
        "description": "Chose \\((x − 1)^{2} + 7\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(1\\) to \\(6\\) instead of taking it away: \\(q = 7\\).",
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
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve \\((x − 3)(3x + 1) = 0\\).",
    "options": [
      {
        "text": "\\(x\\) = −\\(\\frac{1}{3}\\) or \\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. \\((x − 3)(3x + 1) = 0\\). If a product is zero, one factor is zero: \\(x − 3 = 0\\) gives \\(x = 3\\), and \\(3x + 1 = 0\\) gives \\(x\\) = −\\(\\frac{1}{3}\\)."
      },
      {
        "text": "\\(x = −3\\) or \\(x\\) = −\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\) or \\(x\\) = −\\(\\frac{1}{3}\\). It reads the first bracket the wrong way: \\(x = −3\\) instead of \\(x = 3\\).",
        "misconceptionId": "G9-WRONGOP:d1-B"
      },
      {
        "text": "\\(x = \\frac{1}{3}\\) or \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{1}{3}\\) or \\(x = 3\\). It does not change the sign of \\(1\\) when moving it across: \\(x = \\frac{1}{3}\\).",
        "misconceptionId": "G9-SIGN:d1-C"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). It only uses the first bracket: \\(x = 3\\).",
        "misconceptionId": "G9-INCOMPLETE:d1-D"
      }
    ],
    "backward": "Solving a linear equation in one unknown, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter an equation such as \\(x^{2} = x + 6\\) is solved by finding where a curve and a line meet.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d1-B",
        "description": "Chose \\(x = −3\\) or \\(x\\) = −\\(\\frac{1}{3}\\)",
        "rootCause": "Wrong Operation Substituted — It reads the first bracket the wrong way: \\(x = −3\\) instead of \\(x = 3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:d1-C",
        "description": "Chose \\(x = \\frac{1}{3}\\) or \\(x = 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — It does not change the sign of \\(1\\) when moving it across: \\(x = \\frac{1}{3}\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d1-D",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It only uses the first bracket: \\(x = 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "The equations \\(2x − y = 3\\) and \\(2x − 2y = 0\\) are to be solved. What is the quickest first step?",
    "options": [
      {
        "text": "Add the two equations to remove \\(x\\)",
        "correct": false,
        "feedback": "Chose Add the two equations to remove \\(x\\). It would give \\(4x\\), so \\(x\\) is not removed: the \\(x\\) terms are equal and need subtracting.",
        "misconceptionId": "G9-OTHER:d2-A"
      },
      {
        "text": "Add the two equations to remove \\(y\\)",
        "correct": false,
        "feedback": "Chose Add the two equations to remove \\(y\\). It would give \\(−3y\\), so \\(y\\) is not removed.",
        "misconceptionId": "G9-OTHER:d2-B"
      },
      {
        "text": "Subtract one equation from the other to remove \\(x\\)",
        "correct": true,
        "feedback": "Correct. Both equations have \\(2x\\), so subtracting removes \\(x\\) at once: \\(y = 3\\)."
      },
      {
        "text": "Multiply the first equation by \\(2\\) and the second by \\(1\\)",
        "correct": false,
        "feedback": "Chose “Multiply the first equation by \\(2\\) and the second by \\(1\\)”. That does remove \\(y\\), but it takes an extra step: both equations already have \\(2x\\), so subtracting removes \\(x\\) at once.",
        "misconceptionId": "G9-SIMULT:d2-D"
      }
    ],
    "backward": "Adding two equations term by term, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the break-even point of two cost lines is found by setting their equations equal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d2-A",
        "description": "Chose Add the two equations to remove \\(x\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It would give \\(4x\\), so \\(x\\) is not removed: the \\(x\\) terms are equal and need subtracting.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d2-B",
        "description": "Chose Add the two equations to remove \\(y\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It would give \\(−3y\\), so \\(y\\) is not removed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:d2-D",
        "description": "Chose Multiply the first equation by \\(2\\) and the second by \\(1\\)",
        "rootCause": "Simultaneous Equations Substitution Error — That does remove \\(y\\), but it takes an extra step: both equations already have \\(2x\\), so subtracting removes \\(x\\) at once.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "To use the quadratic formula on \\(3x^{2} = 4x + 5\\), written as \\(ax^{2} + bx + c = 0\\), which values of a, b and c are needed?",
    "options": [
      {
        "text": "\\(a = 3\\), \\(b = −4\\), \\(c = 5\\)",
        "correct": false,
        "feedback": "Chose \\(a = 3\\), \\(b = −4\\), \\(c = 5\\). It changes the sign of the \\(x\\)-term but not the number term.",
        "misconceptionId": "G9-PARTIAL:d3-A"
      },
      {
        "text": "\\(a = 3\\), \\(b = −4\\), \\(c = −5\\)",
        "correct": true,
        "feedback": "Correct. Move everything to the left: \\(3x^{2} − 4x − 5 = 0\\), so \\(a = 3\\), \\(b = −4\\), \\(c = −5\\)."
      },
      {
        "text": "\\(a = 3\\), \\(b = 5\\), \\(c = 4\\)",
        "correct": false,
        "feedback": "Chose \\(a = 3\\), \\(b = 5\\), \\(c = 4\\). It swaps b and c.",
        "misconceptionId": "G9-SWAP:d3-C"
      },
      {
        "text": "\\(a = 3\\), \\(b = 4\\), \\(c = 5\\)",
        "correct": false,
        "feedback": "Chose \\(a = 3\\), \\(b = 4\\), \\(c = 5\\). It copies the numbers from the right-hand side without changing their signs when moving them to the left.",
        "misconceptionId": "G9-SIGN:d3-D"
      }
    ],
    "backward": "Adding, subtracting and multiplying negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter an equation such as \\(x^{2} = x + 6\\) is solved by finding where a curve and a line meet.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d3-A",
        "description": "Chose \\(a = 3\\), \\(b = −4\\), \\(c = 5\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It changes the sign of the \\(x\\)-term but not the number term.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-SWAP:d3-C",
        "description": "Chose \\(a = 3\\), \\(b = 5\\), \\(c = 4\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps b and c.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-SIGN:d3-D",
        "description": "Chose \\(a = 3\\), \\(b = 4\\), \\(c = 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — It copies the numbers from the right-hand side without changing their signs when moving them to the left.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "In the equation \\(\\frac{7}{(x + 9)} = 5\\), one value of \\(x\\) is not allowed because it makes the denominator zero. What is that value?",
    "options": [
      {
        "text": "\\(−9\\)",
        "correct": true,
        "feedback": "Correct. The denominator \\(x + 9\\) is zero when \\(x = −9\\), so \\(x = −9\\) is not allowed."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). It moves the \\(9\\) across without changing its sign: \\(x + 9 = 0\\) read as \\(x = 9\\).",
        "misconceptionId": "G9-REARRANGE:d4-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It takes the numerator, \\(7\\), as the forbidden value, but only the denominator matters.",
        "misconceptionId": "G9-FRACTION:d4-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It takes the right-hand side, \\(5\\), as the forbidden value, but only the denominator matters.",
        "misconceptionId": "G9-FRACTION:d4-D"
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter a function such as \\(f(x) = 3x − 5\\) is set equal to a number and solved for \\(x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d4-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the \\(9\\) across without changing its sign: \\(x + 9 = 0\\) read as \\(x = 9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-FRACTION:d4-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It takes the numerator, \\(7\\), as the forbidden value, but only the denominator matters.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:d4-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It takes the right-hand side, \\(5\\), as the forbidden value, but only the denominator matters.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Solve \\(\\frac{m}{5} = 1\\).",
    "options": [
      {
        "text": "\\(m = 6\\)",
        "correct": false,
        "feedback": "Chose \\(m = 6\\). It moves the \\(5\\) across as if it were added: \\(m = 1 + 5 = 6\\).",
        "misconceptionId": "G9-REARRANGE:d5-A"
      },
      {
        "text": "\\(m = 1\\)",
        "correct": false,
        "feedback": "Chose \\(m = 1\\). It copies the right-hand side and ignores the division by \\(5\\): \\(m = 1\\).",
        "misconceptionId": "G9-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(m = −4\\)",
        "correct": false,
        "feedback": "Chose \\(m = −4\\). It takes \\(5\\) from \\(1\\) instead of multiplying by \\(5\\): \\(m = −4\\).",
        "misconceptionId": "G9-OPSWAP:d5-C"
      },
      {
        "text": "\\(m = 5\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{m}{5} = 1\\). Multiply both sides by \\(5\\): \\(m = 5\\)."
      }
    ],
    "backward": "Solving a one-step equation with the inverse operation, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you use the same skill again for solving a one-step equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d5-A",
        "description": "Chose \\(m = 6\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the \\(5\\) across as if it were added: \\(m = 1 + 5 = 6\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d5-B",
        "description": "Chose \\(m = 1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It copies the right-hand side and ignores the division by \\(5\\): \\(m = 1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OPSWAP:d5-C",
        "description": "Chose \\(m = −4\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(5\\) from \\(1\\) instead of multiplying by \\(5\\): \\(m = −4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "The inequality \\(3 &gt; x\\) is shown on a number line. Which description is correct?",
    "options": [
      {
        "text": "a closed circle at \\(3\\) with the arrow pointing left",
        "correct": false,
        "feedback": "Chose a closed circle at \\(3\\) with the arrow pointing left. It uses the wrong kind of circle: an open circle is for \\(&lt;\\) and \\(&gt;\\), a closed circle for \\(≤\\) and \\(≥\\).",
        "misconceptionId": "G9-INEQUALITY:d6-A"
      },
      {
        "text": "an open circle at \\(3\\) with the arrow pointing left",
        "correct": true,
        "feedback": "Correct. \\(3 &gt; x\\) means \\(x &lt; 3\\): an open circle at \\(3\\) because \\(x\\) cannot equal \\(3\\), and the arrow points left to the values of \\(x\\) that work."
      },
      {
        "text": "a closed circle at \\(3\\) with the arrow pointing right",
        "correct": false,
        "feedback": "Chose a closed circle at \\(3\\) with the arrow pointing right. It gets both the circle and the arrow direction wrong.",
        "misconceptionId": "G9-OTHER:d6-C"
      },
      {
        "text": "an open circle at \\(3\\) with the arrow pointing right",
        "correct": false,
        "feedback": "Chose an open circle at \\(3\\) with the arrow pointing right. It points the arrow the other way.",
        "misconceptionId": "G9-OTHER:d6-D"
      }
    ],
    "backward": "Showing a number on a number line, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for matching an inequality with its number line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d6-A",
        "description": "Chose a closed circle at \\(3\\) with the arrow pointing left",
        "rootCause": "Inequality Direction Reversed — It uses the wrong kind of circle: an open circle is for \\(&lt;\\) and \\(&gt;\\), a closed circle for \\(≤\\) and \\(≥\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-OTHER:d6-C",
        "description": "Chose a closed circle at \\(3\\) with the arrow pointing right",
        "rootCause": "Not Yet Grouped (Grade 9) — It gets both the circle and the arrow direction wrong.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d6-D",
        "description": "Chose an open circle at \\(3\\) with the arrow pointing right",
        "rootCause": "Not Yet Grouped (Grade 9) — It points the arrow the other way.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Work out \\(x\\) when \\(\\frac{x}{15} = \\frac{8}{5}\\).",
    "options": [
      {
        "text": "\\(x = 24\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{x}{15} = \\frac{8}{5}\\). Multiply both sides by \\(15\\): \\(x = \\frac{8}{5} × 15 = 24\\)."
      },
      {
        "text": "\\(x = 120\\)",
        "correct": false,
        "feedback": "Chose \\(x = 120\\). It times only by \\(8\\) and forgets to divide by \\(5\\): \\(x = 120\\).",
        "misconceptionId": "G9-INCOMPLETE:d7-B"
      },
      {
        "text": "\\(x = \\frac{83}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{83}{5}\\). It moves the \\(15\\) across as if it were added: \\(x = 15 + \\frac{8}{5} = \\frac{83}{5}\\).",
        "misconceptionId": "G9-REARRANGE:d7-C"
      },
      {
        "text": "\\(x = \\frac{75}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{75}{8}\\). It puts the right-hand fraction upside down: \\(x = 15 × \\frac{5}{8} = \\frac{75}{8}\\).",
        "misconceptionId": "G9-FRACTION:d7-D"
      }
    ],
    "backward": "Multiplying a fraction by a whole number, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter the equation of a straight line is rearranged into \\(y\\) = mx + c to read its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d7-B",
        "description": "Chose \\(x = 120\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It times only by \\(8\\) and forgets to divide by \\(5\\): \\(x = 120\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-REARRANGE:d7-C",
        "description": "Chose \\(x = \\frac{83}{5}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the \\(15\\) across as if it were added: \\(x = 15 + \\frac{8}{5} = \\frac{83}{5}\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-FRACTION:d7-D",
        "description": "Chose \\(x = \\frac{75}{8}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It puts the right-hand fraction upside down: \\(x = 15 × \\frac{5}{8} = \\frac{75}{8}\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Solve the inequality \\(6x &lt; −12\\).",
    "options": [
      {
        "text": "\\(x &lt; −2\\)",
        "correct": true,
        "feedback": "Correct. \\(6x &lt; −12\\). Divide both sides by \\(6\\): \\(x &lt; −2\\)."
      },
      {
        "text": "\\(x &lt; −6\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; −6\\). It adds \\(6\\) to \\(−12\\) instead of dividing: \\(−6\\).",
        "misconceptionId": "G9-OPSWAP:d8-B"
      },
      {
        "text": "\\(x &lt; −72\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; −72\\). It times \\(−12\\) by \\(6\\) instead of dividing: \\(−72\\).",
        "misconceptionId": "G9-OPSWAP:d8-C"
      },
      {
        "text": "\\(x &lt; −18\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; −18\\). It takes \\(6\\) from \\(−12\\) instead of dividing: \\(−18\\).",
        "misconceptionId": "G9-OPSWAP:d8-D"
      }
    ],
    "backward": "Solving a one-step equation with the inverse operation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter a solid or a dashed boundary line shows whether the points on the line are included in a region.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d8-B",
        "description": "Chose \\(x &lt; −6\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(6\\) to \\(−12\\) instead of dividing: \\(−6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OPSWAP:d8-C",
        "description": "Chose \\(x &lt; −72\\)",
        "rootCause": "Wrong Operation Substituted — It times \\(−12\\) by \\(6\\) instead of dividing: \\(−72\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OPSWAP:d8-D",
        "description": "Chose \\(x &lt; −18\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(6\\) from \\(−12\\) instead of dividing: \\(−18\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Solve the equation \\(3n = 24\\).",
    "options": [
      {
        "text": "\\(n = 21\\)",
        "correct": false,
        "feedback": "Chose \\(n = 21\\). It takes \\(3\\) from \\(24\\) instead of dividing by \\(3\\): \\(n = 24 − 3 = 21\\).",
        "misconceptionId": "G9-OPSWAP:d9-A"
      },
      {
        "text": "\\(n = 8\\)",
        "correct": true,
        "feedback": "Correct. \\(3n = 24\\). Divide both sides by \\(3\\): \\(n = 24 ÷ 3 = 8\\)."
      },
      {
        "text": "\\(n = 72\\)",
        "correct": false,
        "feedback": "Chose \\(n = 72\\). It times \\(24\\) by \\(3\\) instead of dividing: \\(n = 72\\).",
        "misconceptionId": "G9-OPSWAP:d9-C"
      },
      {
        "text": "\\(n = 27\\)",
        "correct": false,
        "feedback": "Chose \\(n = 27\\). It moves the \\(3\\) across as if it were added: \\(n = 24 + 3 = 27\\).",
        "misconceptionId": "G9-REARRANGE:d9-D"
      }
    ],
    "backward": "Solving a one-step equation with the inverse operation, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter the same skill returns in solving a one-step equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d9-A",
        "description": "Chose \\(n = 21\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(3\\) from \\(24\\) instead of dividing by \\(3\\): \\(n = 24 − 3 = 21\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OPSWAP:d9-C",
        "description": "Chose \\(n = 72\\)",
        "rootCause": "Wrong Operation Substituted — It times \\(24\\) by \\(3\\) instead of dividing: \\(n = 72\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-REARRANGE:d9-D",
        "description": "Chose \\(n = 27\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the \\(3\\) across as if it were added: \\(n = 24 + 3 = 27\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "In the equation \\(−3x + 2y = 6\\), \\(y = 6\\). Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = −6\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6\\). It moves \\(12\\) across without changing its sign: \\(−3x = 18\\), so \\(x = −6\\).",
        "misconceptionId": "G9-REARRANGE:d10-A"
      },
      {
        "text": "\\(x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\). It puts \\(y = 6\\) in without multiplying by \\(2\\): \\(−3x = 0\\), so \\(x = 0\\).",
        "misconceptionId": "G9-SIMULT:d10-B"
      },
      {
        "text": "\\(x = −2\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\). It ignores the \\(y\\) term: \\(x = −2\\).",
        "misconceptionId": "G9-INCOMPLETE:d10-C"
      },
      {
        "text": "\\(x = 2\\)",
        "correct": true,
        "feedback": "Correct. Put \\(y = 6\\) in: \\(−3x + 12 = 6\\), so \\(−3x = −6\\) and \\(x = 2\\)."
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the same skill returns in finding one value when the other is given.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d10-A",
        "description": "Chose \\(x = −6\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves \\(12\\) across without changing its sign: \\(−3x = 18\\), so \\(x = −6\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-SIMULT:d10-B",
        "description": "Chose \\(x = 0\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It puts \\(y = 6\\) in without multiplying by \\(2\\): \\(−3x = 0\\), so \\(x = 0\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d10-C",
        "description": "Chose \\(x = −2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It ignores the \\(y\\) term: \\(x = −2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve the equation \\(n^{2} + 14n + 45 = 0\\).",
    "options": [
      {
        "text": "\\(n = −9\\) or \\(n = −5\\)",
        "correct": true,
        "feedback": "Correct. \\(n^{2} + 14n + 45 = 0\\). Factorise: \\((n + 5)(n + 9) = 0\\), because \\(5\\) and \\(9\\) multiply to \\(45\\) and add to \\(14\\). So \\(n = −5\\) or \\(n = −9\\)."
      },
      {
        "text": "\\(n = 5\\) or \\(n = 9\\)",
        "correct": false,
        "feedback": "Chose \\(n = 5\\) or \\(n = 9\\). It reads the numbers in the brackets as the solutions without changing their signs: \\((n + 5)(n + 9) = 0\\) gives \\(n = 5\\) or \\(n = 9\\).",
        "misconceptionId": "G9-SIGN:d11-B"
      },
      {
        "text": "\\(n = −9\\)",
        "correct": false,
        "feedback": "Chose \\(n = −9\\). It finds only the solution from the second bracket and forgets the first: \\(n = −9\\).",
        "misconceptionId": "G9-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(n = −3\\) or \\(n = −11\\)",
        "correct": false,
        "feedback": "Chose \\(n = −3\\) or \\(n = −11\\). It picks the pair \\(3\\) and \\(11\\), which add to \\(14\\) but multiply to \\(33\\), not \\(45\\).",
        "misconceptionId": "G9-FACTORPAIR:d11-D"
      }
    ],
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "Later in this chapter the same skill returns in solving a quadratic that factorises with \\(1\\) in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d11-B",
        "description": "Chose \\(n = 5\\) or \\(n = 9\\)",
        "rootCause": "Sign Error (Negative Numbers) — It reads the numbers in the brackets as the solutions without changing their signs: \\((n + 5)(n + 9) = 0\\) gives \\(n = 5\\) or \\(n = 9\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d11-C",
        "description": "Chose \\(n = −9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It finds only the solution from the second bracket and forgets the first: \\(n = −9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-FACTORPAIR:d11-D",
        "description": "Chose \\(n = −3\\) or \\(n = −11\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It picks the pair \\(3\\) and \\(11\\), which add to \\(14\\) but multiply to \\(33\\), not \\(45\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Which pair of values satisfies both \\(x^{2} + y^{2} = 26\\) and \\(y = 2x − 7\\)?",
    "options": [
      {
        "text": "\\(x = 1\\), \\(y = −5\\)",
        "correct": true,
        "feedback": "Correct. Check each pair in both equations. Only \\(x = 1\\), \\(y = −5\\) gives \\(26\\) in \\(x^{2} + y^{2} = 26\\) and fits \\(y = 2x − 7\\)."
      },
      {
        "text": "\\(x = 5\\), \\(y = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 5\\), \\(y = −1\\). It is on the circle \\((25 + 1 = 26)\\) but not on the line: \\(y = 2x − 7\\) gives \\(y = 3\\) when \\(x = 5\\).",
        "misconceptionId": "G9-SIMULT:d12-B"
      },
      {
        "text": "\\(x = −5\\), \\(y = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −5\\), \\(y = 1\\). It is on the circle \\((25 + 1 = 26)\\) but not on the line: \\(y = 2x − 7\\) gives \\(y = −17\\) when \\(x = −5\\).",
        "misconceptionId": "G9-SIMULT:d12-C"
      },
      {
        "text": "\\(x = −1\\), \\(y = −5\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\), \\(y = −5\\). It is on the circle \\((1 + 25 = 26)\\) but not on the line: \\(y = 2x − 7\\) gives \\(y = −9\\) when \\(x = −1\\).",
        "misconceptionId": "G9-SIMULT:d12-D"
      }
    ],
    "backward": "Checking a solution by substituting it back, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter the same skill returns in testing which pair fits a line and a circle.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d12-B",
        "description": "Chose \\(x = 5\\), \\(y = −1\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It is on the circle \\((25 + 1 = 26)\\) but not on the line: \\(y = 2x − 7\\) gives \\(y = 3\\) when \\(x = 5\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d12-C",
        "description": "Chose \\(x = −5\\), \\(y = 1\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It is on the circle \\((25 + 1 = 26)\\) but not on the line: \\(y = 2x − 7\\) gives \\(y = −17\\) when \\(x = −5\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d12-D",
        "description": "Chose \\(x = −1\\), \\(y = −5\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It is on the circle \\((1 + 25 = 26)\\) but not on the line: \\(y = 2x − 7\\) gives \\(y = −9\\) when \\(x = −1\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Solve the simultaneous equations \\(3x + 3y = 0\\) and \\(5x − 3y = −8\\).",
    "options": [
      {
        "text": "\\(x = 4\\), \\(y = −4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\), \\(y = −4\\). It mixes the two methods: it takes \\(5x\\) from \\(3x\\) to get \\(−2x\\) but puts the right-hand sides together, \\(0 + (−8)\\), and ignores \\(y\\): \\(−2x = −8\\), so \\(x = 4\\). Then \\(y = −4\\) from the first equation.",
        "misconceptionId": "G9-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(x = −1\\), \\(y = 1\\)",
        "correct": true,
        "feedback": "Correct. The \\(y\\) terms are \\(3y\\) and \\(−3y\\), so add the equations: \\(8x = −8\\), \\(x = −1\\). Put \\(x = −1\\) in \\(3x + 3y = 0\\) to get \\(y = 1\\)."
      },
      {
        "text": "\\(x = −1\\), \\(y = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\), \\(y = −1\\). It finds \\(x\\) correctly but gives \\(y\\) the wrong sign.",
        "misconceptionId": "G9-SIGN:d13-C"
      },
      {
        "text": "\\(x = 1\\), \\(y = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\), \\(y = −1\\). It adds the \\(x\\) terms but subtracts the right-hand sides: \\(8x = 8\\), so \\(x = 1\\). Then \\(y = −1\\) from the first equation.",
        "misconceptionId": "G9-WRONGOP:d13-D"
      }
    ],
    "backward": "Adding two equations term by term, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the same skill returns in solving simultaneous equations by adding, subtracting or substituting.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d13-A",
        "description": "Chose \\(x = 4\\), \\(y = −4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It mixes the two methods: it takes \\(5x\\) from \\(3x\\) to get \\(−2x\\) but puts the right-hand sides together, \\(0 + (−8)\\), and ignores \\(y\\): \\(−2x = −8\\), so \\(x = 4\\).",
        "remediation": "Then \\(y = −4\\) from the first equation."
      },
      {
        "misconceptionId": "G9-SIGN:d13-C",
        "description": "Chose \\(x = −1\\), \\(y = −1\\)",
        "rootCause": "Sign Error (Negative Numbers) — It finds \\(x\\) correctly but gives \\(y\\) the wrong sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-WRONGOP:d13-D",
        "description": "Chose \\(x = 1\\), \\(y = −1\\)",
        "rootCause": "Wrong Operation Substituted — It adds the \\(x\\) terms but subtracts the right-hand sides: \\(8x = 8\\), so \\(x = 1\\).",
        "remediation": "Then \\(y = −1\\) from the first equation."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve the equation \\(3x^{2} + 18x = 0\\).",
    "options": [
      {
        "text": "\\(x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\). It takes the factor \\(3x = 0\\) as the only solution: \\(x = 0\\).",
        "misconceptionId": "G9-INCOMPLETE:d14-A"
      },
      {
        "text": "\\(x = 0\\) or \\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\) or \\(x = 6\\). It factorises as \\(3x(x + 6) = 0\\) but does not change the sign: \\(x = 6\\).",
        "misconceptionId": "G9-FACTORISE:d14-B"
      },
      {
        "text": "\\(x = −6\\) or \\(x = 0\\)",
        "correct": true,
        "feedback": "Correct. \\(3x^{2} + 18x = 0\\). Factorise: \\(3x(x + 6) = 0\\), so \\(x = 0\\) or \\(x = −6\\)."
      },
      {
        "text": "\\(x = −18\\)",
        "correct": false,
        "feedback": "Chose \\(x = −18\\). It divides by \\(x\\), which loses the root \\(x = 0\\), and then does not divide by \\(3\\): \\(x = −18\\).",
        "misconceptionId": "G9-QUADRATIC:d14-D"
      }
    ],
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "Later in this chapter you use the same skill again for solving a quadratic that has \\(x\\) as a common factor.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d14-A",
        "description": "Chose \\(x = 0\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes the factor \\(3x = 0\\) as the only solution: \\(x = 0\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-FACTORISE:d14-B",
        "description": "Chose \\(x = 0\\) or \\(x = 6\\)",
        "rootCause": "Factorisation Not Finished — It factorises as \\(3x(x + 6) = 0\\) but does not change the sign: \\(x = 6\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d14-D",
        "description": "Chose \\(x = −18\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It divides by \\(x\\), which loses the root \\(x = 0\\), and then does not divide by \\(3\\): \\(x = −18\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Find the values of \\(p\\) for which \\(−2p ≥ −12\\).",
    "options": [
      {
        "text": "\\(p &lt; 6\\)",
        "correct": false,
        "feedback": "Chose \\(p &lt; 6\\). It gets the right boundary \\(6\\) but treats \\(≥\\) as \\(&gt;\\), so the boundary value is left out.",
        "misconceptionId": "G9-INEQUALITY:d15-A"
      },
      {
        "text": "\\(p ≤ 6\\)",
        "correct": true,
        "feedback": "Correct. \\(−2p ≥ −12\\). Divide both sides by \\(−2\\): \\(p ≤ 6\\). The sign is reversed because both sides are divided by a negative number."
      },
      {
        "text": "\\(p ≤ −6\\)",
        "correct": false,
        "feedback": "Chose \\(p ≤ −6\\). It uses \\(2\\) instead of \\(−2\\) for the boundary, \\(−12 ÷ 2 = −6\\), although it does reverse the sign.",
        "misconceptionId": "G9-REVERSE:d15-C"
      },
      {
        "text": "\\(p ≥ 6\\)",
        "correct": false,
        "feedback": "Chose \\(p ≥ 6\\). It divides by \\(−2\\) but leaves the sign as \\(≥\\); dividing by a negative number reverses it.",
        "misconceptionId": "G9-REVERSE:d15-D"
      }
    ],
    "backward": "Multiplying and dividing by a negative number, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for solving an inequality with a negative coefficient of \\(x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d15-A",
        "description": "Chose \\(p &lt; 6\\)",
        "rootCause": "Inequality Direction Reversed — It gets the right boundary \\(6\\) but treats \\(≥\\) as \\(&gt;\\), so the boundary value is left out.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-REVERSE:d15-C",
        "description": "Chose \\(p ≤ −6\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It uses \\(2\\) instead of \\(−2\\) for the boundary, \\(−12 ÷ 2 = −6\\), although it does reverse the sign.",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      },
      {
        "misconceptionId": "G9-REVERSE:d15-D",
        "description": "Chose \\(p ≥ 6\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It divides by \\(−2\\) but leaves the sign as \\(≥\\); dividing by a negative number reverses it.",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Find the value of \\(x\\): \\(4x − 4 = −12\\).",
    "options": [
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). It puts only the \\(−12\\) over \\(4\\), not the \\(−4\\): \\(x − 4 = −3\\), so \\(x = 1\\).",
        "misconceptionId": "G9-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(x = −3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\). It ignores the \\(−4\\) and goes straight to \\(4x = −12\\), so \\(x = −3\\).",
        "misconceptionId": "G9-INCOMPLETE:d16-B"
      },
      {
        "text": "\\(x = −2\\)",
        "correct": true,
        "feedback": "Correct. \\(4x − 4 = −12\\). Add \\(4\\) on both sides: \\(4x = −8\\). Divide both sides by \\(4\\): \\(x = −2\\)."
      },
      {
        "text": "\\(x = −4\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\). It moves \\(−4\\) across the equals sign without changing its sign: \\(4x = −12 − 4 = −16\\), so \\(x = −4\\).",
        "misconceptionId": "G9-SIGN:d16-D"
      }
    ],
    "backward": "Solving a two-step equation, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you use the same skill again for solving a two-step equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d16-A",
        "description": "Chose \\(x = 1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It puts only the \\(−12\\) over \\(4\\), not the \\(−4\\): \\(x − 4 = −3\\), so \\(x = 1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d16-B",
        "description": "Chose \\(x = −3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It ignores the \\(−4\\) and goes straight to \\(4x = −12\\), so \\(x = −3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:d16-D",
        "description": "Chose \\(x = −4\\)",
        "rootCause": "Sign Error (Negative Numbers) — It moves \\(−4\\) across the equals sign without changing its sign: \\(4x = −12 − 4 = −16\\), so \\(x = −4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Solve \\(x^{2} − 2x − 48 = 0\\) by completing the square.",
    "options": [
      {
        "text": "\\(x = −6\\) or \\(x = 8\\)",
        "correct": true,
        "feedback": "Correct. \\((x − 1)^{2} = 49\\), so \\(x − 1\\) = ±\\(7\\), giving \\(x = −6\\) or \\(x = 8\\)."
      },
      {
        "text": "\\(x = −6\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6\\). It forgets the positive square root: \\(x = 1 − 7\\) only.",
        "misconceptionId": "G9-INCOMPLETE:d17-B"
      },
      {
        "text": "\\(x = −5\\) or \\(x = 9\\)",
        "correct": false,
        "feedback": "Chose \\(x = −5\\) or \\(x = 9\\). It uses \\(b = −2\\) instead of half of it on the left: \\(x = 2 \\pm 7\\).",
        "misconceptionId": "G9-QUADRATIC:d17-C"
      },
      {
        "text": "\\(x = −48\\) or \\(x = 50\\)",
        "correct": false,
        "feedback": "Chose \\(x = −48\\) or \\(x = 50\\). It forgets to take the square root of \\(49\\): \\(x = 1 \\pm 49\\).",
        "misconceptionId": "G9-SURD:d17-D"
      }
    ],
    "backward": "Squares and square roots, from earlier years.",
    "forward": "In a later chapter completing the square gives the turning point of a quadratic graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d17-B",
        "description": "Chose \\(x = −6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets the positive square root: \\(x = 1 − 7\\) only.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d17-C",
        "description": "Chose \\(x = −5\\) or \\(x = 9\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It uses \\(b = −2\\) instead of half of it on the left: \\(x = 2 \\pm 7\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-SURD:d17-D",
        "description": "Chose \\(x = −48\\) or \\(x = 50\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It forgets to take the square root of \\(49\\): \\(x = 1 \\pm 49\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Solve the equation \\(\\frac{28}{n} = 4\\).",
    "options": [
      {
        "text": "\\(n = 7\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{28}{n} = 4\\). Multiply both sides by \\(n\\): \\(28 = 4n\\). Divide both sides by \\(4\\): \\(n = 7\\)."
      },
      {
        "text": "\\(n = 112\\)",
        "correct": false,
        "feedback": "Chose \\(n = 112\\). It multiplies \\(28\\) by \\(4\\) instead of dividing: \\(n = 112\\).",
        "misconceptionId": "G9-OPSWAP:d18-B"
      },
      {
        "text": "\\(n = 24\\)",
        "correct": false,
        "feedback": "Chose \\(n = 24\\). It takes \\(4\\) from \\(28\\): \\(n = 24\\).",
        "misconceptionId": "G9-WRONGOP:d18-C"
      },
      {
        "text": "\\(n = −7\\)",
        "correct": false,
        "feedback": "Chose \\(n = −7\\). It works out \\(28 ÷ 4 = 7\\) and then loses the sign: \\(n = −7\\).",
        "misconceptionId": "G9-SIGN:d18-D"
      }
    ],
    "backward": "Writing a proportion as an equation, from Chapter 5 (Ch5).",
    "forward": "Later in this chapter the same skill returns in solving an equation with \\(x\\) in the denominator.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d18-B",
        "description": "Chose \\(n = 112\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(28\\) by \\(4\\) instead of dividing: \\(n = 112\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d18-C",
        "description": "Chose \\(n = 24\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(4\\) from \\(28\\): \\(n = 24\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:d18-D",
        "description": "Chose \\(n = −7\\)",
        "rootCause": "Sign Error (Negative Numbers) — It works out \\(28 ÷ 4 = 7\\) and then loses the sign: \\(n = −7\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "I think of a number, multiply it by \\(2\\), then subtract \\(14\\). The answer is \\(8\\). What number did I think of?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It forgets the subtract \\(14\\) step: \\(x = 4\\).",
        "misconceptionId": "G9-INCOMPLETE:d19-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). It undoes the steps in the wrong order, dividing \\(8\\) by \\(2\\) first and then adding \\(14\\): \\(x = 18\\).",
        "misconceptionId": "G9-REARRANGE:d19-B"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. Working backwards: take the answer \\(8\\), add \\(14\\) to get \\(22\\), then divide by \\(2\\) to get \\(11\\). As an equation, \\(2x − 14 = 8\\)."
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). It times by \\(2\\) again instead of dividing: \\(x = 44\\).",
        "misconceptionId": "G9-OPSWAP:d19-D"
      }
    ],
    "backward": "Writing a word problem as an equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the term number of a linear sequence is found by setting the nth term equal to a value and solving.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d19-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets the subtract \\(14\\) step: \\(x = 4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-REARRANGE:d19-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the steps in the wrong order, dividing \\(8\\) by \\(2\\) first and then adding \\(14\\): \\(x = 18\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-OPSWAP:d19-D",
        "description": "Chose \\(44\\)",
        "rootCause": "Wrong Operation Substituted — It times by \\(2\\) again instead of dividing: \\(x = 44\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Find all the solutions of \\(p^{2} − 16 = 0\\).",
    "options": [
      {
        "text": "\\(p = 4\\)",
        "correct": false,
        "feedback": "Chose \\(p = 4\\). It takes only the positive square root: \\(p = 4\\).",
        "misconceptionId": "G9-INCOMPLETE:d20-A"
      },
      {
        "text": "\\(p = −4\\) or \\(p = 4\\)",
        "correct": true,
        "feedback": "Correct. \\(p^{2} − 16 = 0\\). \\(p^{2} = 16\\), so \\(p = 4\\) or \\(p = −4\\). (Also \\(p^{2} − 16 = (p − 4)(p + 4)\\).)"
      },
      {
        "text": "\\(p = −4\\)",
        "correct": false,
        "feedback": "Chose \\(p = −4\\). It takes only the negative square root: \\(p = −4\\).",
        "misconceptionId": "G9-SIGN:d20-C"
      },
      {
        "text": "\\(p = −16\\) or \\(p = 16\\)",
        "correct": false,
        "feedback": "Chose \\(p = −16\\) or \\(p = 16\\). It forgets to take the square root: \\(p\\) = ±\\(16\\).",
        "misconceptionId": "G9-SURD:d20-D"
      }
    ],
    "backward": "Squares and square roots, from earlier years.",
    "forward": "In a later chapter a circle and a line are drawn together to see how many times they meet.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d20-A",
        "description": "Chose \\(p = 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes only the positive square root: \\(p = 4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:d20-C",
        "description": "Chose \\(p = −4\\)",
        "rootCause": "Sign Error (Negative Numbers) — It takes only the negative square root: \\(p = −4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SURD:d20-D",
        "description": "Chose \\(p = −16\\) or \\(p = 16\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It forgets to take the square root: \\(p\\) = ±\\(16\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Which pair of values satisfies \\(3x + 4y = 16\\)?",
    "options": [
      {
        "text": "\\(x = −4\\), \\(y = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\), \\(y = 1\\). It uses the wrong sign for \\(x\\): \\(3 × −4 + 4 × 1 = −8\\), not \\(16\\).",
        "misconceptionId": "G9-SIGN:d21-A"
      },
      {
        "text": "\\(x = 4\\), \\(y = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\), \\(y = −1\\). It uses the wrong sign for \\(y\\): \\(3 × 4 + 4 × −1 = 8\\), not \\(16\\).",
        "misconceptionId": "G9-SIGN:d21-B"
      },
      {
        "text": "\\(x = 4\\), \\(y = 1\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = 4\\), \\(y = 1\\): \\(3 × 4 + 4 × 1 = 12 + 4 = 16\\). The other pairs give different totals."
      },
      {
        "text": "\\(x = 1\\), \\(y = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\), \\(y = 4\\). It swaps the two values: \\(3 × 1 + 4 × 4 = 19\\), not \\(16\\).",
        "misconceptionId": "G9-SWAP:d21-D"
      }
    ],
    "backward": "Checking a solution by substituting it back, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the point where a straight line crosses an axis is found by putting \\(y = 0\\) or \\(x = 0\\) in its equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d21-A",
        "description": "Chose \\(x = −4\\), \\(y = 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — It uses the wrong sign for \\(x\\): \\(3 × −4 + 4 × 1 = −8\\), not \\(16\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d21-B",
        "description": "Chose \\(x = 4\\), \\(y = −1\\)",
        "rootCause": "Sign Error (Negative Numbers) — It uses the wrong sign for \\(y\\): \\(3 × 4 + 4 × −1 = 8\\), not \\(16\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SWAP:d21-D",
        "description": "Chose \\(x = 1\\), \\(y = 4\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the two values: \\(3 × 1 + 4 × 4 = 19\\), not \\(16\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Work out \\(x\\) when \\(\\frac{x}{3} + \\frac{x}{6} = 9\\).",
    "options": [
      {
        "text": "\\(x = 54\\)",
        "correct": false,
        "feedback": "Chose \\(x = 54\\). It times by \\(6\\) but then forgets the sum of the \\(x\\) terms: \\(x = 54\\).",
        "misconceptionId": "G9-INCOMPLETE:d22-A"
      },
      {
        "text": "\\(x = 18\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{x}{3} + \\frac{x}{6} = 9\\). Multiply every term by \\(6\\): \\(2x + x = 54\\). So \\(3x = 54\\) and \\(x = 18\\)."
      },
      {
        "text": "\\(x = 162\\)",
        "correct": false,
        "feedback": "Chose \\(x = 162\\). It finds a common denominator of \\(18\\) but forgets to add the \\(x\\) terms: \\(x = 162\\).",
        "misconceptionId": "G9-FRACTION:d22-C"
      },
      {
        "text": "\\(x = 81\\)",
        "correct": false,
        "feedback": "Chose \\(x = 81\\). It writes \\(\\frac{x}{3} + \\frac{x}{6}\\) as \\(\\frac{x}{9}\\): \\(x = 81\\).",
        "misconceptionId": "G9-OTHER:d22-D"
      }
    ],
    "backward": "Collecting like terms, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the same skill again for clearing two fractions that share an unknown.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d22-A",
        "description": "Chose \\(x = 54\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It times by \\(6\\) but then forgets the sum of the \\(x\\) terms: \\(x = 54\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-FRACTION:d22-C",
        "description": "Chose \\(x = 162\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It finds a common denominator of \\(18\\) but forgets to add the \\(x\\) terms: \\(x = 162\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-OTHER:d22-D",
        "description": "Chose \\(x = 81\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It writes \\(\\frac{x}{3} + \\frac{x}{6}\\) as \\(\\frac{x}{9}\\): \\(x = 81\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Solve the inequality −\\(\\frac{x}{6} ≤ −6\\).",
    "options": [
      {
        "text": "\\(x ≥ 0\\)",
        "correct": false,
        "feedback": "Chose \\(x ≥ 0\\). It adds \\(6\\) to \\(−6\\) instead of multiplying: \\(x ≥ 0\\).",
        "misconceptionId": "G9-OPSWAP:d23-A"
      },
      {
        "text": "\\(x ≥ 1\\)",
        "correct": false,
        "feedback": "Chose \\(x ≥ 1\\). It divides \\(−6\\) by \\(−6\\) instead of multiplying, and reverses the sign: \\(x ≥ 1\\).",
        "misconceptionId": "G9-OPSWAP:d23-B"
      },
      {
        "text": "\\(x ≥ −36\\)",
        "correct": false,
        "feedback": "Chose \\(x ≥ −36\\). It multiplies by \\(6\\) and not by \\(−6\\), so the boundary has the wrong sign.",
        "misconceptionId": "G9-SIGN:d23-C"
      },
      {
        "text": "\\(x ≥ 36\\)",
        "correct": true,
        "feedback": "Correct. −\\(\\frac{x}{6} ≤ −6\\). Multiply both sides by \\(−6\\) and reverse the sign: \\(x ≥ 36\\)."
      }
    ],
    "backward": "Adding, subtracting and multiplying negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for solving an inequality with a negative coefficient of \\(x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d23-A",
        "description": "Chose \\(x ≥ 0\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(6\\) to \\(−6\\) instead of multiplying: \\(x ≥ 0\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OPSWAP:d23-B",
        "description": "Chose \\(x ≥ 1\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(−6\\) by \\(−6\\) instead of multiplying, and reverses the sign: \\(x ≥ 1\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:d23-C",
        "description": "Chose \\(x ≥ −36\\)",
        "rootCause": "Sign Error (Negative Numbers) — It multiplies by \\(6\\) and not by \\(−6\\), so the boundary has the wrong sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Solve \\(x^{2} − 5x + 4 = 0\\) using the quadratic formula.",
    "options": [
      {
        "text": "\\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). It uses only the + sign in front of the root.",
        "misconceptionId": "G9-SURD:d24-A"
      },
      {
        "text": "\\(x = 2\\) or \\(x = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\) or \\(x = 8\\). It divides by \\(1\\) instead of \\(2\\): \\(x = \\frac{(5 \\pm \\sqrt{9})}{1}\\).",
        "misconceptionId": "G9-QUADRATIC:d24-B"
      },
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). It uses only the − sign in front of the root.",
        "misconceptionId": "G9-SURD:d24-C"
      },
      {
        "text": "\\(x = 1\\) or \\(x = 4\\)",
        "correct": true,
        "feedback": "Correct. \\(a = 1\\), \\(b = −5\\), \\(c = 4\\): \\(x = \\frac{(5 \\pm \\sqrt{25 − 16})}{2} = \\frac{(5 \\pm \\sqrt{9})}{2}\\), so \\(x = 4\\) or \\(x = 1\\)."
      }
    ],
    "backward": "Squares and square roots, from earlier years.",
    "forward": "Later in this chapter the same skill returns in solving a quadratic with the formula.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d24-A",
        "description": "Chose \\(x = 4\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It uses only the + sign in front of the root.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d24-B",
        "description": "Chose \\(x = 2\\) or \\(x = 8\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It divides by \\(1\\) instead of \\(2\\): \\(x = \\frac{(5 \\pm \\sqrt{9})}{1}\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-SURD:d24-C",
        "description": "Chose \\(x = 1\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It uses only the − sign in front of the root.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Find all the solutions of \\(n^{2} + 15n + 54 = 0\\).",
    "options": [
      {
        "text": "\\(n = −4\\) or \\(n = −11\\)",
        "correct": false,
        "feedback": "Chose \\(n = −4\\) or \\(n = −11\\). It picks the pair \\(4\\) and \\(11\\), which add to \\(15\\) but multiply to \\(44\\), not \\(54\\).",
        "misconceptionId": "G9-FACTORPAIR:r1-A"
      },
      {
        "text": "\\(n = 6\\) or \\(n = 9\\)",
        "correct": false,
        "feedback": "Chose \\(n = 6\\) or \\(n = 9\\). It reads the numbers in the brackets as the solutions without changing their signs: \\((n + 6)(n + 9) = 0\\) gives \\(n = 6\\) or \\(n = 9\\).",
        "misconceptionId": "G9-SIGN:r1-B"
      },
      {
        "text": "\\(n = −9\\) or \\(n = −6\\)",
        "correct": true,
        "feedback": "Correct. \\(n^{2} + 15n + 54 = 0\\). Factorise: \\((n + 6)(n + 9) = 0\\), because \\(6\\) and \\(9\\) multiply to \\(54\\) and add to \\(15\\). So \\(n = −6\\) or \\(n = −9\\)."
      },
      {
        "text": "\\(n = −6\\) or \\(n = 9\\)",
        "correct": false,
        "feedback": "Chose \\(n = −6\\) or \\(n = 9\\). It changes the sign of the number in only one bracket: \\(n = −6\\) or \\(n = 9\\).",
        "misconceptionId": "G9-PARTIAL:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a quadratic that factorises with \\(1\\) in front of \\(x^{2}\\).",
    "forward": "In a later chapter the factorised form of a quadratic shows where its graph crosses the \\(x\\)-axis.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORPAIR:r1-A",
        "description": "Chose \\(n = −4\\) or \\(n = −11\\)",
        "rootCause": "Factor Pair Sum/Product Mixed Up — It picks the pair \\(4\\) and \\(11\\), which add to \\(15\\) but multiply to \\(44\\), not \\(54\\).",
        "remediation": "For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding."
      },
      {
        "misconceptionId": "G9-SIGN:r1-B",
        "description": "Chose \\(n = 6\\) or \\(n = 9\\)",
        "rootCause": "Sign Error (Negative Numbers) — It reads the numbers in the brackets as the solutions without changing their signs: \\((n + 6)(n + 9) = 0\\) gives \\(n = 6\\) or \\(n = 9\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-PARTIAL:r1-D",
        "description": "Chose \\(n = −6\\) or \\(n = 9\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It changes the sign of the number in only one bracket: \\(n = −6\\) or \\(n = 9\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Find the value of \\(n\\): \\(\\frac{21}{n} = 7\\).",
    "options": [
      {
        "text": "\\(n = 14\\)",
        "correct": false,
        "feedback": "Chose \\(n = 14\\). It takes \\(7\\) from \\(21\\): \\(n = 14\\).",
        "misconceptionId": "G9-WRONGOP:r2-A"
      },
      {
        "text": "\\(n = 3\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{21}{n} = 7\\). Multiply both sides by \\(n\\): \\(21 = 7n\\). Divide both sides by \\(7\\): \\(n = 3\\)."
      },
      {
        "text": "\\(n = −3\\)",
        "correct": false,
        "feedback": "Chose \\(n = −3\\). It works out \\(21 ÷ 7 = 3\\) and then loses the sign: \\(n = −3\\).",
        "misconceptionId": "G9-SIGN:r2-C"
      },
      {
        "text": "\\(n = 147\\)",
        "correct": false,
        "feedback": "Chose \\(n = 147\\). It multiplies \\(21\\) by \\(7\\) instead of dividing: \\(n = 147\\).",
        "misconceptionId": "G9-OPSWAP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving an equation with \\(x\\) in the denominator.",
    "forward": "In a later chapter the inverse of a function is found by solving \\(y\\) = ax + b for \\(x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r2-A",
        "description": "Chose \\(n = 14\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(7\\) from \\(21\\): \\(n = 14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:r2-C",
        "description": "Chose \\(n = −3\\)",
        "rootCause": "Sign Error (Negative Numbers) — It works out \\(21 ÷ 7 = 3\\) and then loses the sign: \\(n = −3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OPSWAP:r2-D",
        "description": "Chose \\(n = 147\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(21\\) by \\(7\\) instead of dividing: \\(n = 147\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Use the two equations \\(3x + 3y = 9\\) and \\(5x − 3y = 47\\) to find the values of \\(x\\) and \\(y\\).",
    "options": [
      {
        "text": "\\(x = −4\\), \\(y = 7\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\), \\(y = 7\\). It finds the right values but writes them the wrong way round: \\(x\\) and \\(y\\) are swapped.",
        "misconceptionId": "G9-ROUND:r3-A"
      },
      {
        "text": "\\(x = 7\\), \\(y = −4\\)",
        "correct": true,
        "feedback": "Correct. The \\(y\\) terms are \\(3y\\) and \\(−3y\\), so add the equations: \\(8x = 56\\), \\(x = 7\\). Put \\(x = 7\\) in \\(3x + 3y = 9\\) to get \\(y = −4\\)."
      },
      {
        "text": "\\(x = −28\\), \\(y = 31\\)",
        "correct": false,
        "feedback": "Chose \\(x = −28\\), \\(y = 31\\). It subtracts the \\(x\\) terms but adds the right-hand sides: \\(−2x = 56\\), so \\(x = −28\\). Then \\(y = 31\\) from the first equation.",
        "misconceptionId": "G9-WRONGOP:r3-C"
      },
      {
        "text": "\\(x = 7\\), \\(y = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 7\\), \\(y = 4\\). It finds \\(x\\) correctly but gives \\(y\\) the wrong sign.",
        "misconceptionId": "G9-SIGN:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving simultaneous equations by adding, subtracting or substituting.",
    "forward": "In a later chapter the point where two straight lines cross is found by solving their equations together.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r3-A",
        "description": "Chose \\(x = −4\\), \\(y = 7\\)",
        "rootCause": "Rounding or Significant Figures Error — It finds the right values but writes them the wrong way round: \\(x\\) and \\(y\\) are swapped.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-WRONGOP:r3-C",
        "description": "Chose \\(x = −28\\), \\(y = 31\\)",
        "rootCause": "Wrong Operation Substituted — It subtracts the \\(x\\) terms but adds the right-hand sides: \\(−2x = 56\\), so \\(x = −28\\).",
        "remediation": "Then \\(y = 31\\) from the first equation."
      },
      {
        "misconceptionId": "G9-SIGN:r3-D",
        "description": "Chose \\(x = 7\\), \\(y = 4\\)",
        "rootCause": "Sign Error (Negative Numbers) — It finds \\(x\\) correctly but gives \\(y\\) the wrong sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "The inequality \\(−9 ≥ x\\) is shown on a number line. Pick the description of the circle and the arrow that matches it.",
    "options": [
      {
        "text": "a closed circle at \\(−9\\) with the arrow pointing left",
        "correct": true,
        "feedback": "Correct. \\(−9 ≥ x\\) means \\(x ≤ −9\\): a closed circle at \\(−9\\) because \\(x\\) can equal \\(−9\\), and the arrow points left to the values of \\(x\\) that work."
      },
      {
        "text": "an open circle at \\(−9\\) with the arrow pointing right",
        "correct": false,
        "feedback": "Chose an open circle at \\(−9\\) with the arrow pointing right. It gets both the circle and the arrow direction wrong.",
        "misconceptionId": "G9-OTHER:r4-B"
      },
      {
        "text": "a closed circle at \\(−9\\) with the arrow pointing right",
        "correct": false,
        "feedback": "Chose a closed circle at \\(−9\\) with the arrow pointing right. It points the arrow the other way.",
        "misconceptionId": "G9-OTHER:r4-C"
      },
      {
        "text": "an open circle at \\(−9\\) with the arrow pointing left",
        "correct": false,
        "feedback": "Chose an open circle at \\(−9\\) with the arrow pointing left. It uses the wrong kind of circle: an open circle is for \\(&lt;\\) and \\(&gt;\\), a closed circle for \\(≤\\) and \\(≥\\).",
        "misconceptionId": "G9-INEQUALITY:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching an inequality with its number line.",
    "forward": "In a later chapter an inequality is used to describe the values of \\(x\\) for which a graph is above or below a given line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r4-B",
        "description": "Chose an open circle at \\(−9\\) with the arrow pointing right",
        "rootCause": "Not Yet Grouped (Grade 9) — It gets both the circle and the arrow direction wrong.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r4-C",
        "description": "Chose a closed circle at \\(−9\\) with the arrow pointing right",
        "rootCause": "Not Yet Grouped (Grade 9) — It points the arrow the other way.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r4-D",
        "description": "Chose an open circle at \\(−9\\) with the arrow pointing left",
        "rootCause": "Inequality Direction Reversed — It uses the wrong kind of circle: an open circle is for \\(&lt;\\) and \\(&gt;\\), a closed circle for \\(≤\\) and \\(≥\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Solve \\(x^{2} + 3x − 18 = 0\\) using the quadratic formula.",
    "options": [
      {
        "text": "\\(x = −12\\) or \\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = −12\\) or \\(x = 6\\). It divides by \\(1\\) instead of \\(2\\): \\(x = \\frac{(−3 \\pm \\sqrt{81})}{1}\\).",
        "misconceptionId": "G9-QUADRATIC:r5-A"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). It uses only the + sign in front of the root.",
        "misconceptionId": "G9-SURD:r5-B"
      },
      {
        "text": "\\(x = −3\\) or \\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\) or \\(x = 6\\). It uses \\(b = 3\\) instead of −b at the start: \\(x = \\frac{(3 \\pm \\sqrt{81})}{2}\\).",
        "misconceptionId": "G9-QUADRATIC:r5-C"
      },
      {
        "text": "\\(x = −6\\) or \\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. \\(a = 1\\), \\(b = 3\\), \\(c = −18\\): \\(x = \\frac{(−3 \\pm \\sqrt{9 + 72})}{2} = \\frac{(−3 \\pm \\sqrt{81})}{2}\\), so \\(x = 3\\) or \\(x = −6\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a quadratic with the formula.",
    "forward": "In a later chapter the points where a line meets a curve are found by solving a linear and a quadratic equation together.",
    "misconceptions": [
      {
        "misconceptionId": "G9-QUADRATIC:r5-A",
        "description": "Chose \\(x = −12\\) or \\(x = 6\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It divides by \\(1\\) instead of \\(2\\): \\(x = \\frac{(−3 \\pm \\sqrt{81})}{1}\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-SURD:r5-B",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It uses only the + sign in front of the root.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-QUADRATIC:r5-C",
        "description": "Chose \\(x = −3\\) or \\(x = 6\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It uses \\(b = 3\\) instead of −b at the start: \\(x = \\frac{(3 \\pm \\sqrt{81})}{2}\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Find the value of \\(x\\): \\(\\frac{x}{6} = −4\\).",
    "options": [
      {
        "text": "\\(x = −10\\)",
        "correct": false,
        "feedback": "Chose \\(x = −10\\). It takes \\(6\\) from \\(−4\\) instead of multiplying by \\(6\\): \\(x = −10\\).",
        "misconceptionId": "G9-OPSWAP:r6-A"
      },
      {
        "text": "\\(x = −24\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{x}{6} = −4\\). Multiply both sides by \\(6\\): \\(x = −4 × 6 = −24\\)."
      },
      {
        "text": "\\(x = −4\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\). It copies the right-hand side and ignores the division by \\(6\\): \\(x = −4\\).",
        "misconceptionId": "G9-INCOMPLETE:r6-C"
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). It moves the \\(6\\) across as if it were added: \\(x = −4 + 6 = 2\\).",
        "misconceptionId": "G9-REARRANGE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a one-step equation.",
    "forward": "In a later chapter the inverse of a function is found by solving \\(y\\) = ax + b for \\(x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r6-A",
        "description": "Chose \\(x = −10\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(6\\) from \\(−4\\) instead of multiplying by \\(6\\): \\(x = −10\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r6-C",
        "description": "Chose \\(x = −4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It copies the right-hand side and ignores the division by \\(6\\): \\(x = −4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-REARRANGE:r6-D",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the \\(6\\) across as if it were added: \\(x = −4 + 6 = 2\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve the equation \\(5x^{2} − 5x = 0\\).",
    "options": [
      {
        "text": "\\(x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\). It takes the factor \\(5x = 0\\) as the only solution: \\(x = 0\\).",
        "misconceptionId": "G9-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(x = 0\\) or \\(x = 1\\)",
        "correct": true,
        "feedback": "Correct. \\(5x^{2} − 5x = 0\\). Factorise: \\(5x(x − 1) = 0\\), so \\(x = 0\\) or \\(x = 1\\)."
      },
      {
        "text": "\\(x = −1\\) or \\(x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\) or \\(x = 0\\). It factorises as \\(5x(x − 1) = 0\\) but does not change the sign: \\(x = −1\\).",
        "misconceptionId": "G9-FACTORISE:r7-C"
      },
      {
        "text": "\\(x = \\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{1}{5}\\). It divides by \\(x\\), which loses the root \\(x = 0\\), and then divides the other root \\(1\\) by \\(5\\): \\(x = \\frac{1}{5}\\).",
        "misconceptionId": "G9-QUADRATIC:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a quadratic that has \\(x\\) as a common factor.",
    "forward": "In a later chapter the \\(x\\)-values where a curve crosses the \\(x\\)-axis are found by solving a quadratic equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r7-A",
        "description": "Chose \\(x = 0\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes the factor \\(5x = 0\\) as the only solution: \\(x = 0\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-FACTORISE:r7-C",
        "description": "Chose \\(x = −1\\) or \\(x = 0\\)",
        "rootCause": "Factorisation Not Finished — It factorises as \\(5x(x − 1) = 0\\) but does not change the sign: \\(x = −1\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G9-QUADRATIC:r7-D",
        "description": "Chose \\(x = \\frac{1}{5}\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It divides by \\(x\\), which loses the root \\(x = 0\\), and then divides the other root \\(1\\) by \\(5\\): \\(x = \\frac{1}{5}\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Which pair of values is a solution of both \\(x^{2} + y^{2} = 20\\) and \\(y = −2x\\)?",
    "options": [
      {
        "text": "\\(x = −4\\), \\(y = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\), \\(y = 2\\). It is on the circle \\((16 + 4 = 20)\\) but not on the line: \\(y = −2x\\) gives \\(y = 8\\) when \\(x = −4\\).",
        "misconceptionId": "G9-SIMULT:r8-A"
      },
      {
        "text": "\\(x = −2\\), \\(y = −4\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\), \\(y = −4\\). It is on the circle \\((4 + 16 = 20)\\) but not on the line: \\(y = −2x\\) gives \\(y = 4\\) when \\(x = −2\\).",
        "misconceptionId": "G9-SIMULT:r8-B"
      },
      {
        "text": "\\(x = −2\\), \\(y = 4\\)",
        "correct": true,
        "feedback": "Correct. Check each pair in both equations. Only \\(x = −2\\), \\(y = 4\\) gives \\(20\\) in \\(x^{2} + y^{2} = 20\\) and fits \\(y = −2x\\)."
      },
      {
        "text": "\\(x = 4\\), \\(y = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\), \\(y = 2\\). It is on the circle \\((16 + 4 = 20)\\) but not on the line: \\(y = −2x\\) gives \\(y = −8\\) when \\(x = 4\\).",
        "misconceptionId": "G9-SIMULT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing which pair fits a line and a circle.",
    "forward": "In a later chapter a pair of values is tested in the equation of a line to see whether the point lies on the line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r8-A",
        "description": "Chose \\(x = −4\\), \\(y = 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It is on the circle \\((16 + 4 = 20)\\) but not on the line: \\(y = −2x\\) gives \\(y = 8\\) when \\(x = −4\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r8-B",
        "description": "Chose \\(x = −2\\), \\(y = −4\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It is on the circle \\((4 + 16 = 20)\\) but not on the line: \\(y = −2x\\) gives \\(y = 4\\) when \\(x = −2\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r8-D",
        "description": "Chose \\(x = 4\\), \\(y = 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It is on the circle \\((16 + 4 = 20)\\) but not on the line: \\(y = −2x\\) gives \\(y = −8\\) when \\(x = 4\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Solve \\(\\frac{x}{4} + \\frac{x}{6} = 15\\).",
    "options": [
      {
        "text": "\\(x = 36\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{x}{4} + \\frac{x}{6} = 15\\). Multiply every term by \\(12\\): \\(3x + 2x = 180\\). So \\(5x = 180\\) and \\(x = 36\\)."
      },
      {
        "text": "\\(x = 75\\)",
        "correct": false,
        "feedback": "Chose \\(x = 75\\). It puts the denominators together as \\(10\\): \\(\\frac{2x}{10} = 15\\), so \\(x = 75\\).",
        "misconceptionId": "G9-FRACTION:r9-B"
      },
      {
        "text": "\\(x = 180\\)",
        "correct": false,
        "feedback": "Chose \\(x = 180\\). It times by \\(12\\) but then forgets the sum of the \\(x\\) terms: \\(x = 180\\).",
        "misconceptionId": "G9-INCOMPLETE:r9-C"
      },
      {
        "text": "\\(x = 150\\)",
        "correct": false,
        "feedback": "Chose \\(x = 150\\). It writes \\(\\frac{x}{4} + \\frac{x}{6}\\) as \\(\\frac{x}{10}\\): \\(x = 150\\).",
        "misconceptionId": "G9-OTHER:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for clearing two fractions that share an unknown.",
    "forward": "In a later chapter a function such as \\(f(x) = 3x − 5\\) is set equal to a number and solved for \\(x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r9-B",
        "description": "Chose \\(x = 75\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It puts the denominators together as \\(10\\): \\(\\frac{2x}{10} = 15\\), so \\(x = 75\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r9-C",
        "description": "Chose \\(x = 180\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It times by \\(12\\) but then forgets the sum of the \\(x\\) terms: \\(x = 180\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:r9-D",
        "description": "Chose \\(x = 150\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It writes \\(\\frac{x}{4} + \\frac{x}{6}\\) as \\(\\frac{x}{10}\\): \\(x = 150\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Find the values of \\(x\\) for which −\\(\\frac{x}{3} &lt; −3\\).",
    "options": [
      {
        "text": "\\(x &gt; −1\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; −1\\). It divides by \\(3\\) instead of multiplying: \\(x &gt; −1\\).",
        "misconceptionId": "G9-OPSWAP:r10-A"
      },
      {
        "text": "\\(x &lt; 9\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; 9\\). It multiplies by \\(−3\\) but leaves the sign as \\(&lt;\\); multiplying by a negative number reverses it.",
        "misconceptionId": "G9-REVERSE:r10-B"
      },
      {
        "text": "\\(x &gt; 0\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 0\\). It adds \\(3\\) to \\(−3\\) instead of multiplying: \\(x &gt; 0\\).",
        "misconceptionId": "G9-OPSWAP:r10-C"
      },
      {
        "text": "\\(x &gt; 9\\)",
        "correct": true,
        "feedback": "Correct. −\\(\\frac{x}{3} &lt; −3\\). Multiply both sides by \\(−3\\) and reverse the sign: \\(x &gt; 9\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving an inequality with a negative coefficient of \\(x\\).",
    "forward": "In a later chapter a region on a graph is described by an inequality and shaded on one side of a boundary line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r10-A",
        "description": "Chose \\(x &gt; −1\\)",
        "rootCause": "Wrong Operation Substituted — It divides by \\(3\\) instead of multiplying: \\(x &gt; −1\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-REVERSE:r10-B",
        "description": "Chose \\(x &lt; 9\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It multiplies by \\(−3\\) but leaves the sign as \\(&lt;\\); multiplying by a negative number reverses it.",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      },
      {
        "misconceptionId": "G9-OPSWAP:r10-C",
        "description": "Chose \\(x &gt; 0\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(3\\) to \\(−3\\) instead of multiplying: \\(x &gt; 0\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "In \\(5x + 2y = 47\\), \\(x = 7\\). What is the value of \\(y\\)?",
    "options": [
      {
        "text": "\\(y = −6\\)",
        "correct": false,
        "feedback": "Chose \\(y = −6\\). It finds \\(2y = 12\\) and then loses the sign when dividing: \\(y = −6\\).",
        "misconceptionId": "G9-SIGN:r11-A"
      },
      {
        "text": "\\(y = 12\\)",
        "correct": false,
        "feedback": "Chose \\(y = 12\\). It forgets to divide by \\(2\\): \\(y = 12\\).",
        "misconceptionId": "G9-INCOMPLETE:r11-B"
      },
      {
        "text": "\\(y = 6\\)",
        "correct": true,
        "feedback": "Correct. Put \\(x = 7\\) in: \\(5 × 7 + 2y = 47\\), so \\(2y = 12\\) and \\(y = 6\\)."
      },
      {
        "text": "\\(y = 41\\)",
        "correct": false,
        "feedback": "Chose \\(y = 41\\). It moves \\(35\\) across without changing its sign: \\(2y = 82\\), so \\(y = 41\\).",
        "misconceptionId": "G9-REARRANGE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding one value when the other is given.",
    "forward": "In a later chapter the point where a straight line crosses an axis is found by putting \\(y = 0\\) or \\(x = 0\\) in its equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r11-A",
        "description": "Chose \\(y = −6\\)",
        "rootCause": "Sign Error (Negative Numbers) — It finds \\(2y = 12\\) and then loses the sign when dividing: \\(y = −6\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r11-B",
        "description": "Chose \\(y = 12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets to divide by \\(2\\): \\(y = 12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-REARRANGE:r11-D",
        "description": "Chose \\(y = 41\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves \\(35\\) across without changing its sign: \\(2y = 82\\), so \\(y = 41\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Solve \\(6m − 12 = 24\\).",
    "options": [
      {
        "text": "\\(m = −6\\)",
        "correct": false,
        "feedback": "Chose \\(m = −6\\). It takes \\(24\\) from \\(−12\\) instead of \\(−12\\) from \\(24\\): \\(−36\\) over \\(6\\) gives \\(m = −6\\).",
        "misconceptionId": "G9-WRONGOP:r12-A"
      },
      {
        "text": "\\(m = 2\\)",
        "correct": false,
        "feedback": "Chose \\(m = 2\\). It moves \\(−12\\) across the equals sign without changing its sign: \\(6m = 24 − 12 = 12\\), so \\(m = 2\\).",
        "misconceptionId": "G9-SIGN:r12-B"
      },
      {
        "text": "\\(m = 6\\)",
        "correct": true,
        "feedback": "Correct. \\(6m − 12 = 24\\). Add \\(12\\) on both sides: \\(6m = 36\\). Divide both sides by \\(6\\): \\(m = 6\\)."
      },
      {
        "text": "\\(m = 4\\)",
        "correct": false,
        "feedback": "Chose \\(m = 4\\). It ignores the \\(−12\\) and goes straight to \\(6m = 24\\), so \\(m = 4\\).",
        "misconceptionId": "G9-INCOMPLETE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a two-step equation.",
    "forward": "In a later chapter the term number of a linear sequence is found by setting the nth term equal to a value and solving.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r12-A",
        "description": "Chose \\(m = −6\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(24\\) from \\(−12\\) instead of \\(−12\\) from \\(24\\): \\(−36\\) over \\(6\\) gives \\(m = −6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:r12-B",
        "description": "Chose \\(m = 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — It moves \\(−12\\) across the equals sign without changing its sign: \\(6m = 24 − 12 = 12\\), so \\(m = 2\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r12-D",
        "description": "Chose \\(m = 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It ignores the \\(−12\\) and goes straight to \\(6m = 24\\), so \\(m = 4\\).",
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
  title: "Equations and Inequalities — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Linear and fractional equations, simultaneous equations, quadratic equations, and inequalities — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It is a check on how secure your skills already are with: linear equations in one unknown, equations with fractions, pairs of values and simultaneous equations, quadratic equations solved by factorising, the quadratic formula and completing the square, and inequalities. No calculator is needed: the numbers are chosen so that the working fits on paper. For each question, ask yourself first what is being asked, and write the working before you choose. If a question feels awkward, that tells us exactly where to look next, so it is useful, not a failure.</p><p>Two pieces of notation you will see: in the quadratic formula, a, b and c are the numbers in ax² + bx + c = 0; and the sign ± means 'plus or minus', so 3 ± 2 stands for the two numbers 5 and 1.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
