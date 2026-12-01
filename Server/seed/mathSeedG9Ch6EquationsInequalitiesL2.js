// Equations and Inequalities — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-equations-inequalities-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch6EquationsInequalitiesL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-6-equations-inequalities";
const CHAPTER_NAME = "Equations and Inequalities";
const LEVEL = 2;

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
    "question": "The total bill for Lakshmi is ₹\\(106\\): \\(5\\) notebooks costing ₹\\(x\\) each and one pen costing ₹\\(6\\). Which equation, when solved, gives \\(x\\)?",
    "options": [
      {
        "text": "\\(5x + 6 = 106\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) notebooks cost \\(5x\\) rupees and the pen costs \\(6\\), so \\(5x + 6 = 106\\)."
      },
      {
        "text": "\\(6x + 5 = 106\\)",
        "correct": false,
        "feedback": "Chose \\(6x + 5 = 106\\). It swaps the \\(5\\) and the \\(6\\), so the pen costs \\(5\\) and each notebook costs \\(6\\) in the equation."
      },
      {
        "text": "\\(5x = 112\\)",
        "correct": false,
        "feedback": "Chose \\(5x = 112\\). It puts the pen on the bill instead of taking it away from the bill."
      },
      {
        "text": "\\(5x − 6 = 106\\)",
        "correct": false,
        "feedback": "Chose \\(5x − 6 = 106\\). It takes the pen away instead of adding it, so the equation does not match the bill."
      }
    ],
    "retryHint": "Write down what each part of the situation costs or adds, in terms of the unknown, then match the total to the equation.",
    "backward": "Writing a word problem as an equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter a fixed charge plus a rate per unit is written as a linear function and drawn as a line."
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Which equation has the solutions \\(x = −8\\) and \\(x = −1\\)?",
    "options": [
      {
        "text": "\\(x^{2} + 8x + 9 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 8x + 9 = 0\\). It swaps the sum and the product of the solutions: the \\(x\\)-term has \\(8\\) and the last number has \\(9\\)."
      },
      {
        "text": "\\(x^{2} + 9x + 8 = 0\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 8)(x + 1) = 0\\). Expanding: \\(x^{2} + 9x + 8 = 0\\)."
      },
      {
        "text": "\\(x^{2} − 9x − 8 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 9x − 8 = 0\\). It has the wrong sign on both the \\(x\\)-term and the last number: roots \\(−8\\) and \\(−1\\) have sum \\(−9\\) and product \\(8\\), so the equation needs +\\(9x\\) and +\\(8\\), not \\(−9x\\) and \\(−8\\)."
      },
      {
        "text": "\\(x^{2} + 9x − 8 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 9x − 8 = 0\\). It gets the last number wrong: \\(−8 × −1 = 8\\), not \\(−8\\)."
      }
    ],
    "retryHint": "Write each solution as a bracket that equals zero, then multiply the two brackets out.",
    "backward": "Adding, subtracting and multiplying negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter an equation such as \\(x^{2} = x + 6\\) is solved by finding where a curve and a line meet."
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Solve \\(\\frac{(x − 7)}{6} = −6\\).",
    "options": [
      {
        "text": "\\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\). It puts \\(−6\\) over \\(6\\) instead of times \\(6\\): \\(x − 7 = −1\\), so \\(x = 6\\)."
      },
      {
        "text": "\\(x = −43\\)",
        "correct": false,
        "feedback": "Chose \\(x = −43\\). It moves \\(−7\\) across without changing its sign: \\(x = −36 − 7 = −43\\)."
      },
      {
        "text": "\\(x = −29\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{(x − 7)}{6} = −6\\). Multiply both sides by \\(6\\): \\(x − 7 = −36\\). Then \\(x = −29\\)."
      },
      {
        "text": "\\(x = −36\\)",
        "correct": false,
        "feedback": "Chose \\(x = −36\\). It times \\(−6\\) by \\(6\\) but forgets the \\(−7\\): \\(x = −36\\)."
      }
    ],
    "retryHint": "Multiply both sides by the denominator to clear the fraction, then solve the equation that is left.",
    "backward": "Multiplying a fraction by a whole number, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter a function such as \\(f(x) = 3x − 5\\) is set equal to a number and solved for \\(x\\)."
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Simplify \\(x = \\frac{(−8 \\pm \\sqrt{12})}{2}\\).",
    "options": [
      {
        "text": "\\(x = −4 \\pm \\sqrt{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{12} = 2\\sqrt{3}\\), so \\(x = \\frac{(−8 \\pm 2\\sqrt{3})}{2} = −4 \\pm \\sqrt{3}\\)."
      },
      {
        "text": "\\(x = −4 \\pm 2\\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4 \\pm 2\\sqrt{3}\\). It divides only the first term by \\(2\\): \\(x = −4 \\pm 2\\sqrt{3}\\)."
      },
      {
        "text": "\\(x = 4 \\pm \\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4 \\pm \\sqrt{3}\\). It drops the sign of \\(−8\\) when dividing: \\(x = 4 \\pm \\sqrt{3}\\)."
      },
      {
        "text": "\\(x = −8 \\pm 2\\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −8 \\pm 2\\sqrt{3}\\). It simplifies \\(\\sqrt{12}\\) but forgets to divide by \\(2\\)."
      }
    ],
    "retryHint": "Simplify the square root by taking out its largest square factor, then divide every term on top by the same number if you can.",
    "backward": "Simplifying a square root such as \\(\\sqrt{20}\\), from Chapter 1 (Ch1).",
    "forward": "In a later chapter completing the square gives the turning point of a quadratic graph."
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "\\(5x + ky = 32\\) is true for the pair \\(x = 5\\), \\(y = 1\\). What is the value of \\(k\\)?",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). It puts in \\(x\\) without multiplying by \\(5\\): \\(ky = 27\\), so \\(k = 27\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. Put in \\(x = 5\\), \\(y = 1\\): \\(5 × 5 + k × 1 = 32\\), so \\(25 + k = 32\\), \\(k = 7\\)."
      },
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). It moves \\(25\\) across without changing its sign: \\(ky = 57\\), so \\(k = 57\\)."
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). It forgets the \\(5x\\) term: \\(k = 32\\)."
      }
    ],
    "retryHint": "Put both given values into the equation. This leaves an equation with only the missing constant.",
    "backward": "The meaning of \\(x\\) and \\(y\\) in a pair of values, from earlier years.",
    "forward": "In a later chapter the equation of a line through two points is found by solving two equations for the gradient and the intercept."
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Which inequality is shown by a closed circle at \\(12\\) with the arrow pointing right on a number line?",
    "options": [
      {
        "text": "\\(x ≥ 12\\)",
        "correct": true,
        "feedback": "Correct. A closed circle means \\(≤\\) or \\(≥\\); the arrow pointing right means \\(x\\) is greater. So \\(x ≥ 12\\)."
      },
      {
        "text": "\\(x ≤ 12\\)",
        "correct": false,
        "feedback": "Chose \\(x ≤ 12\\). It reads the arrow direction the wrong way."
      },
      {
        "text": "\\(x &gt; 12\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 12\\). It reads the circle wrongly: an open circle means the end value is not included, a closed circle means it is."
      },
      {
        "text": "\\(x &lt; 12\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; 12\\). It gets both the circle and the arrow direction wrong."
      }
    ],
    "retryHint": "An open circle means the value is not included, and a closed circle means it is. The arrow points towards the values that fit.",
    "backward": "Showing a number on a number line, from earlier years.",
    "forward": "In a later chapter an inequality is used to describe the values of \\(x\\) for which a graph is above or below a given line."
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Find all the solutions of \\(n^{2} − 7n − 8 = 0\\).",
    "options": [
      {
        "text": "\\(n = −2\\) or \\(n = 4\\)",
        "correct": false,
        "feedback": "Chose \\(n = −2\\) or \\(n = 4\\). It picks the pair \\(−4\\) and \\(2\\), which multiply to \\(−8\\) but add to \\(−2\\), not \\(−7\\): \\(n = 4\\) or \\(n = −2\\)."
      },
      {
        "text": "\\(n = −1\\) or \\(n = 8\\)",
        "correct": true,
        "feedback": "Correct. \\(n^{2} − 7n − 8 = 0\\). Factorise: \\((n + 1)(n − 8) = 0\\), because \\(1\\) and \\(−8\\) multiply to \\(−8\\) and add to \\(−7\\). So \\(n = −1\\) or \\(n = 8\\)."
      },
      {
        "text": "\\(n = −8\\) or \\(n = −1\\)",
        "correct": false,
        "feedback": "Chose \\(n = −8\\) or \\(n = −1\\). It changes the sign of the number in only one bracket: \\(n = −1\\) or \\(n = −8\\)."
      },
      {
        "text": "\\(n = −1\\)",
        "correct": false,
        "feedback": "Chose \\(n = −1\\). It finds only the solution from the first bracket and forgets the second: \\(n = −1\\)."
      }
    ],
    "retryHint": "Move every term to one side so that the other side is zero. Find two numbers that multiply to the last number and add to the middle number. Put each factor equal to zero.",
    "backward": "Adding, subtracting and multiplying negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for solving a quadratic that factorises with \\(1\\) in front of \\(x^{2}\\)."
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Write \\(x^{2} − 10x + 15\\) in the form \\((x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\((x − 5)^{2} + 40\\)",
        "correct": false,
        "feedback": "Chose \\((x − 5)^{2} + 40\\). It adds \\(25\\) to \\(15\\) instead of taking it away: \\(q = 40\\)."
      },
      {
        "text": "\\((x − 5)^{2} + 15\\)",
        "correct": false,
        "feedback": "Chose \\((x − 5)^{2} + 15\\). It leaves \\(q\\) as \\(15\\) and forgets to take away \\(25\\)."
      },
      {
        "text": "\\((x − 5)^{2} + 20\\)",
        "correct": false,
        "feedback": "Chose \\((x − 5)^{2} + 20\\). It takes \\(−5\\) from \\(15\\) instead of \\(25\\): \\(q = 20\\)."
      },
      {
        "text": "\\((x − 5)^{2} − 10\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(−10\\) is \\(−5\\), so \\((x − 5)^{2} = x^{2} − 10x + 25\\). To get \\(x^{2} − 10x + 15\\), take away \\(25\\) and add \\(15\\): \\(q = −10\\)."
      }
    ],
    "retryHint": "Halve the number in front of the unknown. Write it inside a bracket squared, then correct for the extra square by taking it away.",
    "backward": "Completing the square, from Chapter 3 (Ch3).",
    "forward": "In a later chapter the \\(x\\)-values where a curve crosses the \\(x\\)-axis are found by solving a quadratic equation."
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve \\(x^{2} − 14x + 49 = 0\\).",
    "options": [
      {
        "text": "\\(x = 7\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 14x + 49 = 0\\). Factorise: \\((x − 7)^{2} = 0\\), so there is one solution, \\(x = 7\\)."
      },
      {
        "text": "\\(x\\) = ±\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) = ±\\(7\\). It takes the square root of \\(49\\) and keeps ±, but \\((x − 7)^{2} = 0\\) has only the one solution \\(x = 7\\)."
      },
      {
        "text": "\\(x = −7\\)",
        "correct": false,
        "feedback": "Chose \\(x = −7\\). It reads the bracket \\((x − 7)\\) without changing the sign: \\(x = −7\\)."
      },
      {
        "text": "\\(x = 0\\) or \\(x = 14\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\) or \\(x = 14\\). It leaves out the \\(49\\) and solves \\(x^{2} − 14x = 0\\) instead."
      }
    ],
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "Later in this chapter the same skill returns in solving a quadratic that factorises with \\(1\\) in front of \\(x^{2}\\)."
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Suresh is \\(x\\) years old. Sana is \\(2\\) times as old as Suresh, plus \\(6\\) years. Together they are \\(42\\) years old. How old is Suresh?",
    "options": [
      {
        "text": "\\(16\\) years",
        "correct": false,
        "feedback": "Chose \\(16\\) years. It moves the \\(6\\) across without changing its sign: \\(3x = 48\\), so \\(x = 16\\)."
      },
      {
        "text": "\\(14\\) years",
        "correct": false,
        "feedback": "Chose \\(14\\) years. It forgets the extra \\(6\\) years: \\(3x = 42\\), so \\(x = 14\\)."
      },
      {
        "text": "\\(12\\) years",
        "correct": true,
        "feedback": "Correct. Suresh is \\(x\\) and Sana is \\(2x + 6\\). So \\(x + 2x + 6 = 42\\), \\(3x + 6 = 42\\), \\(3x = 36\\), \\(x = 12\\)."
      },
      {
        "text": "\\(18\\) years",
        "correct": false,
        "feedback": "Chose \\(18\\) years. It forgets to count Suresh: \\(2x = 36\\), so \\(x = 18\\)."
      }
    ],
    "backward": "Writing a word problem as an equation, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter the same skill returns in writing an age or cost situation as an equation and solving it."
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "How many integers \\(x\\) satisfy \\(−10 &lt; 2x − 2 ≤ −4\\)?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It moves the \\(2\\) across on the right-hand side only \\((−10 &lt; 2x ≤ −2)\\) and forgets to divide by \\(2\\): the integers \\(−9\\) to \\(−2\\) give \\(8\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. Add \\(2\\) and divide by \\(2\\): \\(−4 &lt; x ≤ −1\\). The integers are \\(−3\\), \\(−2\\), \\(−1\\): \\(3\\) of them."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It treats both ends as strict, \\(−4 &lt; x &lt; −1\\), which leaves only the integers \\(−3\\) and \\(−2\\): \\(2\\) of them."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It gets \\(−4 &lt; x ≤ −1\\) but counts \\(−4\\) as well, although the strict \\(&lt;\\) leaves it out."
      }
    ],
    "backward": "Solving a simple inequality, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter the same skill returns in finding whole numbers that satisfy an inequality."
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Write \\(3x^{2} − 18x + 2\\) in the form \\(a(x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\(3(x − 3)^{2} − 25\\)",
        "correct": true,
        "feedback": "Correct. Take \\(3\\) out of the \\(x\\)-terms: \\(3(x^{2} − 6x) + 2 = 3\\)[\\((x − 3)^{2} − 9\\)] + \\(2 = 3(x − 3)^{2} − 25\\)."
      },
      {
        "text": "\\(3(x − 9)^{2} − 79\\)",
        "correct": false,
        "feedback": "Chose \\(3(x − 9)^{2} − 79\\). It halves \\(−18\\) without first taking out the \\(3\\), so \\(p = −9\\), and then takes \\(9^{2} = 81\\) from \\(2\\): \\(q = −79\\)."
      },
      {
        "text": "\\(3(x − 3)^{2} − 7\\)",
        "correct": false,
        "feedback": "Chose \\(3(x − 3)^{2} − 7\\). It takes away \\(9\\) instead of \\(3 × 9\\): \\(q = −7\\)."
      },
      {
        "text": "\\(3(x − 3)^{2} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(3(x − 3)^{2} + 2\\). It leaves \\(q\\) as \\(2\\) and forgets to take away \\(27\\)."
      }
    ],
    "backward": "Taking out a common factor, from Chapter 2 (Ch2).",
    "forward": "In a later chapter completing the square gives the turning point of a quadratic graph."
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Solve \\(\\frac{2}{x} − \\frac{8}{x} = 2\\).",
    "options": [
      {
        "text": "\\(x = −3\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{2}{x} − \\frac{8}{x} = 2\\). The fractions share the denominator \\(x\\), so \\(\\frac{(2 − 8)}{x} = 2\\), which is \\(\\frac{−6}{x} = 2\\). Multiply by \\(x\\) and divide by \\(2\\): \\(x = −3\\)."
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). It works out \\(2 − 8\\) as \\(6\\) instead of \\(−6\\), so \\(\\frac{6}{x} = 2\\). The top is \\(2 − 8 = −6\\), so \\(\\frac{−6}{x} = 2\\) and \\(x = −3\\)."
      },
      {
        "text": "\\(x = −8\\)",
        "correct": false,
        "feedback": "Chose \\(x = −8\\). It times the numerators \\(2\\) and \\(−8\\) instead of adding: \\(x = −8\\)."
      },
      {
        "text": "\\(x = −12\\)",
        "correct": false,
        "feedback": "Chose \\(x = −12\\). It times by \\(2\\) instead of dividing: \\(x = −12\\)."
      }
    ],
    "backward": "Equivalent fractions, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you use the same skill again for solving an equation with \\(x\\) in the denominator."
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "The perimeter of a rectangle is \\(52\\) cm and its length is \\(8\\) cm more than its width. What is the width?",
    "options": [
      {
        "text": "\\(13\\) cm",
        "correct": false,
        "feedback": "Chose \\(13\\) cm. It treats the rectangle as a square: \\(52 ÷ 4 = 13\\)."
      },
      {
        "text": "\\(11\\) cm",
        "correct": false,
        "feedback": "Chose \\(11\\) cm. It uses the whole perimeter without halving first: \\((52 − 8) ÷ 4 = 11\\)."
      },
      {
        "text": "\\(9\\) cm",
        "correct": true,
        "feedback": "Correct. Let the width be w: the length is \\(w + 8\\). The perimeter is \\(2(w + w + 8) = 4w + 16 = 52\\), so \\(4w = 36\\) and \\(w = 9\\)."
      },
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. It finds half the perimeter and takes the \\(8\\) away without sharing: \\(18\\)."
      }
    ],
    "backward": "The perimeter of a rectangle, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for writing a situation with two related quantities as an equation and solving it."
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Solve the equation \\(\\frac{x}{5} − \\frac{x}{2} = −12\\).",
    "options": [
      {
        "text": "\\(x = −40\\)",
        "correct": false,
        "feedback": "Chose \\(x = −40\\). It takes the multipliers the wrong way round: \\(3x = −120\\), so \\(x = −40\\)."
      },
      {
        "text": "\\(x = −120\\)",
        "correct": false,
        "feedback": "Chose \\(x = −120\\). It finds a common denominator of \\(10\\) but forgets the numerator: \\(x = −120\\)."
      },
      {
        "text": "\\(x = −36\\)",
        "correct": false,
        "feedback": "Chose \\(x = −36\\). It puts the \\(x\\) terms over \\(3\\): \\(x = −36\\)."
      },
      {
        "text": "\\(x = 40\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{x}{5} − \\frac{x}{2} = −12\\). Multiply every term by \\(10\\): \\(2x − 5x = −120\\). So \\(−3x = −120\\) and \\(x = 40\\)."
      }
    ],
    "backward": "Collecting like terms, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the same skill again for clearing two fractions that share an unknown."
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Which of these values of \\(x\\) satisfies \\(x^{2} − 4x − 12 = 0\\)?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It takes the sum of the two roots, \\(4\\), as a solution; putting \\(4\\) in gives \\(16 − 16 − 12 = −12\\), not \\(0\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It moves the \\(12\\) across, \\(x^{2} − 4x = 12\\), and then reads \\(x = 12\\) off the right-hand side."
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). It takes the middle number \\(−4\\) as a solution; it gives \\(20\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. Put \\(x = 6\\): \\(36 − 24 − 12 = 0\\). Factorising gives \\(x = 6\\) or \\(x = −2\\)."
      }
    ],
    "backward": "Adding, subtracting and multiplying negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter a pair of values is tested in the equation of a line to see whether the point lies on the line."
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Find the values of \\(x\\) for which −\\(\\frac{x}{2} &gt; 3\\).",
    "options": [
      {
        "text": "\\(x &gt; −6\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; −6\\). It multiplies both sides by \\(−2\\) but leaves the sign as \\(&gt;\\); multiplying by a negative number reverses it."
      },
      {
        "text": "\\(x\\) \\(&lt;\\) −\\(\\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) \\(&lt;\\) −\\(\\frac{3}{2}\\). It divides \\(3\\) by \\(−2\\) instead of multiplying by \\(−2\\), though it reverses the sign correctly."
      },
      {
        "text": "\\(x &lt; −6\\)",
        "correct": true,
        "feedback": "Correct. −\\(\\frac{x}{2} &gt; 3\\). Multiply both sides by \\(−2\\) and reverse the sign: \\(x &lt; −6\\)."
      },
      {
        "text": "\\(x &lt; 6\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; 6\\). It multiplies by \\(2\\) and not by \\(−2\\), so the boundary has the wrong sign."
      }
    ],
    "backward": "The meaning of the symbols \\(&lt;\\), \\(&gt;\\), \\(≤\\) and \\(≥\\), from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter the same skill returns in solving an inequality with a negative coefficient of \\(x\\)."
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Find the values of \\(x\\) and \\(y\\) that satisfy both \\(x + y = 9\\) and \\(3x − y = 19\\).",
    "options": [
      {
        "text": "\\(x = 7\\), \\(y = 16\\)",
        "correct": false,
        "feedback": "Chose \\(x = 7\\), \\(y = 16\\). It finds \\(x = 7\\) and then uses \\(y = x + 9\\) instead of \\(y = 9 − x\\): \\(y = 16\\)."
      },
      {
        "text": "\\(x = 7\\), \\(y = 2\\)",
        "correct": true,
        "feedback": "Correct. From \\(x + y = 9\\), \\(y = 9 − x\\). Put into \\(3x − y = 19\\): \\(3x − (9 − x) = 19\\), so \\(4x − 9 = 19\\), \\(x = 7\\). Then \\(y = 2\\)."
      },
      {
        "text": "\\(x = 2\\), \\(y = 7\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\), \\(y = 7\\). It finds both values but swaps them: \\(x\\) and \\(y\\) are the wrong way round."
      },
      {
        "text": "\\(x = 14\\), \\(y = −5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 14\\), \\(y = −5\\). It expands \\(−(9 − x)\\) as \\(−9 − x\\), with the wrong sign on the second term: \\(2x = 28\\), so \\(x = 14\\), \\(y = −5\\)."
      }
    ],
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the same skill returns in solving simultaneous equations when one needs rewriting or multiplying first."
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Find the values of \\(x\\) and \\(y\\) that satisfy both \\(x + y = −5\\) and \\(xy = −6\\). Give every pair of values.",
    "options": [
      {
        "text": "\\(x = −1\\), \\(y = 6\\) or \\(x = 6\\), \\(y = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\), \\(y = 6\\) or \\(x = 6\\), \\(y = −1\\). It writes \\(y = 5 − x\\) instead of \\(−5 − x\\), which gives \\(x^{2} − 5x − 6 = 0\\) and the values \\(6\\) and \\(−1\\)."
      },
      {
        "text": "\\(x = −6\\), \\(y = −6\\) or \\(x = 1\\), \\(y = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6\\), \\(y = −6\\) or \\(x = 1\\), \\(y = 1\\). It uses each value for both \\(x\\) and \\(y\\)."
      },
      {
        "text": "\\(x = −6\\), \\(y = 1\\) or \\(x = 1\\), \\(y = −6\\)",
        "correct": true,
        "feedback": "Correct. \\(y = −5 − x\\), so \\(x(−5 − x) = −6\\), which is \\(x^{2} + 5x − 6 = 0\\). So \\(x = −6\\) or \\(x = 1\\), and \\(y = 1\\) or \\(y = −6\\)."
      },
      {
        "text": "\\(x = −6\\), \\(y = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6\\), \\(y = 1\\). It finds one pair and forgets that \\(x\\) and \\(y\\) can be swapped."
      }
    ],
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "In a later chapter the points where a line meets a curve are found by solving a linear and a quadratic equation together."
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Work out \\(x\\) when \\(5x + 6 = 3x − 4\\).",
    "options": [
      {
        "text": "\\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 5\\). It takes \\(−4\\) from \\(6\\) the wrong way round: \\(2x = 10\\), so \\(x = 5\\)."
      },
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). It moves \\(6\\) across without changing its sign: \\(2x = 2\\), so \\(x = 1\\)."
      },
      {
        "text": "\\(x = −5\\)",
        "correct": true,
        "feedback": "Correct. \\(5x + 6 = 3x − 4\\). Take away \\(3x\\) from both sides: \\(2x + 6 = −4\\). Take away \\(6\\) on both sides: \\(2x = −10\\). Divide by \\(2\\): \\(x = −5\\)."
      },
      {
        "text": "\\(x = −2\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\). It collects the numbers but leaves \\(3x\\) on the right: \\(5x = −10\\), so \\(x = −2\\)."
      }
    ],
    "backward": "Solving a two-step equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the point where two straight lines cross is found by solving their equations together."
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Find the values of \\(x\\) and \\(y\\) that satisfy both \\(3x − 2y = −5\\) and \\(3x + 3y = −15\\).",
    "options": [
      {
        "text": "\\(x = −3\\), \\(y = −2\\)",
        "correct": true,
        "feedback": "Correct. The \\(x\\) terms are both \\(3x\\), so subtract: \\(−5y = 10\\), \\(y = −2\\). Put \\(y = −2\\) in \\(3x − 2y = −5\\) to get \\(x = −3\\)."
      },
      {
        "text": "\\(x = 5\\), \\(y = 10\\)",
        "correct": false,
        "feedback": "Chose \\(x = 5\\), \\(y = 10\\). It adds the \\(y\\) terms but subtracts the right-hand sides: \\(y = 10\\). Then \\(x = 5\\) from the first equation."
      },
      {
        "text": "\\(x = 1\\), \\(y = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\), \\(y = 4\\). It takes the \\(y\\) terms away correctly but puts the right-hand sides together: \\(−5y = −5 − 15 = −20\\), so \\(y = 4\\). Then \\(x = 1\\) from the first equation."
      },
      {
        "text": "\\(x = −2\\), \\(y = −3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\), \\(y = −3\\). It finds the right values but writes them the wrong way round: \\(x\\) and \\(y\\) are swapped."
      }
    ],
    "backward": "Adding two equations term by term, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the break-even point of two cost lines is found by setting their equations equal."
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve \\(5x^{2} + 16x + 3 = 0\\).",
    "options": [
      {
        "text": "\\(x = −3\\) or \\(x = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\) or \\(x = −1\\). It forgets to divide by \\(5\\) in the bracket \\((5x + 1)\\): \\(x = −1\\) instead of \\(x\\) = −\\(\\frac{1}{5}\\)."
      },
      {
        "text": "\\(x = −3\\) or \\(x\\) = −\\(\\frac{1}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(5x^{2} + 16x + 3 = 0\\). Factorise: \\((x + 3)(5x + 1) = 0\\). So \\(x = −3\\) or \\(5x + 1 = 0\\), which gives \\(x\\) = −\\(\\frac{1}{5}\\)."
      },
      {
        "text": "\\(x = −3\\) or \\(x = \\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\) or \\(x = \\frac{1}{5}\\). It does not change the sign when solving \\(5x + 1 = 0\\): \\(x = \\frac{1}{5}\\)."
      },
      {
        "text": "\\(x = −3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\). It finds only the solution from the first bracket: \\(x = −3\\)."
      }
    ],
    "backward": "Adding, subtracting and multiplying negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter the factorised form of a quadratic shows where its graph crosses the \\(x\\)-axis."
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Find the values of \\(x\\) for which \\(5x + 4 &gt; 6x + 7\\).",
    "options": [
      {
        "text": "\\(x &gt; −3\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; −3\\). It divides by \\(−1\\) but leaves the sign as \\(&gt;\\); dividing by a negative number reverses it."
      },
      {
        "text": "\\(x &lt; 3\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; 3\\). It takes \\(4\\) and \\(7\\) the wrong way round: −\\(x &gt; −3\\)."
      },
      {
        "text": "\\(x ≤ −3\\)",
        "correct": false,
        "feedback": "Chose \\(x ≤ −3\\). It gets the right boundary \\(−3\\) but treats \\(&gt;\\) as \\(≥\\), so the boundary value is included."
      },
      {
        "text": "\\(x &lt; −3\\)",
        "correct": true,
        "feedback": "Correct. \\(5x + 4 &gt; 6x + 7\\). Collect the \\(x\\) terms on the left: −\\(x &gt; 3\\). Divide by \\(−1\\) and reverse the sign: \\(x &lt; −3\\)."
      }
    ],
    "backward": "Multiplying and dividing by a negative number, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter a solid or a dashed boundary line shows whether the points on the line are included in a region."
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Half of a number added to a third of the same number gives \\(10\\). Find the number.",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. The equation is \\(\\frac{x}{2} + \\frac{x}{3} = 10\\). Multiply by \\(6\\): \\(3x + 2x = 60\\), so \\(5x = 60\\) and \\(x = 12\\)."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It uses only \\(\\frac{x}{3} = 10\\) and leaves out the half: \\(x = 30\\)."
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). It times \\(10\\) by \\(5\\), the sum of the denominators: \\(x = 50\\)."
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). It times \\(10\\) by \\(6\\) but forgets to add the two fractions: \\(x = 60\\)."
      }
    ],
    "backward": "Finding the lowest common multiple of two numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter a fixed charge plus a rate per unit is written as a linear function and drawn as a line."
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Complete the square on \\(x^{2} + 4x − 8 = 0\\) and hence find both solutions, each with its surd simplified.",
    "options": [
      {
        "text": "\\(x = −2 \\pm \\sqrt{10}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2 \\pm \\sqrt{10}\\). It uses \\(2\\) instead of \\(4\\) on the right: \\((x + 2)^{2} = 10\\)."
      },
      {
        "text": "\\(x = 2 \\pm 2\\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2 \\pm 2\\sqrt{3}\\). It does not change the sign of \\(2\\): \\(x = 2 \\pm \\sqrt{12}\\)."
      },
      {
        "text": "\\(x = −2 \\pm 2\\sqrt{3}\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 2)^{2} = 4 + 8 = 12\\), so \\(x + 2\\) = ±\\(\\sqrt{12}\\) and \\(x = −2 \\pm 2\\sqrt{3}\\)."
      },
      {
        "text": "\\(x = −2 \\pm 2\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2 \\pm 2\\sqrt{2}\\). It forgets the \\(4\\) that completing the square adds: \\((x + 2)^{2} = 8\\)."
      }
    ],
    "backward": "Simplifying a square root such as \\(\\sqrt{20}\\), from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you use the same skill again for solving a quadratic by completing the square."
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "When five consecutive whole numbers are added, the total is \\(95\\). What is the smallest of the numbers?",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). It finds the middle value \\(19\\) by sharing \\(95\\) equally and reports it as the smallest."
      },
      {
        "text": "\\(17\\)",
        "correct": true,
        "feedback": "Correct. Call the numbers \\(x\\), \\(x + 1\\), \\(x + 2\\), \\(x + 3\\), \\(x + 4\\). Their sum is \\(x + (x + 1) + (x + 2) + (x + 3) + (x + 4) = 5x + 10 = 95\\). So \\(5x = 85\\), \\(x = 17\\)."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). It takes \\(5\\) from the mean instead of using \\(10\\) over \\(5\\): \\(x = 14\\)."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). It moves \\(10\\) across without changing its sign: \\(5x = 105\\), so \\(x = 21\\)."
      }
    ],
    "backward": "Writing a word problem as an equation, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter the same skill returns in writing a geometric or number situation as an equation and solving it."
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Two numbers have a sum of \\(28\\) and a difference of \\(22\\). What is the larger number?",
    "options": [
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). It gives the difference, \\(22\\), instead of the larger number."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). It divides the sum by \\(2\\), \\(28 ÷ 2 = 14\\), as if the two numbers were equal."
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). It gives the sum, \\(28\\), instead of the larger number."
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. Adding the equations \\(x + y = 28\\) and \\(x − y = 22\\) gives \\(2x = 50\\), so \\(x = 25\\)."
      }
    ],
    "backward": "Writing a word problem as an equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the equation of a line through two points is found by solving two equations for the gradient and the intercept."
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Solve the equation \\(2(n + 4) + 10 = 16\\).",
    "options": [
      {
        "text": "\\(n = −1\\)",
        "correct": true,
        "feedback": "Correct. \\(2(n + 4) + 10 = 16\\). Expand the bracket: \\(2n + 8 + 10 = 16\\). Collect the numbers: \\(2n = −2\\). Divide by \\(2\\): \\(n = −1\\)."
      },
      {
        "text": "\\(n = 1\\)",
        "correct": false,
        "feedback": "Chose \\(n = 1\\). It expands to \\(2n + 4 + 10\\), multiplying only the \\(n\\) by \\(2\\): \\(n = 1\\)."
      },
      {
        "text": "\\(n = 4\\)",
        "correct": false,
        "feedback": "Chose \\(n = 4\\). It forgets the \\(10\\) on the left: \\(2n = 8\\), so \\(n = 4\\)."
      },
      {
        "text": "\\(n = 9\\)",
        "correct": false,
        "feedback": "Chose \\(n = 9\\). It moves \\(10\\) across without changing its sign: \\(2n + 8 = 26\\), so \\(n = 9\\)."
      }
    ],
    "backward": "Adding, subtracting and multiplying negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter the point where a straight line crosses an axis is found by putting \\(y = 0\\) or \\(x = 0\\) in its equation."
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Solve \\(6 &lt; 4x + 6 ≤ 18\\).",
    "options": [
      {
        "text": "\\(0 &lt; x ≤ 12\\)",
        "correct": false,
        "feedback": "Chose \\(0 &lt; x ≤ 12\\). It takes \\(6\\) from both ends but forgets to divide by \\(4\\)."
      },
      {
        "text": "\\(0 ≤ x &lt; 3\\)",
        "correct": false,
        "feedback": "Chose \\(0 ≤ x &lt; 3\\). It finds the right ends but changes the signs: \\(&lt;\\) and \\(≤\\) become \\(≤\\) and \\(&lt;\\)."
      },
      {
        "text": "\\(0 &lt; x ≤ 3\\)",
        "correct": true,
        "feedback": "Correct. \\(6 &lt; 4x + 6 ≤ 18\\). Take away \\(6\\) from all three parts: \\(0 &lt; 4x ≤ 12\\). Divide all three by \\(4\\): \\(0 &lt; x ≤ 3\\)."
      },
      {
        "text": "\\(3 &lt; x ≤ 6\\)",
        "correct": false,
        "feedback": "Chose \\(3 &lt; x ≤ 6\\). It adds \\(6\\) to both ends instead of taking it away."
      }
    ],
    "backward": "Solving a two-step equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the whole-number points inside a shaded region are found using inequalities."
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Use the quadratic formula on \\(2x^{2} + 7x − 7 = 0\\). Each answer must be exact, so write any surd in its simplest form.",
    "options": [
      {
        "text": "\\(x = \\frac{(−7 \\pm \\sqrt{105})}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(a = 2\\), \\(b = 7\\), \\(c = −7\\): \\(x = \\frac{(−7 \\pm \\sqrt{49 + 56})}{4} = \\frac{(−7 \\pm \\sqrt{105})}{4} = \\frac{(−7 \\pm \\sqrt{105})}{4}\\)."
      },
      {
        "text": "\\(x = \\frac{(−7 \\pm \\sqrt{77})}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{(−7 \\pm \\sqrt{77})}{4}\\). It uses \\(2ac\\) instead of \\(4ac\\): the number under the root is \\(77\\)."
      },
      {
        "text": "\\(x = \\frac{(−7 \\pm \\sqrt{105})}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{(−7 \\pm \\sqrt{105})}{2}\\). It divides by \\(2\\) instead of \\(4\\)."
      },
      {
        "text": "\\(x = \\frac{(7 \\pm \\sqrt{105})}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{(7 \\pm \\sqrt{105})}{4}\\). It uses \\(b = 7\\) instead of −b at the start: \\(x = \\frac{(7 \\pm \\sqrt{105})}{4}\\)."
      }
    ],
    "backward": "Squares and square roots, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for solving a quadratic with the formula."
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Both sides of \\(\\frac{x}{5} + \\frac{(x − 5)}{6} = 9\\) are multiplied by one number to clear the fractions. What is the smallest whole number that works?",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). It puts the denominators together, \\(5 + 6 = 11\\), which is not a common multiple."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It uses the smaller denominator, \\(5\\), which does not clear the other fraction."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It uses the larger denominator, \\(6\\), which does not clear the other fraction."
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. The smallest number that both \\(5\\) and \\(6\\) divide into is \\(30\\), so multiply every term by \\(30\\)."
      }
    ],
    "backward": "Finding the lowest common multiple of two numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter the equation of a straight line is rearranged into \\(y\\) = mx + c to read its gradient."
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve the equation \\(25x^{2} − 9 = 0\\).",
    "options": [
      {
        "text": "\\(x\\) = −\\(\\frac{9}{25}\\) or \\(x = \\frac{9}{25}\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) = −\\(\\frac{9}{25}\\) or \\(x = \\frac{9}{25}\\). It divides \\(9\\) by \\(25\\) but forgets the square root: \\(x\\) = ±\\(\\frac{9}{25}\\)."
      },
      {
        "text": "\\(x = \\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{3}{5}\\). It takes only the positive root: \\(x = \\frac{3}{5}\\)."
      },
      {
        "text": "\\(x\\) = −\\(\\frac{3}{5}\\) or \\(x = \\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(25x^{2} − 9 = 0\\). \\(25x^{2} = 9\\), so \\(x^{2} = \\frac{9}{25}\\) and \\(x\\) = ±\\(\\frac{3}{5}\\)."
      },
      {
        "text": "\\(x\\) = −\\(\\frac{3}{25}\\) or \\(x = \\frac{3}{25}\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) = −\\(\\frac{3}{25}\\) or \\(x = \\frac{3}{25}\\). It divides the root \\(3\\) by \\(25\\) instead of by \\(5\\): \\(x\\) = ±\\(\\frac{3}{25}\\)."
      }
    ],
    "backward": "The difference of two squares, from Chapter 2 (Ch2).",
    "forward": "Later in this chapter the same skill returns in solving a difference of two squares with a number in front of \\(x^{2}\\)."
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Find the value of \\(x\\): \\(\\frac{x}{5} − \\frac{x}{2} = −9\\).",
    "options": [
      {
        "text": "\\(x = −30\\)",
        "correct": false,
        "feedback": "Chose \\(x = −30\\). It takes the multipliers the wrong way round: \\(3x = −90\\), so \\(x = −30\\)."
      },
      {
        "text": "\\(x = −90\\)",
        "correct": false,
        "feedback": "Chose \\(x = −90\\). It finds a common denominator of \\(10\\) but forgets the numerator: \\(x = −90\\)."
      },
      {
        "text": "\\(x = −27\\)",
        "correct": false,
        "feedback": "Chose \\(x = −27\\). It puts the \\(x\\) terms over \\(3\\): \\(x = −27\\)."
      },
      {
        "text": "\\(x = 30\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{x}{5} − \\frac{x}{2} = −9\\). Multiply every term by \\(10\\): \\(2x − 5x = −90\\). So \\(−3x = −90\\) and \\(x = 30\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for clearing two fractions that share an unknown.",
    "forward": "In a later chapter a function such as \\(f(x) = 3x − 5\\) is set equal to a number and solved for \\(x\\)."
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Solve \\(x + y = −2\\) and \\(4x − 3y = 20\\) together to find \\(x\\) and \\(y\\).",
    "options": [
      {
        "text": "\\(x = 2\\), \\(y = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\), \\(y = 0\\). It finds \\(x = 2\\) and then uses \\(y = x − 2\\) instead of \\(y = −2 − x\\): \\(y = 0\\)."
      },
      {
        "text": "\\(x = −4\\), \\(y = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\), \\(y = 2\\). It finds both values but swaps them: \\(x\\) and \\(y\\) are the wrong way round."
      },
      {
        "text": "\\(x = 26\\), \\(y = 28\\)",
        "correct": false,
        "feedback": "Chose \\(x = 26\\), \\(y = 28\\). It rearranges the first equation as \\(y = x + 2\\), with the wrong sign, and gets \\(x = 26\\), \\(y = 28\\)."
      },
      {
        "text": "\\(x = 2\\), \\(y = −4\\)",
        "correct": true,
        "feedback": "Correct. From \\(x + y = −2\\), \\(y = −2 − x\\). Put into \\(4x − 3y = 20\\): \\(4x − 3(−2 − x) = 20\\), so \\(7x + 6 = 20\\), \\(x = 2\\). Then \\(y = −4\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving simultaneous equations when one needs rewriting or multiplying first.",
    "forward": "In a later chapter the break-even point of two cost lines is found by setting their equations equal."
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Add five consecutive whole numbers and the result is \\(140\\). Which is the smallest of them?",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). It finds the middle value \\(28\\) by sharing \\(140\\) equally and reports it as the smallest."
      },
      {
        "text": "\\(26\\)",
        "correct": true,
        "feedback": "Correct. Call the numbers \\(x\\), \\(x + 1\\), \\(x + 2\\), \\(x + 3\\), \\(x + 4\\). Their sum is \\(x + (x + 1) + (x + 2) + (x + 3) + (x + 4) = 5x + 10 = 140\\). So \\(5x = 130\\), \\(x = 26\\)."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It moves \\(10\\) across without changing its sign: \\(5x = 150\\), so \\(x = 30\\)."
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). It takes \\(5\\) from the mean instead of using \\(10\\) over \\(5\\): \\(x = 23\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a geometric or number situation as an equation and solving it.",
    "forward": "In a later chapter the term number of a linear sequence is found by setting the nth term equal to a value and solving."
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "How many integers \\(x\\) satisfy \\(−2 ≤ 3x − 8 ≤ 10\\)?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It subtracts \\(−2\\) from \\(10\\) without solving for \\(x\\): \\(12\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. Add \\(8\\) to each part and divide by \\(3\\): \\(2 ≤ x ≤ 6\\). The integers are \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\): \\(5\\) of them."
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). It counts the whole numbers from \\(6\\) to \\(18\\), which are the values of \\(3x\\), instead of the values of \\(x\\). Divide by \\(3\\) first: \\(2 ≤ x ≤ 6\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It leaves out both end values: \\(3\\) to \\(5\\) gives \\(3\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding whole numbers that satisfy an inequality.",
    "forward": "In a later chapter a region on a graph is described by an inequality and shaded on one side of a boundary line."
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Solve \\(x^{2} + 6x − 6 = 0\\) using the quadratic formula. Give the exact answers, with the square root in its simplest form.",
    "options": [
      {
        "text": "\\(x = −3 \\pm \\sqrt{15}\\)",
        "correct": true,
        "feedback": "Correct. \\(a = 1\\), \\(b = 6\\), \\(c = −6\\): \\(x = \\frac{(−6 \\pm \\sqrt{36 + 24})}{2} = \\frac{(−6 \\pm \\sqrt{60})}{2} = −3 \\pm \\sqrt{15}\\)."
      },
      {
        "text": "\\(x = 3 \\pm \\sqrt{15}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3 \\pm \\sqrt{15}\\). It uses \\(b = 6\\) instead of −b at the start: \\(x = \\frac{(6 \\pm \\sqrt{60})}{2}\\)."
      },
      {
        "text": "\\(x = −3 \\pm \\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3 \\pm \\sqrt{3}\\). It puts + \\(4ac\\) instead of − \\(4ac\\): the number under the root is \\(12\\)."
      },
      {
        "text": "\\(x = −6 \\pm 2\\sqrt{15}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6 \\pm 2\\sqrt{15}\\). It divides by \\(1\\) instead of \\(2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a quadratic with the formula.",
    "forward": "In a later chapter the quadratic formula finds where a curve crosses the \\(x\\)-axis when the answers are not whole numbers."
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Solve \\(\\frac{2}{x} + \\frac{8}{x} = 2\\).",
    "options": [
      {
        "text": "\\(x = −3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\). It takes \\(8\\) from \\(2\\) instead of adding: \\(x = −3\\)."
      },
      {
        "text": "\\(x = 9\\)",
        "correct": false,
        "feedback": "Chose \\(x = 9\\). It puts only the first numerator over \\(2\\) and leaves the second numerator \\(8\\) as it is: \\(x = 9\\)."
      },
      {
        "text": "\\(x = 5\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{2}{x} + \\frac{8}{x} = 2\\). The fractions share the denominator \\(x\\), so \\(\\frac{(2 + 8)}{x} = 2\\), which is \\(\\frac{10}{x} = 2\\). Multiply by \\(x\\) and divide by \\(2\\): \\(x = 5\\)."
      },
      {
        "text": "\\(x = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = 8\\). It times the numerators \\(2\\) and \\(8\\) instead of adding: \\(x = 8\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving an equation with \\(x\\) in the denominator.",
    "forward": "In a later chapter the inverse of a function is found by solving \\(y\\) = ax + b for \\(x\\)."
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Solve −\\(\\frac{x}{6} &lt; 2\\).",
    "options": [
      {
        "text": "\\(x &gt; 8\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 8\\). It adds \\(6\\) to \\(2\\) instead of multiplying: \\(x &gt; 8\\)."
      },
      {
        "text": "\\(x &lt; −12\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; −12\\). It divides by \\(−1\\) but leaves the sign as \\(&lt;\\); dividing by a negative number reverses it."
      },
      {
        "text": "\\(x &gt; 12\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 12\\). It multiplies by \\(6\\) and not by \\(−6\\), so the boundary has the wrong sign."
      },
      {
        "text": "\\(x &gt; −12\\)",
        "correct": true,
        "feedback": "Correct. −\\(\\frac{x}{6} &lt; 2\\). Multiply both sides by \\(−6\\) and reverse the sign: \\(x &gt; −12\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving an inequality with a negative coefficient of \\(x\\).",
    "forward": "In a later chapter a region on a graph is described by an inequality and shaded on one side of a boundary line."
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "A rectangle has perimeter \\(76\\) cm. Its length is \\(8\\) cm more than its width. What is the width?",
    "options": [
      {
        "text": "\\(19\\) cm",
        "correct": false,
        "feedback": "Chose \\(19\\) cm. It treats the rectangle as a square: \\(76 ÷ 4 = 19\\)."
      },
      {
        "text": "\\(23\\) cm",
        "correct": false,
        "feedback": "Chose \\(23\\) cm. It finds the length instead of the width: \\(23\\) cm."
      },
      {
        "text": "\\(15\\) cm",
        "correct": true,
        "feedback": "Correct. Let the width be w: the length is \\(w + 8\\). The perimeter is \\(2(w + w + 8) = 4w + 16 = 76\\), so \\(4w = 60\\) and \\(w = 15\\)."
      },
      {
        "text": "\\(17\\) cm",
        "correct": false,
        "feedback": "Chose \\(17\\) cm. It uses the whole perimeter without halving first: \\((76 − 8) ÷ 4 = 17\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a situation with two related quantities as an equation and solving it.",
    "forward": "In a later chapter the point where two straight lines cross is found by solving their equations together."
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Chetan is \\(x\\) years old. Nisha is \\(2\\) times as old as Chetan, plus \\(6\\) years. Their ages add up to \\(33\\) years. How old is Chetan?",
    "options": [
      {
        "text": "\\(13\\) years",
        "correct": false,
        "feedback": "Chose \\(13\\) years. It moves the \\(6\\) across without changing its sign: \\(3x = 39\\), so \\(x = 13\\)."
      },
      {
        "text": "\\(9\\) years",
        "correct": true,
        "feedback": "Correct. Chetan is \\(x\\) and Nisha is \\(2x + 6\\). So \\(x + 2x + 6 = 33\\), \\(3x + 6 = 33\\), \\(3x = 27\\), \\(x = 9\\)."
      },
      {
        "text": "\\(11\\) years",
        "correct": false,
        "feedback": "Chose \\(11\\) years. It forgets the extra \\(6\\) years: \\(3x = 33\\), so \\(x = 11\\)."
      },
      {
        "text": "\\(15\\) years",
        "correct": false,
        "feedback": "Chose \\(15\\) years. It finds \\(9\\) and then wrongly puts the \\(6\\) back on: \\(x = 15\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing an age or cost situation as an equation and solving it.",
    "forward": "In a later chapter a fixed charge plus a rate per unit is written as a linear function and drawn as a line."
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve the equation \\(x^{2} − 2x + 1 = 0\\).",
    "options": [
      {
        "text": "\\(x = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\). It reads the bracket \\((x − 1)\\) without changing the sign: \\(x = −1\\)."
      },
      {
        "text": "\\(x = 1\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 2x + 1 = 0\\). Factorise: \\((x − 1)^{2} = 0\\), so there is one solution, \\(x = 1\\)."
      },
      {
        "text": "\\(x = −1\\) or \\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\) or \\(x = 1\\). It writes the solutions as ±\\(1\\) because the last number is \\(1\\): \\(x = 1\\) or \\(x = −1\\)."
      },
      {
        "text": "\\(x = −2\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\). It takes the middle number as the solution: \\(x = −2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a quadratic that factorises with \\(1\\) in front of \\(x^{2}\\).",
    "forward": "In a later chapter the \\(x\\)-values where a curve crosses the \\(x\\)-axis are found by solving a quadratic equation."
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Solve \\(x^{2} − 2x − 7 = 0\\) by completing the square. Leave the answer with a square root in its simplest form.",
    "options": [
      {
        "text": "\\(x = −1 \\pm 2\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1 \\pm 2\\sqrt{2}\\). It does not change the sign of \\(−1\\): \\(x = −1 \\pm \\sqrt{8}\\)."
      },
      {
        "text": "\\(x = 1 \\pm \\sqrt{7}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1 \\pm \\sqrt{7}\\). It forgets the \\(1\\) that completing the square adds: \\((x − 1)^{2} = 7\\)."
      },
      {
        "text": "\\(x = 1 \\pm \\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1 \\pm \\sqrt{6}\\). It uses \\(−1\\) instead of \\(1\\) on the right: \\((x − 1)^{2} = 6\\)."
      },
      {
        "text": "\\(x = 1 \\pm 2\\sqrt{2}\\)",
        "correct": true,
        "feedback": "Correct. \\((x − 1)^{2} = 1 + 7 = 8\\), so \\(x − 1\\) = ±\\(\\sqrt{8}\\) and \\(x = 1 \\pm 2\\sqrt{2}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a quadratic by completing the square.",
    "forward": "In a later chapter the quadratic formula finds where a curve crosses the \\(x\\)-axis when the answers are not whole numbers."
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Find all the solutions of \\(9x^{2} − 16 = 0\\).",
    "options": [
      {
        "text": "\\(x\\) = −\\(\\frac{16}{9}\\) or \\(x = \\frac{16}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) = −\\(\\frac{16}{9}\\) or \\(x = \\frac{16}{9}\\). It divides \\(16\\) by \\(9\\) but forgets the square root: \\(x\\) = ±\\(\\frac{16}{9}\\)."
      },
      {
        "text": "\\(x = −12\\) or \\(x = 12\\)",
        "correct": false,
        "feedback": "Chose \\(x = −12\\) or \\(x = 12\\). It times by \\(3\\) instead of dividing: \\(x\\) = ±\\(12\\)."
      },
      {
        "text": "\\(x\\) = −\\(\\frac{4}{9}\\) or \\(x = \\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) = −\\(\\frac{4}{9}\\) or \\(x = \\frac{4}{9}\\). It divides the root \\(4\\) by \\(9\\) instead of by \\(3\\): \\(x\\) = ±\\(\\frac{4}{9}\\)."
      },
      {
        "text": "\\(x\\) = −\\(\\frac{4}{3}\\) or \\(x = \\frac{4}{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(9x^{2} − 16 = 0\\). \\(9x^{2} = 16\\), so \\(x^{2} = \\frac{16}{9}\\) and \\(x\\) = ±\\(\\frac{4}{3}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a difference of two squares with a number in front of \\(x^{2}\\).",
    "forward": "In a later chapter a circle and a line are drawn together to see how many times they meet."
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
  title: "Equations and Inequalities — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Linear and fractional equations, simultaneous equations, quadratic equations, and inequalities — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, remove a bracket and then collect, or rewrite an equation and then factorise. Write each step on paper before you choose. Some questions ask you to check a value by substituting it back into the equation. Most wrong options come from a common slip, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
