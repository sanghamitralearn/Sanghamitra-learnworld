// Algebraic Expressions and Equations — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-algebraic-expressions-equations-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch5AlgebraicExpressionsEquationsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-5-algebraic-expressions-equations";
const CHAPTER_NAME = "Algebraic Expressions and Equations";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Letters, terms and substitution",
  "C2": "Words and expressions",
  "C3": "Collecting and simplifying",
  "C4": "Expanding and factorising",
  "C5": "Formulae",
  "C6": "Equations and inequalities"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "In the expression \\(6k + 25\\), which are constants?",
    "options": [
      {
        "text": "\\(k\\) only",
        "correct": false,
        "feedback": "Chose \\(k\\) only. Took the letter for the constant, but a constant is a fixed number and \\(k\\) can take any value; \\(6\\) and \\(25\\) are the numbers that never change.",
        "misconceptionId": "G7-INCOMPLETE:w1-A"
      },
      {
        "text": "\\(6k\\) and \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(6k\\) and \\(25\\). Counted the whole term \\(6k\\) as a constant, but its value changes with \\(k\\); \\(k = 1\\) gives \\(6\\) and \\(k = 2\\) gives \\(12\\).",
        "misconceptionId": "G7-LIKETERMS:w1-B"
      },
      {
        "text": "\\(6\\) and \\(25\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\) and \\(25\\) are fixed numbers, while the letter can take any value."
      },
      {
        "text": "\\(25\\) only",
        "correct": false,
        "feedback": "Chose \\(25\\) only. Counted only the number standing alone as a constant; \\(6\\) is a fixed number too, because it multiplies the letter and never changes.",
        "misconceptionId": "G7-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "Ask which parts of \\(6k + 25\\) would stay the same if the letter took a new value.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w1-A",
        "description": "Chose \\(k\\) only",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the letter for the constant, but a constant is a fixed number and \\(k\\) can take any value; \\(6\\) and \\(25\\) are the numbers that never change.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-LIKETERMS:w1-B",
        "description": "Chose \\(6k\\) and \\(25\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Counted the whole term \\(6k\\) as a constant, but its value changes with \\(k\\); \\(k = 1\\) gives \\(6\\) and \\(k = 2\\) gives \\(12\\).",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w1-D",
        "description": "Chose \\(25\\) only",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the number standing alone as a constant; \\(6\\) is a fixed number too, because it multiplies the letter and never changes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Complete: \\(16p + 24p^{2} = 8p(\\square)\\)",
    "options": [
      {
        "text": "\\(2 + 3p^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2 + 3p^{2}\\). Divided \\(24p^{2}\\) by \\(8p\\) as \\(3p^{2}\\), dividing the numbers \\((24 ÷ 8 = 3)\\) but not cancelling the letter part; \\(24p^{2} ÷ 8p = 3p\\).",
        "misconceptionId": "G7-LIKETERMS:w2-A"
      },
      {
        "text": "\\(2p + 3p^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2p + 3p^{2}\\). Divided both terms by \\(8\\) only (\\(16p ÷ 8 = 2p\\) and \\(24p^{2} ÷ 8 = 3p^{2}\\)) instead of by \\(8p\\); dividing by \\(8p\\) gives \\(16p ÷ 8p = 2\\) and \\(24p^{2} ÷ 8p = 3p\\).",
        "misconceptionId": "G7-INCOMPLETE:w2-B"
      },
      {
        "text": "\\(2 + 24p^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2 + 24p^{2}\\). Divided only the first term by \\(8p\\) \\((16p ÷ 8p = 2)\\) and copied \\(24p^{2}\\) unchanged; the second term needs dividing too: \\(24p^{2} ÷ 8p = 3p\\).",
        "misconceptionId": "G7-PARTIAL:w2-C"
      },
      {
        "text": "\\(2 + 3p\\)",
        "correct": true,
        "feedback": "Correct. Divide each term by \\(8p\\): \\(16p ÷ 8p = 2\\) and \\(24p^{2} ÷ 8p = 3p\\), so \\(2 + 3p\\); check: \\(8p × 2 = 16p\\) and \\(8p × 3p = 24p^{2}\\)."
      }
    ],
    "retryHint": "Divide each term by \\(8p\\) one at a time, then check by multiplying back.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:w2-A",
        "description": "Chose \\(2 + 3p^{2}\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Divided \\(24p^{2}\\) by \\(8p\\) as \\(3p^{2}\\), dividing the numbers \\((24 ÷ 8 = 3)\\) but not cancelling the letter part; \\(24p^{2} ÷ 8p = 3p\\).",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w2-B",
        "description": "Chose \\(2p + 3p^{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided both terms by \\(8\\) only (\\(16p ÷ 8 = 2p\\) and \\(24p^{2} ÷ 8 = 3p^{2}\\)) instead of by \\(8p\\); dividing by \\(8p\\) gives \\(16p ÷ 8p = 2\\) and \\(24p^{2} ÷ 8p = 3p\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-PARTIAL:w2-C",
        "description": "Chose \\(2 + 24p^{2}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided only the first term by \\(8p\\) \\((16p ÷ 8p = 2)\\) and copied \\(24p^{2}\\) unchanged; the second term needs dividing too: \\(24p^{2} ÷ 8p = 3p\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Asha spends three quarters of her ₹ \\(y\\), then ₹ \\(5\\) more. Total spent?",
    "options": [
      {
        "text": "\\(\\frac{3y}{4} + 5\\)",
        "correct": true,
        "feedback": "Correct. Three quarters of \\(y\\) is \\(\\frac{3y}{4}\\), and ₹ \\(5\\) more adds \\(5\\): \\(\\frac{3y}{4} + 5\\). With \\(y = 40\\) that is \\(3 × 40 ÷ 4 + 5 = 35\\)."
      },
      {
        "text": "\\(\\frac{(3y + 5)}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(3y + 5)}{4}\\). Added \\(5\\) to \\(3y\\) before dividing by \\(4\\), so the \\(5\\) rupees were quartered too. With \\(y = 40\\) the spending is \\(3 × 40 ÷ 4 + 5 = 35\\).",
        "misconceptionId": "G7-REARRANGE:w3-B"
      },
      {
        "text": "\\(\\frac{3y}{4} − 5\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3y}{4} − 5\\). Subtracted \\(5\\) where more means adding. With \\(y = 40\\) that gives \\(3 × 40 ÷ 4 − 5 = 25\\), but \\(5\\) more than \\(30\\) is \\(30 + 5 = 35\\).",
        "misconceptionId": "G7-WORDEXPR:w3-C"
      },
      {
        "text": "\\(\\frac{4y}{3} + 5\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4y}{3} + 5\\). Turned three quarters upside down into \\(\\frac{4}{3}\\), which is more than a whole. Three quarters of \\(y\\) is less than \\(y\\): with \\(y = 40\\) it is \\(3 × 40 ÷ 4 = 30\\), and \\(30 + 5 = 35\\).",
        "misconceptionId": "G7-WORDEXPR:w3-D"
      }
    ],
    "retryHint": "Find three quarters of \\(y\\) first, then decide whether the \\(5\\) rupees are added to it or taken from it.",
    "backward": "No Stage 7 source covers a fractional coefficient written from words; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:w3-B",
        "description": "Chose \\(\\frac{(3y + 5)}{4}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(5\\) to \\(3y\\) before dividing by \\(4\\), so the \\(5\\) rupees were quartered too.",
        "remediation": "With \\(y = 40\\) the spending is \\(3 × 40 ÷ 4 + 5 = 35\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:w3-C",
        "description": "Chose \\(\\frac{3y}{4} − 5\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Subtracted \\(5\\) where more means adding.",
        "remediation": "With \\(y = 40\\) that gives \\(3 × 40 ÷ 4 − 5 = 25\\), but \\(5\\) more than \\(30\\) is \\(30 + 5 = 35\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:w3-D",
        "description": "Chose \\(\\frac{4y}{3} + 5\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Turned three quarters upside down into \\(\\frac{4}{3}\\), which is more than a whole.",
        "remediation": "Three quarters of \\(y\\) is less than \\(y\\): with \\(y = 40\\) it is \\(3 × 40 ÷ 4 = 30\\), and \\(30 + 5 = 35\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(q = 3(n + 40)\\) is a cost in ₹. Find the cost when \\(n = 100\\).",
    "options": [
      {
        "text": "₹ \\(143\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(143\\). Added all the numbers \\((3 + 100 + 40 = 143)\\) and ignored that the \\(3\\) multiplies the whole bracket.",
        "misconceptionId": "G7-INCOMPLETE:w4-A"
      },
      {
        "text": "₹ \\(420\\)",
        "correct": true,
        "feedback": "Correct. Work out the bracket first: \\(100 + 40 = 140\\), then multiply by \\(3\\): \\(3 × 140 = 420\\)."
      },
      {
        "text": "₹ \\(340\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(340\\). Multiplied only the \\(100\\) by \\(3\\) \\((3 × 100 = 300)\\) and added \\(40\\) \\((300 + 40 = 340)\\), but the \\(3\\) also multiplies the \\(40\\).",
        "misconceptionId": "G7-INCOMPLETE:w4-C"
      },
      {
        "text": "₹ \\(220\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(220\\). Multiplied only the \\(40\\) by \\(3\\) \\((3 × 40 = 120)\\) and added \\(100\\) \\((100 + 120 = 220)\\), but the \\(3\\) also multiplies the \\(100\\).",
        "misconceptionId": "G7-INCOMPLETE:w4-D"
      }
    ],
    "retryHint": "Work out the bracket first, then multiply the result by the number outside.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w4-A",
        "description": "Chose ₹ \\(143\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added all the numbers \\((3 + 100 + 40 = 143)\\) and ignored that the \\(3\\) multiplies the whole bracket.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w4-C",
        "description": "Chose ₹ \\(340\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(100\\) by \\(3\\) \\((3 × 100 = 300)\\) and added \\(40\\) \\((300 + 40 = 340)\\), but the \\(3\\) also multiplies the \\(40\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w4-D",
        "description": "Chose ₹ \\(220\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(40\\) by \\(3\\) \\((3 × 40 = 120)\\) and added \\(100\\) \\((100 + 120 = 220)\\), but the \\(3\\) also multiplies the \\(100\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Add \\(3d − 6\\) and \\(d − 5\\).",
    "options": [
      {
        "text": "\\(3d − 11\\)",
        "correct": false,
        "feedback": "Chose \\(3d − 11\\). Kept \\(3d\\) and left out the lone term \\(d\\), as if it had no coefficient. It is \\(1d\\), so \\(3 + 1 = 4\\) and the answer is \\(4d − 11\\).",
        "misconceptionId": "G7-LIKETERMS:w5-A"
      },
      {
        "text": "\\(4d − 1\\)",
        "correct": false,
        "feedback": "Chose \\(4d − 1\\). Turned \\(−5\\) into a positive \\(5\\) when combining the numbers \\((−6 + 5 = −1)\\), so the second number lost its sign. The numbers are \\(−6 − 5 = −11\\), so \\(4d − 11\\).",
        "misconceptionId": "G7-SIGN:w5-B"
      },
      {
        "text": "\\(4d − 11\\)",
        "correct": true,
        "feedback": "Correct. Letters: \\(3d + d = 4d\\). Numbers: \\(−6 − 5 = −11\\). So the sum is \\(4d − 11\\)."
      },
      {
        "text": "\\(2d − 11\\)",
        "correct": false,
        "feedback": "Chose \\(2d − 11\\). Subtracted the lone term \\(d\\) \\((3 − 1 = 2)\\), reading the plus before \\(d\\) as a minus. Adding \\(d\\) gives \\(3 + 1 = 4\\), so \\(4d − 11\\).",
        "misconceptionId": "G7-LIKETERMS:w5-D"
      }
    ],
    "retryHint": "Write the two expressions side by side with a plus between them, then group the terms that match.",
    "backward": "Collecting like terms, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:w5-A",
        "description": "Chose \\(3d − 11\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Kept \\(3d\\) and left out the lone term \\(d\\), as if it had no coefficient.",
        "remediation": "It is \\(1d\\), so \\(3 + 1 = 4\\) and the answer is \\(4d − 11\\)."
      },
      {
        "misconceptionId": "G7-SIGN:w5-B",
        "description": "Chose \\(4d − 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Turned \\(−5\\) into a positive \\(5\\) when combining the numbers \\((−6 + 5 = −1)\\), so the second number lost its sign.",
        "remediation": "The numbers are \\(−6 − 5 = −11\\), so \\(4d − 11\\)."
      },
      {
        "misconceptionId": "G7-LIKETERMS:w5-D",
        "description": "Chose \\(2d − 11\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Subtracted the lone term \\(d\\) \\((3 − 1 = 2)\\), reading the plus before \\(d\\) as a minus.",
        "remediation": "Adding \\(d\\) gives \\(3 + 1 = 4\\), so \\(4d − 11\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(−13 = 2k − 1\\).",
    "options": [
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\). Subtracted \\(1\\) from \\(−13\\); \\(−13 − 1 = −14\\), instead of adding it back, then halved, \\(−14 ÷ 2 = −7\\); the − \\(1\\) is undone by adding, \\(−13 + 1 = −12\\), and \\(−12 ÷ 2 = −6\\).",
        "misconceptionId": "G7-OPSWAP:w6-A"
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\). Added \\(1\\) to \\(−13\\); \\(−13 + 1 = −12\\), and stopped with \\(2k = −12\\); one more step halves it, \\(−12 ÷ 2 = −6\\).",
        "misconceptionId": "G7-SOLVEEND:w6-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Added \\(1\\) to \\(−13\\); \\(−13 + 1 = −12\\), and halved it, \\(−12 ÷ 2 = −6\\), then dropped the minus sign; the solution is negative, and \\(2 × (−6) − 1 = −13\\) checks.",
        "misconceptionId": "G7-SIGN:w6-C"
      },
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. Add \\(1\\): \\(−12 = 2k\\), then divide by \\(2\\): \\(k = −12 ÷ 2 = −6\\)."
      }
    ],
    "retryHint": "Put your value in place of \\(k\\) in \\(2k − 1\\) and compare it with \\(−13\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w6-A",
        "description": "Chose \\(−7\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(1\\) from \\(−13\\); \\(−13 − 1 = −14\\), instead of adding it back, then halved, \\(−14 ÷ 2 = −7\\); the − \\(1\\) is undone by adding, \\(−13 + 1 = −12\\), and \\(−12 ÷ 2 = −6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SOLVEEND:w6-B",
        "description": "Chose \\(−12\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Added \\(1\\) to \\(−13\\); \\(−13 + 1 = −12\\), and stopped with \\(2k = −12\\); one more step halves it, \\(−12 ÷ 2 = −6\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-SIGN:w6-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(1\\) to \\(−13\\); \\(−13 + 1 = −12\\), and halved it, \\(−12 ÷ 2 = −6\\), then dropped the minus sign; the solution is negative, and \\(2 × (−6) − 1 = −13\\) checks.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Find the missing term: \\(10v − 4 = (\\square) + 3v\\).",
    "options": [
      {
        "text": "\\(7v − 4\\)",
        "correct": true,
        "feedback": "Correct. The missing term is the left side minus \\(3v\\): \\(10v − 3v = 7v\\), so \\(7v − 4\\). Check: \\(7v − 4 + 3v = 10v − 4\\)."
      },
      {
        "text": "\\(7v + 4\\)",
        "correct": false,
        "feedback": "Chose \\(7v + 4\\). Took \\(3v\\) from \\(10v\\) \\((10 − 3 = 7)\\) but wrote a positive \\(4\\), flipping the sign of \\(−4\\) as if it had crossed the equals sign. The \\(−4\\) stays where it is: \\(7v − 4\\).",
        "misconceptionId": "G7-INEQUALITY:w7-B"
      },
      {
        "text": "\\(13v − 4\\)",
        "correct": false,
        "feedback": "Chose \\(13v − 4\\). Added \\(3v\\) to \\(10v\\) \\((10 + 3 = 13)\\) instead of taking it away. The missing term is the left side with \\(3v\\) removed: \\(10v − 3v = 7v\\), so \\(7v − 4\\).",
        "misconceptionId": "G7-OPSWAP:w7-C"
      },
      {
        "text": "\\(7v\\)",
        "correct": false,
        "feedback": "Chose \\(7v\\). Took \\(3v\\) from \\(10v\\) \\((10 − 3 = 7)\\) and forgot the \\(−4\\). The missing term still holds the \\(−4\\): \\(7v − 4\\).",
        "misconceptionId": "G7-OTHER:w7-D"
      }
    ],
    "retryHint": "Take the term you can see away from the left side, and keep every other term as it is.",
    "backward": "No Stage 7 source covers finding a missing term; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INEQUALITY:w7-B",
        "description": "Chose \\(7v + 4\\)",
        "rootCause": "Inequality Direction Reversed — Took \\(3v\\) from \\(10v\\) \\((10 − 3 = 7)\\) but wrote a positive \\(4\\), flipping the sign of \\(−4\\) as if it had crossed the equals sign.",
        "remediation": "The \\(−4\\) stays where it is: \\(7v − 4\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w7-C",
        "description": "Chose \\(13v − 4\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(3v\\) to \\(10v\\) \\((10 + 3 = 13)\\) instead of taking it away.",
        "remediation": "The missing term is the left side with \\(3v\\) removed: \\(10v − 3v = 7v\\), so \\(7v − 4\\)."
      },
      {
        "misconceptionId": "G7-OTHER:w7-D",
        "description": "Chose \\(7v\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(3v\\) from \\(10v\\) \\((10 − 3 = 7)\\) and forgot the \\(−4\\).",
        "remediation": "The missing term still holds the \\(−4\\): \\(7v − 4\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Which equation has the solution \\(n = 6\\)?",
    "options": [
      {
        "text": "\\(3n − 4 = 32\\)",
        "correct": false,
        "feedback": "Chose \\(3n − 4 = 32\\). Joined the \\(3\\) and the \\(6\\) as the number \\(36\\) and took \\(4\\), \\(36 − 4 = 32\\); \\(3n\\) means \\(3\\) times the number, \\(3 × 6 = 18\\), and \\(18 − 4 = 14\\).",
        "misconceptionId": "G7-WRONGOP:w8-A"
      },
      {
        "text": "\\(3n − 4 = 14\\)",
        "correct": true,
        "feedback": "Correct. Putting \\(n = 6\\) in gives \\(3 × 6 − 4 = 18 − 4 = 14\\), so the right side is \\(14\\)."
      },
      {
        "text": "\\(3n − 4 = 22\\)",
        "correct": false,
        "feedback": "Chose \\(3n − 4 = 22\\). Worked \\(3 × 6 = 18\\) and then added the \\(4\\), \\(18 + 4 = 22\\), instead of taking it away; \\(18 − 4 = 14\\).",
        "misconceptionId": "G7-OPSWAP:w8-C"
      },
      {
        "text": "\\(3n − 4 = 5\\)",
        "correct": false,
        "feedback": "Chose \\(3n − 4 = 5\\). Read \\(3n\\) as \\(3\\) added to the number, \\(3 + 6 = 9\\), then took \\(4\\), \\(9 − 4 = 5\\); \\(3n\\) means \\(3\\) times the number, \\(3 × 6 = 18\\), and \\(18 − 4 = 14\\).",
        "misconceptionId": "G7-WRONGOP:w8-D"
      }
    ],
    "retryHint": "Work out the left side for \\(n = 6\\) and compare it with each right side.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w8-A",
        "description": "Chose \\(3n − 4 = 32\\)",
        "rootCause": "Wrong Operation Substituted — Joined the \\(3\\) and the \\(6\\) as the number \\(36\\) and took \\(4\\), \\(36 − 4 = 32\\); \\(3n\\) means \\(3\\) times the number, \\(3 × 6 = 18\\), and \\(18 − 4 = 14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:w8-C",
        "description": "Chose \\(3n − 4 = 22\\)",
        "rootCause": "Wrong Operation Substituted — Worked \\(3 × 6 = 18\\) and then added the \\(4\\), \\(18 + 4 = 22\\), instead of taking it away; \\(18 − 4 = 14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:w8-D",
        "description": "Chose \\(3n − 4 = 5\\)",
        "rootCause": "Wrong Operation Substituted — Read \\(3n\\) as \\(3\\) added to the number, \\(3 + 6 = 9\\), then took \\(4\\), \\(9 − 4 = 5\\); \\(3n\\) means \\(3\\) times the number, \\(3 × 6 = 18\\), and \\(18 − 4 = 14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "When \\(x = −2\\), which statement is true?",
    "options": [
      {
        "text": "\\(3x^{2} = −12\\) and \\((3x)^{2} = 36\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2} = −12\\) and \\((3x)^{2} = 36\\). Squared \\(−2\\) as \\(−4\\) and then multiplied by \\(3\\) \\((3 × (−4) = −12)\\); but \\((−2) × (−2) = 4\\), so \\(3x^{2} = 3 × 4 = 12\\).",
        "misconceptionId": "G7-OTHER:d1-A"
      },
      {
        "text": "\\(3x^{2} = 12\\) and \\((3x)^{2} = 36\\)",
        "correct": true,
        "feedback": "Correct. \\(3x^{2} = 3 × (−2)^{2} = 3 × 4 = 12\\), while \\((3x)^{2} = (3 × (−2))^{2} = (−6)^{2} = 36\\)."
      },
      {
        "text": "\\(3x^{2} = 36\\) and \\((3x)^{2} = 36\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2} = 36\\) and \\((3x)^{2} = 36\\). Squared \\(3x\\) as a whole in the first expression too \\(((−6)^{2} = 36)\\); in \\(3x^{2}\\) only \\(x\\) is squared: \\((−2)^{2} = 4\\) and \\(3 × 4 = 12\\).",
        "misconceptionId": "G7-INCOMPLETE:d1-C"
      },
      {
        "text": "\\(3x^{2} = 12\\) and \\((3x)^{2} = 12\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{2} = 12\\) and \\((3x)^{2} = 12\\). Squared only \\(x\\) in the second expression as well; the bracket squares \\(3x\\) as a whole: \\(3 × (−2) = −6\\) and \\((−6)^{2} = 36\\).",
        "misconceptionId": "G7-SQUAREBR:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers squaring a product of a number and a letter; new at Stage 8.",
    "forward": "Level 4 D13 finds the first wrong step in a negative squared.",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d1-A",
        "description": "Chose \\(3x^{2} = −12\\) and \\((3x)^{2} = 36\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Squared \\(−2\\) as \\(−4\\) and then multiplied by \\(3\\) \\((3 × (−4) = −12)\\); but \\((−2) × (−2) = 4\\), so \\(3x^{2} = 3 × 4 = 12\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d1-C",
        "description": "Chose \\(3x^{2} = 36\\) and \\((3x)^{2} = 36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Squared \\(3x\\) as a whole in the first expression too \\(((−6)^{2} = 36)\\); in \\(3x^{2}\\) only \\(x\\) is squared: \\((−2)^{2} = 4\\) and \\(3 × 4 = 12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SQUAREBR:d1-D",
        "description": "Chose \\(3x^{2} = 12\\) and \\((3x)^{2} = 12\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Squared only \\(x\\) in the second expression as well; the bracket squares \\(3x\\) as a whole: \\(3 × (−2) = −6\\) and \\((−6)^{2} = 36\\).",
        "remediation": "In 3x² only x is squared; in (3x)² the whole 3x is squared, so (3x)² = 9x². Work the power before the multiplying outside it."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Is \\(k × k = 2k\\) always, sometimes or never true, and why?",
    "options": [
      {
        "text": "Sometimes true: when \\(k = 0\\) or when \\(k = 2\\).",
        "correct": true,
        "feedback": "Correct. Test values: \\(k = 0\\) gives \\(0\\) and \\(0\\), \\(k = 1\\) gives \\(1\\) and \\(2\\), \\(k = 2\\) gives \\(4\\) and \\(4\\), \\(k = 3\\) gives \\(9\\) and \\(6\\), so the sides match only when \\(k = 0\\) or \\(k = 2\\)."
      },
      {
        "text": "Never true, because \\(k × k\\) is \\(k^{2}\\) and \\(2k\\) is not \\(k^{2}\\).",
        "correct": false,
        "feedback": "Chose Never true, because \\(k × k\\) is \\(k^{2}\\) and \\(2k\\) is not \\(k^{2}\\). Took expressions that look different as never equal, but they match at \\(k = 2\\): \\(k × k\\) gives \\(2 × 2 = 4\\) and \\(2k\\) gives \\(2 × 2 = 4\\).",
        "misconceptionId": "G7-ALWAYSTRUE:d2-B"
      },
      {
        "text": "Sometimes true, but only when \\(k = 2\\).",
        "correct": false,
        "feedback": "Chose Sometimes true, but only when \\(k = 2\\). Tried \\(k = 2\\) (\\(2 × 2 = 4\\) and \\(2 × 2 = 4\\)) and stopped, but \\(k = 0\\) also works: \\(0 × 0 = 0\\) and \\(2 × 0 = 0\\).",
        "misconceptionId": "G7-SOLVEEND:d2-C"
      },
      {
        "text": "Always true, because \\(k × k\\) is the same as \\(k + k\\).",
        "correct": false,
        "feedback": "Chose Always true, because \\(k × k\\) is the same as \\(k + k\\). Read \\(k × k\\) as \\(k + k\\), which is \\(2k\\); but \\(k × k = k^{2}\\), and at \\(k = 3\\) it gives \\(3 × 3 = 9\\) while \\(2k\\) gives \\(2 × 3 = 6\\).",
        "misconceptionId": "G7-OTHER:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers testing whether an algebraic statement is always true; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ALWAYSTRUE:d2-B",
        "description": "Chose Never true, because \\(k × k\\) is \\(k^{2}\\) and \\(2k\\) is not \\(k^{2}\\).",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Took expressions that look different as never equal, but they match at \\(k = 2\\): \\(k × k\\) gives \\(2 × 2 = 4\\) and \\(2k\\) gives \\(2 × 2 = 4\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d2-C",
        "description": "Chose Sometimes true, but only when \\(k = 2\\).",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Tried \\(k = 2\\) (\\(2 × 2 = 4\\) and \\(2 × 2 = 4\\)) and stopped, but \\(k = 0\\) also works: \\(0 × 0 = 0\\) and \\(2 × 0 = 0\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-OTHER:d2-D",
        "description": "Chose Always true, because \\(k × k\\) is the same as \\(k + k\\).",
        "rootCause": "Not Yet Grouped (Grade 7) — Read \\(k × k\\) as \\(k + k\\), which is \\(2k\\); but \\(k × k = k^{2}\\), and at \\(k = 3\\) it gives \\(3 × 3 = 9\\) while \\(2k\\) gives \\(2 × 3 = 6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "A rectangle has perimeter \\(10q + 4\\) and length \\(3q + 7\\). Which expression gives its width?",
    "options": [
      {
        "text": "\\(2q + 9\\)",
        "correct": false,
        "feedback": "Chose \\(2q + 9\\). Halved to \\(5q + 2\\) and subtracted \\(3q\\), but added the \\(7\\) because the minus did not reach it. With \\(q = 3\\) that gives \\(2 × 3 + 9 = 15\\), not \\(17 − 16 = 1\\).",
        "misconceptionId": "G7-SIGN:d3-A"
      },
      {
        "text": "\\(7q − 3\\)",
        "correct": false,
        "feedback": "Chose \\(7q − 3\\). Subtracted the length from the whole perimeter, \\((10q + 4) − (3q + 7)\\), without halving first. With \\(q = 3\\) that is \\(34 − 16 = 18\\), but the perimeter holds two widths and two lengths.",
        "misconceptionId": "G7-PERIMEXPR:d3-B"
      },
      {
        "text": "\\(4q − 10\\)",
        "correct": false,
        "feedback": "Chose \\(4q − 10\\). Took two lengths away from the perimeter and stopped, leaving two widths. With \\(q = 3\\) that is \\(34 − 2 × 16 = 2\\), which is two widths, so the width is \\(1\\).",
        "misconceptionId": "G7-PERIMEXPR:d3-C"
      },
      {
        "text": "\\(2q − 5\\)",
        "correct": true,
        "feedback": "Correct. Half the perimeter is \\(5q + 2\\), and taking off the length: \\(5q + 2 − (3q + 7) = 2q − 5\\). With \\(q = 3\\) the perimeter is \\(34\\), and \\(34 ÷ 2 = 17\\), \\(17 − 16 = 1 = 2 × 3 − 5\\)."
      }
    ],
    "backward": "No Stage 7 source covers finding a side from a perimeter written as an expression; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d3-A",
        "description": "Chose \\(2q + 9\\)",
        "rootCause": "Sign Error (Negative Numbers) — Halved to \\(5q + 2\\) and subtracted \\(3q\\), but added the \\(7\\) because the minus did not reach it.",
        "remediation": "With \\(q = 3\\) that gives \\(2 × 3 + 9 = 15\\), not \\(17 − 16 = 1\\)."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d3-B",
        "description": "Chose \\(7q − 3\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Subtracted the length from the whole perimeter, \\((10q + 4) − (3q + 7)\\), without halving first.",
        "remediation": "With \\(q = 3\\) that is \\(34 − 16 = 18\\), but the perimeter holds two widths and two lengths."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d3-C",
        "description": "Chose \\(4q − 10\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took two lengths away from the perimeter and stopped, leaving two widths.",
        "remediation": "With \\(q = 3\\) that is \\(34 − 2 × 16 = 2\\), which is two widths, so the width is \\(1\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(p = 3(q − 5) + 4\\). Which rearrangement is correct?",
    "options": [
      {
        "text": "\\(q = \\frac{(p + 4)}{3} + 5\\)",
        "correct": false,
        "feedback": "Chose \\(q = \\frac{(p + 4)}{3} + 5\\). Added \\(4\\) to \\(p\\) instead of taking it away; with \\(q = 11\\), \\(p = 3 × 6 + 4 = 22\\), and the \\(4\\) must come off: \\(22 − 4 = 18\\), \\(18 ÷ 3 = 6\\) and \\(6 + 5 = 11\\).",
        "misconceptionId": "G7-OPSWAP:d4-A"
      },
      {
        "text": "\\(q = \\frac{(p − 4)}{3} − 5\\)",
        "correct": false,
        "feedback": "Chose \\(q = \\frac{(p − 4)}{3} − 5\\). Took the \\(4\\) off and divided by \\(3\\) correctly but subtracted \\(5\\) at the end instead of adding it; with \\(q = 11\\), \\(p = 22\\), and \\((22 − 4) ÷ 3 − 5 = 6 − 5 = 1\\), not \\(11\\).",
        "misconceptionId": "G7-OPSWAP:d4-B"
      },
      {
        "text": "\\(q = \\frac{(p − 4)}{3} + 5\\)",
        "correct": true,
        "feedback": "Correct. Take \\(4\\) from both sides: \\(p − 4 = 3(q − 5)\\); divide by \\(3\\): \\(\\frac{(p − 4)}{3} = q − 5\\); add \\(5\\): \\(q = \\frac{(p − 4)}{3} + 5\\). Check: \\(p = 22\\) gives \\(18 ÷ 3 + 5 = 6 + 5 = 11\\)."
      },
      {
        "text": "\\(q = \\frac{(p + 1)}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(q = \\frac{(p + 1)}{3}\\). Combined the \\(4\\) and the \\(5\\) before dividing \\((−4 + 5 = 1)\\); with \\(q = 11\\), \\(p = 22\\), and \\(23 ÷ 3\\) is not \\(11\\); the \\(5\\) is added after dividing, not before.",
        "misconceptionId": "G7-REARRANGE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers changing the subject of a formula with a bracket; new at Stage 8.",
    "forward": "Level 4 D4 substitutes into a formula with a fraction.",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d4-A",
        "description": "Chose \\(q = \\frac{(p + 4)}{3} + 5\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) to \\(p\\) instead of taking it away; with \\(q = 11\\), \\(p = 3 × 6 + 4 = 22\\), and the \\(4\\) must come off: \\(22 − 4 = 18\\), \\(18 ÷ 3 = 6\\) and \\(6 + 5 = 11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:d4-B",
        "description": "Chose \\(q = \\frac{(p − 4)}{3} − 5\\)",
        "rootCause": "Wrong Operation Substituted — Took the \\(4\\) off and divided by \\(3\\) correctly but subtracted \\(5\\) at the end instead of adding it; with \\(q = 11\\), \\(p = 22\\), and \\((22 − 4) ÷ 3 − 5 = 6 − 5 = 1\\), not \\(11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-REARRANGE:d4-D",
        "description": "Chose \\(q = \\frac{(p + 1)}{3}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Combined the \\(4\\) and the \\(5\\) before dividing \\((−4 + 5 = 1)\\); with \\(q = 11\\), \\(p = 22\\), and \\(23 ÷ 3\\) is not \\(11\\); the \\(5\\) is added after dividing, not before.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Simplify \\((9n − 2) − (4n − 7)\\), then find its value when \\(n = −3\\).",
    "options": [
      {
        "text": "\\(13n − 9\\), giving \\(−48\\)",
        "correct": false,
        "feedback": "Chose \\(13n − 9\\), giving \\(−48\\). Dropped the brackets and changed no sign, so \\(9n − 2 + 4n − 7 = 13n − 9\\), which gives \\(13 × (−3) − 9 = −48\\); subtracting changes every sign, so the form is \\(5n + 5\\).",
        "misconceptionId": "G7-SIGN:d5-A"
      },
      {
        "text": "\\(5n − 9\\), giving \\(−24\\)",
        "correct": false,
        "feedback": "Chose \\(5n − 9\\), giving \\(−24\\). Changed the sign of \\(4n\\) only, so the bracket became \\(−4n − 7\\) and the form is \\(5n − 9\\), which gives \\(5 × (−3) − 9 = −24\\); the minus changes every term, \\(−(4n − 7) = −4n + 7\\), so the form is \\(5n + 5\\).",
        "misconceptionId": "G7-PARTIAL:d5-B"
      },
      {
        "text": "\\(5n + 5\\), giving \\(−10\\)",
        "correct": true,
        "feedback": "Correct. The minus changes every sign: \\(−(4n − 7) = −4n + 7\\), so \\(9n − 2 − 4n + 7 = 5n + 5\\). At \\(n = −3\\), \\(5 × (−3) + 5 = −15 + 5 = −10\\)."
      },
      {
        "text": "\\(5n + 5\\), giving \\(20\\)",
        "correct": false,
        "feedback": "Chose \\(5n + 5\\), giving \\(20\\). Simplified correctly but took \\(5n\\) as \\(5 × 3 = 15\\), losing the minus on \\(−3\\) \\((15 + 5 = 20)\\); \\(5 × (−3) = −15\\), so \\(−15 + 5 = −10\\).",
        "misconceptionId": "G7-SIGN:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers subtracting a bracket; new at Stage 8.",
    "forward": "Level 4 D17 finds the first wrong step in subtracting a bracket.",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d5-A",
        "description": "Chose \\(13n − 9\\), giving \\(−48\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the brackets and changed no sign, so \\(9n − 2 + 4n − 7 = 13n − 9\\), which gives \\(13 × (−3) − 9 = −48\\); subtracting changes every sign, so the form is \\(5n + 5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-PARTIAL:d5-B",
        "description": "Chose \\(5n − 9\\), giving \\(−24\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Changed the sign of \\(4n\\) only, so the bracket became \\(−4n − 7\\) and the form is \\(5n − 9\\), which gives \\(5 × (−3) − 9 = −24\\); the minus changes every term, \\(−(4n − 7) = −4n + 7\\), so the form is \\(5n + 5\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-SIGN:d5-D",
        "description": "Chose \\(5n + 5\\), giving \\(20\\)",
        "rootCause": "Sign Error (Negative Numbers) — Simplified correctly but took \\(5n\\) as \\(5 × 3 = 15\\), losing the minus on \\(−3\\) \\((15 + 5 = 20)\\); \\(5 × (−3) = −15\\), so \\(−15 + 5 = −10\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(2(x − 2) = 4x + 14\\).",
    "options": [
      {
        "text": "\\(−9\\)",
        "correct": true,
        "feedback": "Correct. Expand: \\(2x − 4 = 4x + 14\\); take \\(2x\\): \\(−4 = 2x + 14\\); take \\(14\\): \\(−18 = 2x\\); divide by \\(2\\): \\(x = −9\\)."
      },
      {
        "text": "\\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(−8\\). Multiplied only the first term inside the bracket, \\(2(x − 2) = 2x − 2\\), so \\(2x − 2 = 4x + 14\\) gives \\(−16 = 2x\\) and \\(−16 ÷ 2 = −8\\); the \\(2\\) multiplies \\(−2\\) too, \\(2 × (−2) = −4\\), and \\(−18 ÷ 2 = −9\\).",
        "misconceptionId": "G7-PARTIAL:d6-B"
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). Expanded correctly to \\(2x − 4 = 4x + 14\\), then moved \\(−4\\) across without changing its sign, \\(14 − 4 = 10\\), so \\(−2x = 10\\) and \\(10 ÷ (−2) = −5\\); \\(−4\\) crosses as a positive \\(4\\), \\(14 + 4 = 18\\), and \\(18 ÷ (−2) = −9\\).",
        "misconceptionId": "G7-REARRANGE:d6-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Expanded to \\(2x − 4 = 4x + 14\\), then added the two letter terms, \\(2x + 4x = 6x\\), instead of taking them apart, and \\(14 + 4 = 18\\), giving \\(18 ÷ 6 = 3\\); the \\(4x\\) crosses as \\(−4x\\), \\(2x − 4x = −2x\\), so \\(18 ÷ (−2) = −9\\).",
        "misconceptionId": "G7-SOLVEORDER:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers an equation with a bracket and the unknown on both sides; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:d6-B",
        "description": "Chose \\(−8\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term inside the bracket, \\(2(x − 2) = 2x − 2\\), so \\(2x − 2 = 4x + 14\\) gives \\(−16 = 2x\\) and \\(−16 ÷ 2 = −8\\); the \\(2\\) multiplies \\(−2\\) too, \\(2 × (−2) = −4\\), and \\(−18 ÷ 2 = −9\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-REARRANGE:d6-C",
        "description": "Chose \\(−5\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Expanded correctly to \\(2x − 4 = 4x + 14\\), then moved \\(−4\\) across without changing its sign, \\(14 − 4 = 10\\), so \\(−2x = 10\\) and \\(10 ÷ (−2) = −5\\); \\(−4\\) crosses as a positive \\(4\\), \\(14 + 4 = 18\\), and \\(18 ÷ (−2) = −9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-SOLVEORDER:d6-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Expanded to \\(2x − 4 = 4x + 14\\), then added the two letter terms, \\(2x + 4x = 6x\\), instead of taking them apart, and \\(14 + 4 = 18\\), giving \\(18 ÷ 6 = 3\\); the \\(4x\\) crosses as \\(−4x\\), \\(2x − 4x = −2x\\), so \\(18 ÷ (−2) = −9\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Which step is first wrong for \\(4x^{2} − 3x\\) when \\(x = −2\\)? Step 1: \\(4 × (−2)^{2} = 4 × 4 = 16\\). Step 2: \\(3 × (−2) = −6\\). Step 3: \\(16 − (−6) = 10\\).",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Expected the square of \\(−2\\) to be \\(−4\\) and so doubted \\(4 × 4\\); but \\((−2) × (−2) = 4\\), so \\(4 × 4 = 16\\) and Step 1 is right.",
        "misconceptionId": "G7-STEP:d7-A"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 takes away \\(6\\) \\((16 − 6 = 10)\\), but subtracting \\(−6\\) adds \\(6\\): \\(16 − (−6) = 16 + 6 = 22\\). Steps \\(1\\) and \\(2\\) are right."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Doubted that a positive number times a negative number is negative; \\(3 × 2 = 6\\) and the sign is negative, so \\(3 × (−2) = −6\\) and Step 2 is right.",
        "misconceptionId": "G7-STEP:d7-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Read \\(16 − (−6)\\) as \\(16 − 6 = 10\\) and accepted it; but subtracting \\(−6\\) adds \\(6\\), so Step 3 should give \\(16 + 6 = 22\\).",
        "misconceptionId": "G7-STEP:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in a substitution; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d7-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Expected the square of \\(−2\\) to be \\(−4\\) and so doubted \\(4 × 4\\); but \\((−2) × (−2) = 4\\), so \\(4 × 4 = 16\\) and Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d7-C",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Doubted that a positive number times a negative number is negative; \\(3 × 2 = 6\\) and the sign is negative, so \\(3 × (−2) = −6\\) and Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d7-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Read \\(16 − (−6)\\) as \\(16 − 6 = 10\\) and accepted it; but subtracting \\(−6\\) adds \\(6\\), so Step 3 should give \\(16 + 6 = 22\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Is \\(3(2k + 4) + 2(k − 6) = 8k\\) always, sometimes or never true?",
    "options": [
      {
        "text": "Never: the left side has brackets and \\(8k\\) has none",
        "correct": false,
        "feedback": "Chose Never: the left side has brackets and \\(8k\\) has none. Judged by how the expressions look; looks do not decide it, because \\(6k + 12\\) and \\(2k − 12\\) together make \\(8k\\).",
        "misconceptionId": "G7-ALWAYSTRUE:d8-A"
      },
      {
        "text": "Never: the left side ends in \\(12\\)",
        "correct": false,
        "feedback": "Chose Never: the left side ends in \\(12\\). Expanded the first bracket \\((6k + 12)\\) and forgot that \\(2(k − 6)\\) brings \\(−12\\) as well; \\(12 − 12 = 0\\), so the left side is \\(8k\\).",
        "misconceptionId": "G7-OTHER:d8-B"
      },
      {
        "text": "Sometimes: only when \\(k = 0\\)",
        "correct": false,
        "feedback": "Chose Sometimes: only when \\(k = 0\\). Found a match at \\(k = 0\\) and stopped, where both sides are \\(0\\); at \\(k = 1\\) the left side is \\(3 × 6 + 2 × (−5) = 18 − 10 = 8\\) and \\(8k = 8\\), so the match holds for every \\(k\\).",
        "misconceptionId": "G7-REARRANGE:d8-C"
      },
      {
        "text": "Always: both sides simplify to \\(8k\\)",
        "correct": true,
        "feedback": "Correct. \\(3(2k + 4) = 6k + 12\\) and \\(2(k − 6) = 2k − 12\\); adding, \\(6k + 2k = 8k\\) and \\(12 − 12 = 0\\), so both sides are \\(8k\\) for every \\(k\\)."
      }
    ],
    "backward": "No Stage 7 source covers expanding two brackets and testing whether an equality always holds; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ALWAYSTRUE:d8-A",
        "description": "Chose Never: the left side has brackets and \\(8k\\) has none",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Judged by how the expressions look; looks do not decide it, because \\(6k + 12\\) and \\(2k − 12\\) together make \\(8k\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G7-OTHER:d8-B",
        "description": "Chose Never: the left side ends in \\(12\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Expanded the first bracket \\((6k + 12)\\) and forgot that \\(2(k − 6)\\) brings \\(−12\\) as well; \\(12 − 12 = 0\\), so the left side is \\(8k\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-REARRANGE:d8-C",
        "description": "Chose Sometimes: only when \\(k = 0\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Found a match at \\(k = 0\\) and stopped, where both sides are \\(0\\); at \\(k = 1\\) the left side is \\(3 × 6 + 2 × (−5) = 18 − 10 = 8\\) and \\(8k = 8\\), so the match holds for every \\(k\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Ravi is \\(y\\) years old and his sister is \\(4\\) years older. What is the total of their ages in \\(6\\) years?",
    "options": [
      {
        "text": "\\(2y + 10\\)",
        "correct": false,
        "feedback": "Chose \\(2y + 10\\). Added \\(6\\) once to the total now, \\(2y + 4 + 6\\), though each of the two ages grows by \\(6\\). With \\(y = 10\\) that is \\(24 + 6 = 30\\), but \\(24 + 12 = 36\\).",
        "misconceptionId": "G7-OTHER:d9-A"
      },
      {
        "text": "\\(2y + 8\\)",
        "correct": false,
        "feedback": "Chose \\(2y + 8\\). Took older as younger for the sister, \\(y − 4\\), then added \\(6\\) to each age. With \\(y = 10\\) she would be \\(6\\), and in \\(6\\) years \\(16 + 12 = 28\\), but she is \\(14\\) now and \\(36\\) is the total.",
        "misconceptionId": "G7-WORDEXPR:d9-B"
      },
      {
        "text": "\\(2y + 4\\)",
        "correct": false,
        "feedback": "Chose \\(2y + 4\\). Added their ages as they are now, \\(y + (y + 4)\\), and left out the \\(6\\) years that pass for each of them. With \\(y = 10\\) that is \\(10 + 14 = 24\\), but in \\(6\\) years the total is \\(36\\).",
        "misconceptionId": "G7-INCOMPLETE:d9-C"
      },
      {
        "text": "\\(2y + 16\\)",
        "correct": true,
        "feedback": "Correct. Ravi in \\(6\\) years is \\(y + 6\\), and his sister is \\(y + 4 + 6 = y + 10\\), so the total is \\((y + 6) + (y + 10) = 2y + 16\\). With \\(y = 10\\) that is \\(16 + 20 = 36 = 2 × 10 + 16\\)."
      }
    ],
    "backward": "No Stage 7 source covers relating two ages with one letter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d9-A",
        "description": "Chose \\(2y + 10\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(6\\) once to the total now, \\(2y + 4 + 6\\), though each of the two ages grows by \\(6\\).",
        "remediation": "With \\(y = 10\\) that is \\(24 + 6 = 30\\), but \\(24 + 12 = 36\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:d9-B",
        "description": "Chose \\(2y + 8\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Took older as younger for the sister, \\(y − 4\\), then added \\(6\\) to each age.",
        "remediation": "With \\(y = 10\\) she would be \\(6\\), and in \\(6\\) years \\(16 + 12 = 28\\), but she is \\(14\\) now and \\(36\\) is the total."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d9-C",
        "description": "Chose \\(2y + 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added their ages as they are now, \\(y + (y + 4)\\), and left out the \\(6\\) years that pass for each of them.",
        "remediation": "With \\(y = 10\\) that is \\(10 + 14 = 24\\), but in \\(6\\) years the total is \\(36\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "Which step is first wrong? Rearrange \\(v = 4k − 8\\). Step 1: \\(v + 8 = 4k\\). Step 2: \\(\\frac{(v + 8)}{4} = k\\). Step 3: \\(\\frac{v}{4} + 8 = k\\). Step 4: \\(k = \\frac{v}{4} + 8\\).",
    "options": [
      {
        "text": "Step 1: \\(v + 8 = 4k\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(v + 8 = 4k\\). Thought the \\(8\\) had to be subtracted because the formula shows − \\(8\\), but adding \\(8\\) cancels it; with \\(k = 5\\), \\(v = 12\\), and \\(12 + 8 = 20 = 4 × 5\\).",
        "misconceptionId": "G7-STEP:d10-A"
      },
      {
        "text": "Step 2: \\(\\frac{(v + 8)}{4} = k\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(\\frac{(v + 8)}{4} = k\\). Thought the \\(4\\) should be multiplied, but dividing \\(4k\\) by \\(4\\) leaves \\(k\\); with \\(k = 5\\), \\(v = 12\\), and \\(12 + 8 = 20\\), then \\(20 ÷ 4 = 5\\).",
        "misconceptionId": "G7-STEP:d10-B"
      },
      {
        "text": "Step 3: \\(\\frac{v}{4} + 8 = k\\)",
        "correct": true,
        "feedback": "Correct. Dividing only \\(v\\) by \\(4\\) leaves the \\(8\\) undivided, but the whole of \\(v + 8\\) must be divided; with \\(k = 5\\), \\(v = 12\\), \\(12 ÷ 4 + 8 = 11\\), not \\(5\\)."
      },
      {
        "text": "Step 4: \\(k = \\frac{v}{4} + 8\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(k = \\frac{v}{4} + 8\\). Blamed the last line because it looks different, but Step 4 only rewrites Step 3 with \\(k\\) on the left; the slip is in Step 3.",
        "misconceptionId": "G7-STEP:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers changing the subject of a two-step formula; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d10-A",
        "description": "Chose Step 1: \\(v + 8 = 4k\\)",
        "rootCause": "Error Location Misidentified — Thought the \\(8\\) had to be subtracted because the formula shows − \\(8\\), but adding \\(8\\) cancels it; with \\(k = 5\\), \\(v = 12\\), and \\(12 + 8 = 20 = 4 × 5\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d10-B",
        "description": "Chose Step 2: \\(\\frac{(v + 8)}{4} = k\\)",
        "rootCause": "Error Location Misidentified — Thought the \\(4\\) should be multiplied, but dividing \\(4k\\) by \\(4\\) leaves \\(k\\); with \\(k = 5\\), \\(v = 12\\), and \\(12 + 8 = 20\\), then \\(20 ÷ 4 = 5\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d10-D",
        "description": "Chose Step 4: \\(k = \\frac{v}{4} + 8\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line because it looks different, but Step 4 only rewrites Step 3 with \\(k\\) on the left; the slip is in Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Ria says \\(8n − 3 + 2n\\) is \\(10n − 3\\). Tom says it is \\(7n\\). Who is right?",
    "options": [
      {
        "text": "Ria only, because \\(8n + 2n = 10n\\) and the \\(−3\\) stays",
        "correct": true,
        "feedback": "Correct. The like terms \\(8n + 2n\\) make \\(10n\\) and the \\(−3\\) is a number that stays, so \\(10n − 3\\). Test \\(n = 2\\): \\(8 × 2 − 3 + 2 × 2 = 17\\) and \\(10 × 2 − 3 = 17\\), but \\(7 × 2 = 14\\)."
      },
      {
        "text": "Tom only, because \\(8 − 3 + 2\\) is \\(7\\)",
        "correct": false,
        "feedback": "Chose Tom only, because \\(8 − 3 + 2\\) is \\(7\\). Treated the \\(−3\\) as \\(−3n\\); but \\(−3\\) is a number that cannot join the \\(n\\) terms, so at \\(n = 2\\) the expression is \\(8 × 2 − 3 + 2 × 2 = 17\\), not \\(7 × 2 = 14\\).",
        "misconceptionId": "G7-INCOMPLETE:d11-B"
      },
      {
        "text": "Both, because they match when \\(n = 1\\)",
        "correct": false,
        "feedback": "Chose Both, because they match when \\(n = 1\\). Tested only \\(n = 1\\), where \\(10 − 3 = 7\\) and \\(7 × 1 = 7\\); one match proves nothing, and at \\(n = 2\\) they give \\(17\\) and \\(14\\).",
        "misconceptionId": "G7-ALWAYSTRUE:d11-C"
      },
      {
        "text": "Neither, because it is \\(10n + 3\\)",
        "correct": false,
        "feedback": "Chose Neither, because it is \\(10n + 3\\). Lost the minus sign on the \\(3\\); the expression has \\(−3\\), so at \\(n = 2\\) it is \\(17\\), which is \\(10 × 2 − 3\\), not \\(10 × 2 + 3 = 23\\).",
        "misconceptionId": "G7-SIGN:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers testing whether two expressions are equivalent; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d11-B",
        "description": "Chose Tom only, because \\(8 − 3 + 2\\) is \\(7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Treated the \\(−3\\) as \\(−3n\\); but \\(−3\\) is a number that cannot join the \\(n\\) terms, so at \\(n = 2\\) the expression is \\(8 × 2 − 3 + 2 × 2 = 17\\), not \\(7 × 2 = 14\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:d11-C",
        "description": "Chose Both, because they match when \\(n = 1\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested only \\(n = 1\\), where \\(10 − 3 = 7\\) and \\(7 × 1 = 7\\); one match proves nothing, and at \\(n = 2\\) they give \\(17\\) and \\(14\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G7-SIGN:d11-D",
        "description": "Chose Neither, because it is \\(10n + 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Lost the minus sign on the \\(3\\); the expression has \\(−3\\), so at \\(n = 2\\) it is \\(17\\), which is \\(10 × 2 − 3\\), not \\(10 × 2 + 3 = 23\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Asha is \\(4\\) years older than her brother. Together they are \\(30\\) years old. How old is her brother?",
    "options": [
      {
        "text": "\\(17\\) years",
        "correct": false,
        "feedback": "Chose \\(17\\) years. Added \\(4\\) to \\(30\\), \\(30 + 4 = 34\\), and halved it, \\(34 ÷ 2 = 17\\), which is Asha’s age; the brother is the younger one, so take \\(4\\) away, \\(30 − 4 = 26\\), and \\(26 ÷ 2 = 13\\).",
        "misconceptionId": "G7-OTHER:d12-A"
      },
      {
        "text": "\\(13\\) years",
        "correct": true,
        "feedback": "Correct. The brother’s age plus Asha’s age: \\(n + (n + 4) = 30\\), so \\(2n = 26\\) and \\(n = 13\\)."
      },
      {
        "text": "\\(26\\) years",
        "correct": false,
        "feedback": "Chose \\(26\\) years. Subtracted \\(4\\) from \\(30\\), \\(30 − 4 = 26\\), and stopped; \\(26\\) is the brother’s age counted twice, so halve it, \\(26 ÷ 2 = 13\\).",
        "misconceptionId": "G7-SOLVEEND:d12-C"
      },
      {
        "text": "\\(15\\) years",
        "correct": false,
        "feedback": "Chose \\(15\\) years. Halved the total, \\(30 ÷ 2 = 15\\), as if the two were the same age; Asha is \\(4\\) older, so \\(2n + 4 = 30\\), \\(30 − 4 = 26\\), and \\(26 ÷ 2 = 13\\).",
        "misconceptionId": "G7-OTHER:d12-D"
      }
    ],
    "backward": "Solving an equation with whole-number coefficients and the unknown on one side, from Stage 7.",
    "forward": "Level 4 D18 builds an equation from a story with three people.",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d12-A",
        "description": "Chose \\(17\\) years",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(4\\) to \\(30\\), \\(30 + 4 = 34\\), and halved it, \\(34 ÷ 2 = 17\\), which is Asha’s age; the brother is the younger one, so take \\(4\\) away, \\(30 − 4 = 26\\), and \\(26 ÷ 2 = 13\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d12-C",
        "description": "Chose \\(26\\) years",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Subtracted \\(4\\) from \\(30\\), \\(30 − 4 = 26\\), and stopped; \\(26\\) is the brother’s age counted twice, so halve it, \\(26 ÷ 2 = 13\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-OTHER:d12-D",
        "description": "Chose \\(15\\) years",
        "rootCause": "Not Yet Grouped (Grade 7) — Halved the total, \\(30 ÷ 2 = 15\\), as if the two were the same age; Asha is \\(4\\) older, so \\(2n + 4 = 30\\), \\(30 − 4 = 26\\), and \\(26 ÷ 2 = 13\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Which expression is a trinomial of degree \\(2\\) in simplest form?",
    "options": [
      {
        "text": "\\(6x^{2} + 5x\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2} + 5x\\). Counted the terms and found two, \\(6x^{2}\\) and \\(5x\\), so the degree fits but there are only two terms; a trinomial needs three.",
        "misconceptionId": "G7-DEGREE:d13-A"
      },
      {
        "text": "\\(2x^{3} + 5x − 9\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{3} + 5x − 9\\). Counted three terms and read the coefficient \\(2\\) as the degree; the degree is the highest power, which is \\(3\\) in \\(2x^{3}\\), so the degree is not \\(2\\).",
        "misconceptionId": "G7-DEGREE:d13-B"
      },
      {
        "text": "\\(6x^{2} + 5x − 9\\)",
        "correct": true,
        "feedback": "Correct. \\(6x^{2} + 5x − 9\\) has three unlike terms and the highest power is \\(x^{2}\\), so it is a trinomial of degree \\(2\\)."
      },
      {
        "text": "\\(6x^{2} + 5x^{2} − 9\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2} + 5x^{2} − 9\\). Counted three terms as written without collecting; \\(6x^{2} + 5x^{2} = 11x^{2}\\), so in simplest form it is \\(11x^{2} − 9\\), which has two terms.",
        "misconceptionId": "G7-DEGREE:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DEGREE:d13-A",
        "description": "Chose \\(6x^{2} + 5x\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Counted the terms and found two, \\(6x^{2}\\) and \\(5x\\), so the degree fits but there are only two terms; a trinomial needs three.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G7-DEGREE:d13-B",
        "description": "Chose \\(2x^{3} + 5x − 9\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Counted three terms and read the coefficient \\(2\\) as the degree; the degree is the highest power, which is \\(3\\) in \\(2x^{3}\\), so the degree is not \\(2\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G7-DEGREE:d13-D",
        "description": "Chose \\(6x^{2} + 5x^{2} − 9\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Counted three terms as written without collecting; \\(6x^{2} + 5x^{2} = 11x^{2}\\), so in simplest form it is \\(11x^{2} − 9\\), which has two terms.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Which step is first wrong in simplifying \\(4(2x + 3) − 3(x − 2)\\)? Step 1: \\(4(2x + 3) = 8x + 12\\). Step 2: \\(3(x − 2) = 3x − 6\\). Step 3: \\(8x + 12 − (3x − 6) = 5x + 6\\).",
    "options": [
      {
        "text": "Step 1: \\(4(2x + 3) = 8x + 12\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(4(2x + 3) = 8x + 12\\). Added \\(4\\) to the \\(3\\) in place of multiplying \\((4 + 3 = 7)\\), expecting \\(8x + 7\\); but \\(4 × 3 = 12\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d14-A"
      },
      {
        "text": "Step 3: \\(8x + 12 − (3x − 6) = 5x + 6\\)",
        "correct": true,
        "feedback": "Correct. Subtracting the bracket changes every sign inside it: \\(−(3x − 6) = −3x + 6\\), so Step 3 should be \\(8x + 12 − 3x + 6 = 5x + 18\\), not \\(5x + 6\\)."
      },
      {
        "text": "Step 2: \\(3(x − 2) = 3x − 6\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(3(x − 2) = 3x − 6\\). Took \\(3 × (−2)\\) as positive, expecting \\(3x + 6\\); a positive times a negative is negative: \\(3 × (−2) = −6\\), so Step 2 is right.",
        "misconceptionId": "G7-STEP:d14-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked the sums in Step 3 (\\(8x − 3x = 5x\\) and \\(12 − 6 = 6\\)) but never tested the sign change on subtracting the bracket; the \\(−6\\) inside becomes positive, so \\(12 + 6 = 18\\).",
        "misconceptionId": "G7-STEP:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in expanding; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d14-A",
        "description": "Chose Step 1: \\(4(2x + 3) = 8x + 12\\)",
        "rootCause": "Error Location Misidentified — Added \\(4\\) to the \\(3\\) in place of multiplying \\((4 + 3 = 7)\\), expecting \\(8x + 7\\); but \\(4 × 3 = 12\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d14-C",
        "description": "Chose Step 2: \\(3(x − 2) = 3x − 6\\)",
        "rootCause": "Error Location Misidentified — Took \\(3 × (−2)\\) as positive, expecting \\(3x + 6\\); a positive times a negative is negative: \\(3 × (−2) = −6\\), so Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d14-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked the sums in Step 3 (\\(8x − 3x = 5x\\) and \\(12 − 6 = 6\\)) but never tested the sign change on subtracting the bracket; the \\(−6\\) inside becomes positive, so \\(12 + 6 = 18\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Maya writes \\(5\\) less than \\(3v\\) as \\(5 − 3v\\). Is she right, and why?",
    "options": [
      {
        "text": "She is wrong: when \\(v = 4\\), \\(5\\) less than \\(3v\\) is \\(7\\) but \\(5 − 3v\\) is \\(−7\\)",
        "correct": true,
        "feedback": "Correct. Five less than \\(3v\\) takes \\(5\\) away from \\(3v\\), so it is \\(3v − 5\\). Test \\(v = 4\\): \\(3 × 4 = 12\\) and \\(12 − 5 = 7\\), but \\(5 − 12 = −7\\), so her expression is wrong."
      },
      {
        "text": "She is wrong, because \\(5\\) less than \\(3v\\) is \\(5v − 3\\)",
        "correct": false,
        "feedback": "Chose She is wrong, because \\(5\\) less than \\(3v\\) is \\(5v − 3\\). Moved the \\(5\\) beside \\(v\\) and the \\(3\\) to the end, swapping the numbers, though \\(3\\) stays with \\(v\\). With \\(v = 4\\) that is \\(5 × 4 − 3 = 17\\), but \\(3 × 4 − 5 = 7\\).",
        "misconceptionId": "G7-SWAP:d15-B"
      },
      {
        "text": "She is right, because the \\(5\\) is named first",
        "correct": false,
        "feedback": "Chose She is right, because the \\(5\\) is named first. Wrote the numbers in the order they are spoken, \\(5\\) then \\(3v\\), but 'less than' starts from \\(3v\\). With \\(v = 4\\), \\(3v\\) is \\(12\\) and \\(12 − 5 = 7\\), while \\(5 − 12 = −7\\).",
        "misconceptionId": "G7-WORDEXPR:d15-C"
      },
      {
        "text": "She is right, because \\(5 − 3v\\) and \\(3v − 5\\) give the same answer",
        "correct": false,
        "feedback": "Chose She is right, because \\(5 − 3v\\) and \\(3v − 5\\) give the same answer. Treated the two differences as equal, but swapping the order of a subtraction changes the sign. With \\(v = 4\\), \\(5 − 12 = −7\\) and \\(12 − 5 = 7\\).",
        "misconceptionId": "G7-SIGN:d15-D"
      }
    ],
    "backward": "Writing an expression from words, integer coefficients, from Stage 7.",
    "forward": "Level 4 D3 finds the first wrong step in a written expression.",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:d15-B",
        "description": "Chose She is wrong, because \\(5\\) less than \\(3v\\) is \\(5v − 3\\)",
        "rootCause": "Values Swapped (Order Confused) — Moved the \\(5\\) beside \\(v\\) and the \\(3\\) to the end, swapping the numbers, though \\(3\\) stays with \\(v\\).",
        "remediation": "With \\(v = 4\\) that is \\(5 × 4 − 3 = 17\\), but \\(3 × 4 − 5 = 7\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:d15-C",
        "description": "Chose She is right, because the \\(5\\) is named first",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Wrote the numbers in the order they are spoken, \\(5\\) then \\(3v\\), but 'less than' starts from \\(3v\\).",
        "remediation": "With \\(v = 4\\), \\(3v\\) is \\(12\\) and \\(12 − 5 = 7\\), while \\(5 − 12 = −7\\)."
      },
      {
        "misconceptionId": "G7-SIGN:d15-D",
        "description": "Chose She is right, because \\(5 − 3v\\) and \\(3v − 5\\) give the same answer",
        "rootCause": "Sign Error (Negative Numbers) — Treated the two differences as equal, but swapping the order of a subtraction changes the sign.",
        "remediation": "With \\(v = 4\\), \\(5 − 12 = −7\\) and \\(12 − 5 = 7\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "For \\(n = 10\\), are \\(f = (3n)^{2}\\) and \\(d = 3n^{2}\\) equal, and why?",
    "options": [
      {
        "text": "Yes: both are \\(900\\)",
        "correct": false,
        "feedback": "Chose Yes: both are \\(900\\). Squared the \\(3\\) in \\(3n^{2}\\) as well, treating it as \\((3n)^{2} = 30 × 30 = 900\\); in \\(3n^{2}\\) only the \\(n\\) is squared, so it is \\(3 × 100 = 300\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-A"
      },
      {
        "text": "No: they are \\(60\\) and \\(300\\)",
        "correct": false,
        "feedback": "Chose No: they are \\(60\\) and \\(300\\). Squared \\(3n\\) by doubling it \\((2 × 30 = 60)\\) and got \\(3n^{2}\\) right \\((3 × 100 = 300)\\); squaring \\(30\\) means \\(30 × 30 = 900\\).",
        "misconceptionId": "G7-NOTATION:d16-B"
      },
      {
        "text": "Yes: both are \\(300\\)",
        "correct": false,
        "feedback": "Chose Yes: both are \\(300\\). Read \\((3n)^{2}\\) as \\(3n^{2}\\), squaring only the \\(10\\) \\((3 × 100 = 300)\\); in \\((3n)^{2}\\) the whole \\(3n = 30\\) is squared: \\(30 × 30 = 900\\).",
        "misconceptionId": "G7-NOTATION:d16-C"
      },
      {
        "text": "No: they are \\(900\\) and \\(300\\)",
        "correct": true,
        "feedback": "Correct. In \\((3n)^{2}\\), \\(3n = 30\\) and \\(30 × 30 = 900\\); in \\(3n^{2}\\), \\(n^{2} = 100\\) and \\(3 × 100 = 300\\). The values \\(900\\) and \\(300\\) differ."
      }
    ],
    "backward": "No Stage 7 source covers substituting into a formula with a squared bracket; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d16-A",
        "description": "Chose Yes: both are \\(900\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Squared the \\(3\\) in \\(3n^{2}\\) as well, treating it as \\((3n)^{2} = 30 × 30 = 900\\); in \\(3n^{2}\\) only the \\(n\\) is squared, so it is \\(3 × 100 = 300\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-NOTATION:d16-B",
        "description": "Chose No: they are \\(60\\) and \\(300\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Squared \\(3n\\) by doubling it \\((2 × 30 = 60)\\) and got \\(3n^{2}\\) right \\((3 × 100 = 300)\\); squaring \\(30\\) means \\(30 × 30 = 900\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G7-NOTATION:d16-C",
        "description": "Chose Yes: both are \\(300\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Read \\((3n)^{2}\\) as \\(3n^{2}\\), squaring only the \\(10\\) \\((3 × 100 = 300)\\); in \\((3n)^{2}\\) the whole \\(3n = 30\\) is squared: \\(30 × 30 = 900\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Which step is first wrong? Simplify \\(6y − 4 + 3y − y + 9\\). Step 1: \\(6y + 3y − y − 4 + 9\\). Step 2: \\(9y − y − 4 + 9\\). Step 3: \\(9y − 4 + 9\\). Step 4: \\(9y + 5\\).",
    "options": [
      {
        "text": "Step 3: \\(9y − 4 + 9\\)",
        "correct": true,
        "feedback": "Correct. Step 2 is \\(9y − y − 4 + 9\\), and \\(9y − y = 8y\\), not \\(9y\\). Step 3 dropped the \\(−y\\), as if the term \\(y\\) counted as nothing, so Step 3 is the first wrong step."
      },
      {
        "text": "Step 2: \\(9y − y − 4 + 9\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(9y − y − 4 + 9\\). Multiplied \\(6\\) by \\(3\\) \\((6 × 3 = 18)\\) and expected \\(18y\\), then called \\(9y\\) wrong. But \\(6y + 3y\\) adds the coefficients: \\(6 + 3 = 9\\), so Step 2 is right.",
        "misconceptionId": "G7-STEP:d17-B"
      },
      {
        "text": "Step 1: \\(6y + 3y − y − 4 + 9\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(6y + 3y − y − 4 + 9\\). Flipped the sign of each moved term, expecting it to change as it moves, and found Step 1 did not match. A term keeps its sign when it moves, so \\(3y\\) stays positive and \\(−y\\) stays negative, and Step 1 is right.",
        "misconceptionId": "G7-STEP:d17-C"
      },
      {
        "text": "Step 4: \\(9y + 5\\)",
        "correct": false,
        "feedback": "Chose Step 4: \\(9y + 5\\). Added \\(−4\\) and \\(9\\) as \\(4 + 9 = 13\\) and expected \\(9y − 13\\), then blamed the last line. But \\(−4 + 9 = 5\\), so Step 4 follows correctly from Step 3 and the slip is earlier.",
        "misconceptionId": "G7-STEP:d17-D"
      }
    ],
    "backward": "Collecting like terms, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d17-B",
        "description": "Chose Step 2: \\(9y − y − 4 + 9\\)",
        "rootCause": "Error Location Misidentified — Multiplied \\(6\\) by \\(3\\) \\((6 × 3 = 18)\\) and expected \\(18y\\), then called \\(9y\\) wrong.",
        "remediation": "But \\(6y + 3y\\) adds the coefficients: \\(6 + 3 = 9\\), so Step 2 is right."
      },
      {
        "misconceptionId": "G7-STEP:d17-C",
        "description": "Chose Step 1: \\(6y + 3y − y − 4 + 9\\)",
        "rootCause": "Error Location Misidentified — Flipped the sign of each moved term, expecting it to change as it moves, and found Step 1 did not match.",
        "remediation": "A term keeps its sign when it moves, so \\(3y\\) stays positive and \\(−y\\) stays negative, and Step 1 is right."
      },
      {
        "misconceptionId": "G7-STEP:d17-D",
        "description": "Chose Step 4: \\(9y + 5\\)",
        "rootCause": "Error Location Misidentified — Added \\(−4\\) and \\(9\\) as \\(4 + 9 = 13\\) and expected \\(9y − 13\\), then blamed the last line.",
        "remediation": "But \\(−4 + 9 = 5\\), so Step 4 follows correctly from Step 3 and the slip is earlier."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solving \\(6x + 5 = 2x + 21\\). Which step is first wrong? Step 1: \\(6x − 2x = 21 − 5\\). Step 2: \\(4x = 16\\). Step 3: \\(x = 16 − 4\\).",
    "options": [
      {
        "text": "No step is wrong: \\(x = 12\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(x = 12\\). Accepted \\(x = 12\\) without putting it back; \\(6 × 12 + 5 = 77\\) but \\(2 × 12 + 21 = 45\\), so \\(12\\) fails.",
        "misconceptionId": "G7-ALWAYSTRUE:d18-A"
      },
      {
        "text": "Step 2: \\(4x = 16\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(4x = 16\\). Worked \\(21 − 5\\) as \\(21 + 5 = 26\\) and expected \\(4x = 26\\); the line subtracts, \\(21 − 5 = 16\\), and \\(6x − 2x = 4x\\), so it is right.",
        "misconceptionId": "G7-WRONGOP:d18-B"
      },
      {
        "text": "Step 1: \\(6x − 2x = 21 − 5\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(6x − 2x = 21 − 5\\). Moved \\(2x\\) and \\(5\\) across expecting \\(6x + 2x\\) and \\(21 + 5\\), as if the signs stayed; each crossing term changes sign, so \\(6x − 2x = 21 − 5\\) is right and gives \\(4x = 16\\).",
        "misconceptionId": "G7-SIGN:d18-C"
      },
      {
        "text": "Step 3: \\(x = 16 − 4\\)",
        "correct": true,
        "feedback": "Correct. Step 3 is first wrong: \\(4x\\) is a product, so divide, \\(16 ÷ 4 = 4\\), not \\(16 − 4 = 12\\); check \\(6 × 4 + 5 = 29\\) and \\(2 × 4 + 21 = 29\\)."
      }
    ],
    "backward": "No Stage 7 source covers an equation with the unknown on both sides; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ALWAYSTRUE:d18-A",
        "description": "Chose No step is wrong: \\(x = 12\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted \\(x = 12\\) without putting it back; \\(6 × 12 + 5 = 77\\) but \\(2 × 12 + 21 = 45\\), so \\(12\\) fails.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G7-WRONGOP:d18-B",
        "description": "Chose Step 2: \\(4x = 16\\)",
        "rootCause": "Wrong Operation Substituted — Worked \\(21 − 5\\) as \\(21 + 5 = 26\\) and expected \\(4x = 26\\); the line subtracts, \\(21 − 5 = 16\\), and \\(6x − 2x = 4x\\), so it is right.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SIGN:d18-C",
        "description": "Chose Step 1: \\(6x − 2x = 21 − 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Moved \\(2x\\) and \\(5\\) across expecting \\(6x + 2x\\) and \\(21 + 5\\), as if the signs stayed; each crossing term changes sign, so \\(6x − 2x = 21 − 5\\) is right and gives \\(4x = 16\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Find the value of \\(2x^{2} − xy\\) when \\(x = −6\\) and \\(y = −2\\).",
    "options": [
      {
        "text": "\\(−84\\)",
        "correct": false,
        "feedback": "Chose \\(−84\\). Squared \\(−6\\) as \\(−36\\) and kept the minus sign (\\(2 × (−36) = −72\\), then \\(−72 − 12 = −84\\)); \\((−6)^{2} = 36\\), so \\(2 × 36 = 72\\) and \\(72 − 12 = 60\\).",
        "misconceptionId": "G7-SIGN:d19-A"
      },
      {
        "text": "\\(60\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × (−6)^{2} = 2 × 36 = 72\\) and \\(xy = (−6) × (−2) = 12\\); then \\(72 − 12 = 60\\)."
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Worked out \\(2 × (−6)^{2} = 2 × 36 = 72\\) and left out the \\(xy\\) term; \\(xy = (−6) × (−2) = 12\\), so \\(72 − 12 = 60\\).",
        "misconceptionId": "G7-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Added the product instead of taking it away \\((72 + 12 = 84)\\); the expression subtracts \\(xy\\), so \\(72 − 12 = 60\\).",
        "misconceptionId": "G7-OPSWAP:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers substituting two negative values into a product of letters; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d19-A",
        "description": "Chose \\(−84\\)",
        "rootCause": "Sign Error (Negative Numbers) — Squared \\(−6\\) as \\(−36\\) and kept the minus sign (\\(2 × (−36) = −72\\), then \\(−72 − 12 = −84\\)); \\((−6)^{2} = 36\\), so \\(2 × 36 = 72\\) and \\(72 − 12 = 60\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d19-C",
        "description": "Chose \\(72\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out \\(2 × (−6)^{2} = 2 × 36 = 72\\) and left out the \\(xy\\) term; \\(xy = (−6) × (−2) = 12\\), so \\(72 − 12 = 60\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:d19-D",
        "description": "Chose \\(84\\)",
        "rootCause": "Wrong Operation Substituted — Added the product instead of taking it away \\((72 + 12 = 84)\\); the expression subtracts \\(xy\\), so \\(72 − 12 = 60\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Expand, collect and factorise fully \\(2(3d + 4) + 3(2d + 2)\\).",
    "options": [
      {
        "text": "\\(2(6d + 14)\\)",
        "correct": false,
        "feedback": "Chose \\(2(6d + 14)\\). Took out the common factor \\(2\\) but divided only the first term \\((12 ÷ 2 = 6)\\) and copied the \\(14\\); the second term needs dividing too: \\(14 ÷ 2 = 7\\), so \\(2(6d + 7)\\).",
        "misconceptionId": "G7-FACTORISE:d20-A"
      },
      {
        "text": "\\(12d + 14\\)",
        "correct": false,
        "feedback": "Chose \\(12d + 14\\). Expanded and collected correctly \\((6d + 8 + 6d + 6 = 12d + 14)\\) but stopped there; the question also asks to factorise, and \\(12\\) and \\(14\\) share the factor \\(2\\): \\(12d + 14 = 2(6d + 7)\\).",
        "misconceptionId": "G7-FACTORISE:d20-B"
      },
      {
        "text": "\\(2(6d + 7)\\)",
        "correct": true,
        "feedback": "Correct. \\(2(3d + 4) = 6d + 8\\) and \\(3(2d + 2) = 6d + 6\\), which add to \\(12d + 14\\); the highest common factor of \\(12\\) and \\(14\\) is \\(2\\), so \\(2(6d + 7)\\)."
      },
      {
        "text": "\\(6(2d + 1)\\)",
        "correct": false,
        "feedback": "Chose \\(6(2d + 1)\\). Multiplied only the first term in each bracket (\\(2 × 3d = 6d\\) and \\(3 × 2d = 6d\\)), left the \\(4\\) and the \\(2\\) alone, and factorised \\(12d + 6\\); the constants need multiplying too: \\(2 × 4 = 8\\) and \\(3 × 2 = 6\\).",
        "misconceptionId": "G7-FACTORISE:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers expanding and factorising as inverses; new at Stage 8.",
    "forward": "Level 4 D8 factorises with a negative common factor.",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORISE:d20-A",
        "description": "Chose \\(2(6d + 14)\\)",
        "rootCause": "Factorisation Not Finished — Took out the common factor \\(2\\) but divided only the first term \\((12 ÷ 2 = 6)\\) and copied the \\(14\\); the second term needs dividing too: \\(14 ÷ 2 = 7\\), so \\(2(6d + 7)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G7-FACTORISE:d20-B",
        "description": "Chose \\(12d + 14\\)",
        "rootCause": "Factorisation Not Finished — Expanded and collected correctly \\((6d + 8 + 6d + 6 = 12d + 14)\\) but stopped there; the question also asks to factorise, and \\(12\\) and \\(14\\) share the factor \\(2\\): \\(12d + 14 = 2(6d + 7)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G7-FACTORISE:d20-D",
        "description": "Chose \\(6(2d + 1)\\)",
        "rootCause": "Factorisation Not Finished — Multiplied only the first term in each bracket (\\(2 × 3d = 6d\\) and \\(3 × 2d = 6d\\)), left the \\(4\\) and the \\(2\\) alone, and factorised \\(12d + 6\\); the constants need multiplying too: \\(2 × 4 = 8\\) and \\(3 × 2 = 6\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Which expression means half of the sum of \\(r\\) and \\(8\\), then \\(3\\) more?",
    "options": [
      {
        "text": "\\(\\frac{r}{2} + 11\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{r}{2} + 11\\). Halved only \\(r\\) and then added the \\(8\\) and the \\(3\\) whole, \\(\\frac{r}{2} + 8 + 3\\). With \\(r = 6\\) that is \\(6 ÷ 2 + 11 = 14\\), not \\(14 ÷ 2 + 3 = 10\\).",
        "misconceptionId": "G7-SOLVEORDER:d21-A"
      },
      {
        "text": "\\(\\frac{(r + 8)}{2} + 3\\)",
        "correct": true,
        "feedback": "Correct. Half of the sum of \\(r\\) and \\(8\\) is \\(\\frac{(r + 8)}{2}\\), and the \\(3\\) is added after the halving: \\(\\frac{(r + 8)}{2} + 3\\). With \\(r = 6\\) that is \\(14 ÷ 2 + 3 = 10\\)."
      },
      {
        "text": "\\(\\frac{(r + 11)}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(r + 11)}{2}\\). Halved the \\(3\\) together with the sum, giving \\(\\frac{(r + 8 + 3)}{2}\\), though the \\(3\\) is added after the halving. With \\(r = 6\\) that sum is \\(6 + 8 + 3 = 17\\), which cannot be halved to \\(10\\).",
        "misconceptionId": "G7-SCOPE:d21-C"
      },
      {
        "text": "\\(2(r + 8) + 3\\)",
        "correct": false,
        "feedback": "Chose \\(2(r + 8) + 3\\). Doubled the sum instead of halving it, \\(2(r + 8) + 3\\). With \\(r = 6\\) that is \\(2 × 14 + 3 = 31\\), but half of \\(14\\) plus \\(3\\) is \\(10\\).",
        "misconceptionId": "G7-OPSWAP:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers half of a sum written with a fraction; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEORDER:d21-A",
        "description": "Chose \\(\\frac{r}{2} + 11\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Halved only \\(r\\) and then added the \\(8\\) and the \\(3\\) whole, \\(\\frac{r}{2} + 8 + 3\\).",
        "remediation": "With \\(r = 6\\) that is \\(6 ÷ 2 + 11 = 14\\), not \\(14 ÷ 2 + 3 = 10\\)."
      },
      {
        "misconceptionId": "G7-SCOPE:d21-C",
        "description": "Chose \\(\\frac{(r + 11)}{2}\\)",
        "rootCause": "Bracket Scope Misjudged (What the Bracket Covers) — Halved the \\(3\\) together with the sum, giving \\(\\frac{(r + 8 + 3)}{2}\\), though the \\(3\\) is added after the halving.",
        "remediation": "With \\(r = 6\\) that sum is \\(6 + 8 + 3 = 17\\), which cannot be halved to \\(10\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d21-D",
        "description": "Chose \\(2(r + 8) + 3\\)",
        "rootCause": "Wrong Operation Substituted — Doubled the sum instead of halving it, \\(2(r + 8) + 3\\).",
        "remediation": "With \\(r = 6\\) that is \\(2 × 14 + 3 = 31\\), but half of \\(14\\) plus \\(3\\) is \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "A plot's perimeter \\(p = 2l + 2w\\) is \\(1320\\) m. Its length is \\(120\\) m more than its width. Find the width.",
    "options": [
      {
        "text": "\\(270\\) m",
        "correct": true,
        "feedback": "Correct. The length is \\(120\\) more than the width, so the perimeter is four widths plus \\(2 × 120 = 240\\). Then four widths are \\(1320 − 240 = 1080\\), and one width is \\(1080 ÷ 4 = 270\\). Check: \\(2 × 390 + 2 × 270 = 780 + 540 = 1320\\)."
      },
      {
        "text": "\\(390\\) m",
        "correct": false,
        "feedback": "Chose \\(390\\) m. Added \\(120\\) to the width \\((270 + 120 = 390)\\), which gives the length, not the width the question asks for.",
        "misconceptionId": "G7-WRONGQ:d22-B"
      },
      {
        "text": "\\(330\\) m",
        "correct": false,
        "feedback": "Chose \\(330\\) m. Divided the perimeter by \\(4\\) \\((1320 ÷ 4 = 330)\\) as if all four sides were equal, ignoring that the length is \\(120\\) m longer.",
        "misconceptionId": "G7-LIKETERMS:d22-C"
      },
      {
        "text": "\\(300\\) m",
        "correct": false,
        "feedback": "Chose \\(300\\) m. Counted the extra \\(120\\) m only once: \\(1320 − 120 = 1200\\) and \\(1200 ÷ 4 = 300\\), but the length appears twice, so \\(240\\) m of extra must come off.",
        "misconceptionId": "G7-INCOMPLETE:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers using a formula to work back for a letter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d22-B",
        "description": "Chose \\(390\\) m",
        "rootCause": "Wrong Value Reported — Added \\(120\\) to the width \\((270 + 120 = 390)\\), which gives the length, not the width the question asks for.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-LIKETERMS:d22-C",
        "description": "Chose \\(330\\) m",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Divided the perimeter by \\(4\\) \\((1320 ÷ 4 = 330)\\) as if all four sides were equal, ignoring that the length is \\(120\\) m longer.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d22-D",
        "description": "Chose \\(300\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted the extra \\(120\\) m only once: \\(1320 − 120 = 1200\\) and \\(1200 ÷ 4 = 300\\), but the length appears twice, so \\(240\\) m of extra must come off.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Find the missing term: \\((11d − 5) − (\\square) = 4d + 3\\).",
    "options": [
      {
        "text": "\\(7d − 2\\)",
        "correct": false,
        "feedback": "Chose \\(7d − 2\\). Subtracted \\(4d\\) but left \\(3\\) unchanged, so only the first sign changed: \\(11d − 5 − 4d + 3 = 7d − 2\\). The whole of \\(4d + 3\\) is taken away: \\((11d − 5) − (4d + 3) = 7d − 8\\).",
        "misconceptionId": "G7-PARTIAL:d23-A"
      },
      {
        "text": "\\(15d − 2\\)",
        "correct": false,
        "feedback": "Chose \\(15d − 2\\). Added \\(4d + 3\\) to \\(11d − 5\\) (\\(11 + 4 = 15\\) and \\(−5 + 3 = −2\\)) instead of taking it away. The missing term is what remains: \\((11d − 5) − (4d + 3) = 7d − 8\\).",
        "misconceptionId": "G7-OPSWAP:d23-B"
      },
      {
        "text": "\\(7d − 8\\)",
        "correct": true,
        "feedback": "Correct. The missing term is what is left after taking \\(4d + 3\\) from \\(11d − 5\\): \\((11d − 5) − (4d + 3) = 11d − 5 − 4d − 3 = 7d − 8\\). Check: \\((11d − 5) − (7d − 8) = 4d + 3\\)."
      },
      {
        "text": "\\(−7d + 8\\)",
        "correct": false,
        "feedback": "Chose \\(−7d + 8\\). Subtracted the left bracket from the right side, \\((4d + 3) − (11d − 5)\\), the wrong way round. The missing term is the left bracket minus the right side: \\((11d − 5) − (4d + 3) = 7d − 8\\).",
        "misconceptionId": "G7-PERIMEXPR:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a missing term; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:d23-A",
        "description": "Chose \\(7d − 2\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Subtracted \\(4d\\) but left \\(3\\) unchanged, so only the first sign changed: \\(11d − 5 − 4d + 3 = 7d − 2\\).",
        "remediation": "The whole of \\(4d + 3\\) is taken away: \\((11d − 5) − (4d + 3) = 7d − 8\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d23-B",
        "description": "Chose \\(15d − 2\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4d + 3\\) to \\(11d − 5\\) (\\(11 + 4 = 15\\) and \\(−5 + 3 = −2\\)) instead of taking it away.",
        "remediation": "The missing term is what remains: \\((11d − 5) − (4d + 3) = 7d − 8\\)."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d23-D",
        "description": "Chose \\(−7d + 8\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Subtracted the left bracket from the right side, \\((4d + 3) − (11d − 5)\\), the wrong way round.",
        "remediation": "The missing term is the left bracket minus the right side: \\((11d − 5) − (4d + 3) = 7d − 8\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(7 − 2n &gt; 15\\).",
    "options": [
      {
        "text": "\\(n &gt; 4\\)",
        "correct": false,
        "feedback": "Chose \\(n &gt; 4\\). Divided \\(8\\) by \\(2\\) as if the coefficient were positive \\(2\\), \\(8 ÷ 2 = 4\\), losing the minus sign and keeping \\(&gt;\\); \\(−2n &gt; 8\\) gives \\(n &lt; −4\\).",
        "misconceptionId": "G7-SIGN:d24-A"
      },
      {
        "text": "\\(n &lt; −11\\)",
        "correct": false,
        "feedback": "Chose \\(n &lt; −11\\). Added \\(7\\) to \\(15\\), \\(15 + 7 = 22\\), instead of taking it away, then divided by \\(−2\\) and reversed the sign, \\(22 ÷ (−2) = −11\\); the \\(7\\) comes off, \\(15 − 7 = 8\\), and \\(8 ÷ (−2) = −4\\).",
        "misconceptionId": "G7-OPSWAP:d24-B"
      },
      {
        "text": "\\(n &gt; −4\\)",
        "correct": false,
        "feedback": "Chose \\(n &gt; −4\\). Took \\(7\\) from both sides, \\(−2n &gt; 8\\), and divided \\(8\\) by \\(−2\\) to get \\(−4\\) but kept the \\(&gt;\\) sign; dividing by a negative number reverses it, so \\(n &lt; −4\\).",
        "misconceptionId": "G7-REARRANGE:d24-C"
      },
      {
        "text": "\\(n &lt; −4\\)",
        "correct": true,
        "feedback": "Correct. Take \\(7\\) from both sides: \\(−2n &gt; 8\\); dividing by \\(−2\\) reverses the sign: \\(n &lt; −4\\)."
      }
    ],
    "backward": "No Stage 7 source covers solving an inequality; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d24-A",
        "description": "Chose \\(n &gt; 4\\)",
        "rootCause": "Sign Error (Negative Numbers) — Divided \\(8\\) by \\(2\\) as if the coefficient were positive \\(2\\), \\(8 ÷ 2 = 4\\), losing the minus sign and keeping \\(&gt;\\); \\(−2n &gt; 8\\) gives \\(n &lt; −4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-OPSWAP:d24-B",
        "description": "Chose \\(n &lt; −11\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(7\\) to \\(15\\), \\(15 + 7 = 22\\), instead of taking it away, then divided by \\(−2\\) and reversed the sign, \\(22 ÷ (−2) = −11\\); the \\(7\\) comes off, \\(15 − 7 = 8\\), and \\(8 ÷ (−2) = −4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-REARRANGE:d24-C",
        "description": "Chose \\(n &gt; −4\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Took \\(7\\) from both sides, \\(−2n &gt; 8\\), and divided \\(8\\) by \\(−2\\) to get \\(−4\\) but kept the \\(&gt;\\) sign; dividing by a negative number reverses it, so \\(n &lt; −4\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "\\(p = −5\\) and \\(q = −2\\). What is \\(3p^{2} − pq\\)?",
    "options": [
      {
        "text": "\\(75\\)",
        "correct": false,
        "feedback": "Chose \\(75\\). Worked out \\(3 × (−5)^{2} = 3 × 25 = 75\\) and left out the \\(pq\\) term; \\(pq = (−5) × (−2) = 10\\), so \\(75 − 10 = 65\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-A"
      },
      {
        "text": "\\(215\\)",
        "correct": false,
        "feedback": "Chose \\(215\\). Squared the \\(3\\) as well \\(((3 × (−5))^{2} = (−15)^{2} = 225)\\) and then took away \\(10\\) \\((225 − 10 = 215)\\); only \\(p\\) is squared, so \\(3 × 25 = 75\\) and \\(75 − 10 = 65\\).",
        "misconceptionId": "G7-SQUAREBR:r1-B"
      },
      {
        "text": "\\(82\\)",
        "correct": false,
        "feedback": "Chose \\(82\\). Read \\(pq\\) as \\(p + q\\), which is \\((−5) + (−2) = −7\\), and took that away \\((75 − (−7) = 82)\\); \\(pq\\) is a product, \\((−5) × (−2) = 10\\), so \\(75 − 10 = 65\\).",
        "misconceptionId": "G7-NOTATION:r1-C"
      },
      {
        "text": "\\(65\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × (−5)^{2} = 3 × 25 = 75\\) and \\(pq = (−5) × (−2) = 10\\); then \\(75 − 10 = 65\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for substituting two negative values into squares and products.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r1-A",
        "description": "Chose \\(75\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out \\(3 × (−5)^{2} = 3 × 25 = 75\\) and left out the \\(pq\\) term; \\(pq = (−5) × (−2) = 10\\), so \\(75 − 10 = 65\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SQUAREBR:r1-B",
        "description": "Chose \\(215\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Squared the \\(3\\) as well \\(((3 × (−5))^{2} = (−15)^{2} = 225)\\) and then took away \\(10\\) \\((225 − 10 = 215)\\); only \\(p\\) is squared, so \\(3 × 25 = 75\\) and \\(75 − 10 = 65\\).",
        "remediation": "In 3x² only x is squared; in (3x)² the whole 3x is squared, so (3x)² = 9x². Work the power before the multiplying outside it."
      },
      {
        "misconceptionId": "G7-NOTATION:r1-C",
        "description": "Chose \\(82\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Read \\(pq\\) as \\(p + q\\), which is \\((−5) + (−2) = −7\\), and took that away \\((75 − (−7) = 82)\\); \\(pq\\) is a product, \\((−5) × (−2) = 10\\), so \\(75 − 10 = 65\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Which is the fully factorised form of \\(3(4r + 1) + 2(3r + 3)\\)?",
    "options": [
      {
        "text": "\\(18r + 9\\)",
        "correct": false,
        "feedback": "Chose \\(18r + 9\\). Expanded and collected correctly \\((12r + 3 + 6r + 6 = 18r + 9)\\) but stopped before factorising; \\(18\\) and \\(9\\) share the factor \\(9\\): \\(18r + 9 = 9(2r + 1)\\).",
        "misconceptionId": "G7-FACTORISE:r2-A"
      },
      {
        "text": "\\(9(2r + 1)\\)",
        "correct": true,
        "feedback": "Correct. \\(3(4r + 1) = 12r + 3\\) and \\(2(3r + 3) = 6r + 6\\), which add to \\(18r + 9\\); \\(18 ÷ 9 = 2\\) and \\(9 ÷ 9 = 1\\), so \\(9(2r + 1)\\)."
      },
      {
        "text": "\\(27r\\)",
        "correct": false,
        "feedback": "Chose \\(27r\\). Expanded and collected to \\(18r + 9\\) and then added \\(18\\) and \\(9\\) \\((18 + 9 = 27)\\) as if they were like terms; \\(18r\\) and \\(9\\) are unlike terms, so \\(18r + 9\\) cannot be combined, and it factorises as \\(9(2r + 1)\\).",
        "misconceptionId": "G7-FACTORISE:r2-C"
      },
      {
        "text": "\\(3(6r + 3)\\)",
        "correct": false,
        "feedback": "Chose \\(3(6r + 3)\\). Took out \\(3\\), a common factor but not the highest (\\(18r ÷ 3 = 6r\\) and \\(9 ÷ 3 = 3\\)), so \\(6r + 3\\) still has the factor \\(3\\); the highest is \\(9\\).",
        "misconceptionId": "G7-FACTORISE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding, collecting and factorising.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORISE:r2-A",
        "description": "Chose \\(18r + 9\\)",
        "rootCause": "Factorisation Not Finished — Expanded and collected correctly \\((12r + 3 + 6r + 6 = 18r + 9)\\) but stopped before factorising; \\(18\\) and \\(9\\) share the factor \\(9\\): \\(18r + 9 = 9(2r + 1)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G7-FACTORISE:r2-C",
        "description": "Chose \\(27r\\)",
        "rootCause": "Factorisation Not Finished — Expanded and collected to \\(18r + 9\\) and then added \\(18\\) and \\(9\\) \\((18 + 9 = 27)\\) as if they were like terms; \\(18r\\) and \\(9\\) are unlike terms, so \\(18r + 9\\) cannot be combined, and it factorises as \\(9(2r + 1)\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G7-FACTORISE:r2-D",
        "description": "Chose \\(3(6r + 3)\\)",
        "rootCause": "Factorisation Not Finished — Took out \\(3\\), a common factor but not the highest (\\(18r ÷ 3 = 6r\\) and \\(9 ÷ 3 = 3\\)), so \\(6r + 3\\) still has the factor \\(3\\); the highest is \\(9\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Three friends share a bill of ₹ \\(5q\\) and a ₹ \\(12\\) tip equally. Each also pays ₹ \\(9\\) for tickets. What does each pay in all?",
    "options": [
      {
        "text": "\\(\\frac{(5q + 21)}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(5q + 21)}{3}\\). Added the ticket money to the bill and tip before sharing, so the \\(9\\) was split three ways too. With \\(q = 3\\) that is \\((15 + 12 + 9) ÷ 3 = 12\\), not \\(18\\).",
        "misconceptionId": "G7-SOLVEORDER:r3-A"
      },
      {
        "text": "\\(3(5q + 12) + 9\\)",
        "correct": false,
        "feedback": "Chose \\(3(5q + 12) + 9\\). Multiplied the bill and tip by \\(3\\) where sharing needs dividing by \\(3\\). With \\(q = 3\\) that is \\(3 × 27 + 9 = 90\\), far more than the whole bill.",
        "misconceptionId": "G7-OTHER:r3-B"
      },
      {
        "text": "\\(\\frac{(5q + 12)}{3} + 9\\)",
        "correct": true,
        "feedback": "Correct. Bill and tip together are \\(5q + 12\\), shared by \\(3\\) gives \\(\\frac{(5q + 12)}{3}\\), and each adds \\(9\\): \\(\\frac{(5q + 12)}{3} + 9\\). With \\(q = 3\\) that is \\(27 ÷ 3 + 9 = 18\\)."
      },
      {
        "text": "\\(\\frac{5q}{3} + 21\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5q}{3} + 21\\). Shared only the bill and added the tip and the tickets whole. With \\(q = 3\\) that is \\(15 ÷ 3 + 12 + 9 = 26\\), but the tip is shared as well.",
        "misconceptionId": "G7-SOLVEORDER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for half of a sum written with a fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEORDER:r3-A",
        "description": "Chose \\(\\frac{(5q + 21)}{3}\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Added the ticket money to the bill and tip before sharing, so the \\(9\\) was split three ways too.",
        "remediation": "With \\(q = 3\\) that is \\((15 + 12 + 9) ÷ 3 = 12\\), not \\(18\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r3-B",
        "description": "Chose \\(3(5q + 12) + 9\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied the bill and tip by \\(3\\) where sharing needs dividing by \\(3\\).",
        "remediation": "With \\(q = 3\\) that is \\(3 × 27 + 9 = 90\\), far more than the whole bill."
      },
      {
        "misconceptionId": "G7-SOLVEORDER:r3-D",
        "description": "Chose \\(\\frac{5q}{3} + 21\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Shared only the bill and added the tip and the tickets whole.",
        "remediation": "With \\(q = 3\\) that is \\(15 ÷ 3 + 12 + 9 = 26\\), but the tip is shared as well."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "A frame's perimeter \\(p = 2l + 2w\\) is \\(1360\\) cm. Its width is \\(80\\) cm less than its length. Find the length.",
    "options": [
      {
        "text": "\\(380\\) cm",
        "correct": true,
        "feedback": "Correct. The width is \\(80\\) less than the length, so the perimeter is four lengths less \\(2 × 80 = 160\\). Then four lengths are \\(1360 + 160 = 1520\\), and one length is \\(1520 ÷ 4 = 380\\). Check: \\(2 × 380 + 2 × 300 = 760 + 600 = 1360\\)."
      },
      {
        "text": "\\(760\\) cm",
        "correct": false,
        "feedback": "Chose \\(760\\) cm. Halved the perimeter \\((1360 ÷ 2 = 680)\\), then added the \\(80\\) cm difference \\((680 + 80 = 760)\\) and stopped; that is twice the length, so it still needs halving.",
        "misconceptionId": "G7-PERIMEXPR:r4-B"
      },
      {
        "text": "\\(340\\) cm",
        "correct": false,
        "feedback": "Chose \\(340\\) cm. Shared the perimeter equally among four sides \\((1360 ÷ 4 = 340)\\), treating the frame as a square.",
        "misconceptionId": "G7-PERIMEXPR:r4-C"
      },
      {
        "text": "\\(600\\) cm",
        "correct": false,
        "feedback": "Chose \\(600\\) cm. Halved the perimeter \\((1360 ÷ 2 = 680)\\), then took off the \\(80\\) cm \\((680 − 80 = 600)\\) and stopped; that is twice the width, not the length.",
        "misconceptionId": "G7-WRONGQ:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from the perimeter formula.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERIMEXPR:r4-B",
        "description": "Chose \\(760\\) cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Halved the perimeter \\((1360 ÷ 2 = 680)\\), then added the \\(80\\) cm difference \\((680 + 80 = 760)\\) and stopped; that is twice the length, so it still needs halving.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:r4-C",
        "description": "Chose \\(340\\) cm",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Shared the perimeter equally among four sides \\((1360 ÷ 4 = 340)\\), treating the frame as a square.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G7-WRONGQ:r4-D",
        "description": "Chose \\(600\\) cm",
        "rootCause": "Wrong Value Reported — Halved the perimeter \\((1360 ÷ 2 = 680)\\), then took off the \\(80\\) cm \\((680 − 80 = 600)\\) and stopped; that is twice the width, not the length.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Find the missing term: \\(5r − 9 = (12r + 4) − (\\square)\\).",
    "options": [
      {
        "text": "\\(7r + 13\\)",
        "correct": true,
        "feedback": "Correct. The missing term is what is left after taking \\(5r − 9\\) from \\(12r + 4\\): \\((12r + 4) − (5r − 9) = 12r + 4 − 5r + 9 = 7r + 13\\)."
      },
      {
        "text": "\\(−7r − 13\\)",
        "correct": false,
        "feedback": "Chose \\(−7r − 13\\). Subtracted the left side from the bracket on the right the wrong way round, \\((5r − 9) − (12r + 4)\\), and got \\(−7r − 13\\). The missing term is \\((12r + 4) − (5r − 9) = 12r + 4 − 5r + 9 = 7r + 13\\).",
        "misconceptionId": "G7-PERIMEXPR:r5-B"
      },
      {
        "text": "\\(7r + 5\\)",
        "correct": false,
        "feedback": "Chose \\(7r + 5\\). Found \\(12r − 5r = 7r\\) and then \\(9 − 4 = 5\\), mixing up the numbers when removing \\(−9\\). Taking away \\(−9\\) adds \\(9\\), so \\(4 + 9 = 13\\) and the term is \\(7r + 13\\).",
        "misconceptionId": "G7-WRONGOP:r5-C"
      },
      {
        "text": "\\(7r − 13\\)",
        "correct": false,
        "feedback": "Chose \\(7r − 13\\). Found \\(12r − 5r = 7r\\) and \\(4 + 9 = 13\\), but kept a minus sign on the \\(13\\). Taking away \\(−9\\) adds \\(9\\), so the number is a positive \\(13\\) and the term is \\(7r + 13\\).",
        "misconceptionId": "G7-SIGN:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back to a missing term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERIMEXPR:r5-B",
        "description": "Chose \\(−7r − 13\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Subtracted the left side from the bracket on the right the wrong way round, \\((5r − 9) − (12r + 4)\\), and got \\(−7r − 13\\).",
        "remediation": "The missing term is \\((12r + 4) − (5r − 9) = 12r + 4 − 5r + 9 = 7r + 13\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r5-C",
        "description": "Chose \\(7r + 5\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(12r − 5r = 7r\\) and then \\(9 − 4 = 5\\), mixing up the numbers when removing \\(−9\\).",
        "remediation": "Taking away \\(−9\\) adds \\(9\\), so \\(4 + 9 = 13\\) and the term is \\(7r + 13\\)."
      },
      {
        "misconceptionId": "G7-SIGN:r5-D",
        "description": "Chose \\(7r − 13\\)",
        "rootCause": "Sign Error (Negative Numbers) — Found \\(12r − 5r = 7r\\) and \\(4 + 9 = 13\\), but kept a minus sign on the \\(13\\).",
        "remediation": "Taking away \\(−9\\) adds \\(9\\), so the number is a positive \\(13\\) and the term is \\(7r + 13\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(19 ≤ 5 − 2k\\).",
    "options": [
      {
        "text": "\\(k &lt; −7\\)",
        "correct": false,
        "feedback": "Chose \\(k &lt; −7\\). Solved to \\(−7\\) with the right direction but wrote \\(&lt;\\) for \\(≤\\), dropping the “or equal”; \\(k = −7\\) gives \\(5 − 2 × (−7) = 19\\), and \\(19 ≤ 19\\) is true, so \\(−7\\) is included.",
        "misconceptionId": "G7-INEQUALITY:r6-A"
      },
      {
        "text": "\\(k ≤ −7\\)",
        "correct": true,
        "feedback": "Correct. Take \\(5\\) from both sides: \\(14 ≤ −2k\\); dividing by \\(−2\\) reverses the sign: \\(k ≤ −7\\)."
      },
      {
        "text": "\\(k ≥ −7\\)",
        "correct": false,
        "feedback": "Chose \\(k ≥ −7\\). Took \\(5\\) from \\(19\\), \\(19 − 5 = 14\\), so \\(−2k ≥ 14\\), and divided by \\(−2\\) without reversing the sign; dividing by a negative number reverses it, giving \\(k ≤ −7\\).",
        "misconceptionId": "G7-INEQUALITY:r6-C"
      },
      {
        "text": "\\(k ≤ 7\\)",
        "correct": false,
        "feedback": "Chose \\(k ≤ 7\\). Reversed the sign but divided \\(14\\) by \\(2\\), \\(14 ÷ 2 = 7\\), ignoring the minus on \\(−2\\); \\(14 ÷ (−2) = −7\\), so \\(k ≤ −7\\).",
        "misconceptionId": "G7-INEQUALITY:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an inequality with a negative coefficient.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INEQUALITY:r6-A",
        "description": "Chose \\(k &lt; −7\\)",
        "rootCause": "Inequality Direction Reversed — Solved to \\(−7\\) with the right direction but wrote \\(&lt;\\) for \\(≤\\), dropping the “or equal”; \\(k = −7\\) gives \\(5 − 2 × (−7) = 19\\), and \\(19 ≤ 19\\) is true, so \\(−7\\) is included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G7-INEQUALITY:r6-C",
        "description": "Chose \\(k ≥ −7\\)",
        "rootCause": "Inequality Direction Reversed — Took \\(5\\) from \\(19\\), \\(19 − 5 = 14\\), so \\(−2k ≥ 14\\), and divided by \\(−2\\) without reversing the sign; dividing by a negative number reverses it, giving \\(k ≤ −7\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G7-INEQUALITY:r6-D",
        "description": "Chose \\(k ≤ 7\\)",
        "rootCause": "Inequality Direction Reversed — Reversed the sign but divided \\(14\\) by \\(2\\), \\(14 ÷ 2 = 7\\), ignoring the minus on \\(−2\\); \\(14 ÷ (−2) = −7\\), so \\(k ≤ −7\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "What is true of \\(7n^{3} + 2n^{3} − 4\\) in simplest form?",
    "options": [
      {
        "text": "\\(9n^{3} − 4\\) has \\(3\\) terms and degree \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(9n^{3} − 4\\) has \\(3\\) terms and degree \\(3\\). Counted the three terms \\(7n^{3}\\), \\(2n^{3}\\) and \\(−4\\) before collecting; \\(7n^{3} + 2n^{3} = 9n^{3}\\), so only two terms remain.",
        "misconceptionId": "G7-DEGREE:r7-A"
      },
      {
        "text": "\\(9n^{3} − 4\\) has \\(2\\) terms and degree \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(9n^{3} − 4\\) has \\(2\\) terms and degree \\(2\\). Took the number of terms as the degree; the degree is the highest power of \\(n\\), which is \\(3\\).",
        "misconceptionId": "G7-DEGREE:r7-B"
      },
      {
        "text": "\\(9n^{3} − 4\\) has \\(2\\) terms and degree \\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(7n^{3} + 2n^{3} = 9n^{3}\\), leaving \\(9n^{3} − 4\\) with two terms; the highest power is \\(n^{3}\\), so the degree is \\(3\\)."
      },
      {
        "text": "\\(9n^{3} − 4\\) has \\(1\\) term and degree \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(9n^{3} − 4\\) has \\(1\\) term and degree \\(3\\). Read the whole of \\(9n^{3} − 4\\) as one term; the minus sign separates \\(9n^{3}\\) from \\(−4\\), so there are two terms.",
        "misconceptionId": "G7-PARTIAL:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting terms and finding the degree after collecting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DEGREE:r7-A",
        "description": "Chose \\(9n^{3} − 4\\) has \\(3\\) terms and degree \\(3\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Counted the three terms \\(7n^{3}\\), \\(2n^{3}\\) and \\(−4\\) before collecting; \\(7n^{3} + 2n^{3} = 9n^{3}\\), so only two terms remain.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G7-DEGREE:r7-B",
        "description": "Chose \\(9n^{3} − 4\\) has \\(2\\) terms and degree \\(2\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Took the number of terms as the degree; the degree is the highest power of \\(n\\), which is \\(3\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G7-PARTIAL:r7-D",
        "description": "Chose \\(9n^{3} − 4\\) has \\(1\\) term and degree \\(3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Read the whole of \\(9n^{3} − 4\\) as one term; the minus sign separates \\(9n^{3}\\) from \\(−4\\), so there are two terms.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Which step is first wrong in simplifying \\(5(2y + 1) − 4(y − 3)\\)? Step 1: \\(5(2y + 1) = 10y + 5\\). Step 2: \\(4(y − 3) = 4y − 12\\). Step 3: \\(10y + 5 − (4y − 12) = 6y − 7\\).",
    "options": [
      {
        "text": "Step 1: \\(5(2y + 1) = 10y + 5\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(5(2y + 1) = 10y + 5\\). Read \\(5(2y + 1)\\) as multiplying only the first term, expecting \\(10y + 1\\); but \\(5 × 1 = 5\\) as well, so Step 1 is right.",
        "misconceptionId": "G7-STEP:r8-A"
      },
      {
        "text": "Step 2: \\(4(y − 3) = 4y − 12\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(4(y − 3) = 4y − 12\\). Added \\(4\\) to \\(−3\\) \\((−3 + 4 = 1)\\) instead of multiplying, expecting \\(4y + 1\\); but \\(4 × (−3) = −12\\), so Step 2 is right.",
        "misconceptionId": "G7-STEP:r8-B"
      },
      {
        "text": "No step is wrong in this expansion",
        "correct": false,
        "feedback": "Chose No step is wrong in this expansion. Never tested Step 3 with a value: at \\(y = 1\\) the bracket as written gives \\(10 + 5 − (4 − 12) = 23\\), but \\(6y − 7\\) gives \\(6 − 7 = −1\\), so the two disagree and a step is wrong.",
        "misconceptionId": "G7-STEP:r8-C"
      },
      {
        "text": "Step 3: \\(10y + 5 − (4y − 12) = 6y − 7\\)",
        "correct": true,
        "feedback": "Correct. Subtracting the bracket changes every sign inside it: \\(−(4y − 12) = −4y + 12\\), so Step 3 should be \\(10y + 5 − 4y + 12 = 6y + 17\\), not \\(6y − 7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in expanding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r8-A",
        "description": "Chose Step 1: \\(5(2y + 1) = 10y + 5\\)",
        "rootCause": "Error Location Misidentified — Read \\(5(2y + 1)\\) as multiplying only the first term, expecting \\(10y + 1\\); but \\(5 × 1 = 5\\) as well, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r8-B",
        "description": "Chose Step 2: \\(4(y − 3) = 4y − 12\\)",
        "rootCause": "Error Location Misidentified — Added \\(4\\) to \\(−3\\) \\((−3 + 4 = 1)\\) instead of multiplying, expecting \\(4y + 1\\); but \\(4 × (−3) = −12\\), so Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r8-C",
        "description": "Chose No step is wrong in this expansion",
        "rootCause": "Error Location Misidentified — Never tested Step 3 with a value: at \\(y = 1\\) the bracket as written gives \\(10 + 5 − (4 − 12) = 23\\), but \\(6y − 7\\) gives \\(6 − 7 = −1\\), so the two disagree and a step is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Dev writes twice the sum of \\(k\\) and \\(6\\) as \\(2k + 6\\). Is he right? Why?",
    "options": [
      {
        "text": "He is wrong: when \\(k = 1\\), twice the sum is \\(14\\) but \\(2k + 6\\) is \\(8\\)",
        "correct": true,
        "feedback": "Correct. Twice the sum of \\(k\\) and \\(6\\) is \\(2(k + 6)\\), which doubles the \\(6\\) as well. Test \\(k = 1\\): the sum is \\(1 + 6 = 7\\) and twice it is \\(14\\), but \\(2 × 1 + 6 = 8\\)."
      },
      {
        "text": "He is right, because \\(2\\) times \\(k\\) is \\(2k\\) and then \\(6\\) is added",
        "correct": false,
        "feedback": "Chose He is right, because \\(2\\) times \\(k\\) is \\(2k\\) and then \\(6\\) is added. Multiplied only \\(k\\) by \\(2\\) and added the \\(6\\) untouched, though 'twice the sum' doubles both numbers. With \\(k = 1\\) that is \\(2 × 1 + 6 = 8\\), but \\(2 × (1 + 6) = 14\\).",
        "misconceptionId": "G7-PARTIAL:r9-B"
      },
      {
        "text": "He is wrong, because twice the sum is \\(2k + 6k\\)",
        "correct": false,
        "feedback": "Chose He is wrong, because twice the sum is \\(2k + 6k\\). Doubled \\(k\\) and then multiplied the \\(6\\) by \\(k\\), as if twice the sum were \\(2k + 6k\\), though \\(2\\) doubles the \\(6\\). With \\(k = 1\\) that gives \\(2 + 6 = 8\\), not \\(14\\).",
        "misconceptionId": "G7-OTHER:r9-C"
      },
      {
        "text": "He is right, because \\(2k + 6\\) and \\(2(k + 6)\\) both start with \\(2k\\)",
        "correct": false,
        "feedback": "Chose He is right, because \\(2k + 6\\) and \\(2(k + 6)\\) both start with \\(2k\\). Matched the two expressions by their first terms and stopped there, but they differ in the second, \\(6\\) against \\(12\\). With \\(k = 1\\) they give \\(8\\) and \\(14\\).",
        "misconceptionId": "G7-SOLVEEND:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a written expression with a value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:r9-B",
        "description": "Chose He is right, because \\(2\\) times \\(k\\) is \\(2k\\) and then \\(6\\) is added",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only \\(k\\) by \\(2\\) and added the \\(6\\) untouched, though 'twice the sum' doubles both numbers.",
        "remediation": "With \\(k = 1\\) that is \\(2 × 1 + 6 = 8\\), but \\(2 × (1 + 6) = 14\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r9-C",
        "description": "Chose He is wrong, because twice the sum is \\(2k + 6k\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Doubled \\(k\\) and then multiplied the \\(6\\) by \\(k\\), as if twice the sum were \\(2k + 6k\\), though \\(2\\) doubles the \\(6\\).",
        "remediation": "With \\(k = 1\\) that gives \\(2 + 6 = 8\\), not \\(14\\)."
      },
      {
        "misconceptionId": "G7-SOLVEEND:r9-D",
        "description": "Chose He is right, because \\(2k + 6\\) and \\(2(k + 6)\\) both start with \\(2k\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Matched the two expressions by their first terms and stopped there, but they differ in the second, \\(6\\) against \\(12\\).",
        "remediation": "With \\(k = 1\\) they give \\(8\\) and \\(14\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "When \\(k = 5\\), are \\(v = (2k)^{3}\\) and \\(q = 2k^{3}\\) equal, and why?",
    "options": [
      {
        "text": "Yes: both are \\(250\\)",
        "correct": false,
        "feedback": "Chose Yes: both are \\(250\\). Cubed only the \\(5\\) in \\((2k)^{3}\\) as well \\((2 × 125 = 250)\\), but the whole \\(2k = 10\\) is cubed there: \\(10 × 10 × 10 = 1000\\).",
        "misconceptionId": "G7-SQUAREBR:r10-A"
      },
      {
        "text": "No: they are \\(1000\\) and \\(40\\)",
        "correct": false,
        "feedback": "Chose No: they are \\(1000\\) and \\(40\\). Cubed the \\(2\\) in \\(2k^{3}\\) in place of the \\(5\\) (\\(2 × 2 × 2 = 8\\), then \\(8 × 5 = 40\\)); in \\(2k^{3}\\) only the \\(5\\) is cubed: \\(2 × 125 = 250\\).",
        "misconceptionId": "G7-SQUAREBR:r10-B"
      },
      {
        "text": "No: they are \\(1000\\) and \\(250\\)",
        "correct": true,
        "feedback": "Correct. In \\((2k)^{3}\\), \\(2k = 10\\) and \\(10 × 10 × 10 = 1000\\); in \\(2k^{3}\\), \\(k^{3} = 5 × 5 × 5 = 125\\) and \\(2 × 125 = 250\\). The values \\(1000\\) and \\(250\\) differ."
      },
      {
        "text": "Yes: both are \\(40\\)",
        "correct": false,
        "feedback": "Chose Yes: both are \\(40\\). Cubed only the \\(2\\) in both formulae \\((8 × 5 = 40)\\); in \\((2k)^{3}\\) the \\(5\\) is cubed as well, so \\(10 × 10 × 10 = 1000\\).",
        "misconceptionId": "G7-SQUAREBR:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about a squared bracket.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SQUAREBR:r10-A",
        "description": "Chose Yes: both are \\(250\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Cubed only the \\(5\\) in \\((2k)^{3}\\) as well \\((2 × 125 = 250)\\), but the whole \\(2k = 10\\) is cubed there: \\(10 × 10 × 10 = 1000\\).",
        "remediation": "In 3x² only x is squared; in (3x)² the whole 3x is squared, so (3x)² = 9x². Work the power before the multiplying outside it."
      },
      {
        "misconceptionId": "G7-SQUAREBR:r10-B",
        "description": "Chose No: they are \\(1000\\) and \\(40\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Cubed the \\(2\\) in \\(2k^{3}\\) in place of the \\(5\\) (\\(2 × 2 × 2 = 8\\), then \\(8 × 5 = 40\\)); in \\(2k^{3}\\) only the \\(5\\) is cubed: \\(2 × 125 = 250\\).",
        "remediation": "In 3x² only x is squared; in (3x)² the whole 3x is squared, so (3x)² = 9x². Work the power before the multiplying outside it."
      },
      {
        "misconceptionId": "G7-SQUAREBR:r10-D",
        "description": "Chose Yes: both are \\(40\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Cubed only the \\(2\\) in both formulae \\((8 × 5 = 40)\\); in \\((2k)^{3}\\) the \\(5\\) is cubed as well, so \\(10 × 10 × 10 = 1000\\).",
        "remediation": "In 3x² only x is squared; in (3x)² the whole 3x is squared, so (3x)² = 9x². Work the power before the multiplying outside it."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Which step is first wrong? Simplify \\(9d − 5 − 4d + 2\\). Step 1: \\(9d − 4d − 5 + 2\\). Step 2: \\(5d − 5 + 2\\). Step 3: \\(5d − 3\\). Step 4: \\(2d\\).",
    "options": [
      {
        "text": "Step 1: \\(9d − 4d − 5 + 2\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(9d − 4d − 5 + 2\\). Moved \\(−4d\\) in front of \\(−5\\) and expected the sign of \\(−5\\) to change as \\(4d\\) moved past it. Moving terms keeps each sign, so Step 1 has the same terms as the start and is right.",
        "misconceptionId": "G7-SIGN:r11-A"
      },
      {
        "text": "Step 4: \\(2d\\)",
        "correct": true,
        "feedback": "Correct. Step 3 gives \\(5d − 3\\), and \\(5d\\) and \\(−3\\) are unlike terms, so they cannot combine. Step 4 merges them into \\(2d\\) by treating \\(5d − 3\\) as \\(5 − 3\\), so Step 4 is the first wrong step."
      },
      {
        "text": "Step 3: \\(5d − 3\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(5d − 3\\). Added \\(5\\) and \\(2\\) \\((5 + 2 = 7)\\), ignoring the sign of \\(−5\\), and expected a \\(7\\) in the answer. But \\(−5 + 2 = −3\\), so Step 3 is right and the slip comes later.",
        "misconceptionId": "G7-SIGN:r11-C"
      },
      {
        "text": "Step 2: \\(5d − 5 + 2\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(5d − 5 + 2\\). Added \\(9\\) and \\(4\\) \\((9 + 4 = 13)\\) and expected \\(13d\\), calling \\(5d\\) wrong. But \\(9d − 4d\\) takes \\(4d\\) away: \\(9 − 4 = 5\\), so Step 2 is right.",
        "misconceptionId": "G7-STEP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step when collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r11-A",
        "description": "Chose Step 1: \\(9d − 4d − 5 + 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — Moved \\(−4d\\) in front of \\(−5\\) and expected the sign of \\(−5\\) to change as \\(4d\\) moved past it.",
        "remediation": "Moving terms keeps each sign, so Step 1 has the same terms as the start and is right."
      },
      {
        "misconceptionId": "G7-SIGN:r11-C",
        "description": "Chose Step 3: \\(5d − 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(5\\) and \\(2\\) \\((5 + 2 = 7)\\), ignoring the sign of \\(−5\\), and expected a \\(7\\) in the answer.",
        "remediation": "But \\(−5 + 2 = −3\\), so Step 3 is right and the slip comes later."
      },
      {
        "misconceptionId": "G7-STEP:r11-D",
        "description": "Chose Step 2: \\(5d − 5 + 2\\)",
        "rootCause": "Error Location Misidentified — Added \\(9\\) and \\(4\\) \\((9 + 4 = 13)\\) and expected \\(13d\\), calling \\(5d\\) wrong.",
        "remediation": "But \\(9d − 4d\\) takes \\(4d\\) away: \\(9 − 4 = 5\\), so Step 2 is right."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solving \\(5y + 2 = 2y + 23\\). Which step is first wrong? Step 1: \\(5y + 2y = 23 − 2\\). Step 2: \\(7y = 21\\). Step 3: \\(y = 3\\).",
    "options": [
      {
        "text": "Step 3: \\(y = 3\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(y = 3\\). Divided \\(21\\) by \\(7\\), \\(21 ÷ 7 = 3\\), and found the division wrong; it is right for \\(7y = 21\\), so the error started earlier.",
        "misconceptionId": "G7-STEP:r12-A"
      },
      {
        "text": "Step 2: \\(7y = 21\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(7y = 21\\). Added \\(5y\\) and \\(2y\\) again, \\(5 + 2 = 7\\), and \\(23 − 2 = 21\\) as Step 1 shows; the line follows from Step 1 exactly, so the first wrong line is the one before it.",
        "misconceptionId": "G7-STEP:r12-B"
      },
      {
        "text": "No step is wrong: \\(y = 3\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(y = 3\\). Trusted \\(y = 3\\) without substituting; \\(5 × 3 + 2 = 17\\) but \\(2 × 3 + 23 = 29\\), so \\(3\\) fails.",
        "misconceptionId": "G7-ALWAYSTRUE:r12-C"
      },
      {
        "text": "Step 1: \\(5y + 2y = 23 − 2\\)",
        "correct": true,
        "feedback": "Correct. Step 1 is first wrong: the \\(2y\\) crosses to the left as \\(−2y\\), so \\(5y − 2y = 23 − 2\\) and \\(3y = 21\\), giving \\(y = 7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step with the unknown on both sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r12-A",
        "description": "Chose Step 3: \\(y = 3\\)",
        "rootCause": "Error Location Misidentified — Divided \\(21\\) by \\(7\\), \\(21 ÷ 7 = 3\\), and found the division wrong; it is right for \\(7y = 21\\), so the error started earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r12-B",
        "description": "Chose Step 2: \\(7y = 21\\)",
        "rootCause": "Error Location Misidentified — Added \\(5y\\) and \\(2y\\) again, \\(5 + 2 = 7\\), and \\(23 − 2 = 21\\) as Step 1 shows; the line follows from Step 1 exactly, so the first wrong line is the one before it.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:r12-C",
        "description": "Chose No step is wrong: \\(y = 3\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted \\(y = 3\\) without substituting; \\(5 × 3 + 2 = 17\\) but \\(2 × 3 + 23 = 29\\), so \\(3\\) fails.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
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
  title: "Algebraic Expressions and Equations — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Letters, terms and substitution, writing expressions from words, collecting and simplifying, expanding and factorising, formulae and changing the subject, and solving equations and inequalities — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from an answer to the number it came from, working back from a result, joining two ideas in one question, judging whether a statement is true, and finding the first wrong step in someone's working. Many join two, so write your working before you choose. It is untimed. In this chapter letters such as x, n and p stand in expressions, formulae and equations, and an inequality is written with &gt;, &lt;, ≥ or ≤. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
