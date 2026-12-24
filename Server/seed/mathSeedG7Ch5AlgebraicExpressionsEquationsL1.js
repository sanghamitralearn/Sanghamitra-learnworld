// Algebraic Expressions and Equations — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-algebraic-expressions-equations-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch5AlgebraicExpressionsEquationsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-5-algebraic-expressions-equations";
const CHAPTER_NAME = "Algebraic Expressions and Equations";
const LEVEL = 1;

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
    "question": "Work out \\(9 × 5 + 3\\).",
    "options": [
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Added \\(5\\) and \\(3\\) first \\((5 + 3 = 8)\\) and then multiplied \\((9 × 8 = 72)\\); multiplication comes before addition, so \\(9 × 5 = 45\\) and \\(45 + 3 = 48\\).",
        "misconceptionId": "G7-OTHER:w1-A"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Multiplied \\(9 × 5 = 45\\) and stopped without adding the \\(3\\); the sum is not finished until \\(45 + 3 = 48\\).",
        "misconceptionId": "G7-SOLVEEND:w1-B"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. Multiply first: \\(9 × 5 = 45\\); then add: \\(45 + 3 = 48\\)."
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Added all three numbers \\((9 + 5 + 3 = 17)\\) instead of multiplying \\(9\\) by \\(5\\); the multiplication gives \\(9 × 5 = 45\\) and then \\(45 + 3 = 48\\).",
        "misconceptionId": "G7-OPSWAP:w1-D"
      }
    ],
    "retryHint": "Do the multiplication first, then add the last number.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:w1-A",
        "description": "Chose \\(72\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(5\\) and \\(3\\) first \\((5 + 3 = 8)\\) and then multiplied \\((9 × 8 = 72)\\); multiplication comes before addition, so \\(9 × 5 = 45\\) and \\(45 + 3 = 48\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-SOLVEEND:w1-B",
        "description": "Chose \\(45\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Multiplied \\(9 × 5 = 45\\) and stopped without adding the \\(3\\); the sum is not finished until \\(45 + 3 = 48\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-OPSWAP:w1-D",
        "description": "Chose \\(17\\)",
        "rootCause": "Wrong Operation Substituted — Added all three numbers \\((9 + 5 + 3 = 17)\\) instead of multiplying \\(9\\) by \\(5\\); the multiplication gives \\(9 × 5 = 45\\) and then \\(45 + 3 = 48\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Work out \\(6 × (25 + 4)\\).",
    "options": [
      {
        "text": "\\(154\\)",
        "correct": false,
        "feedback": "Chose \\(154\\). Multiplied only the first number inside the bracket \\((6 × 25 = 150)\\) and added the \\(4\\) unchanged \\((150 + 4 = 154)\\); the \\(4\\) needs multiplying by \\(6\\) too: \\(6 × 4 = 24\\), and \\(150 + 24 = 174\\).",
        "misconceptionId": "G7-PARTIAL:w2-A"
      },
      {
        "text": "\\(174\\)",
        "correct": true,
        "feedback": "Correct. Add inside the bracket first: \\(25 + 4 = 29\\), and \\(6 × 29 = 174\\); or \\(6 × 25 = 150\\) and \\(6 × 4 = 24\\), and \\(150 + 24 = 174\\)."
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Added all three numbers \\((6 + 25 + 4 = 35)\\) instead of multiplying the bracket by \\(6\\); the bracket totals \\(25 + 4 = 29\\), and \\(6 × 29 = 174\\).",
        "misconceptionId": "G7-OPSWAP:w2-C"
      },
      {
        "text": "\\(600\\)",
        "correct": false,
        "feedback": "Chose \\(600\\). Multiplied all three numbers together \\((6 × 25 × 4 = 600)\\) as if the bracket were a product; the bracket is a sum, \\(25 + 4 = 29\\), and \\(6 × 29 = 174\\).",
        "misconceptionId": "G7-SOLVEORDER:w2-D"
      }
    ],
    "retryHint": "Find the total inside the bracket first, then multiply that total by \\(6\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:w2-A",
        "description": "Chose \\(154\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first number inside the bracket \\((6 × 25 = 150)\\) and added the \\(4\\) unchanged \\((150 + 4 = 154)\\); the \\(4\\) needs multiplying by \\(6\\) too: \\(6 × 4 = 24\\), and \\(150 + 24 = 174\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-OPSWAP:w2-C",
        "description": "Chose \\(35\\)",
        "rootCause": "Wrong Operation Substituted — Added all three numbers \\((6 + 25 + 4 = 35)\\) instead of multiplying the bracket by \\(6\\); the bracket totals \\(25 + 4 = 29\\), and \\(6 × 29 = 174\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SOLVEORDER:w2-D",
        "description": "Chose \\(600\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Multiplied all three numbers together \\((6 × 25 × 4 = 600)\\) as if the bracket were a product; the bracket is a sum, \\(25 + 4 = 29\\), and \\(6 × 29 = 174\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Sana has \\(d\\) marbles and buys \\(13\\) more. How many now?",
    "options": [
      {
        "text": "\\(d + 13\\)",
        "correct": true,
        "feedback": "Correct. Buying more adds to what she has: \\(d\\) marbles and \\(13\\) more is \\(d + 13\\). With \\(d = 10\\) that is \\(10 + 13 = 23\\)."
      },
      {
        "text": "\\(13d\\)",
        "correct": false,
        "feedback": "Chose \\(13d\\). Multiplied \\(d\\) by \\(13\\), as if she bought \\(13\\) packs of \\(d\\) marbles, but buying \\(13\\) more adds \\(13\\) once. With \\(d = 10\\) she has \\(10 + 13 = 23\\) marbles, not \\(13 × 10 = 130\\).",
        "misconceptionId": "G7-WORDEXPR:w3-B"
      },
      {
        "text": "\\(d − 13\\)",
        "correct": false,
        "feedback": "Chose \\(d − 13\\). Subtracted \\(13\\) from \\(d\\), as if she lost marbles, but buying more makes her total grow. With \\(d = 10\\) she has \\(10 + 13 = 23\\), not \\(10 − 13 = −3\\).",
        "misconceptionId": "G7-WORDEXPR:w3-C"
      },
      {
        "text": "\\(13 − d\\)",
        "correct": false,
        "feedback": "Chose \\(13 − d\\). Took \\(d\\) away from \\(13\\), which swaps the order and the operation together. With \\(d = 10\\) that gives \\(13 − 10 = 3\\), fewer than the \\(10\\) she began with.",
        "misconceptionId": "G7-SWAP:w3-D"
      }
    ],
    "retryHint": "Ask whether buying more marbles makes her total bigger or smaller, then join \\(d\\) and \\(13\\) with the matching sign.",
    "backward": "Writing an expression from words, integer coefficients, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORDEXPR:w3-B",
        "description": "Chose \\(13d\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Multiplied \\(d\\) by \\(13\\), as if she bought \\(13\\) packs of \\(d\\) marbles, but buying \\(13\\) more adds \\(13\\) once.",
        "remediation": "With \\(d = 10\\) she has \\(10 + 13 = 23\\) marbles, not \\(13 × 10 = 130\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:w3-C",
        "description": "Chose \\(d − 13\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Subtracted \\(13\\) from \\(d\\), as if she lost marbles, but buying more makes her total grow.",
        "remediation": "With \\(d = 10\\) she has \\(10 + 13 = 23\\), not \\(10 − 13 = −3\\)."
      },
      {
        "misconceptionId": "G7-SWAP:w3-D",
        "description": "Chose \\(13 − d\\)",
        "rootCause": "Values Swapped (Order Confused) — Took \\(d\\) away from \\(13\\), which swaps the order and the operation together.",
        "remediation": "With \\(d = 10\\) that gives \\(13 − 10 = 3\\), fewer than the \\(10\\) she began with."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "A number plus \\(40\\) is \\(90\\). Which step finds the number?",
    "options": [
      {
        "text": "Add \\(40\\) to \\(90\\)",
        "correct": false,
        "feedback": "Chose Add \\(40\\) to \\(90\\). Added \\(40\\) to \\(90\\) to get \\(130\\), but that moves further from the number; undoing \"plus \\(40\\)\" means \\(90 − 40 = 50\\).",
        "misconceptionId": "G7-REARRANGE:w4-A"
      },
      {
        "text": "Divide \\(90\\) by \\(40\\)",
        "correct": false,
        "feedback": "Chose Divide \\(90\\) by \\(40\\). Divided \\(90\\) by \\(40\\), which does not come out whole, but the problem only adds \\(40\\); undoing it means \\(90 − 40 = 50\\).",
        "misconceptionId": "G7-REARRANGE:w4-B"
      },
      {
        "text": "Multiply \\(90\\) by \\(40\\)",
        "correct": false,
        "feedback": "Chose Multiply \\(90\\) by \\(40\\). Multiplied \\(90\\) by \\(40\\) to get \\(3600\\), but the problem only adds \\(40\\); undoing it means \\(90 − 40 = 50\\).",
        "misconceptionId": "G7-REARRANGE:w4-C"
      },
      {
        "text": "Subtract \\(40\\) from \\(90\\)",
        "correct": true,
        "feedback": "Correct. The number plus \\(40\\) is \\(90\\), so undo the adding by subtracting: \\(90 − 40 = 50\\)."
      }
    ],
    "retryHint": "Ask which operation takes you back from the total to the starting number.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:w4-A",
        "description": "Chose Add \\(40\\) to \\(90\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(40\\) to \\(90\\) to get \\(130\\), but that moves further from the number; undoing \"plus \\(40\\)\" means \\(90 − 40 = 50\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-REARRANGE:w4-B",
        "description": "Chose Divide \\(90\\) by \\(40\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided \\(90\\) by \\(40\\), which does not come out whole, but the problem only adds \\(40\\); undoing it means \\(90 − 40 = 50\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-REARRANGE:w4-C",
        "description": "Chose Multiply \\(90\\) by \\(40\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Multiplied \\(90\\) by \\(40\\) to get \\(3600\\), but the problem only adds \\(40\\); undoing it means \\(90 − 40 = 50\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Simplify \\(17k + 6k\\).",
    "options": [
      {
        "text": "\\(11k\\)",
        "correct": false,
        "feedback": "Chose \\(11k\\). Subtracted the coefficients \\((17 − 6 = 11)\\) when the two terms are added. Adding gives \\(17 + 6 = 23\\), so \\(17k + 6k = 23k\\).",
        "misconceptionId": "G7-DEGREE:w5-A"
      },
      {
        "text": "\\(23k\\)",
        "correct": true,
        "feedback": "Correct. \\(17 + 6 = 23\\), so \\(17k + 6k = 23k\\)."
      },
      {
        "text": "\\(23k^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(23k^{2}\\). Added the coefficients \\((17 + 6 = 23)\\) and then squared the letter, as if adding made a product. Adding leaves the letter alone: \\(17k + 6k = 23k\\).",
        "misconceptionId": "G7-DEGREE:w5-C"
      },
      {
        "text": "\\(102k\\)",
        "correct": false,
        "feedback": "Chose \\(102k\\). Multiplied the coefficients \\((17 × 6 = 102)\\) instead of adding them. Like terms are added: \\(17 + 6 = 23\\), so \\(23k\\).",
        "misconceptionId": "G7-OPSWAP:w5-D"
      }
    ],
    "retryHint": "Think of \\(17k\\) as \\(17\\) lots and \\(6k\\) as \\(6\\) lots of the same thing, then count all the lots together.",
    "backward": "Collecting like terms, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DEGREE:w5-A",
        "description": "Chose \\(11k\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Subtracted the coefficients \\((17 − 6 = 11)\\) when the two terms are added.",
        "remediation": "Adding gives \\(17 + 6 = 23\\), so \\(17k + 6k = 23k\\)."
      },
      {
        "misconceptionId": "G7-DEGREE:w5-C",
        "description": "Chose \\(23k^{2}\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Added the coefficients \\((17 + 6 = 23)\\) and then squared the letter, as if adding made a product.",
        "remediation": "Adding leaves the letter alone: \\(17k + 6k = 23k\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w5-D",
        "description": "Chose \\(102k\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the coefficients \\((17 × 6 = 102)\\) instead of adding them.",
        "remediation": "Like terms are added: \\(17 + 6 = 23\\), so \\(23k\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(k − 6 = 5\\).",
    "options": [
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\). Subtracted \\(6\\) from \\(5\\), \\(5 − 6 = −1\\), repeating the subtraction instead of undoing it; adding \\(6\\) undoes taking \\(6\\) away, so \\(k = 5 + 6 = 11\\).",
        "misconceptionId": "G7-REARRANGE:w6-A"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Multiplied \\(5\\) by \\(6\\), \\(5 × 6 = 30\\), as if \\(k − 6\\) were a product; taking \\(6\\) away is undone by adding \\(6\\), so \\(5 + 6 = 11\\).",
        "misconceptionId": "G7-REARRANGE:w6-B"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. Taking \\(6\\) away from the unknown left \\(5\\), so add \\(6\\) to both sides: \\(k = 5 + 6 = 11\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Copied the \\(5\\) from the right side as the answer, leaving the \\(6\\) unused; \\(5 − 6 = −1\\) is not \\(5\\), while \\(11 − 6 = 5\\).",
        "misconceptionId": "G7-SOLVEORDER:w6-D"
      }
    ],
    "retryHint": "Put your value back in place of \\(k\\) and check that \\(6\\) less than it gives \\(5\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:w6-A",
        "description": "Chose \\(−1\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(6\\) from \\(5\\), \\(5 − 6 = −1\\), repeating the subtraction instead of undoing it; adding \\(6\\) undoes taking \\(6\\) away, so \\(k = 5 + 6 = 11\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-REARRANGE:w6-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Multiplied \\(5\\) by \\(6\\), \\(5 × 6 = 30\\), as if \\(k − 6\\) were a product; taking \\(6\\) away is undone by adding \\(6\\), so \\(5 + 6 = 11\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-SOLVEORDER:w6-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Copied the \\(5\\) from the right side as the answer, leaving the \\(6\\) unused; \\(5 − 6 = −1\\) is not \\(5\\), while \\(11 − 6 = 5\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Work out \\(8^{2} − 12\\).",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Doubled \\(8\\) instead of squaring it \\((8 × 2 = 16)\\) and then subtracted \\(12\\) \\((16 − 12 = 4)\\); \\(8^{2}\\) means \\(8 × 8 = 64\\), and \\(64 − 12 = 52\\).",
        "misconceptionId": "G7-OPSWAP:w7-A"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Squared \\(8\\) to get \\(64\\) \\((8 × 8 = 64)\\) and stopped without subtracting \\(12\\); \\(64 − 12 = 52\\).",
        "misconceptionId": "G7-SOLVEEND:w7-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Subtracted first \\((8 − 12 = −4)\\) and then squared the result \\(((−4)^{2} = 16)\\); the square belongs to \\(8\\) alone, so \\(8 × 8 = 64\\) and \\(64 − 12 = 52\\).",
        "misconceptionId": "G7-SQUAREBR:w7-C"
      },
      {
        "text": "\\(52\\)",
        "correct": true,
        "feedback": "Correct. Square first: \\(8 × 8 = 64\\); then subtract: \\(64 − 12 = 52\\)."
      }
    ],
    "retryHint": "Work out \\(8^{2}\\) on its own before taking anything away.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w7-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Doubled \\(8\\) instead of squaring it \\((8 × 2 = 16)\\) and then subtracted \\(12\\) \\((16 − 12 = 4)\\); \\(8^{2}\\) means \\(8 × 8 = 64\\), and \\(64 − 12 = 52\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SOLVEEND:w7-B",
        "description": "Chose \\(64\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Squared \\(8\\) to get \\(64\\) \\((8 × 8 = 64)\\) and stopped without subtracting \\(12\\); \\(64 − 12 = 52\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-SQUAREBR:w7-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Subtracted first \\((8 − 12 = −4)\\) and then squared the result \\(((−4)^{2} = 16)\\); the square belongs to \\(8\\) alone, so \\(8 × 8 = 64\\) and \\(64 − 12 = 52\\).",
        "remediation": "In 3x² only x is squared; in (3x)² the whole 3x is squared, so (3x)² = 9x². Work the power before the multiplying outside it."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Which list gives every factor of \\(18\\)?",
    "options": [
      {
        "text": "\\(1\\); \\(2\\); \\(3\\); \\(6\\); \\(9\\); \\(18\\)",
        "correct": true,
        "feedback": "Correct. Test the pairs that multiply to \\(18\\): \\(1 × 18 = 18\\), \\(2 × 9 = 18\\) and \\(3 × 6 = 18\\), so the factors are \\(1\\); \\(2\\); \\(3\\); \\(6\\); \\(9\\); \\(18\\)."
      },
      {
        "text": "\\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(6\\); \\(9\\); \\(18\\)",
        "correct": false,
        "feedback": "Chose \\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(6\\); \\(9\\); \\(18\\). Listed \\(4\\) without testing it, but \\(18 ÷ 4 = 4.5\\), which is not whole, so \\(4\\) is not a factor of \\(18\\).",
        "misconceptionId": "G7-INCOMPLETE:w8-B"
      },
      {
        "text": "\\(18\\); \\(36\\); \\(54\\); \\(72\\)",
        "correct": false,
        "feedback": "Chose \\(18\\); \\(36\\); \\(54\\); \\(72\\). Counted up in steps of \\(18\\) (\\(18 + 18 = 36\\), \\(36 + 18 = 54\\) and \\(54 + 18 = 72\\)), which lists multiples; factors divide \\(18\\), as \\(18 ÷ 6 = 3\\).",
        "misconceptionId": "G7-OTHER:w8-C"
      },
      {
        "text": "\\(1\\); \\(2\\); \\(3\\); \\(6\\); \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(1\\); \\(2\\); \\(3\\); \\(6\\); \\(9\\). Listed the factors below \\(18\\) and left out \\(18\\) itself, but \\(18 × 1 = 18\\), so \\(18\\) is a factor of \\(18\\).",
        "misconceptionId": "G7-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Find every pair of whole numbers that multiply to give \\(18\\), then list each number once.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w8-B",
        "description": "Chose \\(1\\); \\(2\\); \\(3\\); \\(4\\); \\(6\\); \\(9\\); \\(18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Listed \\(4\\) without testing it, but \\(18 ÷ 4 = 4.5\\), which is not whole, so \\(4\\) is not a factor of \\(18\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OTHER:w8-C",
        "description": "Chose \\(18\\); \\(36\\); \\(54\\); \\(72\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Counted up in steps of \\(18\\) (\\(18 + 18 = 36\\), \\(36 + 18 = 54\\) and \\(54 + 18 = 72\\)), which lists multiples; factors divide \\(18\\), as \\(18 ÷ 6 = 3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w8-D",
        "description": "Chose \\(1\\); \\(2\\); \\(3\\); \\(6\\); \\(9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Listed the factors below \\(18\\) and left out \\(18\\) itself, but \\(18 × 1 = 18\\), so \\(18\\) is a factor of \\(18\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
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
    "question": "What is the coefficient of \\(x\\) in \\(24x − 5\\)?",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Subtracted the constant from the number beside \\(x\\) \\((24 − 5 = 19)\\), as if the \\(−5\\) belonged to \\(x\\); the \\(−5\\) is a separate term, so the coefficient of \\(x\\) stays \\(24\\).",
        "misconceptionId": "G7-DEGREE:d1-A"
      },
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. In \\(24x\\) the number multiplying \\(x\\) is \\(24\\), and the \\(−5\\) is a separate term."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Counted the terms, \\(24x\\) and \\(−5\\), instead of reading the number beside \\(x\\); the coefficient of \\(x\\) is \\(24\\).",
        "misconceptionId": "G7-DEGREE:d1-C"
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). Read the constant term as the coefficient of \\(x\\); the coefficient is the number multiplying \\(x\\), which is \\(24\\).",
        "misconceptionId": "G7-DEGREE:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers the coefficient of a term; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DEGREE:d1-A",
        "description": "Chose \\(19\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Subtracted the constant from the number beside \\(x\\) \\((24 − 5 = 19)\\), as if the \\(−5\\) belonged to \\(x\\); the \\(−5\\) is a separate term, so the coefficient of \\(x\\) stays \\(24\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G7-DEGREE:d1-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Counted the terms, \\(24x\\) and \\(−5\\), instead of reading the number beside \\(x\\); the coefficient of \\(x\\) is \\(24\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G7-DEGREE:d1-D",
        "description": "Chose \\(−5\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Read the constant term as the coefficient of \\(x\\); the coefficient is the number multiplying \\(x\\), which is \\(24\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Expand \\(4(5p + 3)\\).",
    "options": [
      {
        "text": "\\(32p\\)",
        "correct": false,
        "feedback": "Chose \\(32p\\). Expanded to \\(20p + 12\\) and then added the two terms \\((20 + 12 = 32)\\) as if they were like terms; \\(20p\\) and \\(12\\) are unlike, so the answer stays \\(20p + 12\\).",
        "misconceptionId": "G7-LIKETERMS:d2-A"
      },
      {
        "text": "\\(20p + 3\\)",
        "correct": false,
        "feedback": "Chose \\(20p + 3\\). Multiplied only the first term \\((4 × 5p = 20p)\\) and left the \\(3\\) alone; the \\(3\\) needs multiplying by \\(4\\) too: \\(4 × 3 = 12\\), so \\(20p + 12\\).",
        "misconceptionId": "G7-PARTIAL:d2-B"
      },
      {
        "text": "\\(9p + 7\\)",
        "correct": false,
        "feedback": "Chose \\(9p + 7\\). Added \\(4\\) to the \\(5\\) and to the \\(3\\) (\\(5 + 4 = 9\\) and \\(3 + 4 = 7\\)) instead of multiplying; multiplying gives \\(4 × 5p = 20p\\) and \\(4 × 3 = 12\\), so \\(20p + 12\\).",
        "misconceptionId": "G7-OPSWAP:d2-C"
      },
      {
        "text": "\\(20p + 12\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term inside by \\(4\\): \\(4 × 5p = 20p\\) and \\(4 × 3 = 12\\), so \\(20p + 12\\)."
      }
    ],
    "backward": "No Stage 7 source covers expanding a bracket with a number outside; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:d2-A",
        "description": "Chose \\(32p\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Expanded to \\(20p + 12\\) and then added the two terms \\((20 + 12 = 32)\\) as if they were like terms; \\(20p\\) and \\(12\\) are unlike, so the answer stays \\(20p + 12\\).",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-PARTIAL:d2-B",
        "description": "Chose \\(20p + 3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term \\((4 × 5p = 20p)\\) and left the \\(3\\) alone; the \\(3\\) needs multiplying by \\(4\\) too: \\(4 × 3 = 12\\), so \\(20p + 12\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-OPSWAP:d2-C",
        "description": "Chose \\(9p + 7\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) to the \\(5\\) and to the \\(3\\) (\\(5 + 4 = 9\\) and \\(3 + 4 = 7\\)) instead of multiplying; multiplying gives \\(4 × 5p = 20p\\) and \\(4 × 3 = 12\\), so \\(20p + 12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "A pen costs ₹ \\(p\\). A pencil costs ₹ \\(9\\) less. Pencil price?",
    "options": [
      {
        "text": "\\(9p\\)",
        "correct": false,
        "feedback": "Chose \\(9p\\). Multiplied \\(p\\) by \\(9\\), reading '\\(9\\) less' as nine pens' worth. With \\(p = 20\\) that is \\(9 × 20 = 180\\), but the pencil costs \\(20 − 9 = 11\\).",
        "misconceptionId": "G7-OTHER:d3-A"
      },
      {
        "text": "\\(p + 9\\)",
        "correct": false,
        "feedback": "Chose \\(p + 9\\). Added \\(9\\) to \\(p\\), which makes the pencil dearer than the pen, but 'less' means \\(9\\) comes off. With \\(p = 20\\) that gives \\(20 + 9 = 29\\), while the pencil costs \\(20 − 9 = 11\\).",
        "misconceptionId": "G7-WORDEXPR:d3-B"
      },
      {
        "text": "\\(p − 9\\)",
        "correct": true,
        "feedback": "Correct. 'Less' means subtract: ₹ \\(p\\) take away ₹ \\(9\\) is \\(p − 9\\). With \\(p = 20\\) that is \\(20 − 9 = 11\\)."
      },
      {
        "text": "\\(9 − p\\)",
        "correct": false,
        "feedback": "Chose \\(9 − p\\). Wrote \\(9\\) first and took \\(p\\) from it, reversing the order of the subtraction. With \\(p = 20\\) that gives \\(9 − 20 = −11\\), but the pencil costs \\(20 − 9 = 11\\).",
        "misconceptionId": "G7-WORDEXPR:d3-D"
      }
    ],
    "backward": "Writing an expression from words, integer coefficients, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d3-A",
        "description": "Chose \\(9p\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied \\(p\\) by \\(9\\), reading '\\(9\\) less' as nine pens' worth.",
        "remediation": "With \\(p = 20\\) that is \\(9 × 20 = 180\\), but the pencil costs \\(20 − 9 = 11\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:d3-B",
        "description": "Chose \\(p + 9\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Added \\(9\\) to \\(p\\), which makes the pencil dearer than the pen, but 'less' means \\(9\\) comes off.",
        "remediation": "With \\(p = 20\\) that gives \\(20 + 9 = 29\\), while the pencil costs \\(20 − 9 = 11\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:d3-D",
        "description": "Chose \\(9 − p\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Wrote \\(9\\) first and took \\(p\\) from it, reversing the order of the subtraction.",
        "remediation": "With \\(p = 20\\) that gives \\(9 − 20 = −11\\), but the pencil costs \\(20 − 9 = 11\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(p = 2l + 2w\\). Find the perimeter when \\(l = 105\\) cm and \\(w = 65\\) cm.",
    "options": [
      {
        "text": "\\(340\\) cm",
        "correct": true,
        "feedback": "Correct. Twice the length is \\(2 × 105 = 210\\) and twice the width is \\(2 × 65 = 130\\), so \\(p = 210 + 130 = 340\\)."
      },
      {
        "text": "\\(170\\) cm",
        "correct": false,
        "feedback": "Chose \\(170\\) cm. Added the length and width once each \\((105 + 65 = 170)\\) without doubling; both appear twice, so \\(210 + 130 = 340\\).",
        "misconceptionId": "G7-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(275\\) cm",
        "correct": false,
        "feedback": "Chose \\(275\\) cm. Doubled only the length \\((2 × 105 = 210)\\) and added the width once \\((210 + 65 = 275)\\); the width needs doubling too.",
        "misconceptionId": "G7-INCOMPLETE:d4-C"
      },
      {
        "text": "\\(235\\) cm",
        "correct": false,
        "feedback": "Chose \\(235\\) cm. Added the length once and doubled only the width \\((105 + 130 = 235)\\); the length needs doubling too: \\(2 × 105 = 210\\).",
        "misconceptionId": "G7-INCOMPLETE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers substituting into a formula with mixed operations; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d4-B",
        "description": "Chose \\(170\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the length and width once each \\((105 + 65 = 170)\\) without doubling; both appear twice, so \\(210 + 130 = 340\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d4-C",
        "description": "Chose \\(275\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled only the length \\((2 × 105 = 210)\\) and added the width once \\((210 + 65 = 275)\\); the width needs doubling too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d4-D",
        "description": "Chose \\(235\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the length once and doubled only the width \\((105 + 130 = 235)\\); the length needs doubling too: \\(2 × 105 = 210\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Simplify \\(9n + 4 − 5n\\).",
    "options": [
      {
        "text": "\\(8n\\)",
        "correct": false,
        "feedback": "Chose \\(8n\\). Added \\(9n\\) and \\(4\\) to make \\(13n\\) \\((9 + 4 = 13)\\), as if the number belonged to the letter term, then took away \\(5n\\) \\((13 − 5 = 8)\\). A plain number does not merge with a letter term: \\(9n − 5n = 4n\\), so \\(4n + 4\\).",
        "misconceptionId": "G7-LIKETERMS:d5-A"
      },
      {
        "text": "\\(14n + 4\\)",
        "correct": false,
        "feedback": "Chose \\(14n + 4\\). Added \\(5n\\) instead of taking it away \\((9 + 5 = 14)\\), ignoring the minus sign in front of \\(5n\\). The sign stays: \\(9 − 5 = 4\\), so \\(4n + 4\\).",
        "misconceptionId": "G7-OPSWAP:d5-B"
      },
      {
        "text": "\\(−4n + 4\\)",
        "correct": false,
        "feedback": "Chose \\(−4n + 4\\). Subtracted \\(9\\) from \\(5\\) \\((5 − 9 = −4)\\) instead of \\(5\\) from \\(9\\), reversing the subtraction. The terms are \\(9n − 5n\\), so \\(9 − 5 = 4\\) and the answer is \\(4n + 4\\).",
        "misconceptionId": "G7-WRONGOP:d5-C"
      },
      {
        "text": "\\(4n + 4\\)",
        "correct": true,
        "feedback": "Correct. The like terms are \\(9n\\) and \\(−5n\\): \\(9 − 5 = 4\\), so \\(9n − 5n = 4n\\). The \\(4\\) is a different kind of term and stays, giving \\(4n + 4\\)."
      }
    ],
    "backward": "Collecting like terms, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:d5-A",
        "description": "Chose \\(8n\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Added \\(9n\\) and \\(4\\) to make \\(13n\\) \\((9 + 4 = 13)\\), as if the number belonged to the letter term, then took away \\(5n\\) \\((13 − 5 = 8)\\).",
        "remediation": "A plain number does not merge with a letter term: \\(9n − 5n = 4n\\), so \\(4n + 4\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d5-B",
        "description": "Chose \\(14n + 4\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(5n\\) instead of taking it away \\((9 + 5 = 14)\\), ignoring the minus sign in front of \\(5n\\).",
        "remediation": "The sign stays: \\(9 − 5 = 4\\), so \\(4n + 4\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d5-C",
        "description": "Chose \\(−4n + 4\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(9\\) from \\(5\\) \\((5 − 9 = −4)\\) instead of \\(5\\) from \\(9\\), reversing the subtraction.",
        "remediation": "The terms are \\(9n − 5n\\), so \\(9 − 5 = 4\\) and the answer is \\(4n + 4\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(x + 13 = 28\\).",
    "options": [
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). Added \\(13\\) to \\(28\\), \\(28 + 13 = 41\\), doing the same operation as the equation instead of its opposite; subtract \\(13\\), \\(28 − 13 = 15\\).",
        "misconceptionId": "G7-WRONGOP:d6-A"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(13\\) from both sides: \\(x = 28 − 13 = 15\\)."
      },
      {
        "text": "\\(−15\\)",
        "correct": false,
        "feedback": "Chose \\(−15\\). Subtracted the other way round, \\(13 − 28 = −15\\), taking the larger number from the smaller; the \\(13\\) comes off \\(28\\), so \\(28 − 13 = 15\\).",
        "misconceptionId": "G7-PERIMEXPR:d6-C"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Read off the number being added, \\(13\\), as the answer without undoing it; the added \\(13\\) comes off \\(28\\), \\(28 − 13 = 15\\).",
        "misconceptionId": "G7-REARRANGE:d6-D"
      }
    ],
    "backward": "Solving an equation with whole-number coefficients and the unknown on one side, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d6-A",
        "description": "Chose \\(41\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(13\\) to \\(28\\), \\(28 + 13 = 41\\), doing the same operation as the equation instead of its opposite; subtract \\(13\\), \\(28 − 13 = 15\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-PERIMEXPR:d6-C",
        "description": "Chose \\(−15\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Subtracted the other way round, \\(13 − 28 = −15\\), taking the larger number from the smaller; the \\(13\\) comes off \\(28\\), so \\(28 − 13 = 15\\).",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G7-REARRANGE:d6-D",
        "description": "Chose \\(13\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Read off the number being added, \\(13\\), as the answer without undoing it; the added \\(13\\) comes off \\(28\\), \\(28 − 13 = 15\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Find the value of \\(7n + 4\\) when \\(n = 5\\).",
    "options": [
      {
        "text": "\\(39\\)",
        "correct": true,
        "feedback": "Correct. \\(7n\\) means \\(7 × n\\), so \\(7 × 5 = 35\\); then \\(35 + 4 = 39\\)."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Added \\(7 + 5 + 4 = 16\\), reading \\(7n\\) as \\(7 + n\\); \\(7n\\) means \\(7 × n\\), so \\(7 × 5 = 35\\) and \\(35 + 4 = 39\\).",
        "misconceptionId": "G7-NOTATION:d7-B"
      },
      {
        "text": "\\(79\\)",
        "correct": false,
        "feedback": "Chose \\(79\\). Wrote \\(7\\) and \\(5\\) side by side as \\(75\\) and then added \\(4\\) \\((75 + 4 = 79)\\); \\(7n\\) means \\(7 × n\\), so \\(7 × 5 = 35\\) and \\(35 + 4 = 39\\).",
        "misconceptionId": "G7-NOTATION:d7-C"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Multiplied \\(7 × 5 = 35\\) and left out the \\(4\\); the value is \\(35 + 4 = 39\\).",
        "misconceptionId": "G7-INCOMPLETE:d7-D"
      }
    ],
    "backward": "Substituting into an expression with the order of operations, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NOTATION:d7-B",
        "description": "Chose \\(16\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Added \\(7 + 5 + 4 = 16\\), reading \\(7n\\) as \\(7 + n\\); \\(7n\\) means \\(7 × n\\), so \\(7 × 5 = 35\\) and \\(35 + 4 = 39\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G7-NOTATION:d7-C",
        "description": "Chose \\(79\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Wrote \\(7\\) and \\(5\\) side by side as \\(75\\) and then added \\(4\\) \\((75 + 4 = 79)\\); \\(7n\\) means \\(7 × n\\), so \\(7 × 5 = 35\\) and \\(35 + 4 = 39\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d7-D",
        "description": "Chose \\(35\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(7 × 5 = 35\\) and left out the \\(4\\); the value is \\(35 + 4 = 39\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Highest common factor of \\(26x\\) and \\(39x\\)?",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Took the highest common factor of the numbers only (\\(26 = 13 × 2\\) and \\(39 = 13 × 3\\)) and left out the letter part; the letter part divides both terms too, since \\(26x ÷ 13x = 2\\) and \\(39x ÷ 13x = 3\\), so the highest is \\(13x\\).",
        "misconceptionId": "G7-FACTORISE:d8-A"
      },
      {
        "text": "\\(26x\\)",
        "correct": false,
        "feedback": "Chose \\(26x\\). Took the smaller term as the highest common factor without testing it, but \\(39 ÷ 26 = 1.5\\) is not whole, so \\(26x\\) does not divide \\(39x\\); \\(13x\\) does.",
        "misconceptionId": "G7-FACTORISE:d8-B"
      },
      {
        "text": "\\(13x\\)",
        "correct": true,
        "feedback": "Correct. \\(26 = 13 × 2\\) and \\(39 = 13 × 3\\), so \\(13\\) is the highest number dividing both numbers, and \\(26x = 13x × 2\\) and \\(39x = 13x × 3\\), so \\(13x\\) divides both terms."
      },
      {
        "text": "\\(78x\\)",
        "correct": false,
        "feedback": "Chose \\(78x\\). Found the lowest common multiple \\((2 × 3 × 13 = 78)\\) instead of the highest common factor; a factor must divide both terms, as \\(13x\\) does.",
        "misconceptionId": "G7-FACTORISE:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers the highest common factor of two terms; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORISE:d8-A",
        "description": "Chose \\(13\\)",
        "rootCause": "Factorisation Not Finished — Took the highest common factor of the numbers only (\\(26 = 13 × 2\\) and \\(39 = 13 × 3\\)) and left out the letter part; the letter part divides both terms too, since \\(26x ÷ 13x = 2\\) and \\(39x ÷ 13x = 3\\), so the highest is \\(13x\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G7-FACTORISE:d8-B",
        "description": "Chose \\(26x\\)",
        "rootCause": "Factorisation Not Finished — Took the smaller term as the highest common factor without testing it, but \\(39 ÷ 26 = 1.5\\) is not whole, so \\(26x\\) does not divide \\(39x\\); \\(13x\\) does.",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G7-FACTORISE:d8-D",
        "description": "Chose \\(78x\\)",
        "rootCause": "Factorisation Not Finished — Found the lowest common multiple \\((2 × 3 × 13 = 78)\\) instead of the highest common factor; a factor must divide both terms, as \\(13x\\) does.",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Which expression means double a number \\(v\\)?",
    "options": [
      {
        "text": "\\(v + 2\\)",
        "correct": false,
        "feedback": "Chose \\(v + 2\\). Added \\(2\\) to \\(v\\), reading 'double' as 'two more'. With \\(v = 5\\), \\(v + 2\\) is \\(5 + 2 = 7\\), but double \\(5\\) is \\(2 × 5 = 10\\).",
        "misconceptionId": "G7-NOTATION:d9-A"
      },
      {
        "text": "\\(v − 2\\)",
        "correct": false,
        "feedback": "Chose \\(v − 2\\). Subtracted \\(2\\) from \\(v\\), taking 'double' for a drop of two. With \\(v = 5\\) that is \\(5 − 2 = 3\\), smaller than \\(v\\), but double \\(5\\) is \\(2 × 5 = 10\\).",
        "misconceptionId": "G7-WORDEXPR:d9-B"
      },
      {
        "text": "\\(2v\\)",
        "correct": true,
        "feedback": "Correct. Double means two times: \\(2 × v\\) is written \\(2v\\). With \\(v = 5\\) that is \\(2 × 5 = 10\\)."
      },
      {
        "text": "\\(v^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(v^{2}\\). Squared \\(v\\), writing the \\(2\\) as a power, but double means \\(2\\) multiplied by \\(v\\). With \\(v = 5\\) that is \\(5 × 5 = 25\\), while double \\(5\\) is \\(2 × 5 = 10\\).",
        "misconceptionId": "G7-NOTATION:d9-D"
      }
    ],
    "backward": "Writing an expression from words, integer coefficients, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NOTATION:d9-A",
        "description": "Chose \\(v + 2\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Added \\(2\\) to \\(v\\), reading 'double' as 'two more'.",
        "remediation": "With \\(v = 5\\), \\(v + 2\\) is \\(5 + 2 = 7\\), but double \\(5\\) is \\(2 × 5 = 10\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:d9-B",
        "description": "Chose \\(v − 2\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Subtracted \\(2\\) from \\(v\\), taking 'double' for a drop of two.",
        "remediation": "With \\(v = 5\\) that is \\(5 − 2 = 3\\), smaller than \\(v\\), but double \\(5\\) is \\(2 × 5 = 10\\)."
      },
      {
        "misconceptionId": "G7-NOTATION:d9-D",
        "description": "Chose \\(v^{2}\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Squared \\(v\\), writing the \\(2\\) as a power, but double means \\(2\\) multiplied by \\(v\\).",
        "remediation": "With \\(v = 5\\) that is \\(5 × 5 = 25\\), while double \\(5\\) is \\(2 × 5 = 10\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(n\\) kg cost \\(q\\): ₹ \\(15\\) per kg plus ₹ \\(40\\) delivery. Which formula?",
    "options": [
      {
        "text": "\\(q = 40n + 15\\)",
        "correct": false,
        "feedback": "Chose \\(q = 40n + 15\\). Swapped the two amounts, so each kg costs ₹ \\(40\\) and the delivery is ₹ \\(15\\); the rate per kg is ₹ \\(15\\) and the delivery is ₹ \\(40\\).",
        "misconceptionId": "G7-SWAP:d10-A"
      },
      {
        "text": "\\(q = 15(n + 40)\\)",
        "correct": false,
        "feedback": "Chose \\(q = 15(n + 40)\\). Put the delivery inside a bracket with the kg, so \\(15\\) multiplies the \\(40\\) as well \\((15 × 40 = 600)\\), but the delivery is paid once.",
        "misconceptionId": "G7-WRONGOP:d10-B"
      },
      {
        "text": "\\(q = 55n\\)",
        "correct": false,
        "feedback": "Chose \\(q = 55n\\). Added the two amounts first \\((15 + 40 = 55)\\) and charged that for every kg, but the ₹ \\(40\\) delivery is paid once, not per kg.",
        "misconceptionId": "G7-OTHER:d10-C"
      },
      {
        "text": "\\(q = 15n + 40\\)",
        "correct": true,
        "feedback": "Correct. Each kg costs ₹ \\(15\\), so the kg part is \\(15n\\), and the ₹ \\(40\\) delivery is paid once: \\(q = 15n + 40\\)."
      }
    ],
    "backward": "No Stage 7 source covers writing a formula from a rule in words; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:d10-A",
        "description": "Chose \\(q = 40n + 15\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two amounts, so each kg costs ₹ \\(40\\) and the delivery is ₹ \\(15\\); the rate per kg is ₹ \\(15\\) and the delivery is ₹ \\(40\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-WRONGOP:d10-B",
        "description": "Chose \\(q = 15(n + 40)\\)",
        "rootCause": "Wrong Operation Substituted — Put the delivery inside a bracket with the kg, so \\(15\\) multiplies the \\(40\\) as well \\((15 × 40 = 600)\\), but the delivery is paid once.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OTHER:d10-C",
        "description": "Chose \\(q = 55n\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the two amounts first \\((15 + 40 = 55)\\) and charged that for every kg, but the ₹ \\(40\\) delivery is paid once, not per kg.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Simplify \\((6v + 3) + (2v + 5)\\).",
    "options": [
      {
        "text": "\\(16v\\)",
        "correct": false,
        "feedback": "Chose \\(16v\\). Added every coefficient and number as if all four were one kind of term \\((6 + 3 + 2 + 5 = 16)\\) and attached the letter. Letter terms and plain numbers do not combine: \\(6v + 2v = 8v\\) and \\(3 + 5 = 8\\), so \\(8v + 8\\).",
        "misconceptionId": "G7-LIKETERMS:d11-A"
      },
      {
        "text": "\\(8v + 8\\)",
        "correct": true,
        "feedback": "Correct. The \\(v\\) terms: \\(6v + 2v = 8v\\). The numbers: \\(3 + 5 = 8\\). So \\((6v + 3) + (2v + 5) = 8v + 8\\)."
      },
      {
        "text": "\\(12v^{2} + 8\\)",
        "correct": false,
        "feedback": "Chose \\(12v^{2} + 8\\). Multiplied \\(6v\\) by \\(2v\\) (\\(6 × 2 = 12\\), and \\(v\\) times \\(v\\) is \\(v^{2}\\)) instead of adding, though the brackets are joined by a plus. Adding gives \\(6v + 2v = 8v\\), so \\(8v + 8\\).",
        "misconceptionId": "G7-OPSWAP:d11-C"
      },
      {
        "text": "\\(8v + 2\\)",
        "correct": false,
        "feedback": "Chose \\(8v + 2\\). Subtracted the numbers \\((5 − 3 = 2)\\) instead of adding them. Both numbers are positive, so \\(3 + 5 = 8\\) and the answer is \\(8v + 8\\).",
        "misconceptionId": "G7-OPSWAP:d11-D"
      }
    ],
    "backward": "Collecting like terms, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:d11-A",
        "description": "Chose \\(16v\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Added every coefficient and number as if all four were one kind of term \\((6 + 3 + 2 + 5 = 16)\\) and attached the letter.",
        "remediation": "Letter terms and plain numbers do not combine: \\(6v + 2v = 8v\\) and \\(3 + 5 = 8\\), so \\(8v + 8\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d11-C",
        "description": "Chose \\(12v^{2} + 8\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(6v\\) by \\(2v\\) (\\(6 × 2 = 12\\), and \\(v\\) times \\(v\\) is \\(v^{2}\\)) instead of adding, though the brackets are joined by a plus.",
        "remediation": "Adding gives \\(6v + 2v = 8v\\), so \\(8v + 8\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d11-D",
        "description": "Chose \\(8v + 2\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the numbers \\((5 − 3 = 2)\\) instead of adding them.",
        "remediation": "Both numbers are positive, so \\(3 + 5 = 8\\) and the answer is \\(8v + 8\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(2y = 20\\).",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(2y\\) is a product, so divide both sides by \\(2\\): \\(y = 20 ÷ 2 = 10\\)."
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Multiplied \\(20\\) by \\(2\\), \\(20 × 2 = 40\\), doing the same operation again instead of its opposite; divide, \\(20 ÷ 2 = 10\\).",
        "misconceptionId": "G7-WRONGOP:d12-B"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Subtracted \\(2\\) from \\(20\\), \\(20 − 2 = 18\\), treating \\(2y\\) as a sum; \\(2y\\) is a product, so \\(20 ÷ 2 = 10\\).",
        "misconceptionId": "G7-SOLVEORDER:d12-C"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Added \\(2\\) to \\(20\\), \\(20 + 2 = 22\\), as if the \\(2\\) had been taken away from the unknown; \\(2y\\) is a product, so undo it by dividing, \\(20 ÷ 2 = 10\\).",
        "misconceptionId": "G7-REARRANGE:d12-D"
      }
    ],
    "backward": "Solving an equation with whole-number coefficients and the unknown on one side, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d12-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(20\\) by \\(2\\), \\(20 × 2 = 40\\), doing the same operation again instead of its opposite; divide, \\(20 ÷ 2 = 10\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SOLVEORDER:d12-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Subtracted \\(2\\) from \\(20\\), \\(20 − 2 = 18\\), treating \\(2y\\) as a sum; \\(2y\\) is a product, so \\(20 ÷ 2 = 10\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G7-REARRANGE:d12-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(2\\) to \\(20\\), \\(20 + 2 = 22\\), as if the \\(2\\) had been taken away from the unknown; \\(2y\\) is a product, so undo it by dividing, \\(20 ÷ 2 = 10\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Which pair are like terms?",
    "options": [
      {
        "text": "\\(9q\\) and \\(9p\\)",
        "correct": false,
        "feedback": "Chose \\(9q\\) and \\(9p\\). Matched the number \\(9\\) on both terms and ignored the letters; like terms need the same letter, and \\(p\\) is not \\(q\\).",
        "misconceptionId": "G7-LIKETERMS:d13-A"
      },
      {
        "text": "\\(14q\\) and \\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14q\\) and \\(14\\). Matched the number \\(14\\) on both terms; but \\(14\\) is a constant with no letter, so it is not like \\(14q\\).",
        "misconceptionId": "G7-OTHER:d13-B"
      },
      {
        "text": "\\(9q\\) and \\(2q^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(9q\\) and \\(2q^{2}\\). Matched the letter \\(q\\) and ignored the power; \\(q^{2}\\) is not the same as \\(q\\), so \\(9q\\) and \\(2q^{2}\\) are not like terms.",
        "misconceptionId": "G7-LIKETERMS:d13-C"
      },
      {
        "text": "\\(9q\\) and \\(14q\\)",
        "correct": true,
        "feedback": "Correct. \\(9q\\) and \\(14q\\) have the same letter to the same power, so only their numbers differ."
      }
    ],
    "backward": "No Stage 7 source covers recognising like terms; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:d13-A",
        "description": "Chose \\(9q\\) and \\(9p\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Matched the number \\(9\\) on both terms and ignored the letters; like terms need the same letter, and \\(p\\) is not \\(q\\).",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      },
      {
        "misconceptionId": "G7-OTHER:d13-B",
        "description": "Chose \\(14q\\) and \\(14\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Matched the number \\(14\\) on both terms; but \\(14\\) is a constant with no letter, so it is not like \\(14q\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-LIKETERMS:d13-C",
        "description": "Chose \\(9q\\) and \\(2q^{2}\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Matched the letter \\(q\\) and ignored the power; \\(q^{2}\\) is not the same as \\(q\\), so \\(9q\\) and \\(2q^{2}\\) are not like terms.",
        "remediation": "Only like terms combine: same letters to the same powers. 4k + 9 stays as it is; a lone k counts as 1k."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Factorise fully \\(24k + 36\\).",
    "options": [
      {
        "text": "\\(6(4k + 6)\\)",
        "correct": false,
        "feedback": "Chose \\(6(4k + 6)\\). Took out \\(6\\), a common factor but not the highest (\\(24 ÷ 6 = 4\\) and \\(36 ÷ 6 = 6\\)), so \\(4k + 6\\) still has the common factor \\(2\\); the highest is \\(12\\).",
        "misconceptionId": "G7-FACTORISE:d14-A"
      },
      {
        "text": "\\(12(2k + 3)\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor of \\(24\\) and \\(36\\) is \\(12\\), and \\(24 ÷ 12 = 2\\) and \\(36 ÷ 12 = 3\\), so \\(12(2k + 3)\\)."
      },
      {
        "text": "\\(12(2k + 36)\\)",
        "correct": false,
        "feedback": "Chose \\(12(2k + 36)\\). Divided only the first term by \\(12\\) \\((24 ÷ 12 = 2)\\) and copied the \\(36\\) unchanged; the second term needs dividing too: \\(36 ÷ 12 = 3\\).",
        "misconceptionId": "G7-PARTIAL:d14-C"
      },
      {
        "text": "\\(12(2k)\\)",
        "correct": false,
        "feedback": "Chose \\(12(2k)\\). Divided both terms by \\(12\\) (\\(24 ÷ 12 = 2\\) and \\(36 ÷ 12 = 3\\)) but left the \\(3\\) out of the bracket; the second term must stay, giving \\(12(2k + 3)\\).",
        "misconceptionId": "G7-OTHER:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers factorising by the highest common factor; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORISE:d14-A",
        "description": "Chose \\(6(4k + 6)\\)",
        "rootCause": "Factorisation Not Finished — Took out \\(6\\), a common factor but not the highest (\\(24 ÷ 6 = 4\\) and \\(36 ÷ 6 = 6\\)), so \\(4k + 6\\) still has the common factor \\(2\\); the highest is \\(12\\).",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G7-PARTIAL:d14-C",
        "description": "Chose \\(12(2k + 36)\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided only the first term by \\(12\\) \\((24 ÷ 12 = 2)\\) and copied the \\(36\\) unchanged; the second term needs dividing too: \\(36 ÷ 12 = 3\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-OTHER:d14-D",
        "description": "Chose \\(12(2k)\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Divided both terms by \\(12\\) (\\(24 ÷ 12 = 2\\) and \\(36 ÷ 12 = 3\\)) but left the \\(3\\) out of the bracket; the second term must stay, giving \\(12(2k + 3)\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "A bag holds \\(n\\) mangoes. What does \\(n + 12\\) tell us?",
    "options": [
      {
        "text": "The mangoes after \\(12\\) more are added",
        "correct": true,
        "feedback": "Correct. The \\(12\\) is added to the \\(n\\) mangoes already there, so \\(n + 12\\) is the mangoes after \\(12\\) more are added. With \\(n = 20\\) that is \\(32\\)."
      },
      {
        "text": "\\(12\\) times the mangoes in the bag",
        "correct": false,
        "feedback": "Chose \\(12\\) times the mangoes in the bag. Joined the \\(12\\) and \\(n\\) as a product, \\(12n\\), instead of a sum. With \\(n = 20\\) that is \\(12 × 20 = 240\\), but \\(n + 12\\) is \\(20 + 12 = 32\\).",
        "misconceptionId": "G7-WRONGOP:d15-B"
      },
      {
        "text": "The mangoes left after \\(12\\) are eaten",
        "correct": false,
        "feedback": "Chose The mangoes left after \\(12\\) are eaten. Read the plus sign as taking away, which would be \\(n − 12\\). With \\(n = 20\\) that gives \\(20 − 12 = 8\\), but \\(n + 12\\) gives \\(20 + 12 = 32\\).",
        "misconceptionId": "G7-WORDEXPR:d15-C"
      },
      {
        "text": "The mangoes still needed to make \\(12\\)",
        "correct": false,
        "feedback": "Chose The mangoes still needed to make \\(12\\). Treated \\(12\\) as a target to reach, which is the gap \\(12 − n\\). With \\(n = 5\\) that is \\(12 − 5 = 7\\), but \\(n + 12\\) starts from the bag and gives \\(5 + 12 = 17\\).",
        "misconceptionId": "G7-WORDEXPR:d15-D"
      }
    ],
    "backward": "Writing an expression from words, integer coefficients, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d15-B",
        "description": "Chose \\(12\\) times the mangoes in the bag",
        "rootCause": "Wrong Operation Substituted — Joined the \\(12\\) and \\(n\\) as a product, \\(12n\\), instead of a sum.",
        "remediation": "With \\(n = 20\\) that is \\(12 × 20 = 240\\), but \\(n + 12\\) is \\(20 + 12 = 32\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:d15-C",
        "description": "Chose The mangoes left after \\(12\\) are eaten",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Read the plus sign as taking away, which would be \\(n − 12\\).",
        "remediation": "With \\(n = 20\\) that gives \\(20 − 12 = 8\\), but \\(n + 12\\) gives \\(20 + 12 = 32\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:d15-D",
        "description": "Chose The mangoes still needed to make \\(12\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Treated \\(12\\) as a target to reach, which is the gap \\(12 − n\\).",
        "remediation": "With \\(n = 5\\) that is \\(12 − 5 = 7\\), but \\(n + 12\\) starts from the bag and gives \\(5 + 12 = 17\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(d = 8n\\). Which rearrangement is correct?",
    "options": [
      {
        "text": "\\(n = \\frac{8}{d}\\)",
        "correct": false,
        "feedback": "Chose \\(n = \\frac{8}{d}\\). Divided \\(8\\) by the distance, the wrong way round; with \\(n = 3\\), \\(d = 8 × 3 = 24\\), but \\(8 ÷ 24 = \\frac{1}{3}\\), not \\(3\\).",
        "misconceptionId": "G7-PERIMEXPR:d16-A"
      },
      {
        "text": "\\(n = d − 8\\)",
        "correct": false,
        "feedback": "Chose \\(n = d − 8\\). Subtracted \\(8\\) from \\(d\\) as if \\(8n\\) meant \\(8 + n\\); with \\(n = 3\\), \\(d = 8 × 3 = 24\\), but \\(24 − 8 = 16\\), not \\(3\\).",
        "misconceptionId": "G7-NOTATION:d16-B"
      },
      {
        "text": "\\(n = \\frac{d}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(d = 8n\\) means \\(d\\) is \\(8\\) times \\(n\\), so divide both sides by \\(8\\): \\(n = \\frac{d}{8}\\). Check: \\(d = 24\\) gives \\(n = 24 ÷ 8 = 3\\)."
      },
      {
        "text": "\\(n = 8d\\)",
        "correct": false,
        "feedback": "Chose \\(n = 8d\\). Multiplied \\(d\\) by \\(8\\) instead of dividing; with \\(n = 3\\), \\(d = 8 × 3 = 24\\), but \\(8 × 24 = 192\\), not \\(3\\).",
        "misconceptionId": "G7-OPSWAP:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers changing the subject of a formula; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERIMEXPR:d16-A",
        "description": "Chose \\(n = \\frac{8}{d}\\)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Divided \\(8\\) by the distance, the wrong way round; with \\(n = 3\\), \\(d = 8 × 3 = 24\\), but \\(8 ÷ 24 = \\frac{1}{3}\\), not \\(3\\).",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G7-NOTATION:d16-B",
        "description": "Chose \\(n = d − 8\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Subtracted \\(8\\) from \\(d\\) as if \\(8n\\) meant \\(8 + n\\); with \\(n = 3\\), \\(d = 8 × 3 = 24\\), but \\(24 − 8 = 16\\), not \\(3\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G7-OPSWAP:d16-D",
        "description": "Chose \\(n = 8d\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(d\\) by \\(8\\) instead of dividing; with \\(n = 3\\), \\(d = 8 × 3 = 24\\), but \\(8 × 24 = 192\\), not \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Simplify \\(6q × 4\\).",
    "options": [
      {
        "text": "\\(10q\\)",
        "correct": false,
        "feedback": "Chose \\(10q\\). Added \\(6\\) and \\(4\\) \\((6 + 4 = 10)\\) instead of multiplying them. Multiplying gives \\(6 × 4 = 24\\), so the answer is \\(24q\\).",
        "misconceptionId": "G7-OPSWAP:d17-A"
      },
      {
        "text": "\\(64q\\)",
        "correct": false,
        "feedback": "Chose \\(64q\\). Joined the digits \\(6\\) and \\(4\\) side by side to make \\(64\\) instead of multiplying them. Multiplying gives \\(6 × 4 = 24\\), so \\(24q\\).",
        "misconceptionId": "G7-OPSWAP:d17-B"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Multiplied the numbers \\((6 × 4 = 24)\\) but dropped the letter part. The result is still a term with the letter: \\(24q\\).",
        "misconceptionId": "G7-LIKETERMS:d17-C"
      },
      {
        "text": "\\(24q\\)",
        "correct": true,
        "feedback": "Correct. Multiply the number parts: \\(6 × 4 = 24\\), and the letter stays, so \\(6q × 4 = 24q\\)."
      }
    ],
    "backward": "No Stage 7 source covers multiplying a term by a number; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d17-A",
        "description": "Chose \\(10q\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) and \\(4\\) \\((6 + 4 = 10)\\) instead of multiplying them.",
        "remediation": "Multiplying gives \\(6 × 4 = 24\\), so the answer is \\(24q\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d17-B",
        "description": "Chose \\(64q\\)",
        "rootCause": "Wrong Operation Substituted — Joined the digits \\(6\\) and \\(4\\) side by side to make \\(64\\) instead of multiplying them.",
        "remediation": "Multiplying gives \\(6 × 4 = 24\\), so \\(24q\\)."
      },
      {
        "misconceptionId": "G7-LIKETERMS:d17-C",
        "description": "Chose \\(24\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Multiplied the numbers \\((6 × 4 = 24)\\) but dropped the letter part.",
        "remediation": "The result is still a term with the letter: \\(24q\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(2x + 6 = 20\\).",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Halved \\(20\\) first, \\(20 ÷ 2 = 10\\), and then took \\(6\\) from the result, \\(10 − 6 = 4\\); that halves only the \\(20\\) and not the \\(6\\), so subtract \\(6\\) first, \\(20 − 6 = 14\\), then \\(14 ÷ 2 = 7\\).",
        "misconceptionId": "G7-INCOMPLETE:d18-A"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Subtracted \\(6\\) from \\(20\\), \\(20 − 6 = 14\\), and stopped with \\(2x = 14\\); the \\(2\\) multiplies the unknown, so halve it, \\(14 ÷ 2 = 7\\).",
        "misconceptionId": "G7-SOLVEEND:d18-B"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(6\\): \\(2x = 20 − 6 = 14\\), then divide by \\(2\\): \\(x = 14 ÷ 2 = 7\\)."
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added \\(6\\) to \\(20\\), \\(20 + 6 = 26\\), instead of taking it away, then halved, \\(26 ÷ 2 = 13\\); the added \\(6\\) comes off first, \\(20 − 6 = 14\\), and \\(14 ÷ 2 = 7\\).",
        "misconceptionId": "G7-OPSWAP:d18-D"
      }
    ],
    "backward": "Solving an equation with whole-number coefficients and the unknown on one side, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d18-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved \\(20\\) first, \\(20 ÷ 2 = 10\\), and then took \\(6\\) from the result, \\(10 − 6 = 4\\); that halves only the \\(20\\) and not the \\(6\\), so subtract \\(6\\) first, \\(20 − 6 = 14\\), then \\(14 ÷ 2 = 7\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d18-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Subtracted \\(6\\) from \\(20\\), \\(20 − 6 = 14\\), and stopped with \\(2x = 14\\); the \\(2\\) multiplies the unknown, so halve it, \\(14 ÷ 2 = 7\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-OPSWAP:d18-D",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) to \\(20\\), \\(20 + 6 = 26\\), instead of taking it away, then halved, \\(26 ÷ 2 = 13\\); the added \\(6\\) comes off first, \\(20 − 6 = 14\\), and \\(14 ÷ 2 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "Find the value of \\(n^{2} + 6\\) when \\(n = 7\\).",
    "options": [
      {
        "text": "\\(169\\)",
        "correct": false,
        "feedback": "Chose \\(169\\). Added \\(7 + 6 = 13\\) first and then squared it \\((13 × 13 = 169)\\); the square belongs to \\(n\\) alone, so \\(7 × 7 = 49\\) and \\(49 + 6 = 55\\).",
        "misconceptionId": "G7-SQUAREBR:d19-A"
      },
      {
        "text": "\\(55\\)",
        "correct": true,
        "feedback": "Correct. Square first: \\(7 × 7 = 49\\); then add \\(6\\): \\(49 + 6 = 55\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Doubled \\(7\\) instead of squaring it \\((7 × 2 = 14)\\) and then added \\(6\\) \\((14 + 6 = 20)\\); \\(n^{2}\\) means \\(7 × 7 = 49\\), and \\(49 + 6 = 55\\).",
        "misconceptionId": "G7-OPSWAP:d19-C"
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Squared \\(7\\) to get \\(49\\) \\((7 × 7 = 49)\\) and left out the \\(6\\); the value is \\(49 + 6 = 55\\).",
        "misconceptionId": "G7-INCOMPLETE:d19-D"
      }
    ],
    "backward": "Substituting into an expression with the order of operations, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SQUAREBR:d19-A",
        "description": "Chose \\(169\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Added \\(7 + 6 = 13\\) first and then squared it \\((13 × 13 = 169)\\); the square belongs to \\(n\\) alone, so \\(7 × 7 = 49\\) and \\(49 + 6 = 55\\).",
        "remediation": "In 3x² only x is squared; in (3x)² the whole 3x is squared, so (3x)² = 9x². Work the power before the multiplying outside it."
      },
      {
        "misconceptionId": "G7-OPSWAP:d19-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Wrong Operation Substituted — Doubled \\(7\\) instead of squaring it \\((7 × 2 = 14)\\) and then added \\(6\\) \\((14 + 6 = 20)\\); \\(n^{2}\\) means \\(7 × 7 = 49\\), and \\(49 + 6 = 55\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d19-D",
        "description": "Chose \\(49\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Squared \\(7\\) to get \\(49\\) \\((7 × 7 = 49)\\) and left out the \\(6\\); the value is \\(49 + 6 = 55\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Expand \\(−4(3q − 5)\\).",
    "options": [
      {
        "text": "\\(−12q + 20\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term by \\(−4\\): \\(−4 × 3q = −12q\\) and \\(−4 × (−5) = 20\\), so \\(−12q + 20\\)."
      },
      {
        "text": "\\(−12q − 20\\)",
        "correct": false,
        "feedback": "Chose \\(−12q − 20\\). Multiplied \\(−4\\) by \\(−5\\) and wrote \\(−20\\), keeping the minus; two negatives multiply to a positive: \\(−4 × (−5) = 20\\), so the sign must be positive.",
        "misconceptionId": "G7-SIGN:d20-B"
      },
      {
        "text": "\\(−12q − 5\\)",
        "correct": false,
        "feedback": "Chose \\(−12q − 5\\). Multiplied only the first term \\((−4 × 3q = −12q)\\) and copied the \\(−5\\) unchanged; the second term needs multiplying too: \\(−4 × (−5) = 20\\).",
        "misconceptionId": "G7-PARTIAL:d20-C"
      },
      {
        "text": "\\(12q − 20\\)",
        "correct": false,
        "feedback": "Chose \\(12q − 20\\). Ignored the minus sign on the \\(4\\) and multiplied by \\(4\\) instead (\\(4 × 3q = 12q\\) and \\(4 × (−5) = −20\\)); the factor is \\(−4\\), so every sign flips: \\(−12q + 20\\).",
        "misconceptionId": "G7-INEQUALITY:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers expanding a bracket with a negative number outside; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d20-B",
        "description": "Chose \\(−12q − 20\\)",
        "rootCause": "Sign Error (Negative Numbers) — Multiplied \\(−4\\) by \\(−5\\) and wrote \\(−20\\), keeping the minus; two negatives multiply to a positive: \\(−4 × (−5) = 20\\), so the sign must be positive.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-PARTIAL:d20-C",
        "description": "Chose \\(−12q − 5\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term \\((−4 × 3q = −12q)\\) and copied the \\(−5\\) unchanged; the second term needs multiplying too: \\(−4 × (−5) = 20\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-INEQUALITY:d20-D",
        "description": "Chose \\(12q − 20\\)",
        "rootCause": "Inequality Direction Reversed — Ignored the minus sign on the \\(4\\) and multiplied by \\(4\\) instead (\\(4 × 3q = 12q\\) and \\(4 × (−5) = −20\\)); the factor is \\(−4\\), so every sign flips: \\(−12q + 20\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Write \\(9\\) more than \\(4\\) times a number \\(k\\).",
    "options": [
      {
        "text": "\\(9k + 4\\)",
        "correct": false,
        "feedback": "Chose \\(9k + 4\\). Swapped the two numbers, putting the \\(9\\) with \\(k\\) and the \\(4\\) as the constant. With \\(k = 2\\) that is \\(9 × 2 + 4 = 22\\), not \\(4 × 2 + 9 = 17\\).",
        "misconceptionId": "G7-SWAP:d21-A"
      },
      {
        "text": "\\(13k\\)",
        "correct": false,
        "feedback": "Chose \\(13k\\). Added the \\(4\\) and the \\(9\\) to make \\(13\\) and attached the letter, but \\(4k\\) and \\(9\\) are unlike terms. With \\(k = 2\\) that gives \\(13 × 2 = 26\\), not \\(4 × 2 + 9 = 17\\).",
        "misconceptionId": "G7-LIKETERMS:d21-B"
      },
      {
        "text": "\\(4k + 9\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) times \\(k\\) is \\(4k\\), and \\(9\\) more is added after it: \\(4k + 9\\). With \\(k = 2\\) that is \\(4 × 2 + 9 = 17\\)."
      },
      {
        "text": "\\(4(k + 9)\\)",
        "correct": false,
        "feedback": "Chose \\(4(k + 9)\\). Added \\(9\\) to \\(k\\) first and then multiplied the sum by \\(4\\), so the \\(9\\) was multiplied too. With \\(k = 1\\) that gives \\(4 × (1 + 9) = 40\\), but \\(4 × 1 + 9 = 13\\).",
        "misconceptionId": "G7-SOLVEORDER:d21-D"
      }
    ],
    "backward": "Writing an expression from words, integer coefficients, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:d21-A",
        "description": "Chose \\(9k + 4\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two numbers, putting the \\(9\\) with \\(k\\) and the \\(4\\) as the constant.",
        "remediation": "With \\(k = 2\\) that is \\(9 × 2 + 4 = 22\\), not \\(4 × 2 + 9 = 17\\)."
      },
      {
        "misconceptionId": "G7-LIKETERMS:d21-B",
        "description": "Chose \\(13k\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Added the \\(4\\) and the \\(9\\) to make \\(13\\) and attached the letter, but \\(4k\\) and \\(9\\) are unlike terms.",
        "remediation": "With \\(k = 2\\) that gives \\(13 × 2 = 26\\), not \\(4 × 2 + 9 = 17\\)."
      },
      {
        "misconceptionId": "G7-SOLVEORDER:d21-D",
        "description": "Chose \\(4(k + 9)\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Added \\(9\\) to \\(k\\) first and then multiplied the sum by \\(4\\), so the \\(9\\) was multiplied too.",
        "remediation": "With \\(k = 1\\) that gives \\(4 × (1 + 9) = 40\\), but \\(4 × 1 + 9 = 13\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(v = 90 − n\\). Which rearrangement is correct?",
    "options": [
      {
        "text": "\\(n = −v − 90\\)",
        "correct": false,
        "feedback": "Chose \\(n = −v − 90\\). Subtracted \\(90\\) from both sides to get \\(v − 90 = −n\\), then changed the sign of \\(v\\) only; with \\(v = 10\\); \\(−10 − 90 = −100\\), but the true value is \\(80\\).",
        "misconceptionId": "G7-REARRANGE:d22-A"
      },
      {
        "text": "\\(n = v + 90\\)",
        "correct": false,
        "feedback": "Chose \\(n = v + 90\\). Added \\(90\\) to \\(v\\), as if the \\(90\\) moved across with a plus sign; with \\(v = 10\\), \\(10 + 90 = 100\\), but the true value is \\(80\\) because \\(90 − 80 = 10\\).",
        "misconceptionId": "G7-SOLVEORDER:d22-B"
      },
      {
        "text": "\\(n = v − 90\\)",
        "correct": false,
        "feedback": "Chose \\(n = v − 90\\). Subtracted \\(90\\) from both sides and then dropped the minus sign on \\(n\\), so \\(v − 90 = −n\\) became \\(n = v − 90\\); with \\(v = 10\\), \\(10 − 90 = −80\\), not \\(80\\).",
        "misconceptionId": "G7-REARRANGE:d22-C"
      },
      {
        "text": "\\(n = 90 − v\\)",
        "correct": true,
        "feedback": "Correct. Add \\(n\\) to both sides: \\(v + n = 90\\), then subtract \\(v\\): \\(n = 90 − v\\). Check: \\(n = 80\\) gives \\(v = 90 − 80 = 10\\), and \\(90 − 10 = 80\\)."
      }
    ],
    "backward": "No Stage 7 source covers changing the subject of a formula with a subtracted letter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:d22-A",
        "description": "Chose \\(n = −v − 90\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(90\\) from both sides to get \\(v − 90 = −n\\), then changed the sign of \\(v\\) only; with \\(v = 10\\); \\(−10 − 90 = −100\\), but the true value is \\(80\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-SOLVEORDER:d22-B",
        "description": "Chose \\(n = v + 90\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Added \\(90\\) to \\(v\\), as if the \\(90\\) moved across with a plus sign; with \\(v = 10\\), \\(10 + 90 = 100\\), but the true value is \\(80\\) because \\(90 − 80 = 10\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G7-REARRANGE:d22-C",
        "description": "Chose \\(n = v − 90\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(90\\) from both sides and then dropped the minus sign on \\(n\\), so \\(v − 90 = −n\\) became \\(n = v − 90\\); with \\(v = 10\\), \\(10 − 90 = −80\\), not \\(80\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Which is equal to \\(9r + 4r − r\\)?",
    "options": [
      {
        "text": "\\(12r\\)",
        "correct": true,
        "feedback": "Correct. The term \\(r\\) is \\(1r\\), so the coefficients are \\(9 + 4 − 1 = 12\\), giving \\(12r\\)."
      },
      {
        "text": "\\(14r\\)",
        "correct": false,
        "feedback": "Chose \\(14r\\). Added \\(r\\) instead of subtracting it \\((9 + 4 + 1 = 14)\\), ignoring the minus sign in front of it. With the minus the coefficient is \\(9 + 4 − 1 = 12\\), so \\(12r\\).",
        "misconceptionId": "G7-OPSWAP:d23-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Worked out \\(9 + 4 − 1 = 12\\) and then dropped the letter. Every term carries the same letter, so the answer must too: \\(12r\\).",
        "misconceptionId": "G7-LIKETERMS:d23-C"
      },
      {
        "text": "\\(13r\\)",
        "correct": false,
        "feedback": "Chose \\(13r\\). Added \\(9r\\) and \\(4r\\) to get \\(13r\\) and left out the \\(−r\\), as if the term \\(r\\) had no coefficient. It is \\(1r\\), so \\(9 + 4 − 1 = 12\\) and the answer is \\(12r\\).",
        "misconceptionId": "G7-DEGREE:d23-D"
      }
    ],
    "backward": "Collecting like terms, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d23-B",
        "description": "Chose \\(14r\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(r\\) instead of subtracting it \\((9 + 4 + 1 = 14)\\), ignoring the minus sign in front of it.",
        "remediation": "With the minus the coefficient is \\(9 + 4 − 1 = 12\\), so \\(12r\\)."
      },
      {
        "misconceptionId": "G7-LIKETERMS:d23-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Worked out \\(9 + 4 − 1 = 12\\) and then dropped the letter.",
        "remediation": "Every term carries the same letter, so the answer must too: \\(12r\\)."
      },
      {
        "misconceptionId": "G7-DEGREE:d23-D",
        "description": "Chose \\(13r\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Added \\(9r\\) and \\(4r\\) to get \\(13r\\) and left out the \\(−r\\), as if the term \\(r\\) had no coefficient.",
        "remediation": "It is \\(1r\\), so \\(9 + 4 − 1 = 12\\) and the answer is \\(12r\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(4p − 8 = 28\\).",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Added \\(8\\) to \\(28\\), \\(28 + 8 = 36\\), and stopped with \\(4p = 36\\); \\(4p\\) is a product, so divide by \\(4\\), \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G7-SOLVEORDER:d24-A"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Add \\(8\\): \\(4p = 28 + 8 = 36\\), then divide by \\(4\\): \\(p = 36 ÷ 4 = 9\\)."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Divided \\(28\\) by \\(4\\) first, \\(28 ÷ 4 = 7\\), and added \\(8\\) afterwards, \\(7 + 8 = 15\\); the \\(8\\) belongs to the left side, so add it before dividing, \\(28 + 8 = 36\\) and \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G7-REARRANGE:d24-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Subtracted \\(8\\) from \\(28\\), \\(28 − 8 = 20\\), instead of adding it back, then divided, \\(20 ÷ 4 = 5\\); taking \\(8\\) away is cancelled by adding \\(8\\), so \\(28 + 8 = 36\\) and \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G7-OPSWAP:d24-D"
      }
    ],
    "backward": "Solving an equation with whole-number coefficients and the unknown on one side, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEORDER:d24-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Added \\(8\\) to \\(28\\), \\(28 + 8 = 36\\), and stopped with \\(4p = 36\\); \\(4p\\) is a product, so divide by \\(4\\), \\(36 ÷ 4 = 9\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G7-REARRANGE:d24-C",
        "description": "Chose \\(15\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided \\(28\\) by \\(4\\) first, \\(28 ÷ 4 = 7\\), and added \\(8\\) afterwards, \\(7 + 8 = 15\\); the \\(8\\) belongs to the left side, so add it before dividing, \\(28 + 8 = 36\\) and \\(36 ÷ 4 = 9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-OPSWAP:d24-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(8\\) from \\(28\\), \\(28 − 8 = 20\\), instead of adding it back, then divided, \\(20 ÷ 4 = 5\\); taking \\(8\\) away is cancelled by adding \\(8\\), so \\(28 + 8 = 36\\) and \\(36 ÷ 4 = 9\\).",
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
    "clusterName": "Letters, terms and substitution",
    "question": "What is \\(4 + d^{2}\\) when \\(d = 6\\)?",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Added \\(4 + 6 = 10\\) and ignored the square; \\(d^{2}\\) means \\(6 × 6 = 36\\), so \\(4 + 36 = 40\\).",
        "misconceptionId": "G7-NOTATION:r1-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Squared \\(6\\) to get \\(36\\) \\((6 × 6 = 36)\\) and left out the \\(4\\); the value is \\(4 + 36 = 40\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-B"
      },
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). Read \\(d^{2}\\) as the digits \\(6\\) and \\(2\\) side by side, \\(62\\), and added \\(4\\) \\((62 + 4 = 66)\\); \\(d^{2}\\) means \\(6 × 6 = 36\\), and \\(4 + 36 = 40\\).",
        "misconceptionId": "G7-NOTATION:r1-C"
      },
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. Square first: \\(6 × 6 = 36\\); then add: \\(4 + 36 = 40\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for substituting into an expression with a square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NOTATION:r1-A",
        "description": "Chose \\(10\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Added \\(4 + 6 = 10\\) and ignored the square; \\(d^{2}\\) means \\(6 × 6 = 36\\), so \\(4 + 36 = 40\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r1-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Squared \\(6\\) to get \\(36\\) \\((6 × 6 = 36)\\) and left out the \\(4\\); the value is \\(4 + 36 = 40\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-NOTATION:r1-C",
        "description": "Chose \\(66\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Read \\(d^{2}\\) as the digits \\(6\\) and \\(2\\) side by side, \\(62\\), and added \\(4\\) \\((62 + 4 = 66)\\); \\(d^{2}\\) means \\(6 × 6 = 36\\), and \\(4 + 36 = 40\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Which expression is equal to \\(−7(3r − 6)\\)?",
    "options": [
      {
        "text": "\\(−21r − 6\\)",
        "correct": false,
        "feedback": "Chose \\(−21r − 6\\). Multiplied only the first term \\((−7 × 3r = −21r)\\) and copied the \\(−6\\) unchanged; the second term needs multiplying too: \\(−7 × (−6) = 42\\).",
        "misconceptionId": "G7-PARTIAL:r2-A"
      },
      {
        "text": "\\(−21r + 42\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term by \\(−7\\): \\(−7 × 3r = −21r\\) and \\(−7 × (−6) = 42\\), so \\(−21r + 42\\)."
      },
      {
        "text": "\\(−3r − 1\\)",
        "correct": false,
        "feedback": "Chose \\(−3r − 1\\). Subtracted the bracket from \\(−7\\) \\((−7 − 3r + 6 = −3r − 1)\\) instead of multiplying by \\(−7\\); the \\(−7\\) multiplies each term: \\(−7 × 3r = −21r\\) and \\(−7 × (−6) = 42\\).",
        "misconceptionId": "G7-OPSWAP:r2-C"
      },
      {
        "text": "\\(−4r − 13\\)",
        "correct": false,
        "feedback": "Chose \\(−4r − 13\\). Added \\(−7\\) to the \\(3\\) and to the \\(−6\\) (\\(−7 + 3 = −4\\) and \\(−6 + (−7) = −13\\)) instead of multiplying; the \\(−7\\) multiplies each term: \\(−7 × 3r = −21r\\) and \\(−7 × (−6) = 42\\).",
        "misconceptionId": "G7-OPSWAP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding a bracket with a negative number outside.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:r2-A",
        "description": "Chose \\(−21r − 6\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term \\((−7 × 3r = −21r)\\) and copied the \\(−6\\) unchanged; the second term needs multiplying too: \\(−7 × (−6) = 42\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-OPSWAP:r2-C",
        "description": "Chose \\(−3r − 1\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the bracket from \\(−7\\) \\((−7 − 3r + 6 = −3r − 1)\\) instead of multiplying by \\(−7\\); the \\(−7\\) multiplies each term: \\(−7 × 3r = −21r\\) and \\(−7 × (−6) = 42\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:r2-D",
        "description": "Chose \\(−4r − 13\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(−7\\) to the \\(3\\) and to the \\(−6\\) (\\(−7 + 3 = −4\\) and \\(−6 + (−7) = −13\\)) instead of multiplying; the \\(−7\\) multiplies each term: \\(−7 × 3r = −21r\\) and \\(−7 × (−6) = 42\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "Meena has ₹ \\(q\\). Rani has ₹ \\(7\\) more than twice Meena's. Rani has?",
    "options": [
      {
        "text": "\\(2q + 7\\)",
        "correct": true,
        "feedback": "Correct. Twice Meena's ₹ \\(q\\) is \\(2q\\), and ₹ \\(7\\) more is added: \\(2q + 7\\). With \\(q = 10\\) that is \\(2 × 10 + 7 = 27\\)."
      },
      {
        "text": "\\(2(q + 7)\\)",
        "correct": false,
        "feedback": "Chose \\(2(q + 7)\\). Added \\(7\\) to \\(q\\) first and then doubled the total, so Rani's extra \\(7\\) was doubled as well. With \\(q = 10\\) that is \\(2 × (10 + 7) = 34\\), not \\(27\\).",
        "misconceptionId": "G7-SCOPE:r3-B"
      },
      {
        "text": "\\(q + 9\\)",
        "correct": false,
        "feedback": "Chose \\(q + 9\\). Added the numbers \\(2\\) and \\(7\\) to \\(q\\), treating twice as plus two. With \\(q = 10\\) that is \\(10 + 9 = 19\\), but twice Meena's \\(10\\) is \\(20\\) and \\(20 + 7 = 27\\).",
        "misconceptionId": "G7-NOTATION:r3-C"
      },
      {
        "text": "\\(q + 14\\)",
        "correct": false,
        "feedback": "Chose \\(q + 14\\). Doubled the \\(7\\) instead of the \\(q\\), writing \\(7 + 7\\) as \\(14\\) and adding Meena's \\(q\\) once. With \\(q = 10\\) that is \\(10 + 14 = 24\\), but \\(2 × 10 + 7 = 27\\).",
        "misconceptionId": "G7-SQUAREBR:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a multiple of a letter plus a constant.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SCOPE:r3-B",
        "description": "Chose \\(2(q + 7)\\)",
        "rootCause": "Bracket Scope Misjudged (What the Bracket Covers) — Added \\(7\\) to \\(q\\) first and then doubled the total, so Rani's extra \\(7\\) was doubled as well.",
        "remediation": "With \\(q = 10\\) that is \\(2 × (10 + 7) = 34\\), not \\(27\\)."
      },
      {
        "misconceptionId": "G7-NOTATION:r3-C",
        "description": "Chose \\(q + 9\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Added the numbers \\(2\\) and \\(7\\) to \\(q\\), treating twice as plus two.",
        "remediation": "With \\(q = 10\\) that is \\(10 + 9 = 19\\), but twice Meena's \\(10\\) is \\(20\\) and \\(20 + 7 = 27\\)."
      },
      {
        "misconceptionId": "G7-SQUAREBR:r3-D",
        "description": "Chose \\(q + 14\\)",
        "rootCause": "Square of a Product Confused (3x Squared and (3x) Squared) — Doubled the \\(7\\) instead of the \\(q\\), writing \\(7 + 7\\) as \\(14\\) and adding Meena's \\(q\\) once.",
        "remediation": "With \\(q = 10\\) that is \\(10 + 14 = 24\\), but \\(2 × 10 + 7 = 27\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "Change in ₹ is \\(f = 150 − r\\). Which formula gives the spend?",
    "options": [
      {
        "text": "\\(r = \\frac{150}{f}\\)",
        "correct": false,
        "feedback": "Chose \\(r = \\frac{150}{f}\\). Divided \\(150\\) by \\(f\\), as if the formula were a product; take a spend of \\(40\\), so the change is \\(150 − 40 = 110\\), but \\(150 ÷ 110 = \\frac{15}{11}\\), not \\(40\\).",
        "misconceptionId": "G7-SOLVEORDER:r4-A"
      },
      {
        "text": "\\(r = 150\\)",
        "correct": false,
        "feedback": "Chose \\(r = 150\\). Added \\(r\\) to both sides to get \\(f + r = 150\\), then left out the change altogether; a change of \\(110\\) means \\(110 + 40 = 150\\), so the spend is \\(150 − 110 = 40\\), not \\(150\\).",
        "misconceptionId": "G7-REARRANGE:r4-B"
      },
      {
        "text": "\\(r = 150 − f\\)",
        "correct": true,
        "feedback": "Correct. Add \\(r\\) to both sides: \\(f + r = 150\\), then subtract \\(f\\): \\(r = 150 − f\\). Check: a change of \\(110\\) gives a spend of \\(150 − 110 = 40\\)."
      },
      {
        "text": "\\(r = f − 150\\)",
        "correct": false,
        "feedback": "Chose \\(r = f − 150\\). Subtracted \\(150\\) from both sides to get \\(f − 150 = −r\\), then dropped the minus sign on \\(r\\); with a change of \\(110\\), \\(110 − 150 = −40\\), not \\(40\\).",
        "misconceptionId": "G7-REARRANGE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing the subject of a formula with a subtracted letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEORDER:r4-A",
        "description": "Chose \\(r = \\frac{150}{f}\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Divided \\(150\\) by \\(f\\), as if the formula were a product; take a spend of \\(40\\), so the change is \\(150 − 40 = 110\\), but \\(150 ÷ 110 = \\frac{15}{11}\\), not \\(40\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G7-REARRANGE:r4-B",
        "description": "Chose \\(r = 150\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(r\\) to both sides to get \\(f + r = 150\\), then left out the change altogether; a change of \\(110\\) means \\(110 + 40 = 150\\), so the spend is \\(150 − 110 = 40\\), not \\(150\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-REARRANGE:r4-D",
        "description": "Chose \\(r = f − 150\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(150\\) from both sides to get \\(f − 150 = −r\\), then dropped the minus sign on \\(r\\); with a change of \\(110\\), \\(110 − 150 = −40\\), not \\(40\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Which expression equals \\(14d + d − 6d\\)?",
    "options": [
      {
        "text": "\\(8d\\)",
        "correct": false,
        "feedback": "Chose \\(8d\\). Subtracted \\(6\\) from \\(14\\) \\((14 − 6 = 8)\\) and ignored the lone term \\(d\\), as if it were nothing. It counts as \\(1d\\), so \\(14 + 1 − 6 = 9\\) and the answer is \\(9d\\).",
        "misconceptionId": "G7-LIKETERMS:r5-A"
      },
      {
        "text": "\\(9d\\)",
        "correct": true,
        "feedback": "Correct. The term \\(d\\) is \\(1d\\), so the coefficients are \\(14 + 1 − 6 = 9\\), giving \\(9d\\)."
      },
      {
        "text": "\\(7d\\)",
        "correct": false,
        "feedback": "Chose \\(7d\\). Subtracted the lone term \\(d\\) \\((14 − 1 − 6 = 7)\\), reading the plus in front of \\(d\\) as a minus. The sign is plus, so \\(14 + 1 − 6 = 9\\) and the answer is \\(9d\\).",
        "misconceptionId": "G7-LIKETERMS:r5-C"
      },
      {
        "text": "\\(21d\\)",
        "correct": false,
        "feedback": "Chose \\(21d\\). Added \\(6d\\) instead of taking it away \\((14 + 1 + 6 = 21)\\), ignoring the minus sign. The \\(6d\\) is taken away: \\(14 + 1 − 6 = 9\\), so \\(9d\\).",
        "misconceptionId": "G7-OPSWAP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for collecting like terms with a lone letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LIKETERMS:r5-A",
        "description": "Chose \\(8d\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Subtracted \\(6\\) from \\(14\\) \\((14 − 6 = 8)\\) and ignored the lone term \\(d\\), as if it were nothing.",
        "remediation": "It counts as \\(1d\\), so \\(14 + 1 − 6 = 9\\) and the answer is \\(9d\\)."
      },
      {
        "misconceptionId": "G7-LIKETERMS:r5-C",
        "description": "Chose \\(7d\\)",
        "rootCause": "Unlike Terms Combined (Letter and Number Merged) — Subtracted the lone term \\(d\\) \\((14 − 1 − 6 = 7)\\), reading the plus in front of \\(d\\) as a minus.",
        "remediation": "The sign is plus, so \\(14 + 1 − 6 = 9\\) and the answer is \\(9d\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r5-D",
        "description": "Chose \\(21d\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6d\\) instead of taking it away \\((14 + 1 + 6 = 21)\\), ignoring the minus sign.",
        "remediation": "The \\(6d\\) is taken away: \\(14 + 1 − 6 = 9\\), so \\(9d\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(14 = 2q − 10\\).",
    "options": [
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\). Added \\(10\\) to \\(14\\), \\(14 + 10 = 24\\), and halved it, \\(24 ÷ 2 = 12\\), then wrote the answer negative because the equation shows a minus sign; that minus belongs to the \\(10\\), and \\(2 × 12 − 10 = 14\\).",
        "misconceptionId": "G7-SIGN:r6-A"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Added \\(10\\) to \\(14\\), \\(14 + 10 = 24\\), then subtracted the \\(2\\) instead of dividing by it, \\(24 − 2 = 22\\); \\(2q\\) is a product, so \\(24 ÷ 2 = 12\\).",
        "misconceptionId": "G7-OPSWAP:r6-B"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Divided \\(14\\) by \\(2\\) first, \\(14 ÷ 2 = 7\\), and added \\(10\\) afterwards, \\(7 + 10 = 17\\), so the \\(2\\) shared only the \\(14\\); add \\(10\\) first, \\(14 + 10 = 24\\), then \\(24 ÷ 2 = 12\\).",
        "misconceptionId": "G7-SOLVEORDER:r6-C"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. Add \\(10\\): \\(24 = 2q\\), then divide by \\(2\\): \\(q = 24 ÷ 2 = 12\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving a two-step equation with a minus term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r6-A",
        "description": "Chose \\(−12\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(10\\) to \\(14\\), \\(14 + 10 = 24\\), and halved it, \\(24 ÷ 2 = 12\\), then wrote the answer negative because the equation shows a minus sign; that minus belongs to the \\(10\\), and \\(2 × 12 − 10 = 14\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-OPSWAP:r6-B",
        "description": "Chose \\(22\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(10\\) to \\(14\\), \\(14 + 10 = 24\\), then subtracted the \\(2\\) instead of dividing by it, \\(24 − 2 = 22\\); \\(2q\\) is a product, so \\(24 ÷ 2 = 12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SOLVEORDER:r6-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Divided \\(14\\) by \\(2\\) first, \\(14 ÷ 2 = 7\\), and added \\(10\\) afterwards, \\(7 + 10 = 17\\), so the \\(2\\) shared only the \\(14\\); add \\(10\\) first, \\(14 + 10 = 24\\), then \\(24 ÷ 2 = 12\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and substitution",
    "question": "What is the coefficient of \\(y\\) in \\(7 − 41y\\)?",
    "options": [
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). Read the number beside \\(y\\) and dropped its minus sign; the term is \\(−41y\\), so the coefficient is \\(−41\\).",
        "misconceptionId": "G7-SIGN:r7-A"
      },
      {
        "text": "\\(−34\\)",
        "correct": false,
        "feedback": "Chose \\(−34\\). Combined the constant with the number beside \\(y\\) \\((7 − 41 = −34)\\), as if the \\(7\\) belonged to \\(y\\); the \\(7\\) is a separate term, so the coefficient stays \\(−41\\).",
        "misconceptionId": "G7-DEGREE:r7-B"
      },
      {
        "text": "\\(−41\\)",
        "correct": true,
        "feedback": "Correct. The term with \\(y\\) is \\(−41y\\), so the number multiplying \\(y\\) is \\(−41\\), with its minus sign; the \\(7\\) is a separate term."
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Added the two numbers without their signs \\((7 + 41 = 48)\\); the \\(7\\) is a separate term, and the coefficient of \\(y\\) is \\(−41\\).",
        "misconceptionId": "G7-SIGN:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the coefficient of a term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r7-A",
        "description": "Chose \\(41\\)",
        "rootCause": "Sign Error (Negative Numbers) — Read the number beside \\(y\\) and dropped its minus sign; the term is \\(−41y\\), so the coefficient is \\(−41\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-DEGREE:r7-B",
        "description": "Chose \\(−34\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Combined the constant with the number beside \\(y\\) \\((7 − 41 = −34)\\), as if the \\(7\\) belonged to \\(y\\); the \\(7\\) is a separate term, so the coefficient stays \\(−41\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G7-SIGN:r7-D",
        "description": "Chose \\(48\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added the two numbers without their signs \\((7 + 41 = 48)\\); the \\(7\\) is a separate term, and the coefficient of \\(y\\) is \\(−41\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Expanding and factorising",
    "question": "Which expression is equal to \\(5(2n + 6)\\)?",
    "options": [
      {
        "text": "\\(10n + 30\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term by \\(5\\): \\(5 × 2n = 10n\\) and \\(5 × 6 = 30\\), so \\(10n + 30\\)."
      },
      {
        "text": "\\(2n + 30\\)",
        "correct": false,
        "feedback": "Chose \\(2n + 30\\). Multiplied only the second term \\((5 × 6 = 30)\\) and left the \\(2n\\) alone; the first term needs multiplying too: \\(5 × 2n = 10n\\).",
        "misconceptionId": "G7-PARTIAL:r8-B"
      },
      {
        "text": "\\(10n + 11\\)",
        "correct": false,
        "feedback": "Chose \\(10n + 11\\). Multiplied the first term correctly \\((5 × 2n = 10n)\\) but added \\(5\\) to the \\(6\\) \\((6 + 5 = 11)\\) instead of multiplying; \\(5 × 6 = 30\\).",
        "misconceptionId": "G7-OPSWAP:r8-C"
      },
      {
        "text": "\\(10n + 12\\)",
        "correct": false,
        "feedback": "Chose \\(10n + 12\\). Multiplied the \\(6\\) by the \\(2\\) in \\(2n\\) \\((2 × 6 = 12)\\) instead of by the \\(5\\) outside; the \\(5\\) multiplies every term, so \\(5 × 6 = 30\\).",
        "misconceptionId": "G7-PARTIAL:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding a bracket with a number outside.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARTIAL:r8-B",
        "description": "Chose \\(2n + 30\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the second term \\((5 × 6 = 30)\\) and left the \\(2n\\) alone; the first term needs multiplying too: \\(5 × 2n = 10n\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G7-OPSWAP:r8-C",
        "description": "Chose \\(10n + 11\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the first term correctly \\((5 × 2n = 10n)\\) but added \\(5\\) to the \\(6\\) \\((6 + 5 = 11)\\) instead of multiplying; \\(5 × 6 = 30\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-PARTIAL:r8-D",
        "description": "Chose \\(10n + 12\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied the \\(6\\) by the \\(2\\) in \\(2n\\) \\((2 × 6 = 12)\\) instead of by the \\(5\\) outside; the \\(5\\) multiplies every term, so \\(5 × 6 = 30\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Words and expressions",
    "question": "A \\(y\\) metre rope has \\(6\\) metres cut off. Length left?",
    "options": [
      {
        "text": "\\(6 − y\\)",
        "correct": false,
        "feedback": "Chose \\(6 − y\\). Wrote \\(6\\) first and took \\(y\\) from it, putting the cut piece ahead of the rope. With \\(y = 10\\) that gives \\(6 − 10 = −4\\), but the rope left is \\(10 − 6 = 4\\).",
        "misconceptionId": "G7-WORDEXPR:r9-A"
      },
      {
        "text": "\\(y\\)",
        "correct": false,
        "feedback": "Chose \\(y\\). Wrote the rope's own length and ignored the cut, as if nothing were taken. With \\(y = 10\\) the cut leaves \\(10 − 6 = 4\\) metres, not the full \\(10\\).",
        "misconceptionId": "G7-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(y − 6\\)",
        "correct": true,
        "feedback": "Correct. Cutting off takes \\(6\\) away from the \\(y\\) metres, so the length left is \\(y − 6\\). With \\(y = 10\\) that is \\(10 − 6 = 4\\)."
      },
      {
        "text": "\\(\\frac{y}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{y}{6}\\). Divided \\(y\\) by \\(6\\), as if the rope were cut into \\(6\\) equal pieces. With \\(y = 12\\) that gives \\(12 ÷ 6 = 2\\), but cutting off \\(6\\) metres leaves \\(12 − 6 = 6\\).",
        "misconceptionId": "G7-WORDEXPR:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a number taken away from a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORDEXPR:r9-A",
        "description": "Chose \\(6 − y\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Wrote \\(6\\) first and took \\(y\\) from it, putting the cut piece ahead of the rope.",
        "remediation": "With \\(y = 10\\) that gives \\(6 − 10 = −4\\), but the rope left is \\(10 − 6 = 4\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r9-B",
        "description": "Chose \\(y\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the rope's own length and ignored the cut, as if nothing were taken.",
        "remediation": "With \\(y = 10\\) the cut leaves \\(10 − 6 = 4\\) metres, not the full \\(10\\)."
      },
      {
        "misconceptionId": "G7-WORDEXPR:r9-D",
        "description": "Chose \\(\\frac{y}{6}\\)",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Divided \\(y\\) by \\(6\\), as if the rope were cut into \\(6\\) equal pieces.",
        "remediation": "With \\(y = 12\\) that gives \\(12 ÷ 6 = 2\\), but cutting off \\(6\\) metres leaves \\(12 − 6 = 6\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Formulae",
    "question": "\\(q = 30n + 45\\) gives a fare in ₹. Find the fare when \\(n = 12\\).",
    "options": [
      {
        "text": "₹ \\(360\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(360\\). Multiplied \\(30\\) by \\(12\\) \\((30 × 12 = 360)\\) and left out the fixed ₹ \\(45\\), which is also part of the fare: \\(360 + 45 = 405\\).",
        "misconceptionId": "G7-INCOMPLETE:r10-A"
      },
      {
        "text": "₹ \\(405\\)",
        "correct": true,
        "feedback": "Correct. \\(30n = 30 × 12 = 360\\), then add the fixed \\(45\\): \\(360 + 45 = 405\\)."
      },
      {
        "text": "₹ \\(87\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(87\\). Added all three numbers \\((30 + 12 + 45 = 87)\\) instead of multiplying \\(30\\) by \\(12\\) first; \\(30 × 12 = 360\\), and \\(360 + 45 = 405\\).",
        "misconceptionId": "G7-OPSWAP:r10-C"
      },
      {
        "text": "₹ \\(900\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(900\\). Added \\(30\\) and \\(45\\) first \\((30 + 45 = 75)\\) and then multiplied by \\(12\\) \\((75 × 12 = 900)\\); only the \\(30\\) is multiplied by \\(12\\): \\(30 × 12 + 45 = 405\\).",
        "misconceptionId": "G7-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for substituting into a formula with mixed operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r10-A",
        "description": "Chose ₹ \\(360\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(30\\) by \\(12\\) \\((30 × 12 = 360)\\) and left out the fixed ₹ \\(45\\), which is also part of the fare: \\(360 + 45 = 405\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:r10-C",
        "description": "Chose ₹ \\(87\\)",
        "rootCause": "Wrong Operation Substituted — Added all three numbers \\((30 + 12 + 45 = 87)\\) instead of multiplying \\(30\\) by \\(12\\) first; \\(30 × 12 = 360\\), and \\(360 + 45 = 405\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r10-D",
        "description": "Chose ₹ \\(900\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(30\\) and \\(45\\) first \\((30 + 45 = 75)\\) and then multiplied by \\(12\\) \\((75 × 12 = 900)\\); only the \\(30\\) is multiplied by \\(12\\): \\(30 × 12 + 45 = 405\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Collecting and simplifying",
    "question": "Simplify \\(12y − 7 − 5y\\).",
    "options": [
      {
        "text": "\\(7y + 7\\)",
        "correct": false,
        "feedback": "Chose \\(7y + 7\\). Turned \\(−7\\) into a positive \\(7\\) when moving it next to the other terms, so the plain number lost its sign. The number keeps its sign: \\(12y − 5y = 7y\\) and the \\(−7\\) stays, giving \\(7y − 7\\).",
        "misconceptionId": "G7-SIGN:r11-A"
      },
      {
        "text": "\\(−7y − 7\\)",
        "correct": false,
        "feedback": "Chose \\(−7y − 7\\). Subtracted \\(12\\) from \\(5\\) \\((5 − 12 = −7)\\) instead of \\(5\\) from \\(12\\), reversing the order, and kept the \\(−7\\). The terms are \\(12y − 5y = 7y\\), so \\(7y − 7\\).",
        "misconceptionId": "G7-WRONGOP:r11-B"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Subtracted \\(7\\) and \\(5\\) from \\(12\\) as if every term were a plain number \\((12 − 7 − 5 = 0)\\), ignoring the letters. Only \\(12y\\) and \\(5y\\) are like terms: \\(12y − 5y = 7y\\), so \\(7y − 7\\).",
        "misconceptionId": "G7-PARTIAL:r11-C"
      },
      {
        "text": "\\(7y − 7\\)",
        "correct": true,
        "feedback": "Correct. The like terms: \\(12y − 5y = 7y\\). The \\(−7\\) is a different kind of term and stays as it is, so \\(7y − 7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for collecting a letter term and a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r11-A",
        "description": "Chose \\(7y + 7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Turned \\(−7\\) into a positive \\(7\\) when moving it next to the other terms, so the plain number lost its sign.",
        "remediation": "The number keeps its sign: \\(12y − 5y = 7y\\) and the \\(−7\\) stays, giving \\(7y − 7\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r11-B",
        "description": "Chose \\(−7y − 7\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(12\\) from \\(5\\) \\((5 − 12 = −7)\\) instead of \\(5\\) from \\(12\\), reversing the order, and kept the \\(−7\\).",
        "remediation": "The terms are \\(12y − 5y = 7y\\), so \\(7y − 7\\)."
      },
      {
        "misconceptionId": "G7-PARTIAL:r11-C",
        "description": "Chose \\(0\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Subtracted \\(7\\) and \\(5\\) from \\(12\\) as if every term were a plain number \\((12 − 7 − 5 = 0)\\), ignoring the letters.",
        "remediation": "Only \\(12y\\) and \\(5y\\) are like terms: \\(12y − 5y = 7y\\), so \\(7y − 7\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Equations and inequalities",
    "question": "Solve \\(24 = d + 6\\).",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(6\\) from both sides: \\(d = 24 − 6 = 18\\)."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Copied the number on the left, \\(24\\), as the answer without using the \\(6\\) that is added; \\(d + 6\\) makes \\(24\\), so \\(d = 24 − 6 = 18\\).",
        "misconceptionId": "G7-SOLVEORDER:r12-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Divided \\(24\\) by \\(6\\), \\(24 ÷ 6 = 4\\), as if \\(d + 6\\) were a product; the \\(6\\) is added, so undo it by subtracting, \\(24 − 6 = 18\\).",
        "misconceptionId": "G7-REARRANGE:r12-C"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Added \\(6\\) to \\(24\\), \\(24 + 6 = 30\\), repeating the plus instead of undoing it; take \\(6\\) away, \\(24 − 6 = 18\\).",
        "misconceptionId": "G7-REARRANGE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving an equation with a plus term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEORDER:r12-B",
        "description": "Chose \\(24\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Copied the number on the left, \\(24\\), as the answer without using the \\(6\\) that is added; \\(d + 6\\) makes \\(24\\), so \\(d = 24 − 6 = 18\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G7-REARRANGE:r12-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided \\(24\\) by \\(6\\), \\(24 ÷ 6 = 4\\), as if \\(d + 6\\) were a product; the \\(6\\) is added, so undo it by subtracting, \\(24 − 6 = 18\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-REARRANGE:r12-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(6\\) to \\(24\\), \\(24 + 6 = 30\\), repeating the plus instead of undoing it; take \\(6\\) away, \\(24 − 6 = 18\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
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
  title: "Algebraic Expressions and Equations — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Letters, terms and substitution, writing expressions from words, collecting and simplifying, expanding and factorising, formulae and changing the subject, and solving equations and inequalities — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: letters, terms and substituting, writing expressions from words, simplifying, expanding and factorising, formulae, and solving equations and inequalities. Write your working on paper before you choose. In this chapter letters such as x, n and p stand in expressions, formulae and equations, and an inequality is written with &gt;, &lt;, ≥ or ≤. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
