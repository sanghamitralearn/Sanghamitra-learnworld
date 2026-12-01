// Equations and Inequalities — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-equations-inequalities-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch6EquationsInequalitiesL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-6-equations-inequalities";
const CHAPTER_NAME = "Equations and Inequalities";
const LEVEL = 4;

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
    "tier": "S",
    "question": "Solve \\(\\frac{v}{5} = 5\\).",
    "options": [
      {
        "text": "\\(v = 0\\)",
        "correct": false,
        "feedback": "Chose \\(v = 0\\). It takes \\(5\\) from \\(5\\) instead of multiplying by \\(5\\): \\(v = 0\\)."
      },
      {
        "text": "\\(v = 5\\)",
        "correct": false,
        "feedback": "Chose \\(v = 5\\). It copies the right-hand side and ignores the division by \\(5\\): \\(v = 5\\)."
      },
      {
        "text": "\\(v = 25\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{v}{5} = 5\\). Multiply both sides by \\(5\\): \\(v = 5 × 5 = 25\\)."
      },
      {
        "text": "\\(v = 10\\)",
        "correct": false,
        "feedback": "Chose \\(v = 10\\). It moves the \\(5\\) across as if it were added: \\(v = 5 + 5 = 10\\)."
      }
    ],
    "retryHint": "Do the opposite operation to both sides so that the unknown is left on its own.",
    "backward": "Solving a one-step equation with the inverse operation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the inverse of a function is found by solving \\(y\\) = ax + b for \\(x\\)."
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "tier": "C",
    "question": "Solve \\(v^{2} + 2v = 0\\).",
    "options": [
      {
        "text": "\\(v = −2\\)",
        "correct": false,
        "feedback": "Chose \\(v = −2\\). It divides both sides by \\(v\\) and loses the solution \\(v = 0\\): \\(v = −2\\)."
      },
      {
        "text": "\\(v = −2\\) or \\(v = 0\\)",
        "correct": true,
        "feedback": "Correct. \\(v^{2} + 2v = 0\\). Factorise: \\(v(v + 2) = 0\\), so \\(v = 0\\) or \\(v = −2\\)."
      },
      {
        "text": "\\(v = 0\\) or \\(v = 2\\)",
        "correct": false,
        "feedback": "Chose \\(v = 0\\) or \\(v = 2\\). It factorises as \\(v(v + 2) = 0\\) but reads the bracket without changing the sign: \\(v = 2\\)."
      },
      {
        "text": "\\(v = 2\\)",
        "correct": false,
        "feedback": "Chose \\(v = 2\\). It divides by \\(v\\), which loses the root \\(v = 0\\), and then does not change the sign of \\(2\\): \\(v = 2\\)."
      }
    ],
    "retryHint": "Take the common factor out of both terms. Then put each factor equal to zero and solve.",
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "In a later chapter the factorised form of a quadratic shows where its graph crosses the \\(x\\)-axis."
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "tier": "S",
    "question": "Work out \\(x\\) when \\(\\frac{x}{6} = \\frac{4}{3}\\).",
    "options": [
      {
        "text": "\\(x = 8\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{x}{6} = \\frac{4}{3}\\). Multiply both sides by \\(6\\): \\(x = \\frac{4}{3} × 6 = 8\\)."
      },
      {
        "text": "\\(x = \\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{4}{3}\\). It forgets to multiply by \\(6\\): \\(x = \\frac{4}{3}\\)."
      },
      {
        "text": "\\(x = \\frac{22}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{22}{3}\\). It moves the \\(6\\) across as if it were added: \\(x = 6 + \\frac{4}{3} = \\frac{22}{3}\\)."
      },
      {
        "text": "\\(x = 24\\)",
        "correct": false,
        "feedback": "Chose \\(x = 24\\). It times only by \\(4\\) and forgets to divide by \\(3\\): \\(x = 24\\)."
      }
    ],
    "retryHint": "Multiply both sides by each denominator to clear the fractions, or cross-multiply, then solve.",
    "backward": "Multiplying a fraction by a whole number, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter a pair of values is tested in the equation of a line to see whether the point lies on the line."
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "tier": "S",
    "question": "Which values of a, b and c should be used in the quadratic formula for \\(5x^{2} = −9x + 6\\), written as \\(ax^{2} + bx + c = 0\\)?",
    "options": [
      {
        "text": "\\(a = 5\\), \\(b = −9\\), \\(c = −6\\)",
        "correct": false,
        "feedback": "Chose \\(a = 5\\), \\(b = −9\\), \\(c = −6\\). It changes the sign of the number term but not the \\(x\\)-term."
      },
      {
        "text": "\\(a = 5\\), \\(b = −9\\), \\(c = 6\\)",
        "correct": false,
        "feedback": "Chose \\(a = 5\\), \\(b = −9\\), \\(c = 6\\). It copies the numbers from the right-hand side without changing their signs when moving them to the left."
      },
      {
        "text": "\\(a = 5\\), \\(b = 6\\), \\(c = −9\\)",
        "correct": false,
        "feedback": "Chose \\(a = 5\\), \\(b = 6\\), \\(c = −9\\). It swaps b and c."
      },
      {
        "text": "\\(a = 5\\), \\(b = 9\\), \\(c = −6\\)",
        "correct": true,
        "feedback": "Correct. Move everything to the left: \\(5x^{2} + 9x − 6 = 0\\), so \\(a = 5\\), \\(b = 9\\), \\(c = −6\\)."
      }
    ],
    "retryHint": "Write the equation as \\(ax^{2} + bx + c = 0\\) first. Then read off the number in front of each term, including its sign.",
    "backward": "Collecting like terms, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter an equation such as \\(x^{2} = x + 6\\) is solved by finding where a curve and a line meet."
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "tier": "C",
    "question": "The equation \\(−2x + 5y = −3\\) has \\(y = −1\\). What is the value of \\(x\\)?",
    "options": [
      {
        "text": "\\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). It moves \\(−5\\) across without changing its sign: \\(−2x = −8\\), so \\(x = 4\\)."
      },
      {
        "text": "\\(x = −1\\)",
        "correct": true,
        "feedback": "Correct. Put \\(y = −1\\) in: \\(−2x − 5 = −3\\), so \\(−2x = 2\\) and \\(x = −1\\)."
      },
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). It puts \\(y = −1\\) in without multiplying by \\(5\\): \\(−2x = −2\\), so \\(x = 1\\)."
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). It forgets to divide by \\(−2\\): \\(x = 2\\)."
      }
    ],
    "retryHint": "Put the given value into the equation. This leaves an equation in the other unknown only. Solve it.",
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the point where a straight line crosses an axis is found by putting \\(y = 0\\) or \\(x = 0\\) in its equation."
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "tier": "C",
    "question": "Find the values of w for which \\(5(w + 4) ≥ −5\\).",
    "options": [
      {
        "text": "\\(w ≥ 3\\)",
        "correct": false,
        "feedback": "Chose \\(w ≥ 3\\). It divides by \\(5\\) and then adds \\(4\\) instead of taking it away: \\(w ≥ 3\\)."
      },
      {
        "text": "\\(w ≥ −5\\)",
        "correct": true,
        "feedback": "Correct. \\(5(w + 4) ≥ −5\\). Divide both sides by \\(5\\): \\(w + 4 ≥ −1\\). Then \\(w ≥ −5\\)."
      },
      {
        "text": "\\(w ≥ −1\\)",
        "correct": false,
        "feedback": "Chose \\(w ≥ −1\\). It ignores the \\(4\\) in the bracket: \\(w ≥ −1\\)."
      },
      {
        "text": "\\(w &gt; −5\\)",
        "correct": false,
        "feedback": "Chose \\(w &gt; −5\\). It gets the right boundary \\(−5\\) but treats \\(≥\\) as \\(&gt;\\), so the boundary value is left out."
      }
    ],
    "retryHint": "Undo the adding or taking away first, then the multiplying or dividing. The sign only changes if you divide by a negative.",
    "backward": "Solving a simple inequality, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the whole-number points inside a shaded region are found using inequalities."
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "tier": "C",
    "question": "Which value of \\(x\\) makes \\(4x + 4 = 8\\) true?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It moves \\(4\\) without changing its sign and gets \\(3\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It ignores the \\(4\\) and gets \\(2\\)."
      },
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\). It takes \\(8\\) from \\(4\\) the wrong way round and gets \\(−1\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = 1\\): \\(4 × 1 + 4 = 8\\), which is true. The other values fail the same check."
      }
    ],
    "retryHint": "Put each value in place of the unknown. The correct value makes both sides equal.",
    "backward": "Substituting a number into an expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter a pair of values is tested in the equation of a line to see whether the point lies on the line."
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "tier": "C",
    "question": "Solve \\(t^{2} − 25 = 0\\).",
    "options": [
      {
        "text": "\\(t = −25\\) or \\(t = 25\\)",
        "correct": false,
        "feedback": "Chose \\(t = −25\\) or \\(t = 25\\). It forgets to take the square root: t = ±\\(25\\)."
      },
      {
        "text": "\\(t = −5\\)",
        "correct": false,
        "feedback": "Chose \\(t = −5\\). It takes only the negative square root: \\(t = −5\\)."
      },
      {
        "text": "\\(t = 5\\)",
        "correct": false,
        "feedback": "Chose \\(t = 5\\). It takes only the positive square root: \\(t = 5\\)."
      },
      {
        "text": "\\(t = −5\\) or \\(t = 5\\)",
        "correct": true,
        "feedback": "Correct. \\(t^{2} − 25 = 0\\). \\(t^{2} = 25\\), so \\(t = 5\\) or \\(t = −5\\). (Also \\(t^{2} − 25 = (t − 5)(t + 5)\\).)"
      }
    ],
    "retryHint": "A difference of two squares factorises into two brackets with the same terms, one with a plus and one with a minus. Then put each bracket equal to zero.",
    "backward": "The difference of two squares, from Chapter 2 (Ch2).",
    "forward": "In a later chapter a circle and a line are drawn together to see how many times they meet."
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "tier": "S",
    "question": "\\(x + y = 5\\) and \\(x − y = −11\\). Write down the value of \\(2x\\).",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It takes one equation away from the other, which gives \\(2y = 16\\), not \\(2x\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It copies the first total, \\(5\\)."
      },
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. Putting the two equations together gives \\(2x = 5 − 11 = −6\\); \\(y\\) drops out."
      },
      {
        "text": "\\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(−11\\). It copies the second total, \\(−11\\)."
      }
    ],
    "backward": "Collecting like terms, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the same skill returns in combining two equations in a single step."
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "tier": "H",
    "question": "Find the larger of two positive numbers that add up to \\(14\\) and multiply to \\(48\\).",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It finds the smaller number instead: \\(6\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It picks a factor pair of \\(48\\), \\(4 × 12\\), without checking that the two numbers add up to \\(14\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. Let the numbers be \\(x\\) and \\(14 − x\\): \\(x(14 − x) = 48\\), so \\(x^{2} − 14x + 48 = 0\\), \\((x − 6)(x − 8) = 0\\). The numbers are \\(6\\) and \\(8\\); the larger is \\(8\\)."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). It picks the factor pair \\(2 × 24\\) of \\(48\\) without checking the sum."
      }
    ],
    "backward": "Expanding a single bracket, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the same skill returns in writing a quadratic from a situation and solving it."
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "tier": "H",
    "question": "A money box holds \\(30\\) coins, all ₹\\(2\\) and ₹\\(5\\) coins, worth ₹\\(120\\) altogether. How many ₹\\(5\\) coins are there?",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It solves correctly but gives the number of ₹\\(2\\) coins, \\(30 − 20\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. Let \\(x\\) be the number at ₹\\(2\\) and \\(y\\) the number at ₹\\(5\\): \\(x + y = 30\\) and \\(2x + 5y = 120\\). Multiply the first by \\(2\\) and take it from the second: \\(3y = 120 − 60 = 60\\), so \\(y = 20\\) and \\(x = 10\\). Check: \\(2 × 10 + 5 × 20 = 120\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It eliminates but keeps \\(5\\) as the coefficient of \\(y\\) instead of \\(5 − 2\\)."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). It assumes every one is worth ₹\\(5\\): \\(120 ÷ 5\\)."
      }
    ],
    "backward": "Writing a word problem as an equation, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter the same skill returns in finding how many of each item from a count and a total value."
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "tier": "S",
    "question": "Which of these says that a number \\(x\\) is at least \\(2\\)?",
    "options": [
      {
        "text": "\\(x ≥ 2\\)",
        "correct": true,
        "feedback": "Correct. \"At least \\(2\\)\" means \\(2\\) or more: \\(x ≥ 2\\)."
      },
      {
        "text": "\\(x &gt; 2\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 2\\). It leaves \\(2\\) itself out, but \"at least \\(2\\)\" allows exactly \\(2\\)."
      },
      {
        "text": "\\(x ≤ 2\\)",
        "correct": false,
        "feedback": "Chose \\(x ≤ 2\\). It says that \\(x\\) is at most \\(2\\)."
      },
      {
        "text": "\\(x &lt; 2\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; 2\\). It says that \\(x\\) is less than \\(2\\)."
      }
    ],
    "backward": "Solving a simple inequality, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter \"at least\" and \"at most\" decide which side of a boundary line a shaded region lies on."
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "tier": "C",
    "question": "For which number \\(k\\) is \\(x^{2} + 30x + k\\) a perfect square?",
    "options": [
      {
        "text": "\\(450\\)",
        "correct": false,
        "feedback": "Chose \\(450\\). It writes the number term of \\((x + 15)^{2}\\) as \\(2 × 15^{2}\\) instead of \\(15^{2}\\)."
      },
      {
        "text": "\\(225\\)",
        "correct": true,
        "feedback": "Correct. A squared bracket expands as \\((x + n)^{2} = x^{2} + 2nx + n^{2}\\). Matching the \\(x\\) terms: \\(2n = 30\\), so \\(n = 15\\) and \\(k = n^{2} = 225\\). Check: \\((x + 15)^{2} = x^{2} + 30x + 225\\)."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It uses the coefficient of \\(x\\), \\(30\\), as \\(k\\); that number is \\(2n\\), not \\(n^{2}\\)."
      },
      {
        "text": "\\(900\\)",
        "correct": false,
        "feedback": "Chose \\(900\\). It squares \\(30\\) without halving it first: \\((30)^{2} = 900\\)."
      }
    ],
    "backward": "Multiplying out brackets, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the same skill again for finding the number that makes a quadratic a perfect square."
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "tier": "T",
    "question": "Solve \\(x^{2} = 4x\\).",
    "options": [
      {
        "text": "\\(x = 0\\) or \\(x = 4\\)",
        "correct": true,
        "feedback": "Correct. Bring everything to one side: \\(x^{2} − 4x = 0\\). Take out the common factor: \\(x(x − 4) = 0\\). So \\(x = 0\\) or \\(x = 4\\). Cancelling \\(x\\) would lose \\(x = 0\\), which is a true solution: \\(0^{2} = 4 × 0\\)."
      },
      {
        "text": "\\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). It cancels \\(x\\) from both sides, which throws away the solution \\(x = 0\\)."
      },
      {
        "text": "\\(x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\). It finds the solution from the factor \\(x\\) but forgets the second factor."
      },
      {
        "text": "\\(x = −4\\) or \\(x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\) or \\(x = 0\\). It writes \\(x(x + 4) = 0\\), keeping the sign of \\(4\\) from the wrong side."
      }
    ],
    "backward": "Taking out a common factor, from Chapter 2 (Ch2).",
    "forward": "In a later chapter the solution \\(x = 0\\) is where the graph of such a quadratic passes through the origin."
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "tier": "H",
    "question": "Working together, two taps fill a tank in \\(15\\) minutes. On its own the second tap takes \\(40\\) minutes longer than the first. How long does the first tap take on its own?",
    "options": [
      {
        "text": "\\(55\\) minutes",
        "correct": false,
        "feedback": "Chose \\(55\\) minutes. It puts the extra \\(40\\) minutes on the joint time instead: \\(15 + 40\\)."
      },
      {
        "text": "\\(20\\) minutes",
        "correct": true,
        "feedback": "Correct. In one minute the first tap does \\(\\frac{1}{x}\\) of the tank and the second tap \\(\\frac{1}{(x + 40)}\\); together \\(\\frac{1}{15}\\). So \\(\\frac{1}{x} + \\frac{1}{(x + 40)} = \\frac{1}{15}\\). Multiply by \\(15x(x + 40)\\): \\(15(x + 40) + 15x = x(x + 40)\\), so \\(x^{2} + 10x − 600 = 0\\), giving \\(x = 20\\) (the other solution is negative). Check: \\(\\frac{1}{20} + \\frac{1}{60} = \\frac{1}{15}\\)."
      },
      {
        "text": "\\(30\\) minutes",
        "correct": false,
        "feedback": "Chose \\(30\\) minutes. It doubles the joint time, \\(2 × 15\\), as if each tap did half the work; the faster tap does more than half. (The equation’s other solution, \\(−30\\), is not a time.)"
      },
      {
        "text": "\\(60\\) minutes",
        "correct": false,
        "feedback": "Chose \\(60\\) minutes. It solves correctly but gives the time for the second tap, \\(20 + 40\\)."
      }
    ],
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "Later in this chapter you use the same skill again for writing a combined-work problem as a fractional equation and solving the quadratic."
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "tier": "H",
    "question": "The rule \\(f = 1.8c + 32\\) changes a Celsius temperature c into a Fahrenheit temperature \\(f\\). At what Celsius temperature is the Fahrenheit reading equal to \\(2\\) times the Celsius reading plus \\(11\\)? Give the answer in °C.",
    "options": [
      {
        "text": "\\(−215\\)",
        "correct": false,
        "feedback": "Chose \\(−215\\). It moves the \\(32\\) across without changing its sign: \\(1.8c − 2c = 11 + 32\\)."
      },
      {
        "text": "\\(−105\\)",
        "correct": false,
        "feedback": "Chose \\(−105\\). It gets \\(−0.2c = −21\\) right but loses the minus sign when solving for c."
      },
      {
        "text": "\\(105\\)",
        "correct": true,
        "feedback": "Correct. Set the two expressions equal: \\(1.8c + 32 = 2c + 11\\). Multiply by \\(5\\) to clear the decimal: \\(9c + 160 = 10c + 55\\), so −\\(c = −105\\) and \\(c = 105\\). Check: \\(f = 1.8 × 105 + 32 = 221\\), and \\(2 × 105 + 11 = 221\\)."
      },
      {
        "text": "\\(−55\\)",
        "correct": false,
        "feedback": "Chose \\(−55\\). It leaves out the + \\(32\\) of the formula: \\(1.8c = 2c + 11\\)."
      }
    ],
    "backward": "Writing a word problem as an equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the point where two straight-line graphs cross is found by setting their equations equal in just this way."
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "tier": "T",
    "question": "Find the values of \\(p\\) for which \\(20 − 3p &lt; −1\\).",
    "options": [
      {
        "text": "\\(p &gt; −7\\)",
        "correct": false,
        "feedback": "Chose \\(p &gt; −7\\). It writes \\(−3p &lt; 21\\), dropping the minus sign of \\(−21\\) when it takes \\(20\\) from both sides, then divides by \\(−3\\) and reverses the sign. \\(20\\) taken from both sides gives \\(−3p &lt; −21\\), so \\(p &gt; 7\\)."
      },
      {
        "text": "\\(p ≥ 7\\)",
        "correct": false,
        "feedback": "Chose \\(p ≥ 7\\). It gets the right boundary \\(7\\) but treats \\(&lt;\\) as \\(≤\\), so the boundary value is included."
      },
      {
        "text": "\\(p &gt; 7\\)",
        "correct": true,
        "feedback": "Correct. \\(20 − 3p &lt; −1\\). Take away \\(20\\) from both sides: \\(−3p &lt; −21\\). Divide by \\(−3\\) and reverse the sign: \\(p &gt; 7\\)."
      },
      {
        "text": "\\(p &lt; 7\\)",
        "correct": false,
        "feedback": "Chose \\(p &lt; 7\\). It divides by \\(−3\\) but leaves the sign as \\(&lt;\\); dividing by a negative number reverses it."
      }
    ],
    "backward": "Solving a simple inequality, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter an inequality is used to describe the values of \\(x\\) for which a graph is above or below a given line."
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "tier": "H",
    "question": "A positive number added to its own square gives \\(19\\). Find the number exactly.",
    "options": [
      {
        "text": "\\(x = \\frac{(−1 + \\sqrt{77})}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(x + x^{2} = 19\\) gives \\(x^{2} + x − 19 = 0\\), so \\(a = 1\\), \\(b = 1\\), \\(c = −19\\). \\(b^{2} − 4ac = 1 + 76 = 77\\). \\(x = \\frac{(−1 \\pm \\sqrt{77})}{2}\\), and only \\(\\frac{(−1 + \\sqrt{77})}{2}\\) is positive."
      },
      {
        "text": "\\(x = \\sqrt{19}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{19}\\). It leaves out the \\(x\\) term and solves \\(x^{2} = 19\\)."
      },
      {
        "text": "\\(x = \\frac{(1 + \\sqrt{77})}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{(1 + \\sqrt{77})}{2}\\). It uses b instead of −b at the start of the formula; this value does not satisfy \\(x^{2} + x = 19\\)."
      },
      {
        "text": "\\(x = −1 + \\sqrt{77}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1 + \\sqrt{77}\\). It forgets to divide the whole top by \\(2a = 2\\)."
      }
    ],
    "backward": "Writing a word problem as an equation, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter the same skill returns in forming a quadratic from words and solving it with the formula."
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "tier": "H",
    "question": "Arjun and Kavya live \\(51\\) km apart. Arjun sets off walking towards Kavya's home at \\(6\\) km/h. \\(1\\) hour later Kavya cycles towards Arjun at \\(9\\) km/h. For how many hours does Kavya cycle before they meet?",
    "options": [
      {
        "text": "\\(15\\) hours",
        "correct": false,
        "feedback": "Chose \\(15\\) hours. It uses the difference of the speeds, \\(9 − 6\\), as if one were catching the other up."
      },
      {
        "text": "\\(5\\) hours",
        "correct": false,
        "feedback": "Chose \\(5\\) hours. It leaves the first traveller out after the head start: \\(9T = 51 − 6\\)."
      },
      {
        "text": "\\(4\\) hours",
        "correct": false,
        "feedback": "Chose \\(4\\) hours. It solves correctly but counts from the first start, giving \\(3 + 1\\)."
      },
      {
        "text": "\\(3\\) hours",
        "correct": true,
        "feedback": "Correct. In the head start the first traveller covers \\(6 × 1 = 6\\) km, leaving \\(45\\) km. After that the gap closes at \\(6 + 9 = 15\\) km/h, so \\(15T = 45\\) and \\(T = 3\\). Check: \\(6 + 15 × 3 = 51\\)."
      }
    ],
    "backward": "Writing a word problem as an equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the meeting time is read off a distance–time graph where the two journeys cross."
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "tier": "S",
    "question": "Find \\(x\\) when \\(5 = \\frac{x}{3}\\).",
    "options": [
      {
        "text": "\\(x = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = 8\\). It moves the \\(3\\) across as though it were joined on: \\(x = 5 + 3 = 8\\)."
      },
      {
        "text": "\\(x = 15\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{x}{3} = 5\\), so \\(x = 5 × 3 = 15\\)."
      },
      {
        "text": "\\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 5\\). It copies the \\(5\\) and leaves the ÷\\(3\\) undone."
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). It takes the \\(3\\) away instead of multiplying by it: \\(x = 5 − 3 = 2\\)."
      }
    ],
    "backward": "Solving a one-step equation with the inverse operation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter reading an input from \\(\\frac{f(x)}{4} = 11\\) on a function machine starts from a one-step equation like this."
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "tier": "T",
    "question": "Find the value of t: \\(2t + 5 = 3t + 11\\).",
    "options": [
      {
        "text": "\\(t = −16\\)",
        "correct": false,
        "feedback": "Chose \\(t = −16\\). It moves \\(5\\) across without changing its sign: −\\(t = 16\\), so \\(t = −16\\)."
      },
      {
        "text": "\\(t = −6\\)",
        "correct": true,
        "feedback": "Correct. \\(2t + 5 = 3t + 11\\). Take away \\(3t\\) from both sides: −\\(t + 5 = 11\\). Take away \\(5\\) on both sides: −\\(t = 6\\). Divide by \\(−1\\): \\(t = −6\\)."
      },
      {
        "text": "\\(t = 3\\)",
        "correct": false,
        "feedback": "Chose \\(t = 3\\). It collects the numbers but leaves \\(3t\\) on the right: \\(2t = 6\\), so \\(t = 3\\)."
      },
      {
        "text": "\\(t = 6\\)",
        "correct": false,
        "feedback": "Chose \\(t = 6\\). It takes \\(11\\) from \\(5\\) the wrong way round: −\\(t = −6\\), so \\(t = 6\\)."
      }
    ],
    "backward": "Collecting like terms, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the same skill returns in solving an equation with \\(x\\) on both sides."
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "tier": "T",
    "question": "Solve \\(x^{2} − 12x = 19\\), giving exact answers.",
    "options": [
      {
        "text": "\\(x = 6 \\pm \\sqrt{55}\\)",
        "correct": true,
        "feedback": "Correct. First make one side zero: \\(x^{2} − 12x − 19 = 0\\), so \\(a = 1\\), \\(b = −12\\), \\(c = −19\\). \\(b^{2} − 4ac = 144 + 76 = 220\\), and \\(\\sqrt{220} = 2\\sqrt{55}\\). So \\(x = \\frac{(12 \\pm 2\\sqrt{55})}{2} = 6 \\pm \\sqrt{55}\\)."
      },
      {
        "text": "\\(x = −6 \\pm \\sqrt{55}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6 \\pm \\sqrt{55}\\). It uses b instead of −b at the start of the formula."
      },
      {
        "text": "\\(x = 12 \\pm 2\\sqrt{55}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 12 \\pm 2\\sqrt{55}\\). It forgets to divide the whole top by \\(2a = 2\\)."
      },
      {
        "text": "\\(x = 6 \\pm \\sqrt{17}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6 \\pm \\sqrt{17}\\). It uses \\(c = 19\\) straight from the question; the equation must be \\(x^{2} − 12x − 19 = 0\\) first, so \\(c = −19\\)."
      }
    ],
    "backward": "Simplifying a square root such as \\(\\sqrt{20}\\), from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you use the same skill again for rearranging to \\(ax^{2} + bx + c = 0\\) before using the formula."
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "tier": "H",
    "question": "Eshan compares two phone plans. Plan A costs ₹\\(99\\) a month plus ₹\\(12\\) for each GB of data. Plan B costs ₹\\(259\\) a month plus ₹\\(4\\) for each GB. What is the smallest whole number of GB in a month for which plan B is cheaper?",
    "options": [
      {
        "text": "\\(20\\) GB",
        "correct": false,
        "feedback": "Chose \\(20\\) GB. It finds where the two cost the same, \\(20\\); at exactly \\(20\\) they are equal, so B is not yet cheaper."
      },
      {
        "text": "\\(19\\) GB",
        "correct": false,
        "feedback": "Chose \\(19\\) GB. It turns the inequality round, so it finds the last value at which plan A is cheaper."
      },
      {
        "text": "\\(21\\) GB",
        "correct": true,
        "feedback": "Correct. B is cheaper when \\(259 + 4g &lt; 99 + 12g\\), that is \\(8g &gt; 160\\), so \\(g &gt; 20\\). At \\(g = 20\\) the costs are equal \\((\\)₹\\(339)\\), so the smallest whole number is \\(21\\)."
      },
      {
        "text": "\\(40\\) GB",
        "correct": false,
        "feedback": "Chose \\(40\\) GB. It uses only the second rate, ₹\\(4\\), instead of the difference in rates."
      }
    ],
    "backward": "Solving a simple inequality, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you use the same skill again for comparing two cost rules with an inequality and taking the next whole number."
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "tier": "H",
    "question": "Omar builds a rectangular pen against a long wall, so fencing is needed on three sides only. \\(46\\) m of fencing is used and the pen has area \\(180\\) m². The side along the wall is the longest side. How long is each side that meets the wall?",
    "options": [
      {
        "text": "\\(18\\) m",
        "correct": false,
        "feedback": "Chose \\(18\\) m. It takes the other solution, \\(18\\) m; then the side along the wall would be \\(10\\) m, shorter than \\(18\\) m."
      },
      {
        "text": "\\(36\\) m",
        "correct": false,
        "feedback": "Chose \\(36\\) m. It solves correctly but gives the side along the wall, \\(46 − 2 × 5\\)."
      },
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. It gives the two sides that meet the wall together, \\(2 × 5\\), instead of one of them."
      },
      {
        "text": "\\(5\\) m",
        "correct": true,
        "feedback": "Correct. Let each side meeting the wall be \\(x\\) m; the other side is \\((46 − 2x)\\) m. So \\(x(46 − 2x) = 180\\): \\(2x^{2} − 46x + 180 = 0\\), which gives \\(x = 5\\) or \\(x = 18\\). With \\(x = 18\\) the long side would be \\(10\\) m, which is not the longest, so \\(x = 5\\) m (the sides are \\(5\\) m, \\(5\\) m and \\(36\\) m)."
      }
    ],
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "Later in this chapter you use the same skill again for writing a fencing problem as a quadratic and choosing the root that fits the condition."
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "tier": "H",
    "question": "The digits of a two-digit number add up to \\(8\\). When the digits are swapped, the new number is \\(18\\) more than the original. What is the original number?",
    "options": [
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). It finds the digits \\(3\\) and \\(5\\) but gives the number after the swap, \\(53\\)."
      },
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. Write the number as \\(10a + b\\). Then \\(a + b = 8\\), and \\((10b + a) − (10a + b) = 9(b − a) = 18\\), so \\(b − a = 2\\). Solving together: \\(a = 3\\), \\(b = 5\\), so the number is \\(35\\). Check: \\(53 − 35 = 18\\)."
      },
      {
        "text": "\\(88\\)",
        "correct": false,
        "feedback": "Chose \\(88\\). It gives the original plus the swapped number, which is always \\(11\\) × the digit sum, \\(11 × 8\\)."
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). It goes the wrong way: it takes \\(18\\) from the original, but the swapped number is the bigger one."
      }
    ],
    "backward": "Collecting like terms, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the two conditions are drawn as straight lines and the digits are read from where they cross."
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "tier": "H",
    "question": "Jay's four test marks are \\(40\\), \\(62\\), \\(87\\) and \\(62\\). The final exam counts twice, so the average is taken over six marks. The target is an average of at least \\(70\\). What is the lowest whole-number mark that reaches it in the final exam?",
    "options": [
      {
        "text": "\\(85\\)",
        "correct": true,
        "feedback": "Correct. Average over \\(6\\) marks: \\(\\frac{(251 + 2x)}{6} ≥ 70\\), so \\(251 + 2x ≥ 420\\), \\(2x ≥ 169\\) and \\(x ≥ \\frac{169}{2}\\). The lowest whole-number mark is \\(85\\). Check: \\(\\frac{(251 + 170)}{6} = \\frac{421}{6} ≥ 70\\)."
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). It rounds \\(\\frac{169}{2}\\) down to \\(84\\); that falls short, so the mark must be rounded up."
      },
      {
        "text": "\\(169\\)",
        "correct": false,
        "feedback": "Chose \\(169\\). It counts the mark twice in the total but forgets the \\(2\\) in \\(2x\\): \\(x ≥ 169\\)."
      },
      {
        "text": "\\(99\\)",
        "correct": false,
        "feedback": "Chose \\(99\\). It counts the final exam only once: the total must reach \\(350\\)."
      }
    ],
    "backward": "Rounding to a whole number in a real situation, from earlier years.",
    "forward": "In a later chapter the same rounding-up step finds the first term of a sequence that passes a target."
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "tier": "H",
    "question": "A number greater than \\(1\\) is added to its reciprocal, and the answer is \\(\\frac{74}{35}\\). What is the number?",
    "options": [
      {
        "text": "\\(\\frac{39}{35}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{39}{35}\\). It takes the reciprocal to be \\(1\\), so \\(x + 1 = \\frac{74}{35}\\)."
      },
      {
        "text": "\\(\\frac{37}{35}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{37}{35}\\). It assumes the number and its reciprocal are equal, so \\(2x = \\frac{74}{35}\\)."
      },
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{7}\\). It finds the other solution of the quadratic, \\(\\frac{5}{7}\\), but that is less than \\(1\\)."
      },
      {
        "text": "\\(\\frac{7}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(x + \\frac{1}{x} = \\frac{74}{35}\\). Multiply by \\(35x\\): \\(35x^{2} − 74x + 35 = 0\\), which factorises as \\((5x − 7)(7x − 5) = 0\\). So \\(x = \\frac{7}{5}\\) or \\(x = \\frac{5}{7}\\); the number greater than \\(1\\) is \\(\\frac{7}{5}\\). Check: \\(\\frac{7}{5} + \\frac{5}{7} = \\frac{74}{35}\\)."
      }
    ],
    "backward": "Adding algebraic fractions, from Chapter 3 (Ch3).",
    "forward": "In a later chapter the graph of \\(y = x + \\frac{1}{x}\\) is drawn, and this equation is where it meets a horizontal line."
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "tier": "H",
    "question": "A ball is thrown straight up. Its height after t seconds is \\(h = 25t − 5t^{2}\\) metres. At what times is the ball \\(20\\) m above the ground?",
    "options": [
      {
        "text": "\\(t = \\frac{4}{5}\\) s only",
        "correct": false,
        "feedback": "Chose \\(t = \\frac{4}{5}\\) s only. It ignores the squared part and solves \\(25t = 20\\) instead."
      },
      {
        "text": "\\(t = 4\\) s only",
        "correct": false,
        "feedback": "Chose \\(t = 4\\) s only. It keeps only the later solution; the earlier one, on the way up, is just as real."
      },
      {
        "text": "\\(t = −4\\) s and \\(t = −1\\) s",
        "correct": false,
        "feedback": "Chose \\(t = −4\\) s and \\(t = −1\\) s. It writes the equation as \\(5t^{2} + 25t + 20 = 0\\), losing the minus sign on \\(25t\\)."
      },
      {
        "text": "\\(t = 1\\) s and \\(t = 4\\) s",
        "correct": true,
        "feedback": "Correct. Set \\(h = 20\\): \\(25t − 5t^{2} = 20\\), so \\(5t^{2} − 25t + 20 = 0\\). Divide by \\(5\\): \\(t^{2} − 5t + 4 = 0\\), \\((t − 1)(t − 4) = 0\\). Both times are positive: the ball is at \\(20\\) m at \\(t = 1\\) s on the way up and at \\(t = 4\\) s on the way down."
      }
    ],
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "In a later chapter the two times are read off the graph of height against time, where the curve meets a horizontal line."
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Two numbers have sum \\(7\\) and difference \\(5\\). What is twice the smaller number?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It copies the difference, \\(5\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It finds twice the larger number: \\(12\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. Twice the smaller number is the sum take away the difference: \\(7 − 5 = 2\\); the numbers themselves are \\(6\\) and \\(1\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It copies the sum, \\(7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for combining two equations in a single step.",
    "forward": "In a later chapter the point where two straight lines cross is found by solving their equations together."
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Find the smaller of two consecutive positive integers whose product is \\(210\\).",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. Let the smaller integer be \\(n\\): \\(n(n + 1) = 210\\), \\(n^{2} + n − 210 = 0\\), \\((n − 14)(n + 15) = 0\\). \\(n = 14\\) (the other solution is negative)."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). It finds the larger integer instead: \\(15\\)."
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). It is the integer before the smaller one: \\(13\\)."
      },
      {
        "text": "\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(29\\). It finds the sum of the two integers instead of the smaller one: \\(14 + 15 = 29\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a quadratic from a situation and solving it.",
    "forward": "In a later chapter the \\(x\\)-values where a curve crosses the \\(x\\)-axis are found by solving a quadratic equation."
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Work out \\(p\\) when \\(4(p − 6) = (p − 9)\\).",
    "options": [
      {
        "text": "\\(p = 5\\)",
        "correct": true,
        "feedback": "Correct. \\(4(p − 6) = (p − 9)\\). Expand both brackets: \\(4p − 24 = p − 9\\). Collect: \\(3p = 15\\). Divide by \\(3\\): \\(p = 5\\)."
      },
      {
        "text": "\\(p = 3\\)",
        "correct": false,
        "feedback": "Chose \\(p = 3\\). It moves \\(p\\) to the left without changing its sign: \\(5p = 15\\), so \\(p = 3\\)."
      },
      {
        "text": "\\(p = −1\\)",
        "correct": false,
        "feedback": "Chose \\(p = −1\\). It expands the left bracket as \\(4p − 6\\) (only the \\(p\\) is multiplied): \\(3p = −3\\), so \\(p = −1\\)."
      },
      {
        "text": "\\(p = −5\\)",
        "correct": false,
        "feedback": "Chose \\(p = −5\\). It moves the numbers the wrong way round: \\(3p = −15\\), so \\(p = −5\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving an equation with \\(x\\) on both sides.",
    "forward": "In a later chapter the break-even point of two cost lines is found by setting their equations equal."
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "\\(x^{2} − 22x + k\\) can be written as \\((x − n)^{2}\\) for some number \\(n\\). What is \\(k\\)?",
    "options": [
      {
        "text": "\\(484\\)",
        "correct": false,
        "feedback": "Chose \\(484\\). It squares \\(22\\) without halving it first: \\((22)^{2} = 484\\)."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). It halves \\(22\\) to get \\(11\\) but forgets to square it."
      },
      {
        "text": "\\(121\\)",
        "correct": true,
        "feedback": "Correct. A squared bracket expands as \\((x − n)^{2} = x^{2} − 2nx + n^{2}\\). Matching the \\(x\\) terms: \\(2n = 22\\), so \\(n = 11\\) and \\(k = n^{2} = 121\\). Check: \\((x − 11)^{2} = x^{2} − 22x + 121\\)."
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). It uses the coefficient of \\(x\\), \\(22\\), as \\(k\\); that number is \\(2n\\), not \\(n^{2}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the number that makes a quadratic a perfect square.",
    "forward": "In a later chapter a perfect-square quadratic is one whose graph just touches the \\(x\\)-axis."
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "A farmer fences a rectangular plot beside a straight river, with no fence along the river. She uses \\(56\\) m of fence and encloses \\(192\\) m². The river side is longer than each of the other sides. Find the length of each side at right angles to the river.",
    "options": [
      {
        "text": "\\(48\\) m",
        "correct": false,
        "feedback": "Chose \\(48\\) m. It solves correctly but gives the side along the river, \\(56 − 2 × 4\\)."
      },
      {
        "text": "\\(4\\) m",
        "correct": true,
        "feedback": "Correct. Let each side meeting the river be \\(x\\) m; the other side is \\((56 − 2x)\\) m. So \\(x(56 − 2x) = 192\\): \\(2x^{2} − 56x + 192 = 0\\), which gives \\(x = 4\\) or \\(x = 24\\). With \\(x = 24\\) the long side would be \\(8\\) m, which is not the longest, so \\(x = 4\\) m (the sides are \\(4\\) m, \\(4\\) m and \\(48\\) m)."
      },
      {
        "text": "\\(12\\) m",
        "correct": false,
        "feedback": "Chose \\(12\\) m. It fences all four sides, so it solves \\(x(28 − x) = 192\\)."
      },
      {
        "text": "\\(24\\) m",
        "correct": false,
        "feedback": "Chose \\(24\\) m. It takes the other solution, \\(24\\) m; then the side along the river would be \\(8\\) m, shorter than \\(24\\) m."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a fencing problem as a quadratic and choosing the root that fits the condition.",
    "forward": "In a later chapter the largest area such a fence can enclose is found from the top of the graph of \\(A = x\\)(L − \\(2x\\))."
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "A school sold \\(24\\) tickets for a concert: student tickets at ₹\\(60\\) and adult tickets at ₹\\(90\\). The takings were ₹\\(2070\\). How many adult tickets were sold?",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": true,
        "feedback": "Correct. Let \\(x\\) be the number at ₹\\(60\\) and \\(y\\) the number at ₹\\(90\\): \\(x + y = 24\\) and \\(60x + 90y = 2070\\). Multiply the first by \\(60\\) and take it from the second: \\(30y = 2070 − 1440 = 630\\), so \\(y = 21\\) and \\(x = 3\\). Check: \\(60 × 3 + 90 × 21 = 2070\\)."
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). It assumes every one is worth ₹\\(90\\): \\(2070 ÷ 90\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It solves correctly but gives the number of ₹\\(60\\) tickets, \\(24 − 21\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It eliminates but keeps \\(90\\) as the coefficient of \\(y\\) instead of \\(90 − 60\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many of each item from a count and a total value.",
    "forward": "In a later chapter the two conditions are drawn as straight lines and the answer is where they cross."
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Two printers working together finish a print job in \\(21\\) minutes. The older printer alone would take \\(40\\) minutes longer than the newer one. How many minutes would the newer printer take alone?",
    "options": [
      {
        "text": "\\(70\\) minutes",
        "correct": false,
        "feedback": "Chose \\(70\\) minutes. It solves correctly but gives the time for the older printer, \\(30 + 40\\)."
      },
      {
        "text": "\\(61\\) minutes",
        "correct": false,
        "feedback": "Chose \\(61\\) minutes. It puts the extra \\(40\\) minutes on the joint time instead: \\(21 + 40\\)."
      },
      {
        "text": "\\(28\\) minutes",
        "correct": false,
        "feedback": "Chose \\(28\\) minutes. It takes the other solution of the quadratic, \\(−28\\), and drops its minus sign."
      },
      {
        "text": "\\(30\\) minutes",
        "correct": true,
        "feedback": "Correct. In one minute the newer printer does \\(\\frac{1}{x}\\) of the job and the older printer \\(\\frac{1}{(x + 40)}\\); together \\(\\frac{1}{21}\\). So \\(\\frac{1}{x} + \\frac{1}{(x + 40)} = \\frac{1}{21}\\). Multiply by \\(21x(x + 40)\\): \\(21(x + 40) + 21x = x(x + 40)\\), so \\(x^{2} − 2x − 840 = 0\\), giving \\(x = 30\\) (the other solution is negative). Check: \\(\\frac{1}{30} + \\frac{1}{70} = \\frac{1}{21}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a combined-work problem as a fractional equation and solving the quadratic.",
    "forward": "In a later chapter equations like this are solved on a graph, where a curve meets a horizontal line."
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Find the exact solutions of \\(x^{2} + 8x = 6\\).",
    "options": [
      {
        "text": "\\(x = −4 \\pm \\sqrt{22}\\)",
        "correct": true,
        "feedback": "Correct. First make one side zero: \\(x^{2} + 8x − 6 = 0\\), so \\(a = 1\\), \\(b = 8\\), \\(c = −6\\). \\(b^{2} − 4ac = 64 + 24 = 88\\), and \\(\\sqrt{88} = 2\\sqrt{22}\\). So \\(x = \\frac{(−8 \\pm 2\\sqrt{22})}{2} = −4 \\pm \\sqrt{22}\\)."
      },
      {
        "text": "\\(x = 4 \\pm \\sqrt{22}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4 \\pm \\sqrt{22}\\). It uses b instead of −b at the start of the formula."
      },
      {
        "text": "\\(x = −4 \\pm \\sqrt{10}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4 \\pm \\sqrt{10}\\). It uses \\(c = 6\\) straight from the question; the equation must be \\(x^{2} + 8x − 6 = 0\\) first, so \\(c = −6\\)."
      },
      {
        "text": "\\(x = −8 \\pm 2\\sqrt{22}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −8 \\pm 2\\sqrt{22}\\). It forgets to divide the whole top by \\(2a = 2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rearranging to \\(ax^{2} + bx + c = 0\\) before using the formula.",
    "forward": "In a later chapter an equation such as \\(x^{2} − 2x = 5\\) is solved on a graph by drawing \\(y = x^{2} − 2x\\) and the line \\(y = 5\\)."
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Gym A charges a joining fee of ₹\\(990\\) and ₹\\(160\\) a visit. Gym B charges ₹\\(1470\\) to join and ₹\\(80\\) a visit. What is the least whole number of visits for which gym B costs less?",
    "options": [
      {
        "text": "\\(3\\) visits",
        "correct": false,
        "feedback": "Chose \\(3\\) visits. It uses only the first rate, ₹\\(160\\), instead of the difference in rates."
      },
      {
        "text": "\\(5\\) visits",
        "correct": false,
        "feedback": "Chose \\(5\\) visits. It turns the inequality round, so it finds the last value at which gym A is cheaper."
      },
      {
        "text": "\\(6\\) visits",
        "correct": false,
        "feedback": "Chose \\(6\\) visits. It finds where the two cost the same, \\(6\\); at exactly \\(6\\) they are equal, so B is not yet cheaper."
      },
      {
        "text": "\\(7\\) visits",
        "correct": true,
        "feedback": "Correct. B is cheaper when \\(1470 + 80g &lt; 990 + 160g\\), that is \\(80g &gt; 480\\), so \\(g &gt; 6\\). At \\(g = 6\\) the costs are equal \\((\\)₹\\(1950)\\), so the smallest whole number is \\(7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two cost rules with an inequality and taking the next whole number.",
    "forward": "In a later chapter the two costs are drawn as straight lines and the cheaper plan is the lower line."
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "The product of a positive number and the number \\(1\\) more than it is \\(18\\). Find the positive number exactly.",
    "options": [
      {
        "text": "\\(x = \\frac{(1 + \\sqrt{73})}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{(1 + \\sqrt{73})}{2}\\). It uses b instead of −b at the start of the formula; this value does not satisfy \\(x^{2} + x = 18\\)."
      },
      {
        "text": "\\(x = −1 + \\sqrt{73}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1 + \\sqrt{73}\\). It forgets to divide the whole top by \\(2a = 2\\)."
      },
      {
        "text": "\\(x = \\frac{(−1 + \\sqrt{73})}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(x(x + 1) = 18\\) gives \\(x^{2} + x − 18 = 0\\), so \\(a = 1\\), \\(b = 1\\), \\(c = −18\\). \\(b^{2} − 4ac = 1 + 72 = 73\\). \\(x = \\frac{(−1 \\pm \\sqrt{73})}{2}\\), and only \\(\\frac{(−1 + \\sqrt{73})}{2}\\) is positive."
      },
      {
        "text": "\\(x = \\sqrt{18}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{18}\\). It leaves out the \\(x\\) term and solves \\(x^{2} = 18\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for forming a quadratic from words and solving it with the formula.",
    "forward": "In a later chapter the positive solution is read from where the graph of \\(y = x^{2} + x\\) meets a horizontal line."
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
  title: "Equations and Inequalities — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 35-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every equations and inequalities cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 35 minutes for them. Some are quick one-step questions that should take well under a minute; others are longer problems that can take three or four minutes, so plan your time. Four of the questions are traps: they hide a common pitfall, so read each one carefully before you answer. The last four diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, mark it, move on, and come back. A wrong answer here shows which pitfalls still catch you, so it is useful information.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 2100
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
