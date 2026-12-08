// Equations and Inequalities — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-equations-inequalities-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch6EquationsInequalitiesL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-6-equations-inequalities";
const CHAPTER_NAME = "Equations and Inequalities";
const LEVEL = 3;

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
    "question": "The expressions \\(5x + 4\\) and \\(4x + 13\\) are equal. What is the value of \\(x\\)?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). It moves \\(4x\\) without changing its sign: \\(9x = 9\\), so \\(x = 1\\).",
        "misconceptionId": "G9-SIGN:w1-A"
      },
      {
        "text": "\\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−9\\). It takes \\(13\\) from \\(4\\) the wrong way round: \\(x = −9\\).",
        "misconceptionId": "G9-ROUND:w1-B"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). It moves \\(4\\) without changing its sign: \\(x = 17\\).",
        "misconceptionId": "G9-SIGN:w1-C"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Put the expressions equal: \\(5x + 4 = 4x + 13\\). Then \\(x = 9\\)."
      }
    ],
    "retryHint": "Make the two expressions equal to each other, then solve the equation for the unknown.",
    "backward": "Collecting like terms, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the break-even point of two cost lines is found by setting their equations equal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w1-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Sign Error (Negative Numbers) — It moves \\(4x\\) without changing its sign: \\(9x = 9\\), so \\(x = 1\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-ROUND:w1-B",
        "description": "Chose \\(−9\\)",
        "rootCause": "Rounding or Significant Figures Error — It takes \\(13\\) from \\(4\\) the wrong way round: \\(x = −9\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-SIGN:w1-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Sign Error (Negative Numbers) — It moves \\(4\\) without changing its sign: \\(x = 17\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve \\((x + 4)(5x + 4) = 0\\).",
    "options": [
      {
        "text": "\\(x = −4\\) or \\(x = \\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\) or \\(x = \\frac{4}{5}\\). It does not change the sign of \\(4\\) when moving it across: \\(x = \\frac{4}{5}\\).",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(x = −4\\) or \\(x\\) = −\\(\\frac{4}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 4)(5x + 4) = 0\\). If a product is zero, one factor is zero: \\(x + 4 = 0\\) gives \\(x = −4\\), and \\(5x + 4 = 0\\) gives \\(x\\) = −\\(\\frac{4}{5}\\)."
      },
      {
        "text": "\\(x = −4\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\). It forgets to divide by \\(5\\) in the second bracket: \\(5x = −4\\) is read as \\(x = −4\\).",
        "misconceptionId": "G9-INCOMPLETE:w2-C"
      },
      {
        "text": "\\(x\\) = −\\(\\frac{4}{5}\\) or \\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) = −\\(\\frac{4}{5}\\) or \\(x = 4\\). It reads the first bracket the wrong way: \\(x = 4\\) instead of \\(x = −4\\).",
        "misconceptionId": "G9-WRONGOP:w2-D"
      }
    ],
    "retryHint": "If two factors multiply to give zero, one of them must be zero. Put each factor equal to zero and solve.",
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "In a later chapter an equation such as \\(x^{2} = x + 6\\) is solved by finding where a curve and a line meet.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose \\(x = −4\\) or \\(x = \\frac{4}{5}\\)",
        "rootCause": "Sign Error (Negative Numbers) — It does not change the sign of \\(4\\) when moving it across: \\(x = \\frac{4}{5}\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w2-C",
        "description": "Chose \\(x = −4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets to divide by \\(5\\) in the second bracket: \\(5x = −4\\) is read as \\(x = −4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:w2-D",
        "description": "Chose \\(x\\) = −\\(\\frac{4}{5}\\) or \\(x = 4\\)",
        "rootCause": "Wrong Operation Substituted — It reads the first bracket the wrong way: \\(x = 4\\) instead of \\(x = −4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Solve \\(\\frac{16}{(x + 5)} = 2\\).",
    "options": [
      {
        "text": "\\(x = 13\\)",
        "correct": false,
        "feedback": "Chose \\(x = 13\\). It finds \\(x + 5 = 8\\) and then moves \\(5\\) without changing its sign: \\(x = 13\\).",
        "misconceptionId": "G9-SIGN:w3-A"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{16}{(x + 5)} = 2\\). Multiply both sides by \\((x + 5)\\): \\(16 = 2(x + 5)\\). Divide by \\(2\\): \\(8 = x + 5\\), so \\(x = 3\\)."
      },
      {
        "text": "\\(x = 27\\)",
        "correct": false,
        "feedback": "Chose \\(x = 27\\). It times \\(16\\) by \\(2\\) instead of dividing: \\(x + 5 = 32\\), so \\(x = 27\\).",
        "misconceptionId": "G9-OPSWAP:w3-C"
      },
      {
        "text": "\\(x = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = 8\\). It forgets the \\(5\\) in the denominator: \\(x = 8\\).",
        "misconceptionId": "G9-FRACTION:w3-D"
      }
    ],
    "retryHint": "Multiply both sides by the whole denominator, put brackets round it, multiply out and then solve.",
    "backward": "Writing a proportion as an equation, from Chapter 5 (Ch5).",
    "forward": "In a later chapter the points where a line meets a curve are found by solving a linear and a quadratic equation together.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w3-A",
        "description": "Chose \\(x = 13\\)",
        "rootCause": "Sign Error (Negative Numbers) — It finds \\(x + 5 = 8\\) and then moves \\(5\\) without changing its sign: \\(x = 13\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OPSWAP:w3-C",
        "description": "Chose \\(x = 27\\)",
        "rootCause": "Wrong Operation Substituted — It times \\(16\\) by \\(2\\) instead of dividing: \\(x + 5 = 32\\), so \\(x = 27\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-FRACTION:w3-D",
        "description": "Chose \\(x = 8\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It forgets the \\(5\\) in the denominator: \\(x = 8\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Simplify \\(x = \\frac{(8 \\pm \\sqrt{8})}{2}\\).",
    "options": [
      {
        "text": "\\(x = 4 \\pm \\sqrt{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{8} = 2\\sqrt{2}\\), so \\(x = \\frac{(8 \\pm 2\\sqrt{2})}{2} = 4 \\pm \\sqrt{2}\\)."
      },
      {
        "text": "\\(x = 8 \\pm \\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 8 \\pm \\sqrt{2}\\). It divides only the root part by \\(2\\): \\(x = 8 \\pm 1\\sqrt{2}\\).",
        "misconceptionId": "G9-RATIO:w4-B"
      },
      {
        "text": "\\(x = −4 \\pm \\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4 \\pm \\sqrt{2}\\). It puts a minus sign in front of the \\(8\\), as if it were the −b of the formula; the \\(8\\) here is already the top of the answer.",
        "misconceptionId": "G9-FRACTION:w4-C"
      },
      {
        "text": "\\(x = 4 \\pm 2\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4 \\pm 2\\sqrt{2}\\). It divides only the first term by \\(2\\): \\(x = 4 \\pm 2\\sqrt{2}\\).",
        "misconceptionId": "G9-QUADRATIC:w4-D"
      }
    ],
    "retryHint": "Simplify the square root by taking out its largest square factor, then divide every term on top by the same number if you can.",
    "backward": "Simplifying a square root such as \\(\\sqrt{20}\\), from Chapter 1 (Ch1).",
    "forward": "In a later chapter the quadratic formula finds where a curve crosses the \\(x\\)-axis when the answers are not whole numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w4-B",
        "description": "Chose \\(x = 8 \\pm \\sqrt{2}\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It divides only the root part by \\(2\\): \\(x = 8 \\pm 1\\sqrt{2}\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-FRACTION:w4-C",
        "description": "Chose \\(x = −4 \\pm \\sqrt{2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It puts a minus sign in front of the \\(8\\), as if it were the −b of the formula; the \\(8\\) here is already the top of the answer.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-QUADRATIC:w4-D",
        "description": "Chose \\(x = 4 \\pm 2\\sqrt{2}\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It divides only the first term by \\(2\\): \\(x = 4 \\pm 2\\sqrt{2}\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "The equations \\(y = 2x − 6\\) and \\(3x + 3y = 27\\) are true at the same time. Find \\(x\\) and \\(y\\).",
    "options": [
      {
        "text": "\\(x = 4\\), \\(y = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\), \\(y = 5\\). It finds both values but swaps them: \\(x\\) and \\(y\\) are the wrong way round.",
        "misconceptionId": "G9-ROUND:w5-A"
      },
      {
        "text": "\\(x = 5\\), \\(y = 16\\)",
        "correct": false,
        "feedback": "Chose \\(x = 5\\), \\(y = 16\\). It finds \\(x = 5\\) but changes the sign of \\(−6\\) when finding \\(y\\): \\(y = 16\\).",
        "misconceptionId": "G9-SIGN:w5-B"
      },
      {
        "text": "\\(x = 5\\), \\(y = 4\\)",
        "correct": true,
        "feedback": "Correct. Put \\(y = 2x − 6\\) into \\(3x + 3y = 27\\): \\(3x + 3(2x − 6) = 27\\), so \\(9x − 18 = 27\\), \\(x = 5\\). Then \\(y = 4\\)."
      },
      {
        "text": "\\(x = 1\\), \\(y = −4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\), \\(y = −4\\). It moves \\(−18\\) across without changing its sign: \\(9x = 9\\), so \\(x = 1\\), and then \\(y = −4\\).",
        "misconceptionId": "G9-REARRANGE:w5-D"
      }
    ],
    "retryHint": "Make the number in front of one unknown the same in both equations, then add or subtract to remove it. Or put one equation into the other.",
    "backward": "Solving a linear equation in one unknown, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the equation of a line through two points is found by solving two equations for the gradient and the intercept.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:w5-A",
        "description": "Chose \\(x = 4\\), \\(y = 5\\)",
        "rootCause": "Rounding or Significant Figures Error — It finds both values but swaps them: \\(x\\) and \\(y\\) are the wrong way round.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-SIGN:w5-B",
        "description": "Chose \\(x = 5\\), \\(y = 16\\)",
        "rootCause": "Sign Error (Negative Numbers) — It finds \\(x = 5\\) but changes the sign of \\(−6\\) when finding \\(y\\): \\(y = 16\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-REARRANGE:w5-D",
        "description": "Chose \\(x = 1\\), \\(y = −4\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves \\(−18\\) across without changing its sign: \\(9x = 9\\), so \\(x = 1\\), and then \\(y = −4\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "On a number line there is a closed circle at \\(7\\) with the arrow pointing left. Which inequality is this?",
    "options": [
      {
        "text": "\\(x &lt; 7\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; 7\\). It reads the circle wrongly: an open circle means the end value is not included, a closed circle means it is.",
        "misconceptionId": "G9-OTHER:w6-A"
      },
      {
        "text": "\\(x ≤ 7\\)",
        "correct": true,
        "feedback": "Correct. A closed circle means \\(≤\\) or \\(≥\\); the arrow pointing left means \\(x\\) is less. So \\(x ≤ 7\\)."
      },
      {
        "text": "\\(x ≥ 7\\)",
        "correct": false,
        "feedback": "Chose \\(x ≥ 7\\). It reads the arrow direction the wrong way.",
        "misconceptionId": "G9-INEQUALITY:w6-C"
      },
      {
        "text": "\\(x &gt; 7\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 7\\). It gets both the circle and the arrow direction wrong.",
        "misconceptionId": "G9-OTHER:w6-D"
      }
    ],
    "retryHint": "An open circle means the value is not included, and a closed circle means it is. The arrow points towards the values that fit.",
    "backward": "Showing a number on a number line, from earlier years.",
    "forward": "In a later chapter a solid or a dashed boundary line shows whether the points on the line are included in a region.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w6-A",
        "description": "Chose \\(x &lt; 7\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It reads the circle wrongly: an open circle means the end value is not included, a closed circle means it is.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INEQUALITY:w6-C",
        "description": "Chose \\(x ≥ 7\\)",
        "rootCause": "Inequality Direction Reversed — It reads the arrow direction the wrong way.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-OTHER:w6-D",
        "description": "Chose \\(x &gt; 7\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It gets both the circle and the arrow direction wrong.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "I pick a number, multiply it by \\(3\\) and then add \\(12\\). I end up with \\(51\\). What number did I pick?",
    "options": [
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). It forgets the add \\(12\\) step: \\(x = 17\\).",
        "misconceptionId": "G9-INCOMPLETE:w7-A"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). It puts the \\(12\\) on instead of taking it off: \\(3x = 51 + 12 = 63\\), so \\(x = 21\\).",
        "misconceptionId": "G9-WRONGOP:w7-B"
      },
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. Working backwards: take the answer \\(51\\), take away \\(12\\) to get \\(39\\), then divide by \\(3\\) to get \\(13\\). As an equation, \\(3x + 12 = 51\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It undoes the steps in the wrong order, dividing \\(51\\) by \\(3\\) first and then taking away \\(12\\): \\(x = 5\\).",
        "misconceptionId": "G9-REARRANGE:w7-D"
      }
    ],
    "retryHint": "Work backwards from the answer, undoing the last operation first and then the one before it.",
    "backward": "Solving a two-step equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the term number of a linear sequence is found by setting the nth term equal to a value and solving.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w7-A",
        "description": "Chose \\(17\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets the add \\(12\\) step: \\(x = 17\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:w7-B",
        "description": "Chose \\(21\\)",
        "rootCause": "Wrong Operation Substituted — It puts the \\(12\\) on instead of taking it off: \\(3x = 51 + 12 = 63\\), so \\(x = 21\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-REARRANGE:w7-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the steps in the wrong order, dividing \\(51\\) by \\(3\\) first and then taking away \\(12\\): \\(x = 5\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Find all the solutions of \\((x + 6)(x + 1) = 14\\).",
    "options": [
      {
        "text": "\\(x = −8\\) or \\(x = 1\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 6)(x + 1) = 14\\). Expand: \\(x^{2} + 7x + 6 = 14\\). Move \\(14\\) across: \\(x^{2} + 7x − 8 = 0\\). Factorise: \\((x − 1)(x + 8) = 0\\), so \\(x = 1\\) or \\(x = −8\\)."
      },
      {
        "text": "\\(x = −8\\)",
        "correct": false,
        "feedback": "Chose \\(x = −8\\). It finds only the solution from the second bracket: \\(x = −8\\).",
        "misconceptionId": "G9-INCOMPLETE:w8-B"
      },
      {
        "text": "\\(x = −6\\) or \\(x = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6\\) or \\(x = −1\\). It makes each bracket equal to \\(0\\), but the product equals \\(14\\), not \\(0\\). Expand and move \\(14\\) across first, then factorise.",
        "misconceptionId": "G9-FACTORISE:w8-C"
      },
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). It finds only the solution from the first bracket: \\(x = 1\\).",
        "misconceptionId": "G9-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Multiply out any brackets and move every term to one side so that the other side is zero. Then factorise.",
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "Later in this chapter the same skill returns in moving every term to one side before factorising.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w8-B",
        "description": "Chose \\(x = −8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It finds only the solution from the second bracket: \\(x = −8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-FACTORISE:w8-C",
        "description": "Chose \\(x = −6\\) or \\(x = −1\\)",
        "rootCause": "Factorisation Not Finished — It makes each bracket equal to \\(0\\), but the product equals \\(14\\), not \\(0\\).",
        "remediation": "Expand and move \\(14\\) across first, then factorise."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w8-D",
        "description": "Chose \\(x = 1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It finds only the solution from the first bracket: \\(x = 1\\).",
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
    "clusterName": "Fractional equations",
    "question": "Aditi works out \\(\\frac{(x + 4)}{3} = 3\\) as follows: Step 1: \\(x + 4 = 9\\); Step 2: \\(x = 9 − 4\\); Step 3: \\(x = 5\\). In which step does the first mistake appear?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: it works out \\(9 − 4\\) correctly.",
        "misconceptionId": "G9-STEP:d1-A"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: it multiplies both sides by \\(3\\) correctly.",
        "misconceptionId": "G9-STEP:d1-B"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step \\(1\\) multiplies both sides by \\(3\\) correctly; step \\(2\\) moves \\(4\\) across with the sign changed; step \\(3\\) works out \\(9 − 4\\) correctly."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: it moves \\(4\\) across with the sign changed.",
        "misconceptionId": "G9-STEP:d1-D"
      }
    ],
    "backward": "Multiplying a fraction by a whole number, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter the same skill returns in finding the first wrong line in a fractional equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d1-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it works out \\(9 − 4\\) correctly.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d1-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it multiplies both sides by \\(3\\) correctly.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d1-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it moves \\(4\\) across with the sign changed.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Select the pair of values that makes both \\(2x − 3y = 11\\) and \\(x − 4y = 8\\) true.",
    "options": [
      {
        "text": "\\(x = 4\\), \\(y = −1\\)",
        "correct": true,
        "feedback": "Correct. Check each pair in both equations. Only \\(x = 4\\), \\(y = −1\\) gives \\(11\\) in the first and \\(8\\) in the second."
      },
      {
        "text": "\\(x = 0\\), \\(y = −2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\), \\(y = −2\\). It satisfies \\(x − 4y = 8\\) but gives \\(6\\) instead of \\(11\\) in the first equation.",
        "misconceptionId": "G9-SIMULT:d2-B"
      },
      {
        "text": "\\(x = 1\\), \\(y = −3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\), \\(y = −3\\). It satisfies \\(2x − 3y = 11\\) but gives \\(13\\) instead of \\(8\\) in the second equation.",
        "misconceptionId": "G9-SIMULT:d2-C"
      },
      {
        "text": "\\(x = 4\\), \\(y = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\), \\(y = 1\\). It has the wrong sign on \\(y\\): the first equation gives \\(5\\), not \\(11\\).",
        "misconceptionId": "G9-SIMULT:d2-D"
      }
    ],
    "backward": "The meaning of \\(x\\) and \\(y\\) in a pair of values, from earlier years.",
    "forward": "In a later chapter the point where two straight lines cross is found by solving their equations together.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d2-B",
        "description": "Chose \\(x = 0\\), \\(y = −2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It satisfies \\(x − 4y = 8\\) but gives \\(6\\) instead of \\(11\\) in the first equation.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d2-C",
        "description": "Chose \\(x = 1\\), \\(y = −3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It satisfies \\(2x − 3y = 11\\) but gives \\(13\\) instead of \\(8\\) in the second equation.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d2-D",
        "description": "Chose \\(x = 4\\), \\(y = 1\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It has the wrong sign on \\(y\\): the first equation gives \\(5\\), not \\(11\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Zoya works out \\(x^{2} + 2x − 15 = 0\\) by completing the square as follows: Step 1: \\((x + 1)^{2} = 16\\); Step 2: \\(x + 1\\) = ±\\(4\\); Step 3: \\(x = 1 \\pm 4\\). In which step does the first mistake appear?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: it moves \\(−15\\) across and adds \\(1\\) to both sides, \\(x^{2} + 2x + 1 = 16\\), so the left side is a perfect square.",
        "misconceptionId": "G9-STEP:d3-A"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: \\(x + 1\\) = ±\\(4\\) gives \\(x = −1 \\pm 4\\); the sign of \\(1\\) is not changed."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: it takes the square root of both sides, with ±.",
        "misconceptionId": "G9-STEP:d3-C"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose “There is no mistake”. Step 3 is wrong: \\(x + 1\\) = ±\\(4\\) gives \\(x = −1 \\pm 4\\); the sign of \\(1\\) is not changed.",
        "misconceptionId": "G9-STEP:d3-D"
      }
    ],
    "backward": "Completing the square, from Chapter 3 (Ch3).",
    "forward": "Later in this chapter the same skill returns in finding the first wrong line in a completing-the-square or formula solution.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d3-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it moves \\(−15\\) across and adds \\(1\\) to both sides, \\(x^{2} + 2x + 1 = 16\\), so the left side is a perfect square.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d3-C",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it takes the square root of both sides, with ±.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d3-D",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: \\(x + 1\\) = ±\\(4\\) gives \\(x = −1 \\pm 4\\); the sign of \\(1\\) is not changed.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solve the equation \\(x(x − 4) = 5\\).",
    "options": [
      {
        "text": "\\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 5\\). It finds only the solution from the first bracket: \\(x = 5\\).",
        "misconceptionId": "G9-INCOMPLETE:d4-A"
      },
      {
        "text": "\\(x = −5\\) or \\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −5\\) or \\(x = 1\\). It expands and factorises \\(x^{2} − 4x − 5 = 0\\) correctly but then reads the brackets without changing the signs: \\(x = −5\\) or \\(x = 1\\).",
        "misconceptionId": "G9-FACTORISE:d4-B"
      },
      {
        "text": "\\(x = −1\\) or \\(x = 5\\)",
        "correct": true,
        "feedback": "Correct. \\(x(x − 4) = 5\\). Expand: \\(x^{2} − 4x = 5\\), so \\(x^{2} − 4x − 5 = 0\\). Factorise: \\((x − 5)(x + 1) = 0\\), so \\(x = 5\\) or \\(x = −1\\)."
      },
      {
        "text": "\\(x = 5\\) or \\(x = 9\\)",
        "correct": false,
        "feedback": "Chose \\(x = 5\\) or \\(x = 9\\). It sets \\(x = 5\\) and \\(x − 4 = 5\\) separately: \\(x = 5\\) or \\(x = 9\\).",
        "misconceptionId": "G9-OTHER:d4-D"
      }
    ],
    "backward": "Multiplying out brackets, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the points where a line meets a curve are found by solving a linear and a quadratic equation together.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d4-A",
        "description": "Chose \\(x = 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It finds only the solution from the first bracket: \\(x = 5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-FACTORISE:d4-B",
        "description": "Chose \\(x = −5\\) or \\(x = 1\\)",
        "rootCause": "Factorisation Not Finished — It expands and factorises \\(x^{2} − 4x − 5 = 0\\) correctly but then reads the brackets without changing the signs: \\(x = −5\\) or \\(x = 1\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G9-OTHER:d4-D",
        "description": "Chose \\(x = 5\\) or \\(x = 9\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It sets \\(x = 5\\) and \\(x − 4 = 5\\) separately: \\(x = 5\\) or \\(x = 9\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Work out w when \\(2(w − 2) = 4(w − 4)\\).",
    "options": [
      {
        "text": "\\(w = −2\\)",
        "correct": false,
        "feedback": "Chose \\(w = −2\\). It moves \\(4w\\) to the left without changing its sign: \\(6w = −12\\), so \\(w = −2\\).",
        "misconceptionId": "G9-SIGN:d5-A"
      },
      {
        "text": "\\(w = 6\\)",
        "correct": true,
        "feedback": "Correct. \\(2(w − 2) = 4(w − 4)\\). Expand both brackets: \\(2w − 4 = 4w − 16\\). Collect: \\(−2w = −12\\). Divide by \\(−2\\): \\(w = 6\\)."
      },
      {
        "text": "\\(w = 7\\)",
        "correct": false,
        "feedback": "Chose \\(w = 7\\). It expands the left bracket as \\(2w − 2\\) (only the w is multiplied): \\(−2w = −14\\), so \\(w = 7\\).",
        "misconceptionId": "G9-INCOMPLETE:d5-C"
      },
      {
        "text": "\\(w = −6\\)",
        "correct": false,
        "feedback": "Chose \\(w = −6\\). It moves the numbers the wrong way round: \\(−2w = 12\\), so \\(w = −6\\).",
        "misconceptionId": "G9-ROUND:d5-D"
      }
    ],
    "backward": "Expanding a single bracket, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the same skill again for solving an equation with \\(x\\) on both sides.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d5-A",
        "description": "Chose \\(w = −2\\)",
        "rootCause": "Sign Error (Negative Numbers) — It moves \\(4w\\) to the left without changing its sign: \\(6w = −12\\), so \\(w = −2\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d5-C",
        "description": "Chose \\(w = 7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It expands the left bracket as \\(2w − 2\\) (only the w is multiplied): \\(−2w = −14\\), so \\(w = 7\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-ROUND:d5-D",
        "description": "Chose \\(w = −6\\)",
        "rootCause": "Rounding or Significant Figures Error — It moves the numbers the wrong way round: \\(−2w = 12\\), so \\(w = −6\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Solve \\(−24 &lt; 16 − 5x ≤ 11\\).",
    "options": [
      {
        "text": "\\(1 &lt; x ≤ 8\\)",
        "correct": false,
        "feedback": "Chose \\(1 &lt; x ≤ 8\\). It finds the right ends but keeps the signs as written, instead of swapping them when dividing by a negative number.",
        "misconceptionId": "G9-SIGN:d6-A"
      },
      {
        "text": "\\(−40 ≤ x &lt; −5\\)",
        "correct": false,
        "feedback": "Chose \\(−40 ≤ x &lt; −5\\). It takes \\(16\\) from all three parts and reverses the signs, but never divides by \\(−5\\).",
        "misconceptionId": "G9-REVERSE:d6-B"
      },
      {
        "text": "\\(1 ≤ x &lt; 8\\)",
        "correct": true,
        "feedback": "Correct. \\(−24 &lt; 16 − 5x ≤ 11\\). Take away \\(16\\) from all three parts: \\(−40 &lt; −5x ≤ −5\\). Divide all three by \\(−5\\) and reverse the signs: \\(1 ≤ x &lt; 8\\)."
      },
      {
        "text": "\\(−8 &lt; x ≤ −1\\)",
        "correct": false,
        "feedback": "Chose \\(−8 &lt; x ≤ −1\\). It divides by \\(5\\) instead of \\(−5\\), so both ends have the wrong sign.",
        "misconceptionId": "G9-SIGN:d6-D"
      }
    ],
    "backward": "Solving a simple inequality, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you use the same skill again for solving a double inequality with a negative coefficient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d6-A",
        "description": "Chose \\(1 &lt; x ≤ 8\\)",
        "rootCause": "Sign Error (Negative Numbers) — It finds the right ends but keeps the signs as written, instead of swapping them when dividing by a negative number.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-REVERSE:d6-B",
        "description": "Chose \\(−40 ≤ x &lt; −5\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It takes \\(16\\) from all three parts and reverses the signs, but never divides by \\(−5\\).",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      },
      {
        "misconceptionId": "G9-SIGN:d6-D",
        "description": "Chose \\(−8 &lt; x ≤ −1\\)",
        "rootCause": "Sign Error (Negative Numbers) — It divides by \\(5\\) instead of \\(−5\\), so both ends have the wrong sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "A rectangular room is \\(8\\) m longer than it is wide, and its area is \\(84\\) m². What is the width?",
    "options": [
      {
        "text": "\\(14\\) m",
        "correct": false,
        "feedback": "Chose \\(14\\) m. It finds the length instead of the width: \\(14\\) m.",
        "misconceptionId": "G9-WRONGOP:d7-A"
      },
      {
        "text": "\\(8\\) m",
        "correct": false,
        "feedback": "Chose \\(8\\) m. It gives the \\(8\\) m from the question instead of solving for the width.",
        "misconceptionId": "G9-WRONGOP:d7-B"
      },
      {
        "text": "\\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(20\\) m. It adds the width and the length instead of finding the width: \\(6 + 14 = 20\\).",
        "misconceptionId": "G9-WRONGOP:d7-C"
      },
      {
        "text": "\\(6\\) m",
        "correct": true,
        "feedback": "Correct. Let the width be \\(x\\) m: \\(x(x + 8) = 84\\), so \\(x^{2} + 8x − 84 = 0\\), \\((x − 6)(x + 14) = 0\\). \\(x = 6\\) (the other solution, \\(−14\\), cannot be a length)."
      }
    ],
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "In a later chapter the \\(x\\)-values where a curve crosses the \\(x\\)-axis are found by solving a quadratic equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d7-A",
        "description": "Chose \\(14\\) m",
        "rootCause": "Wrong Operation Substituted — It finds the length instead of the width: \\(14\\) m.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d7-B",
        "description": "Chose \\(8\\) m",
        "rootCause": "Wrong Operation Substituted — It gives the \\(8\\) m from the question instead of solving for the width.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d7-C",
        "description": "Chose \\(20\\) m",
        "rootCause": "Wrong Operation Substituted — It adds the width and the length instead of finding the width: \\(6 + 14 = 20\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Mr Bose fences a rectangular pen that is \\(2\\) m longer than it is wide, using at most \\(33\\) m of fencing. The width must be a whole number of metres. What is the largest area the pen can have?",
    "options": [
      {
        "text": "\\(63\\) m²",
        "correct": true,
        "feedback": "Correct. Width w, length \\(w + 2\\): \\(2w + 2(w + 2) ≤ 33\\), so \\(4w ≤ 29\\) and \\(w ≤ \\frac{29}{4}\\). The largest whole width is \\(7\\) m, so the area is \\(7 × 9 = 63\\) m²."
      },
      {
        "text": "\\(49\\) m²",
        "correct": false,
        "feedback": "Chose \\(49\\) m². It finds the width \\(7\\) m correctly but works out \\(7 × 7\\), forgetting the length is \\(2\\) m longer.",
        "misconceptionId": "G9-INCOMPLETE:d8-B"
      },
      {
        "text": "\\(255\\) m²",
        "correct": false,
        "feedback": "Chose \\(255\\) m². It writes the perimeter as \\(w + (w + 2)\\) instead of \\(2w + 2(w + 2)\\), so the width can be up to \\(15\\) m.",
        "misconceptionId": "G9-WRONGOP:d8-C"
      },
      {
        "text": "\\(80\\) m²",
        "correct": false,
        "feedback": "Chose \\(80\\) m². It rounds the width up to \\(8\\) m, but a width of \\(8\\) m makes the perimeter \\(36\\) m, which is too long.",
        "misconceptionId": "G9-ROUND:d8-D"
      }
    ],
    "backward": "The perimeter of a rectangle, from earlier years.",
    "forward": "Later in this chapter the same skill returns in writing a perimeter limit as an inequality, then using the largest whole width.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d8-B",
        "description": "Chose \\(49\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It finds the width \\(7\\) m correctly but works out \\(7 × 7\\), forgetting the length is \\(2\\) m longer.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:d8-C",
        "description": "Chose \\(255\\) m²",
        "rootCause": "Wrong Operation Substituted — It writes the perimeter as \\(w + (w + 2)\\) instead of \\(2w + 2(w + 2)\\), so the width can be up to \\(15\\) m.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-ROUND:d8-D",
        "description": "Chose \\(80\\) m²",
        "rootCause": "Rounding or Significant Figures Error — It rounds the width up to \\(8\\) m, but a width of \\(8\\) m makes the perimeter \\(36\\) m, which is too long.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "A sports club raises its yearly fee by \\(50\\%\\) and then gives members a ₹\\(30\\) discount on the new fee. A member now pays ₹\\(270\\). What was the yearly fee before the rise?",
    "options": [
      {
        "text": "₹\\(200\\)",
        "correct": true,
        "feedback": "Correct. Let the amount before the changes be ₹\\(x\\). A \\(50\\%\\) rise multiplies by \\(1.5\\), so it becomes \\(1.5x\\), and after ₹\\(30\\) off it is \\(1.5x − 30\\). So \\(1.5x − 30 = 270\\), \\(1.5x = 300\\), \\(x = 300 ÷ 1.5 = 200\\). Check: \\(200 × 1.5 = 300\\) and \\(300 − 30 = 270\\)."
      },
      {
        "text": "₹\\(150\\)",
        "correct": false,
        "feedback": "Chose ₹\\(150\\). It undoes the \\(50\\%\\) rise by taking \\(50\\%\\) off ₹\\(300\\). A rise of \\(50\\%\\) is undone by dividing by \\(1.5\\), not by taking \\(50\\%\\) away.",
        "misconceptionId": "G9-MULTIPLIER:d9-B"
      },
      {
        "text": "₹\\(160\\)",
        "correct": false,
        "feedback": "Chose ₹\\(160\\). It takes the ₹\\(30\\) off ₹\\(270\\) instead of adding it back: \\((270 − 30) ÷ 1.5\\).",
        "misconceptionId": "G9-OPSWAP:d9-C"
      },
      {
        "text": "₹\\(180\\)",
        "correct": false,
        "feedback": "Chose ₹\\(180\\). It forgets the ₹\\(30\\) that was taken off and divides ₹\\(270\\) by \\(1.5\\).",
        "misconceptionId": "G9-INCOMPLETE:d9-D"
      }
    ],
    "backward": "Increasing an amount by a percentage, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter the same skill returns in undoing a percentage rise and a discount with a linear equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:d9-B",
        "description": "Chose ₹\\(150\\)",
        "rootCause": "Percentage Multiplier Misapplied — It undoes the \\(50\\%\\) rise by taking \\(50\\%\\) off ₹\\(300\\).",
        "remediation": "A rise of \\(50\\%\\) is undone by dividing by \\(1.5\\), not by taking \\(50\\%\\) away."
      },
      {
        "misconceptionId": "G9-OPSWAP:d9-C",
        "description": "Chose ₹\\(160\\)",
        "rootCause": "Wrong Operation Substituted — It takes the ₹\\(30\\) off ₹\\(270\\) instead of adding it back: \\((270 − 30) ÷ 1.5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d9-D",
        "description": "Chose ₹\\(180\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets the ₹\\(30\\) that was taken off and divides ₹\\(270\\) by \\(1.5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "For every value of \\(x\\), \\(x^{2}\\) + bx + \\(15 = (x + 4)^{2} + q\\), where b and \\(q\\) stand for numbers. Find b and \\(q\\).",
    "options": [
      {
        "text": "\\(b = 4\\), \\(q = −1\\)",
        "correct": false,
        "feedback": "Chose \\(b = 4\\), \\(q = −1\\). It takes b as \\(4\\), the number in the bracket; b is twice it.",
        "misconceptionId": "G9-GRAPHSOLVE:d10-A"
      },
      {
        "text": "\\(b = 8\\), \\(q = 7\\)",
        "correct": false,
        "feedback": "Chose \\(b = 8\\), \\(q = 7\\). It takes \\(8\\) (the value of b) away from \\(15\\) instead of \\(16\\).",
        "misconceptionId": "G9-WRONGOP:d10-B"
      },
      {
        "text": "\\(b = 8\\), \\(q = 31\\)",
        "correct": false,
        "feedback": "Chose \\(b = 8\\), \\(q = 31\\). It adds \\(16\\) instead of taking it away: \\((x + 4)^{2}\\) already contains \\(16\\), so \\(q = 15 − 16\\).",
        "misconceptionId": "G9-OPSWAP:d10-C"
      },
      {
        "text": "\\(b = 8\\), \\(q = −1\\)",
        "correct": true,
        "feedback": "Correct. Expand the right-hand side: \\((x + 4)^{2} + q = x^{2} + 8x + 16 + q\\). Match the \\(x\\) terms: \\(b = 8\\). Match the numbers: \\(16 + q = 15\\), so \\(q = −1\\)."
      }
    ],
    "backward": "Completing the square, from Chapter 3 (Ch3).",
    "forward": "In a later chapter the numbers in \\((x + p)^{2} + q\\) give the lowest point of a quadratic graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHSOLVE:d10-A",
        "description": "Chose \\(b = 4\\), \\(q = −1\\)",
        "rootCause": "Missing Solution When Reading a Graph — It takes b as \\(4\\), the number in the bracket; b is twice it.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-B",
        "description": "Chose \\(b = 8\\), \\(q = 7\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(8\\) (the value of b) away from \\(15\\) instead of \\(16\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OPSWAP:d10-C",
        "description": "Chose \\(b = 8\\), \\(q = 31\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(16\\) instead of taking it away: \\((x + 4)^{2}\\) already contains \\(16\\), so \\(q = 15 − 16\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Isha had some money. She spent \\(\\frac{1}{2}\\) of it on books and \\(\\frac{1}{10}\\) of it on lunch, and ₹\\(40\\) was left. How much money did she have at first?",
    "options": [
      {
        "text": "₹\\(80\\)",
        "correct": false,
        "feedback": "Chose ₹\\(80\\). It removes only the books fraction: \\(x =\\) ₹\\(80\\).",
        "misconceptionId": "G9-INCOMPLETE:d11-A"
      },
      {
        "text": "₹\\(100\\)",
        "correct": true,
        "feedback": "Correct. The money left is the whole amount minus the fractions spent: \\(x − \\frac{x}{2} − \\frac{x}{10} = 40\\). So \\((\\frac{2}{5})x = 40\\) and \\(x = 100\\)."
      },
      {
        "text": "₹\\(25\\)",
        "correct": false,
        "feedback": "Chose ₹\\(25\\). It treats the fractions as extra money: \\(x = 40 ÷ (1 + \\frac{3}{5}) =\\) ₹\\(25\\).",
        "misconceptionId": "G9-OTHER:d11-C"
      },
      {
        "text": "₹\\(64\\)",
        "correct": false,
        "feedback": "Chose ₹\\(64\\). It finds \\(40 + \\frac{3}{5}\\) of \\(40\\), putting the fraction spent on top of what is left: \\(x =\\) ₹\\(64\\).",
        "misconceptionId": "G9-FRACTION:d11-D"
      }
    ],
    "backward": "Finding the lowest common multiple of two numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in writing a fraction situation as an equation and solving it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d11-A",
        "description": "Chose ₹\\(80\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It removes only the books fraction: \\(x =\\) ₹\\(80\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:d11-C",
        "description": "Chose ₹\\(25\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It treats the fractions as extra money: \\(x = 40 ÷ (1 + \\frac{3}{5}) =\\) ₹\\(25\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-FRACTION:d11-D",
        "description": "Chose ₹\\(64\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It finds \\(40 + \\frac{3}{5}\\) of \\(40\\), putting the fraction spent on top of what is left: \\(x =\\) ₹\\(64\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Both of these equations contain fractions: \\(\\frac{x}{2} + \\frac{y}{5} = −7\\) and \\(\\frac{x}{6} − \\frac{y}{10} = 1\\). Find the values of \\(x\\) and \\(y\\) that make both true.",
    "options": [
      {
        "text": "\\(x = −6\\), \\(y = 20\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6\\), \\(y = 20\\). It finds \\(x = −6\\) correctly but makes a sign slip putting it back in, so \\(y = 20\\).",
        "misconceptionId": "G9-SIGN:d12-A"
      },
      {
        "text": "\\(x = −54\\), \\(y = 100\\)",
        "correct": false,
        "feedback": "Chose \\(x = −54\\), \\(y = 100\\). It reads the second equation as a sum: \\(\\frac{x}{6} + \\frac{y}{10} = 1\\).",
        "misconceptionId": "G9-SIMULT:d12-B"
      },
      {
        "text": "\\(x = −20\\), \\(y = −6\\)",
        "correct": false,
        "feedback": "Chose \\(x = −20\\), \\(y = −6\\). It finds the right two numbers but gives each to the wrong letter.",
        "misconceptionId": "G9-OTHER:d12-C"
      },
      {
        "text": "\\(x = −6\\), \\(y = −20\\)",
        "correct": true,
        "feedback": "Correct. Clear the fractions: multiply the first equation by \\(10\\) to get \\(5x + 2y = −70\\), and the second by \\(30\\) to get \\(5x − 3y = 30\\). Solving these together gives \\(x = −6\\), \\(y = −20\\). Check in the first: \\(\\frac{(−6)}{2} + \\frac{(−20)}{5} = −7\\)."
      }
    ],
    "backward": "Finding the lowest common multiple of two numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in clearing fractions in two equations and then solving them together.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d12-A",
        "description": "Chose \\(x = −6\\), \\(y = 20\\)",
        "rootCause": "Sign Error (Negative Numbers) — It finds \\(x = −6\\) correctly but makes a sign slip putting it back in, so \\(y = 20\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:d12-B",
        "description": "Chose \\(x = −54\\), \\(y = 100\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It reads the second equation as a sum: \\(\\frac{x}{6} + \\frac{y}{10} = 1\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-OTHER:d12-C",
        "description": "Chose \\(x = −20\\), \\(y = −6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It finds the right two numbers but gives each to the wrong letter.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "The ages of Gita and a younger cousin are in the ratio \\(8 : 5\\). In \\(11\\) years' time the ratio of their ages will be \\(9 : 7\\). How old is the younger cousin now?",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. Call the ages \\(5k\\) and \\(8k\\). Then \\((5k + 11) : (8k + 11) = 7 : 9\\), so \\(9(5k + 11) = 7(8k + 11)\\): \\(45k + 99 = 56k + 77\\), giving \\(11k = 22\\) and \\(k = 2\\). The younger cousin is \\(5 × 2 = 10\\) years old."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). It gives the smaller number after \\(11\\) has been added to it.",
        "misconceptionId": "G9-COMPARE:d13-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It solves correctly but gives the larger number, \\(8 × 2\\).",
        "misconceptionId": "G9-COMPARE:d13-C"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It finds the multiplier \\(k = 2\\) but stops there; the smaller number is \\(5k\\).",
        "misconceptionId": "G9-MULTIPLIER:d13-D"
      }
    ],
    "backward": "Sharing an amount in a ratio, from Chapter 5 (Ch5).",
    "forward": "In a later chapter equal ratios of rise to run give the gradient of a straight line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d13-B",
        "description": "Chose \\(21\\)",
        "rootCause": "Values Not Actually Compared — It gives the smaller number after \\(11\\) has been added to it.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-COMPARE:d13-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Values Not Actually Compared — It solves correctly but gives the larger number, \\(8 × 2\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d13-D",
        "description": "Chose \\(2\\)",
        "rootCause": "Percentage Multiplier Misapplied — It finds the multiplier \\(k = 2\\) but stops there; the smaller number is \\(5k\\).",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "A group has ₹\\(251\\) for an outing. They buy \\(5\\) entry tickets of the same price and must keep at least ₹\\(100\\) for the bus. Tickets cost at least ₹\\(25\\) each, in whole rupees. How many different ticket prices would the group be able to pay?",
    "options": [
      {
        "text": "\\(7\\) prices",
        "correct": false,
        "feedback": "Chose \\(7\\) prices. It rounds \\(151 ÷ 5\\) up to ₹\\(31\\), but then \\(5\\) tickets would cost ₹\\(155\\) and leave less than ₹\\(100\\).",
        "misconceptionId": "G9-ROUND:d14-A"
      },
      {
        "text": "\\(46\\) prices",
        "correct": false,
        "feedback": "Chose \\(46\\) prices. It uses ₹\\(251 +\\) ₹\\(100 =\\) ₹\\(351\\) instead of ₹\\(251 −\\) ₹\\(100\\), so it allows prices up to ₹\\(70\\) and counts \\(46\\).",
        "misconceptionId": "G9-WRONGOP:d14-B"
      },
      {
        "text": "\\(6\\) prices",
        "correct": true,
        "feedback": "Correct. Price ₹\\(p\\): \\(5p ≤ 251 − 100 = 151\\), so \\(p ≤ \\frac{151}{5}\\), that is \\(p ≤ 30\\) in whole rupees. With \\(p ≥ 25\\), the prices are ₹\\(25\\) to ₹\\(30\\): \\(30 − 25 + 1 = 6\\) prices."
      },
      {
        "text": "\\(30\\) prices",
        "correct": false,
        "feedback": "Chose \\(30\\) prices. It counts every price from ₹\\(1\\) to ₹\\(30\\) and ignores the ₹\\(25\\) lower limit.",
        "misconceptionId": "G9-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Rounding to a whole number in a real situation, from earlier years.",
    "forward": "In a later chapter the allowed values are shown as a region between two boundary lines.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d14-A",
        "description": "Chose \\(7\\) prices",
        "rootCause": "Rounding or Significant Figures Error — It rounds \\(151 ÷ 5\\) up to ₹\\(31\\), but then \\(5\\) tickets would cost ₹\\(155\\) and leave less than ₹\\(100\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-WRONGOP:d14-B",
        "description": "Chose \\(46\\) prices",
        "rootCause": "Wrong Operation Substituted — It uses ₹\\(251 +\\) ₹\\(100 =\\) ₹\\(351\\) instead of ₹\\(251 −\\) ₹\\(100\\), so it allows prices up to ₹\\(70\\) and counts \\(46\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d14-D",
        "description": "Chose \\(30\\) prices",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It counts every price from ₹\\(1\\) to ₹\\(30\\) and ignores the ₹\\(25\\) lower limit.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Solve \\(x^{2} + y^{2} = 50\\) and \\(y\\) = −\\(x + 8\\) together to find \\(x\\) and \\(y\\).",
    "options": [
      {
        "text": "\\(x = 7\\), \\(y = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 7\\), \\(y = 1\\). It finds only the second solution of the quadratic and forgets the other.",
        "misconceptionId": "G9-QUADRATIC:d15-A"
      },
      {
        "text": "\\(x = 1\\), \\(y = 9\\) or \\(x = 7\\), \\(y = 15\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\), \\(y = 9\\) or \\(x = 7\\), \\(y = 15\\). It finds both \\(x\\) values and then uses \\(y = x + 8\\), forgetting the \\(−1\\) in \\(y\\) = −\\(x + 8\\).",
        "misconceptionId": "G9-QUADRATIC:d15-B"
      },
      {
        "text": "\\(x = 1\\), \\(y = 7\\) or \\(x = 7\\), \\(y = 1\\)",
        "correct": true,
        "feedback": "Correct. Put \\(y\\) = −\\(x + 8\\) into \\(x^{2} + y^{2} = 50\\): \\(2x^{2} − 16x + 14 = 0\\). The solutions are \\(x = 1\\) and \\(x = 7\\), so \\(y = 7\\) and \\(y = 1\\)."
      },
      {
        "text": "\\(x = 1\\), \\(y = 7\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\), \\(y = 7\\). It finds only the first solution of the quadratic and forgets the other.",
        "misconceptionId": "G9-QUADRATIC:d15-D"
      }
    ],
    "backward": "Multiplying out brackets, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter a circle and a line are drawn together to see how many times they meet.",
    "misconceptions": [
      {
        "misconceptionId": "G9-QUADRATIC:d15-A",
        "description": "Chose \\(x = 7\\), \\(y = 1\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It finds only the second solution of the quadratic and forgets the other.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d15-B",
        "description": "Chose \\(x = 1\\), \\(y = 9\\) or \\(x = 7\\), \\(y = 15\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It finds both \\(x\\) values and then uses \\(y = x + 8\\), forgetting the \\(−1\\) in \\(y\\) = −\\(x + 8\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d15-D",
        "description": "Chose \\(x = 1\\), \\(y = 7\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It finds only the first solution of the quadratic and forgets the other.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "A packet of flour was opened. \\(\\frac{3}{5}\\) of the flour went into bread, then \\(\\frac{1}{4}\\) of what was left went into biscuits, and \\(420\\) g of flour remains. How much flour did the packet hold?",
    "options": [
      {
        "text": "\\(1400\\) g",
        "correct": true,
        "feedback": "Correct. After the bread, \\(\\frac{2}{5}\\) of the packet is left; after the biscuits, \\(\\frac{6}{20}\\) of it. So \\(420\\) g is \\(\\frac{6}{20}\\) of the packet, and the packet held \\(1400\\) g."
      },
      {
        "text": "\\(1050\\) g",
        "correct": false,
        "feedback": "Chose \\(1050\\) g. It stops after the bread: \\(420\\) g would then be \\(1 − \\frac{3}{5}\\) of the packet.",
        "misconceptionId": "G9-INCOMPLETE:d16-B"
      },
      {
        "text": "\\(2800\\) g",
        "correct": false,
        "feedback": "Chose \\(2800\\) g. It takes \\(\\frac{1}{4}\\) of the whole packet rather than of what was left, keeping \\(1 − \\frac{3}{5} − \\frac{1}{4}\\) of it.",
        "misconceptionId": "G9-WRONGQ:d16-C"
      },
      {
        "text": "\\(980\\) g",
        "correct": false,
        "feedback": "Chose \\(980\\) g. It gives the flour that was used rather than the amount the packet held.",
        "misconceptionId": "G9-WRONGQ:d16-D"
      }
    ],
    "backward": "Finding the lowest common multiple of two numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter a fixed charge plus a rate per unit is written as a linear function and drawn as a line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d16-B",
        "description": "Chose \\(1050\\) g",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It stops after the bread: \\(420\\) g would then be \\(1 − \\frac{3}{5}\\) of the packet.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGQ:d16-C",
        "description": "Chose \\(2800\\) g",
        "rootCause": "Wrong Value Reported — It takes \\(\\frac{1}{4}\\) of the whole packet rather than of what was left, keeping \\(1 − \\frac{3}{5} − \\frac{1}{4}\\) of it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d16-D",
        "description": "Chose \\(980\\) g",
        "rootCause": "Wrong Value Reported — It gives the flour that was used rather than the amount the packet held.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Anita's rectangular lawn measures \\(17\\) m by \\(5\\) m. A path of the same width goes all the way round it. The lawn and the path together cover \\(189\\) m². How wide is the path?",
    "options": [
      {
        "text": "\\(21\\) m",
        "correct": false,
        "feedback": "Chose \\(21\\) m. It solves correctly but gives the outside length of the lawn and path, \\(17 + 2 × 2\\).",
        "misconceptionId": "G9-OTHER:d17-A"
      },
      {
        "text": "\\(2\\) m",
        "correct": true,
        "feedback": "Correct. With the path of width \\(x\\), the outside measures \\((17 + 2x)\\) m by \\((5 + 2x)\\) m. So \\((17 + 2x)(5 + 2x) = 189\\): \\(4x^{2} + 44x − 104 = 0\\). Divide by \\(4\\): \\(x^{2} + 11x − 26 = 0\\), so \\((x − 2)(x + 13) = 0\\). The solutions are \\(x = 2\\) and a negative value, which is rejected. Path: \\(2\\) m."
      },
      {
        "text": "\\(4\\) m",
        "correct": false,
        "feedback": "Chose \\(4\\) m. It puts the path on only one side of each length, so \\((17 + x)(5 + x) = 189\\).",
        "misconceptionId": "G9-PARTIAL:d17-C"
      },
      {
        "text": "\\(13\\) m",
        "correct": false,
        "feedback": "Chose \\(13\\) m. It takes the other solution of the quadratic, \\(x = −13\\), and drops its minus sign. A width cannot be negative.",
        "misconceptionId": "G9-QUADRATIC:d17-D"
      }
    ],
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "Later in this chapter you use the same skill again for writing an area with a border as a quadratic and solving it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d17-A",
        "description": "Chose \\(21\\) m",
        "rootCause": "Not Yet Grouped (Grade 9) — It solves correctly but gives the outside length of the lawn and path, \\(17 + 2 × 2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-PARTIAL:d17-C",
        "description": "Chose \\(4\\) m",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It puts the path on only one side of each length, so \\((17 + x)(5 + x) = 189\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d17-D",
        "description": "Chose \\(13\\) m",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It takes the other solution of the quadratic, \\(x = −13\\), and drops its minus sign.",
        "remediation": "A width cannot be negative."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Tanvi spends ₹\\(55\\) on \\(1\\) pen and \\(1\\) notebook, and Fatima spends ₹\\(191\\) on \\(5\\) pens and \\(3\\) notebooks. How much does one pen cost?",
    "options": [
      {
        "text": "₹\\(42\\)",
        "correct": false,
        "feedback": "Chose ₹\\(42\\). It finds the right values but writes them the wrong way round: \\(x\\) and \\(y\\) are swapped.",
        "misconceptionId": "G9-ROUND:d18-A"
      },
      {
        "text": "₹\\(34\\)",
        "correct": false,
        "feedback": "Chose ₹\\(34\\). It takes the first equation from the second without matching the coefficients first, getting \\(4x + 2y = 136\\), and then drops the \\(2y\\): \\(x = 34\\).",
        "misconceptionId": "G9-SIMULT:d18-B"
      },
      {
        "text": "₹\\(13\\)",
        "correct": true,
        "feedback": "Correct. Let a pen cost ₹\\(x\\) and a notebook cost ₹\\(y\\): \\(x + y = 55\\) and \\(5x + 3y = 191\\). Solving gives \\(x = 13\\), \\(y = 42\\), so one pen costs ₹\\(13\\)."
      },
      {
        "text": "₹\\(26\\)",
        "correct": false,
        "feedback": "Chose ₹\\(26\\). It reaches \\(2x = 26\\) correctly but forgets to divide by \\(2\\).",
        "misconceptionId": "G9-INCOMPLETE:d18-D"
      }
    ],
    "backward": "Solving a linear equation in one unknown, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the equation of a line through two points is found by solving two equations for the gradient and the intercept.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d18-A",
        "description": "Chose ₹\\(42\\)",
        "rootCause": "Rounding or Significant Figures Error — It finds the right values but writes them the wrong way round: \\(x\\) and \\(y\\) are swapped.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-SIMULT:d18-B",
        "description": "Chose ₹\\(34\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It takes the first equation from the second without matching the coefficients first, getting \\(4x + 2y = 136\\), and then drops the \\(2y\\): \\(x = 34\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d18-D",
        "description": "Chose ₹\\(26\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It reaches \\(2x = 26\\) correctly but forgets to divide by \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "The equation \\(x^{2}\\) + bx + \\(c = 0\\), where b and c stand for numbers, has roots \\(x = 4\\) and \\(x = 8\\). Solve \\(x^{2}\\) + bx + \\(c = 21\\).",
    "options": [
      {
        "text": "\\(x = −11\\) or \\(x = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −11\\) or \\(x = −1\\). It builds the first equation as \\((x + 4)(x + 8)\\), keeping the signs of the roots, so \\(b = 12\\) and both answers have the wrong sign.",
        "misconceptionId": "G9-SIMULT:d19-A"
      },
      {
        "text": "\\(x = −11\\) or \\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −11\\) or \\(x = 1\\). It gets \\(x^{2} − 12x + 11 = 0\\) right but changes the sign in only one bracket when solving.",
        "misconceptionId": "G9-PARTIAL:d19-B"
      },
      {
        "text": "\\(x = 4\\) or \\(x = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\) or \\(x = 8\\). It gives the roots of the first equation: the \\(21\\) on the right-hand side was never taken across.",
        "misconceptionId": "G9-QUADRATIC:d19-C"
      },
      {
        "text": "\\(x = 1\\) or \\(x = 11\\)",
        "correct": true,
        "feedback": "Correct. Roots \\(4\\) and \\(8\\) come from \\((x − 4)(x − 8) = x^{2} − 12x + 32\\). So \\(x^{2} − 12x + 32 = 21\\), which rearranges to \\(x^{2} − 12x + 11 = 0\\), that is \\((x − 1)(x − 11) = 0\\): \\(x = 1\\) or \\(x = 11\\)."
      }
    ],
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "Later in this chapter the same skill returns in building a quadratic from its roots and then solving a related equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d19-A",
        "description": "Chose \\(x = −11\\) or \\(x = −1\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It builds the first equation as \\((x + 4)(x + 8)\\), keeping the signs of the roots, so \\(b = 12\\) and both answers have the wrong sign.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-PARTIAL:d19-B",
        "description": "Chose \\(x = −11\\) or \\(x = 1\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It gets \\(x^{2} − 12x + 11 = 0\\) right but changes the sign in only one bracket when solving.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d19-C",
        "description": "Chose \\(x = 4\\) or \\(x = 8\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It gives the roots of the first equation: the \\(21\\) on the right-hand side was never taken across.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "\\(x = 3\\), \\(y = −5\\) is the solution of the simultaneous equations ax + by = \\(9\\) and ax − by = \\(−21\\), where a and b stand for numbers. Find a and b.",
    "options": [
      {
        "text": "\\(a = −3\\), \\(b = −2\\)",
        "correct": false,
        "feedback": "Chose \\(a = −3\\), \\(b = −2\\). It finds the right two numbers but gives each to the wrong letter.",
        "misconceptionId": "G9-OTHER:d20-A"
      },
      {
        "text": "\\(a = −2\\), \\(b = 3\\)",
        "correct": false,
        "feedback": "Chose \\(a = −2\\), \\(b = 3\\). It takes the second equation from the first on the left but the first from the second on the right: \\(−10b = −30\\), so \\(b = 3\\).",
        "misconceptionId": "G9-SIMULT:d20-B"
      },
      {
        "text": "\\(a = −4\\), \\(b = −3\\)",
        "correct": false,
        "feedback": "Chose \\(a = −4\\), \\(b = −3\\). It reaches \\(6a = −12\\) but takes \\(a = −12 ÷ 3\\), losing the \\(2\\) in \\(6a\\): \\(a = −4\\).",
        "misconceptionId": "G9-OTHER:d20-C"
      },
      {
        "text": "\\(a = −2\\), \\(b = −3\\)",
        "correct": true,
        "feedback": "Correct. Put the solution in: \\(3a + (−5)b = 9\\) and \\(3a − (−5)b = −21\\). Adding: \\(6a = −12\\), so \\(a = −2\\). Taking the second from the first: \\(−10b = 30\\), so \\(b = −3\\)."
      }
    ],
    "backward": "Adding two equations term by term, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the same skill again for finding the numbers in two equations from their known solution.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d20-A",
        "description": "Chose \\(a = −3\\), \\(b = −2\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It finds the right two numbers but gives each to the wrong letter.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:d20-B",
        "description": "Chose \\(a = −2\\), \\(b = 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It takes the second equation from the first on the left but the first from the second on the right: \\(−10b = −30\\), so \\(b = 3\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-OTHER:d20-C",
        "description": "Chose \\(a = −4\\), \\(b = −3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It reaches \\(6a = −12\\) but takes \\(a = −12 ÷ 3\\), losing the \\(2\\) in \\(6a\\): \\(a = −4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Find the roots of \\(2x^{2} − 5x − 6 = 0\\) by the quadratic formula and leave them as surds as far as possible.",
    "options": [
      {
        "text": "\\(x = \\frac{(5 \\pm \\sqrt{73})}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(a = 2\\), \\(b = −5\\), \\(c = −6\\): \\(x = \\frac{(5 \\pm \\sqrt{25 + 48})}{4} = \\frac{(5 \\pm \\sqrt{73})}{4} = \\frac{(5 \\pm \\sqrt{73})}{4}\\)."
      },
      {
        "text": "\\(x = \\frac{(5 \\pm \\sqrt{23})}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{(5 \\pm \\sqrt{23})}{4}\\). It squares −b as \\(−25\\): the number under the root is \\(23\\).",
        "misconceptionId": "G9-SURD:d21-B"
      },
      {
        "text": "\\(x = \\frac{(5 \\pm \\sqrt{73})}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{(5 \\pm \\sqrt{73})}{2}\\). It divides by \\(2\\) instead of \\(4\\).",
        "misconceptionId": "G9-WRONGOP:d21-C"
      },
      {
        "text": "\\(x = \\frac{(−5 \\pm \\sqrt{73})}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{(−5 \\pm \\sqrt{73})}{4}\\). It uses \\(b = −5\\) instead of −b at the start: \\(x = \\frac{(−5 \\pm \\sqrt{73})}{4}\\).",
        "misconceptionId": "G9-QUADRATIC:d21-D"
      }
    ],
    "backward": "Squares and square roots, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for solving a quadratic with the formula.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d21-B",
        "description": "Chose \\(x = \\frac{(5 \\pm \\sqrt{23})}{4}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It squares −b as \\(−25\\): the number under the root is \\(23\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-WRONGOP:d21-C",
        "description": "Chose \\(x = \\frac{(5 \\pm \\sqrt{73})}{2}\\)",
        "rootCause": "Wrong Operation Substituted — It divides by \\(2\\) instead of \\(4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d21-D",
        "description": "Chose \\(x = \\frac{(−5 \\pm \\sqrt{73})}{4}\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It uses \\(b = −5\\) instead of −b at the start: \\(x = \\frac{(−5 \\pm \\sqrt{73})}{4}\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "How many whole numbers \\(x\\) satisfy both \\(3(x − 3) &gt; x + 1\\) and \\(2x + 1 &lt; 20\\)?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It counts the whole numbers from \\(6\\) to \\(9\\) as \\(9 − 6 = 3\\), leaving one end out.",
        "misconceptionId": "G9-NUMSET:d22-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It multiplies out \\(3(x − 3)\\) as \\(3x − 3\\), so the first inequality gives \\(x &gt; 2\\).",
        "misconceptionId": "G9-INEQUALITY:d22-B"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. First: \\(3x − 9 &gt; x + 1\\), so \\(2x &gt; 10\\) and \\(x &gt; 5\\). Second: \\(2x &lt; 19\\), so \\(x &lt; \\frac{19}{2}\\). Both together: \\(5 &lt; x &lt; \\frac{19}{2}\\), which holds for \\(x = 6\\), \\(7\\), \\(8\\), \\(9\\): \\(4\\) whole numbers."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It includes the end value \\(5\\) although the signs are strict.",
        "misconceptionId": "G9-SIGN:d22-D"
      }
    ],
    "backward": "Collecting like terms, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter the values that satisfy two conditions are shown as a shaded region on a graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d22-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Number Set Classification Confused — It counts the whole numbers from \\(6\\) to \\(9\\) as \\(9 − 6 = 3\\), leaving one end out.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d22-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Inequality Direction Reversed — It multiplies out \\(3(x − 3)\\) as \\(3x − 3\\), so the first inequality gives \\(x &gt; 2\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-SIGN:d22-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Sign Error (Negative Numbers) — It includes the end value \\(5\\) although the signs are strict.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Priya cycles \\(72\\) km to her grandmother's village at a steady speed and comes back \\(10\\) km/h faster. The cycling time there and back is \\(6\\) hours altogether. What was the speed on the way there?",
    "options": [
      {
        "text": "\\(30\\) km/h",
        "correct": false,
        "feedback": "Chose \\(30\\) km/h. It solves the equation correctly but gives the speed on the way back, \\(20 + 10 = 30\\) km/h.",
        "misconceptionId": "G9-RATE:d23-A"
      },
      {
        "text": "\\(20\\) km/h",
        "correct": true,
        "feedback": "Correct. Time = distance ÷ speed. There: \\(\\frac{72}{x}\\) hours; back: \\(\\frac{72}{(x + 10)}\\) hours. So \\(\\frac{72}{x} + \\frac{72}{(x + 10)} = 6\\). Multiply every term by \\(x(x + 10)\\): \\(6x^{2} − 84x − 720 = 0\\), which gives \\(x = 20\\) (the other solution is negative, and a speed cannot be). Check: \\(\\frac{72}{20} + \\frac{72}{30} = 6\\)."
      },
      {
        "text": "\\(24\\) km/h",
        "correct": false,
        "feedback": "Chose \\(24\\) km/h. It uses one speed for both legs: \\(\\frac{144}{x} = 6\\), so \\(x = 24\\). That is the average speed; the way back is \\(10\\) km/h faster, so the two legs take different times.",
        "misconceptionId": "G9-RATE:d23-C"
      },
      {
        "text": "\\(6\\) km/h",
        "correct": false,
        "feedback": "Chose \\(6\\) km/h. It takes the other solution of the quadratic, \\(x = −6\\), and drops its minus sign. A speed cannot be negative, so that solution is rejected, not changed.",
        "misconceptionId": "G9-QUADRATIC:d23-D"
      }
    ],
    "backward": "Factorising a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "Later in this chapter you use the same skill again for writing a journey as a fractional equation and solving the quadratic it gives.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d23-A",
        "description": "Chose \\(30\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It solves the equation correctly but gives the speed on the way back, \\(20 + 10 = 30\\) km/h.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d23-C",
        "description": "Chose \\(24\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses one speed for both legs: \\(\\frac{144}{x} = 6\\), so \\(x = 24\\).",
        "remediation": "That is the average speed; the way back is \\(10\\) km/h faster, so the two legs take different times."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d23-D",
        "description": "Chose \\(6\\) km/h",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It takes the other solution of the quadratic, \\(x = −6\\), and drops its minus sign.",
        "remediation": "A speed cannot be negative, so that solution is rejected, not changed."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "The mean score of \\(6\\) players is \\(22\\). Divya's score, \\(x\\), was recorded wrongly and is changed to \\(3x − 8\\), which raises the mean to \\(26\\). What was the score first recorded?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It uses the change in the mean, \\(4\\), as the change in the total: \\(2x − 8 = 4\\). The total changes by \\(6 × 4 = 24\\).",
        "misconceptionId": "G9-OTHER:d24-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It writes the change as \\(2x + 8\\) instead of \\(2x − 8\\).",
        "misconceptionId": "G9-WRONGOP:d24-B"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. The total goes from \\(6 × 22 = 132\\) to \\(6 × 26 = 156\\), so it rises by \\(24\\). Replacing \\(x\\) by \\(3x − 8\\) changes the total by \\((3x − 8) − x = 2x − 8\\). So \\(2x − 8 = 24\\), \\(2x = 32\\), \\(x = 16\\)."
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). It solves correctly but gives the new number \\(3x − 8\\) instead of \\(x\\).",
        "misconceptionId": "G9-WRONGOP:d24-D"
      }
    ],
    "backward": "The mean of a set of numbers, from earlier years.",
    "forward": "In a later chapter a function such as \\(f(x) = 3x − 5\\) is set equal to a number and solved for \\(x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d24-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses the change in the mean, \\(4\\), as the change in the total: \\(2x − 8 = 4\\).",
        "remediation": "The total changes by \\(6 × 4 = 24\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d24-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Operation Substituted — It writes the change as \\(2x + 8\\) instead of \\(2x − 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d24-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Wrong Operation Substituted — It solves correctly but gives the new number \\(3x − 8\\) instead of \\(x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "A shop raises the price of a cricket bat by \\(25\\%\\) and then takes ₹\\(90\\) off the new price. Karthik now pays ₹\\(885\\) for the cricket bat. What was the price before either change?",
    "options": [
      {
        "text": "₹\\(975\\)",
        "correct": false,
        "feedback": "Chose ₹\\(975\\). It adds the ₹\\(90\\) back but never undoes the \\(25\\%\\) rise.",
        "misconceptionId": "G9-MULTIPLIER:r1-A"
      },
      {
        "text": "₹\\(636\\)",
        "correct": false,
        "feedback": "Chose ₹\\(636\\). It takes the ₹\\(90\\) off ₹\\(885\\) instead of adding it back: \\((885 − 90) ÷ 1.25\\).",
        "misconceptionId": "G9-OPSWAP:r1-B"
      },
      {
        "text": "₹\\(708\\)",
        "correct": false,
        "feedback": "Chose ₹\\(708\\). It forgets the ₹\\(90\\) that was taken off and divides ₹\\(885\\) by \\(1.25\\).",
        "misconceptionId": "G9-INCOMPLETE:r1-C"
      },
      {
        "text": "₹\\(780\\)",
        "correct": true,
        "feedback": "Correct. Let the amount before the changes be ₹\\(x\\). A \\(25\\%\\) rise multiplies by \\(1.25\\), so it becomes \\(1.25x\\), and after ₹\\(90\\) off it is \\(1.25x − 90\\). So \\(1.25x − 90 = 885\\), \\(1.25x = 975\\), \\(x = 975 ÷ 1.25 = 780\\). Check: \\(780 × 1.25 = 975\\) and \\(975 − 90 = 885\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for undoing a percentage rise and a discount with a linear equation.",
    "forward": "In a later chapter a percentage change is written as a function and undone with the inverse of a function.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:r1-A",
        "description": "Chose ₹\\(975\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds the ₹\\(90\\) back but never undoes the \\(25\\%\\) rise.",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      },
      {
        "misconceptionId": "G9-OPSWAP:r1-B",
        "description": "Chose ₹\\(636\\)",
        "rootCause": "Wrong Operation Substituted — It takes the ₹\\(90\\) off ₹\\(885\\) instead of adding it back: \\((885 − 90) ÷ 1.25\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r1-C",
        "description": "Chose ₹\\(708\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets the ₹\\(90\\) that was taken off and divides ₹\\(885\\) by \\(1.25\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Asha cycles \\(48\\) km to a lake at a steady speed and comes back \\(5\\) km/h faster. The cycling time there and back is \\(8\\) hours altogether. What was the speed on the way there?",
    "options": [
      {
        "text": "\\(3\\) km/h",
        "correct": false,
        "feedback": "Chose \\(3\\) km/h. It takes the other solution of the quadratic, \\(x = −3\\), and drops its minus sign. A speed cannot be negative, so that solution is rejected, not changed.",
        "misconceptionId": "G9-QUADRATIC:r2-A"
      },
      {
        "text": "\\(10\\) km/h",
        "correct": true,
        "feedback": "Correct. Time = distance ÷ speed. There: \\(\\frac{48}{x}\\) hours; back: \\(\\frac{48}{(x + 5)}\\) hours. So \\(\\frac{48}{x} + \\frac{48}{(x + 5)} = 8\\). Multiply every term by \\(x(x + 5)\\): \\(8x^{2} − 56x − 240 = 0\\), which gives \\(x = 10\\) (the other solution is negative, and a speed cannot be). Check: \\(\\frac{48}{10} + \\frac{48}{15} = 8\\)."
      },
      {
        "text": "\\(15\\) km/h",
        "correct": false,
        "feedback": "Chose \\(15\\) km/h. It solves the equation correctly but gives the speed on the way back, \\(10 + 5 = 15\\) km/h.",
        "misconceptionId": "G9-RATE:r2-C"
      },
      {
        "text": "\\(12\\) km/h",
        "correct": false,
        "feedback": "Chose \\(12\\) km/h. It uses one speed for both legs: \\(\\frac{96}{x} = 8\\), so \\(x = 12\\). That is the average speed; the way back is \\(5\\) km/h faster, so the two legs take different times.",
        "misconceptionId": "G9-RATE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a journey as a fractional equation and solving the quadratic it gives.",
    "forward": "In a later chapter a journey is drawn as a distance–time graph, where the steepness of each part shows the speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-QUADRATIC:r2-A",
        "description": "Chose \\(3\\) km/h",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It takes the other solution of the quadratic, \\(x = −3\\), and drops its minus sign.",
        "remediation": "A speed cannot be negative, so that solution is rejected, not changed."
      },
      {
        "misconceptionId": "G9-RATE:r2-C",
        "description": "Chose \\(15\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It solves the equation correctly but gives the speed on the way back, \\(10 + 5 = 15\\) km/h.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r2-D",
        "description": "Chose \\(12\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses one speed for both legs: \\(\\frac{96}{x} = 8\\), so \\(x = 12\\).",
        "remediation": "That is the average speed; the way back is \\(5\\) km/h faster, so the two legs take different times."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Solving \\(x^{2}\\) + bx + \\(c = 0\\) gives \\(x = 8\\) and \\(x = −7\\), where b and c are fixed numbers. For which values of \\(x\\) does \\(x^{2}\\) + bx + c equal \\(16\\)?",
    "options": [
      {
        "text": "\\(x = −9\\) or \\(x = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = −9\\) or \\(x = 8\\). It builds the first equation as \\((x + 8)(x − 7)\\), keeping the signs of the roots, so \\(b = 1\\) and both answers have the wrong sign.",
        "misconceptionId": "G9-SIMULT:r3-A"
      },
      {
        "text": "\\(x = −8\\) or \\(x = 9\\)",
        "correct": true,
        "feedback": "Correct. Roots \\(8\\) and \\(−7\\) come from \\((x − 8)(x + 7) = x^{2} − x − 56\\). So \\(x^{2} − x − 56 = 16\\), which rearranges to \\(x^{2} − x − 72 = 0\\), that is \\((x − 9)(x + 8) = 0\\): \\(x = −8\\) or \\(x = 9\\)."
      },
      {
        "text": "\\(x = −7\\) or \\(x = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = −7\\) or \\(x = 8\\). It gives the roots of the first equation: the \\(16\\) on the right-hand side was never taken across.",
        "misconceptionId": "G9-QUADRATIC:r3-C"
      },
      {
        "text": "\\(x = 8\\) or \\(x = 9\\)",
        "correct": false,
        "feedback": "Chose \\(x = 8\\) or \\(x = 9\\). It gets \\(x^{2} − x − 72 = 0\\) right but changes the sign in only one bracket when solving.",
        "misconceptionId": "G9-PARTIAL:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building a quadratic from its roots and then solving a related equation.",
    "forward": "In a later chapter solving \\(x^{2}\\) + bx + \\(c = k\\) is read off a graph as the points where the curve meets the line \\(y = k\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r3-A",
        "description": "Chose \\(x = −9\\) or \\(x = 8\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It builds the first equation as \\((x + 8)(x − 7)\\), keeping the signs of the roots, so \\(b = 1\\) and both answers have the wrong sign.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-QUADRATIC:r3-C",
        "description": "Chose \\(x = −7\\) or \\(x = 8\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It gives the roots of the first equation: the \\(16\\) on the right-hand side was never taken across.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-PARTIAL:r3-D",
        "description": "Chose \\(x = 8\\) or \\(x = 9\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It gets \\(x^{2} − x − 72 = 0\\) right but changes the sign in only one bracket when solving.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Varun solves \\(x^{2} + 10x + 24 = 0\\) by completing the square like this: Step 1: \\((x + 5)^{2} = 1\\); Step 2: \\(x + 5\\) = ±\\(1\\); Step 3: \\(x = −5 \\pm 1\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: it takes the square root of both sides, with ±.",
        "misconceptionId": "G9-STEP:r4-A"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: it adds \\(25\\) to both sides, so the left side is a perfect square.",
        "misconceptionId": "G9-STEP:r4-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: it takes \\(5\\) from both sides.",
        "misconceptionId": "G9-STEP:r4-C"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step \\(1\\) adds \\(25\\) to both sides, so the left side is a perfect square; step \\(2\\) takes the square root of both sides, with ±; step \\(3\\) takes \\(5\\) from both sides."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a completing-the-square or formula solution.",
    "forward": "In a later chapter completing the square gives the turning point of a quadratic graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r4-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it takes the square root of both sides, with ±.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r4-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it adds \\(25\\) to both sides, so the left side is a perfect square.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r4-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it takes \\(5\\) from both sides.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Quadratic equations by factorising",
    "question": "Deepa's photo measures \\(9\\) cm by \\(7\\) cm. It is mounted on a card that leaves a border of the same width all the way round. The card has area \\(255\\) cm². How wide is the border?",
    "options": [
      {
        "text": "\\(4\\) cm",
        "correct": true,
        "feedback": "Correct. With the border of width \\(x\\), the outside measures \\((9 + 2x)\\) cm by \\((7 + 2x)\\) cm. So \\((9 + 2x)(7 + 2x) = 255\\): \\(4x^{2} + 32x − 192 = 0\\). Divide by \\(4\\): \\(x^{2} + 8x − 48 = 0\\), so \\((x − 4)(x + 12) = 0\\). The solutions are \\(x = 4\\) and a negative value, which is rejected. Border: \\(4\\) cm."
      },
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. It takes the other solution of the quadratic, \\(x = −12\\), and drops its minus sign. A width cannot be negative.",
        "misconceptionId": "G9-QUADRATIC:r5-B"
      },
      {
        "text": "\\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm. It treats the border as four strips along the sides and forgets the corners: \\(192 ÷ 32\\).",
        "misconceptionId": "G9-INCOMPLETE:r5-C"
      },
      {
        "text": "\\(17\\) cm",
        "correct": false,
        "feedback": "Chose \\(17\\) cm. It solves correctly but gives the outside length of the card, \\(9 + 2 × 4\\).",
        "misconceptionId": "G9-OTHER:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing an area with a border as a quadratic and solving it.",
    "forward": "In a later chapter the area is drawn as a curve against the unknown length, and the graph is read for a given area.",
    "misconceptions": [
      {
        "misconceptionId": "G9-QUADRATIC:r5-B",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It takes the other solution of the quadratic, \\(x = −12\\), and drops its minus sign.",
        "remediation": "A width cannot be negative."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r5-C",
        "description": "Chose \\(6\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It treats the border as four strips along the sides and forgets the corners: \\(192 ÷ 32\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:r5-D",
        "description": "Chose \\(17\\) cm",
        "rootCause": "Not Yet Grouped (Grade 9) — It solves correctly but gives the outside length of the card, \\(9 + 2 × 4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Find the pair of values that satisfies \\(\\frac{x}{2} + \\frac{y}{5} = −7\\) and \\(\\frac{x}{6} − \\frac{y}{10} = −4\\) at the same time. Start by clearing the fractions.",
    "options": [
      {
        "text": "\\(x = 6\\), \\(y = −50\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\), \\(y = −50\\). It reads the second equation as a sum: \\(\\frac{x}{6} + \\frac{y}{10} = −4\\).",
        "misconceptionId": "G9-SIMULT:r6-A"
      },
      {
        "text": "\\(x = 10\\), \\(y = −18\\)",
        "correct": false,
        "feedback": "Chose \\(x = 10\\), \\(y = −18\\). It finds the right two numbers but gives each to the wrong letter.",
        "misconceptionId": "G9-OTHER:r6-B"
      },
      {
        "text": "\\(x = −18\\), \\(y = −10\\)",
        "correct": false,
        "feedback": "Chose \\(x = −18\\), \\(y = −10\\). It finds \\(x = −18\\) correctly but makes a sign slip putting it back in, so \\(y = −10\\).",
        "misconceptionId": "G9-SIGN:r6-C"
      },
      {
        "text": "\\(x = −18\\), \\(y = 10\\)",
        "correct": true,
        "feedback": "Correct. Clear the fractions: multiply the first equation by \\(10\\) to get \\(5x + 2y = −70\\), and the second by \\(30\\) to get \\(5x − 3y = −120\\). Solving these together gives \\(x = −18\\), \\(y = 10\\). Check in the first: \\(\\frac{(−18)}{2} + \\frac{10}{5} = −7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for clearing fractions in two equations and then solving them together.",
    "forward": "In a later chapter two straight lines with fractional coefficients are drawn and their crossing point is read off.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r6-A",
        "description": "Chose \\(x = 6\\), \\(y = −50\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It reads the second equation as a sum: \\(\\frac{x}{6} + \\frac{y}{10} = −4\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-OTHER:r6-B",
        "description": "Chose \\(x = 10\\), \\(y = −18\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It finds the right two numbers but gives each to the wrong letter.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIGN:r6-C",
        "description": "Chose \\(x = −18\\), \\(y = −10\\)",
        "rootCause": "Sign Error (Negative Numbers) — It finds \\(x = −18\\) correctly but makes a sign slip putting it back in, so \\(y = −10\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Solve \\(−23 &lt; 7 − 5x &lt; 32\\).",
    "options": [
      {
        "text": "\\(−5 ≤ x ≤ 6\\)",
        "correct": false,
        "feedback": "Chose \\(−5 ≤ x ≤ 6\\). It finds the right ends but changes \\(&lt;\\) and \\(&lt;\\) to \\(≤\\) and \\(≤\\).",
        "misconceptionId": "G9-INEQUALITY:r7-A"
      },
      {
        "text": "\\(−6 &lt; x &lt; 5\\)",
        "correct": false,
        "feedback": "Chose \\(−6 &lt; x &lt; 5\\). It divides by \\(5\\) instead of \\(−5\\), so both ends have the wrong sign.",
        "misconceptionId": "G9-SIGN:r7-B"
      },
      {
        "text": "\\(6 &lt; x &lt; −5\\)",
        "correct": false,
        "feedback": "Chose \\(6 &lt; x &lt; −5\\). It writes the ends in the wrong order: the larger end is on the left.",
        "misconceptionId": "G9-COMPARE:r7-C"
      },
      {
        "text": "\\(−5 &lt; x &lt; 6\\)",
        "correct": true,
        "feedback": "Correct. \\(−23 &lt; 7 − 5x &lt; 32\\). Take away \\(7\\) from all three parts: \\(−30 &lt; −5x &lt; 25\\). Divide all three by \\(−5\\) and reverse the signs: \\(−5 &lt; x &lt; 6\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a double inequality with a negative coefficient.",
    "forward": "In a later chapter an inequality is used to describe the values of \\(x\\) for which a graph is above or below a given line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:r7-A",
        "description": "Chose \\(−5 ≤ x ≤ 6\\)",
        "rootCause": "Inequality Direction Reversed — It finds the right ends but changes \\(&lt;\\) and \\(&lt;\\) to \\(≤\\) and \\(≤\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-SIGN:r7-B",
        "description": "Chose \\(−6 &lt; x &lt; 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — It divides by \\(5\\) instead of \\(−5\\), so both ends have the wrong sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-COMPARE:r7-C",
        "description": "Chose \\(6 &lt; x &lt; −5\\)",
        "rootCause": "Values Not Actually Compared — It writes the ends in the wrong order: the larger end is on the left.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Fractional equations",
    "question": "Manoj works out \\(\\frac{8}{(x − 3)} = 4\\) as follows: Step 1: \\(8 = 4(x − 3)\\); Step 2: \\(8 = 4x − 12\\); Step 3: \\(x = −1\\). In which step does the first mistake appear?",
    "options": [
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: from \\(8 = 4x − 12\\), adding \\(12\\) to both sides gives \\(4x = 20\\), so \\(x = 5\\). The working takes \\(12\\) away instead, giving \\(4x = −4\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: it multiplies both sides by \\((x − 3)\\).",
        "misconceptionId": "G9-STEP:r8-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose “There is no mistake”. Step 3 is wrong: adding \\(12\\) to both sides gives \\(4x = 20\\), so \\(x = 5\\), not \\(−1\\).",
        "misconceptionId": "G9-STEP:r8-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: it expands \\(4(x − 3)\\) correctly.",
        "misconceptionId": "G9-STEP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a fractional equation.",
    "forward": "In a later chapter the equation of a straight line is rearranged into \\(y\\) = mx + c to read its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r8-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it multiplies both sides by \\((x − 3)\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r8-C",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: adding \\(12\\) to both sides gives \\(4x = 20\\), so \\(x = 5\\), not \\(−1\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r8-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it expands \\(4(x − 3)\\) correctly.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Inequalities",
    "question": "Rohit draws a rectangle \\(4\\) cm longer than it is wide. Its perimeter must be no more than \\(42\\) cm, and its width is a whole number of centimetres. What is the largest possible area?",
    "options": [
      {
        "text": "\\(96\\) cm²",
        "correct": true,
        "feedback": "Correct. Width w, length \\(w + 4\\): \\(2w + 2(w + 4) ≤ 42\\), so \\(4w ≤ 34\\) and \\(w ≤ \\frac{17}{2}\\). The largest whole width is \\(8\\) cm, so the area is \\(8 × 12 = 96\\) cm²."
      },
      {
        "text": "\\(64\\) cm²",
        "correct": false,
        "feedback": "Chose \\(64\\) cm². It finds the width \\(8\\) cm correctly but works out \\(8 × 8\\), forgetting the length is \\(4\\) cm longer.",
        "misconceptionId": "G9-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(117\\) cm²",
        "correct": false,
        "feedback": "Chose \\(117\\) cm². It rounds the width up to \\(9\\) cm, but a width of \\(9\\) cm makes the perimeter \\(44\\) cm, which is too long.",
        "misconceptionId": "G9-ROUND:r9-C"
      },
      {
        "text": "\\(437\\) cm²",
        "correct": false,
        "feedback": "Chose \\(437\\) cm². It writes the perimeter as \\(w + (w + 4)\\) instead of \\(2w + 2(w + 4)\\), so the width can be up to \\(19\\) cm.",
        "misconceptionId": "G9-WRONGOP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a perimeter limit as an inequality, then using the largest whole width.",
    "forward": "In a later chapter the largest area for a fixed perimeter is found from the turning point of a curve.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r9-B",
        "description": "Chose \\(64\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It finds the width \\(8\\) cm correctly but works out \\(8 × 8\\), forgetting the length is \\(4\\) cm longer.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-ROUND:r9-C",
        "description": "Chose \\(117\\) cm²",
        "rootCause": "Rounding or Significant Figures Error — It rounds the width up to \\(9\\) cm, but a width of \\(9\\) cm makes the perimeter \\(44\\) cm, which is too long.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-WRONGOP:r9-D",
        "description": "Chose \\(437\\) cm²",
        "rootCause": "Wrong Operation Substituted — It writes the perimeter as \\(w + (w + 4)\\) instead of \\(2w + 2(w + 4)\\), so the width can be up to \\(19\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Two unknowns and simultaneous linear equations",
    "question": "Both ax + by = \\(−34\\) and ax − by = \\(−16\\) are true when \\(x = 5\\) and \\(y = 3\\). The letters a and b stand for fixed numbers. What are a and b?",
    "options": [
      {
        "text": "\\(a = −3\\), \\(b = −5\\)",
        "correct": false,
        "feedback": "Chose \\(a = −3\\), \\(b = −5\\). It finds the right two numbers but gives each to the wrong letter.",
        "misconceptionId": "G9-OTHER:r10-A"
      },
      {
        "text": "\\(a = −10\\), \\(b = −3\\)",
        "correct": false,
        "feedback": "Chose \\(a = −10\\), \\(b = −3\\). It reaches \\(10a = −50\\) but takes \\(a = −50 ÷ 5\\), losing the \\(2\\) in \\(10a\\): \\(a = −10\\).",
        "misconceptionId": "G9-OTHER:r10-B"
      },
      {
        "text": "\\(a = −5\\), \\(b = −3\\)",
        "correct": true,
        "feedback": "Correct. Put the solution in: \\(5a + 3b = −34\\) and \\(5a − 3b = −16\\). Adding: \\(10a = −50\\), so \\(a = −5\\). Taking the second from the first: \\(6b = −18\\), so \\(b = −3\\)."
      },
      {
        "text": "\\(a = −5\\), \\(b = 3\\)",
        "correct": false,
        "feedback": "Chose \\(a = −5\\), \\(b = 3\\). It takes the second equation from the first on the left but the first from the second on the right: \\(6b = 18\\), so \\(b = 3\\).",
        "misconceptionId": "G9-SIMULT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the numbers in two equations from their known solution.",
    "forward": "In a later chapter the gradient and intercept of a line are found by solving two equations for two unknown numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r10-A",
        "description": "Chose \\(a = −3\\), \\(b = −5\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It finds the right two numbers but gives each to the wrong letter.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r10-B",
        "description": "Chose \\(a = −10\\), \\(b = −3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It reaches \\(10a = −50\\) but takes \\(a = −50 ÷ 5\\), losing the \\(2\\) in \\(10a\\): \\(a = −10\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:r10-D",
        "description": "Chose \\(a = −5\\), \\(b = 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It takes the second equation from the first on the left but the first from the second on the right: \\(6b = 18\\), so \\(b = 3\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Completing the square, the formula and non-linear simultaneous equations",
    "question": "Work out both exact solutions of \\(x^{2} − x − 3 = 0\\) with the quadratic formula, leaving any surd in its simplest form.",
    "options": [
      {
        "text": "\\(x = 1 \\pm \\sqrt{13}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1 \\pm \\sqrt{13}\\). It divides by \\(1\\) instead of \\(2\\).",
        "misconceptionId": "G9-WRONGOP:r11-A"
      },
      {
        "text": "\\(x = \\frac{(1 \\pm \\sqrt{13})}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(a = 1\\), \\(b = −1\\), \\(c = −3\\): \\(x = \\frac{(1 \\pm \\sqrt{1 + 12})}{2} = \\frac{(1 \\pm \\sqrt{13})}{2} = \\frac{(1 \\pm \\sqrt{13})}{2}\\)."
      },
      {
        "text": "\\(x = \\frac{(−1 \\pm \\sqrt{13})}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{(−1 \\pm \\sqrt{13})}{2}\\). It uses \\(b = −1\\) instead of −b at the start: \\(x = \\frac{(−1 \\pm \\sqrt{13})}{2}\\).",
        "misconceptionId": "G9-QUADRATIC:r11-C"
      },
      {
        "text": "\\(x = \\frac{(1 \\pm \\sqrt{7})}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{(1 \\pm \\sqrt{7})}{2}\\). It uses \\(2ac\\) instead of \\(4ac\\): the number under the root is \\(7\\).",
        "misconceptionId": "G9-SURD:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a quadratic with the formula.",
    "forward": "In a later chapter the quadratic formula finds where a curve crosses the \\(x\\)-axis when the answers are not whole numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r11-A",
        "description": "Chose \\(x = 1 \\pm \\sqrt{13}\\)",
        "rootCause": "Wrong Operation Substituted — It divides by \\(1\\) instead of \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-QUADRATIC:r11-C",
        "description": "Chose \\(x = \\frac{(−1 \\pm \\sqrt{13})}{2}\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It uses \\(b = −1\\) instead of −b at the start: \\(x = \\frac{(−1 \\pm \\sqrt{13})}{2}\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-SURD:r11-D",
        "description": "Chose \\(x = \\frac{(1 \\pm \\sqrt{7})}{2}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It uses \\(2ac\\) instead of \\(4ac\\): the number under the root is \\(7\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Linear equations in one unknown",
    "question": "Work out \\(v\\) when \\(3(v − 3) = 2(v − 2)\\).",
    "options": [
      {
        "text": "\\(v = 1\\)",
        "correct": false,
        "feedback": "Chose \\(v = 1\\). It moves \\(2v\\) to the left without changing its sign: \\(5v = 5\\), so \\(v = 1\\).",
        "misconceptionId": "G9-SIGN:r12-A"
      },
      {
        "text": "\\(v = −1\\)",
        "correct": false,
        "feedback": "Chose \\(v = −1\\). It expands the left bracket as \\(3v − 3\\) (only the \\(v\\) is multiplied): \\(v = −1\\).",
        "misconceptionId": "G9-INCOMPLETE:r12-B"
      },
      {
        "text": "\\(v = −5\\)",
        "correct": false,
        "feedback": "Chose \\(v = −5\\). It moves the numbers the wrong way round: \\(v = −5\\).",
        "misconceptionId": "G9-ROUND:r12-C"
      },
      {
        "text": "\\(v = 5\\)",
        "correct": true,
        "feedback": "Correct. \\(3(v − 3) = 2(v − 2)\\). Expand both brackets: \\(3v − 9 = 2v − 4\\). Collect: \\(v = 5\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving an equation with \\(x\\) on both sides.",
    "forward": "In a later chapter the break-even point of two cost lines is found by setting their equations equal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r12-A",
        "description": "Chose \\(v = 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — It moves \\(2v\\) to the left without changing its sign: \\(5v = 5\\), so \\(v = 1\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r12-B",
        "description": "Chose \\(v = −1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It expands the left bracket as \\(3v − 3\\) (only the \\(v\\) is multiplied): \\(v = −1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-ROUND:r12-C",
        "description": "Chose \\(v = −5\\)",
        "rootCause": "Rounding or Significant Figures Error — It moves the numbers the wrong way round: \\(v = −5\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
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
  title: "Equations and Inequalities — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Linear and fractional equations, simultaneous equations, quadratic equations, and inequalities — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> In this diagnostic most questions join two ideas: you build an equation and then solve it, or run a method backwards from a known answer. For example, a journey becomes an equation with fractions that turns into a quadratic, or the roots of one equation lead to the solution of another. Before you calculate, decide what the question is really asking, then plan the order of your steps. There is no calculator and no time limit: the thinking is the point. If you get stuck, ask which line you can check by substituting back.</p><p>A few questions show a learner's working: look for the first line that is not true. You will meet all six topics, mixed together.</p>",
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
