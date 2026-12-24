// Algebraic Expressions and Equations — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-algebraic-expressions-equations-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch7AlgebraicExpressionsEquationsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-7-algebraic-expressions-equations";
const CHAPTER_NAME = "Algebraic Expressions and Equations";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Letters, terms and notation",
  "C2": "Building expressions and formulae from words",
  "C3": "Substituting and using formulae",
  "C4": "Collecting like terms and expanding brackets",
  "C5": "Equations and inequalities",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "Which expression has \\(7\\) as its constant?",
    "options": [
      {
        "text": "\\(7m + 3\\)",
        "correct": false,
        "feedback": "Chose \\(7m + 3\\). Picked the expression whose \\(7\\) is written first, taking position rather than role; here \\(7\\) multiplies m, so its constant is \\(3\\).",
        "misconceptionId": "G6-WRONGQ:w1-A"
      },
      {
        "text": "7m",
        "correct": false,
        "feedback": "Chose 7m. Took the \\(7\\) wherever it appeared; in 7m the \\(7\\) is a coefficient, and this expression has no constant term at all.",
        "misconceptionId": "G6-DEGREE:w1-B"
      },
      {
        "text": "\\(3m + 7\\)",
        "correct": true,
        "feedback": "Correct. Its terms are 3m and \\(7\\), and \\(7\\) has no letter in it, so \\(7\\) is the constant."
      },
      {
        "text": "m/\\(7\\)",
        "correct": false,
        "feedback": "Chose m/\\(7\\). Took the \\(7\\) below the line as a constant; there the \\(7\\) divides m, and this expression has no constant term.",
        "misconceptionId": "G6-DEGREE:w1-D"
      }
    ],
    "retryHint": "In each expression, look for a term with no letter in it.",
    "backward": "The word constant has no Stage 6 source; extended here beyond 6Ps5's stating of a rule in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:w1-A",
        "description": "Chose \\(7m + 3\\)",
        "rootCause": "Wrong Value Reported — Picked the expression whose \\(7\\) is written first, taking position rather than role; here \\(7\\) multiplies m, so its constant is \\(3\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-DEGREE:w1-B",
        "description": "Chose 7m",
        "rootCause": "Coefficient, Term or Degree Misread — Took the \\(7\\) wherever it appeared; in 7m the \\(7\\) is a coefficient, and this expression has no constant term at all.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G6-DEGREE:w1-D",
        "description": "Chose m/\\(7\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Took the \\(7\\) below the line as a constant; there the \\(7\\) divides m, and this expression has no constant term.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Which bracket expands to \\(6n + 12\\)?",
    "options": [
      {
        "text": "\\(6(n + 12)\\)",
        "correct": false,
        "feedback": "Chose \\(6(n + 12)\\). Copied the \\(12\\) straight into the bracket; expanding it gives \\(6 × 12 = 72\\), so the bracket would be \\(6n + 72\\).",
        "misconceptionId": "G6-SOLVEORDER:w2-A"
      },
      {
        "text": "\\(2(n + 6)\\)",
        "correct": false,
        "feedback": "Chose \\(2(n + 6)\\). Exchanged the multiplier and the number inside; expanding gives \\(2n + 12\\), and the letter term is then wrong.",
        "misconceptionId": "G6-OTHER:w2-B"
      },
      {
        "text": "\\(6(n + 6)\\)",
        "correct": false,
        "feedback": "Chose \\(6(n + 6)\\). Halved the \\(12\\) instead of dividing it by the multiplier \\(6\\); expanding gives \\(6 × 6 = 36\\), that is \\(6n + 36\\).",
        "misconceptionId": "G6-OPSWAP:w2-C"
      },
      {
        "text": "\\(6(n + 2)\\)",
        "correct": true,
        "feedback": "Correct. the \\(6\\) multiplies the \\(n\\) to give \\(6n\\), and \\(6 × 2 = 12\\), so \\(6(n + 2)\\) expands to \\(6n + 12\\)."
      }
    ],
    "retryHint": "Multiply out each bracket offered and compare both terms with \\(6n + 12\\).",
    "backward": "New in this chapter; no Stage 6 source covers expanding a bracket that holds a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEORDER:w2-A",
        "description": "Chose \\(6(n + 12)\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Copied the \\(12\\) straight into the bracket; expanding it gives \\(6 × 12 = 72\\), so the bracket would be \\(6n + 72\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G6-OTHER:w2-B",
        "description": "Chose \\(2(n + 6)\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Exchanged the multiplier and the number inside; expanding gives \\(2n + 12\\), and the letter term is then wrong.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OPSWAP:w2-C",
        "description": "Chose \\(6(n + 6)\\)",
        "rootCause": "Wrong Operation Substituted — Halved the \\(12\\) instead of dividing it by the multiplier \\(6\\); expanding gives \\(6 × 6 = 36\\), that is \\(6n + 36\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Which wording matches \\(5m − 4\\)?",
    "options": [
      {
        "text": "\\(4\\) fewer than five times m",
        "correct": true,
        "feedback": "Correct. 5m is five times m, and the minus takes \\(4\\) from it, so it reads \\(4\\) fewer than five times m."
      },
      {
        "text": "Five times \\(4\\) fewer than m",
        "correct": false,
        "feedback": "Chose Five times \\(4\\) fewer than m. Subtracted first and multiplied afterwards; that wording is \\(5(m − 4)\\), which takes away \\(20\\).",
        "misconceptionId": "G6-SOLVEORDER:w3-B"
      },
      {
        "text": "\\(5\\) fewer than four times m",
        "correct": false,
        "feedback": "Chose \\(5\\) fewer than four times m. Exchanged the \\(5\\) and the \\(4\\); that wording is \\(4m − 5\\), a different expression.",
        "misconceptionId": "G6-WRONGOP:w3-C"
      },
      {
        "text": "Five times m, then \\(4\\) more",
        "correct": false,
        "feedback": "Chose Five times m, then \\(4\\) more. Added \\(4\\) where the sign subtracts; that wording is \\(5m + 4\\).",
        "misconceptionId": "G6-SIGN:w3-D"
      }
    ],
    "retryHint": "Decide which numeral multiplies the letter before you read the rest.",
    "backward": "6Ps5, making a rule with letters, from earlier years, covers a simple expression built from one letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEORDER:w3-B",
        "description": "Chose Five times \\(4\\) fewer than m",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Subtracted first and multiplied afterwards; that wording is \\(5(m − 4)\\), which takes away \\(20\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G6-WRONGOP:w3-C",
        "description": "Chose \\(5\\) fewer than four times m",
        "rootCause": "Wrong Operation Substituted — Exchanged the \\(5\\) and the \\(4\\); that wording is \\(4m − 5\\), a different expression.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SIGN:w3-D",
        "description": "Chose Five times m, then \\(4\\) more",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(4\\) where the sign subtracts; that wording is \\(5m + 4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which equation has \\(m = 6\\) as its solution?",
    "options": [
      {
        "text": "\\(4m = 10\\)",
        "correct": false,
        "feedback": "Chose \\(4m = 10\\). Added the coefficient to the value instead of multiplying: \\(4 + 6 = 10\\), but 4m with \\(m = 6\\) is \\(24\\).",
        "misconceptionId": "G6-OPSWAP:w4-A"
      },
      {
        "text": "\\(4m = 24\\)",
        "correct": true,
        "feedback": "Correct. 4m with \\(m = 6\\) is \\(4 × 6 = 24\\), so both sides come to \\(24\\)."
      },
      {
        "text": "\\(m + 4 = 24\\)",
        "correct": false,
        "feedback": "Chose \\(m + 4 = 24\\). Read 4m as \\(m + 4\\); that equation is true at \\(m = 20\\), not at \\(m = 6\\).",
        "misconceptionId": "G6-NOTATION:w4-C"
      },
      {
        "text": "\\(\\frac{m}{4} = 24\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{m}{4} = 24\\). Read the division as a multiplication and checked \\(4 × 6 = 24\\); m/\\(4\\) with \\(m = 6\\) means \\(6 ÷ 4\\).",
        "misconceptionId": "G6-OTHER:w4-D"
      }
    ],
    "retryHint": "Put \\(6\\) in place of m in each option and work out its left side.",
    "backward": "No Stage 6 source — solving by inverse operations is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w4-A",
        "description": "Chose \\(4m = 10\\)",
        "rootCause": "Wrong Operation Substituted — Added the coefficient to the value instead of multiplying: \\(4 + 6 = 10\\), but 4m with \\(m = 6\\) is \\(24\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-NOTATION:w4-C",
        "description": "Chose \\(m + 4 = 24\\)",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Read 4m as \\(m + 4\\); that equation is true at \\(m = 20\\), not at \\(m = 6\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G6-OTHER:w4-D",
        "description": "Chose \\(\\frac{m}{4} = 24\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read the division as a multiplication and checked \\(4 × 6 = 24\\); m/\\(4\\) with \\(m = 6\\) means \\(6 ÷ 4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "Complete the table for \\(3n + 5\\). \\(n = 2\\): \\(11\\); \\(n = 9\\): \\(32\\); \\(n = 12\\): ☐",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Added the coefficient to the value, \\(3 + 12 = 15\\), then added \\(5\\) to get \\(20\\); \\(3n\\) is \\(3 × 12 = 36\\), so the value is \\(36 + 5 = 41\\).",
        "misconceptionId": "G6-MULTALL:w5-A"
      },
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). Multiplied the constant as well by working \\(3 × (12 + 5) = 51\\); only \\(n\\) is multiplied by \\(3\\), so the value is \\(36 + 5 = 41\\).",
        "misconceptionId": "G6-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(41\\)",
        "correct": true,
        "feedback": "Correct. \\(3n\\) at \\(n = 12\\) is \\(3 × 12 = 36\\), and \\(36 + 5 = 41\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Multiplied \\(3 × 12 = 36\\) and left the + \\(5\\) out; the constant belongs in the value, so it is \\(36 + 5 = 41\\).",
        "misconceptionId": "G6-CONSTDROP:w5-D"
      }
    ],
    "retryHint": "Multiply the input by the coefficient first, then deal with the constant.",
    "backward": "New in this chapter; no Stage 6 source covers putting a number into an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTALL:w5-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added the coefficient to the value, \\(3 + 12 = 15\\), then added \\(5\\) to get \\(20\\); \\(3n\\) is \\(3 × 12 = 36\\), so the value is \\(36 + 5 = 41\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w5-B",
        "description": "Chose \\(51\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the constant as well by working \\(3 × (12 + 5) = 51\\); only \\(n\\) is multiplied by \\(3\\), so the value is \\(36 + 5 = 41\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-CONSTDROP:w5-D",
        "description": "Chose \\(36\\)",
        "rootCause": "Constant Term Left Out of the Answer — Multiplied \\(3 × 12 = 36\\) and left the + \\(5\\) out; the constant belongs in the value, so it is \\(36 + 5 = 41\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which expression has the same value as \\(3(x + 5)\\) at \\(x = 2\\)?",
    "options": [
      {
        "text": "\\(3x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(3x + 5\\). Multiplied only the \\(x\\) by \\(3\\) and left the \\(5\\), so at \\(x = 2\\) it gives \\(6 + 5 = 11\\), not \\(21\\).",
        "misconceptionId": "G6-PARTIAL:w6-A"
      },
      {
        "text": "\\(3x + 8\\)",
        "correct": false,
        "feedback": "Chose \\(3x + 8\\). Added the \\(3\\) and the \\(5\\) instead of multiplying, so at \\(x = 2\\) it gives \\(6 + 8 = 14\\), not \\(21\\).",
        "misconceptionId": "G6-OPSWAP:w6-B"
      },
      {
        "text": "\\(8x\\)",
        "correct": false,
        "feedback": "Chose \\(8x\\). Collected the \\(3\\) and the \\(5\\) into one coefficient, so at \\(x = 2\\) it gives \\(8 × 2 = 16\\), not \\(21\\).",
        "misconceptionId": "G6-DEGREE:w6-C"
      },
      {
        "text": "\\(3x + 15\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(3x + 15\\), and at \\(x = 2\\) both it and \\(3(2 + 5)\\) equal \\(21\\)."
      }
    ],
    "retryHint": "Work out \\(3(x + 5)\\) at \\(x = 2\\) first, then test each option at \\(x = 2\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:w6-A",
        "description": "Chose \\(3x + 5\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the \\(x\\) by \\(3\\) and left the \\(5\\), so at \\(x = 2\\) it gives \\(6 + 5 = 11\\), not \\(21\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-OPSWAP:w6-B",
        "description": "Chose \\(3x + 8\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) and the \\(5\\) instead of multiplying, so at \\(x = 2\\) it gives \\(6 + 8 = 14\\), not \\(21\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-DEGREE:w6-C",
        "description": "Chose \\(8x\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Collected the \\(3\\) and the \\(5\\) into one coefficient, so at \\(x = 2\\) it gives \\(8 × 2 = 16\\), not \\(21\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "C = \\(3n + 20\\) gives cost in ₹. Find C when \\(n = 9\\).",
    "options": [
      {
        "text": "C = ₹\\(47\\)",
        "correct": true,
        "feedback": "Correct. \\(3n\\) at \\(n = 9\\) is \\(3 × 9 = 27\\), and C = \\(27 + 20 =\\) ₹\\(47\\)."
      },
      {
        "text": "C = ₹\\(32\\)",
        "correct": false,
        "feedback": "Chose C = ₹\\(32\\). Added the \\(3\\) to the value instead of multiplying, \\(3 + 9 = 12\\), then \\(12 + 20 = 32\\); \\(3n\\) is \\(27\\), so C = ₹\\(47\\).",
        "misconceptionId": "G6-OPSWAP:w7-B"
      },
      {
        "text": "C = ₹\\(27\\)",
        "correct": false,
        "feedback": "Chose C = ₹\\(27\\). Worked \\(3 × 9 = 27\\) and left the + \\(20\\) out; the formula adds \\(20\\), so C = \\(27 + 20 =\\) ₹\\(47\\).",
        "misconceptionId": "G6-CONSTDROP:w7-C"
      },
      {
        "text": "C = ₹\\(87\\)",
        "correct": false,
        "feedback": "Chose C = ₹\\(87\\). Added inside first and worked \\(3 × (9 + 20) = 87\\); only \\(n\\) is multiplied by \\(3\\), so C = \\(27 + 20 =\\) ₹\\(47\\).",
        "misconceptionId": "G6-MULTALL:w7-D"
      }
    ],
    "retryHint": "Find the part that the coefficient makes before you add the fixed amount.",
    "backward": "New in this chapter; no Stage 6 source covers putting a number into a formula.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w7-B",
        "description": "Chose C = ₹\\(32\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) to the value instead of multiplying, \\(3 + 9 = 12\\), then \\(12 + 20 = 32\\); \\(3n\\) is \\(27\\), so C = ₹\\(47\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-CONSTDROP:w7-C",
        "description": "Chose C = ₹\\(27\\)",
        "rootCause": "Constant Term Left Out of the Answer — Worked \\(3 × 9 = 27\\) and left the + \\(20\\) out; the formula adds \\(20\\), so C = \\(27 + 20 =\\) ₹\\(47\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-MULTALL:w7-D",
        "description": "Chose C = ₹\\(87\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added inside first and worked \\(3 × (9 + 20) = 87\\); only \\(n\\) is multiplied by \\(3\\), so C = \\(27 + 20 =\\) ₹\\(47\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which claim is true for every \\(n\\)?",
    "options": [
      {
        "text": "\\(3(n + 2) = 3n + 2\\)",
        "correct": false,
        "feedback": "Chose \\(3(n + 2) = 3n + 2\\). Multiplied only the \\(n\\) by \\(3\\) and left the \\(2\\), so at \\(n = 1\\) the sides are \\(9\\) and \\(5\\).",
        "misconceptionId": "G6-INCOMPLETE:w8-A"
      },
      {
        "text": "\\(4(n + 1) = 4n + 4\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(4n + 4\\), so both sides match at every \\(n\\); at \\(n = 1\\) both are \\(8\\)."
      },
      {
        "text": "\\(n + 5 = 5n\\)",
        "correct": false,
        "feedback": "Chose \\(n + 5 = 5n\\). Read \\(n + 5\\) as if it were \\(5\\) lots of \\(n\\), so at \\(n = 1\\) the sides are \\(6\\) and \\(5\\).",
        "misconceptionId": "G6-OTHER:w8-C"
      },
      {
        "text": "\\(2n = n + 2\\)",
        "correct": false,
        "feedback": "Chose \\(2n = n + 2\\). Read \\(n + 2\\) as \\(2\\) lots of \\(n\\), swapping the plus for a product, so at \\(n = 1\\) the sides are \\(2\\) and \\(3\\).",
        "misconceptionId": "G6-SWAP:w8-D"
      }
    ],
    "retryHint": "Put the same value of \\(n\\) into both sides of each claim, then try a second value.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w8-A",
        "description": "Chose \\(3(n + 2) = 3n + 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(n\\) by \\(3\\) and left the \\(2\\), so at \\(n = 1\\) the sides are \\(9\\) and \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:w8-C",
        "description": "Chose \\(n + 5 = 5n\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(n + 5\\) as if it were \\(5\\) lots of \\(n\\), so at \\(n = 1\\) the sides are \\(6\\) and \\(5\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-SWAP:w8-D",
        "description": "Chose \\(2n = n + 2\\)",
        "rootCause": "Values Swapped (Order Confused) — Read \\(n + 2\\) as \\(2\\) lots of \\(n\\), swapping the plus for a product, so at \\(n = 1\\) the sides are \\(2\\) and \\(3\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "Which is right about \\(4s + 3\\) at \\(s = 2\\) and at \\(s = 5\\)?",
    "options": [
      {
        "text": "It is \\(11\\) both times.",
        "correct": false,
        "feedback": "Chose It is \\(11\\) both times. Kept the letter at \\(2\\) after using it once, so the second value copied the first; s may hold any number, and at \\(s = 5\\) the value is \\(4 × 5 + 3 = 23\\).",
        "misconceptionId": "G6-SOLVEORDER:d1-A"
      },
      {
        "text": "It is \\(11\\) and \\(23\\).",
        "correct": true,
        "feedback": "Correct. At \\(s = 2\\) the value is \\(4 × 2 + 3 = 11\\), and at \\(s = 5\\) it is \\(4 × 5 + 3 = 23\\); the letter holds a different number each time."
      },
      {
        "text": "It is \\(9\\) and \\(12\\).",
        "correct": false,
        "feedback": "Chose It is \\(9\\) and \\(12\\). Read 4s as \\(4\\) added to s, giving \\(4 + 2 + 3 = 9\\) and \\(4 + 5 + 3 = 12\\); 4s means \\(4\\) times s.",
        "misconceptionId": "G6-WRONGOP:d1-C"
      },
      {
        "text": "It is \\(20\\) and \\(32\\).",
        "correct": false,
        "feedback": "Chose It is \\(20\\) and \\(32\\). Multiplied the \\(3\\) by \\(4\\) as well, giving \\(4 × (2 + 3) = 20\\) and \\(4 × (5 + 3) = 32\\); only s is multiplied by \\(4\\), and the \\(3\\) is added after.",
        "misconceptionId": "G6-INCOMPLETE:d1-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number in an expression such as \\(2n + 5\\), extended here beyond stating a rule to finding its value at two numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEORDER:d1-A",
        "description": "Chose It is \\(11\\) both times.",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Kept the letter at \\(2\\) after using it once, so the second value copied the first; s may hold any number, and at \\(s = 5\\) the value is \\(4 × 5 + 3 = 23\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G6-WRONGOP:d1-C",
        "description": "Chose It is \\(9\\) and \\(12\\).",
        "rootCause": "Wrong Operation Substituted — Read 4s as \\(4\\) added to s, giving \\(4 + 2 + 3 = 9\\) and \\(4 + 5 + 3 = 12\\); 4s means \\(4\\) times s.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d1-D",
        "description": "Chose It is \\(20\\) and \\(32\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the \\(3\\) by \\(4\\) as well, giving \\(4 × (2 + 3) = 20\\) and \\(4 × (5 + 3) = 32\\); only s is multiplied by \\(4\\), and the \\(3\\) is added after.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Simplify \\(2(x + 3) + 4x\\).",
    "options": [
      {
        "text": "\\(6x + 6\\)",
        "correct": true,
        "feedback": "Correct. \\(2(x + 3) = 2x + 6\\), then \\(2x + 4x = 6x\\), so the answer is \\(6x + 6\\)."
      },
      {
        "text": "\\(6x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(6x + 3\\). Expanded the bracket as \\(2x + 3\\), multiplying only the \\(x\\), then collected \\(2x + 4x\\) correctly; the \\(3\\) must be multiplied too, giving \\(6\\).",
        "misconceptionId": "G6-PARTIAL:d2-B"
      },
      {
        "text": "\\(12x\\)",
        "correct": false,
        "feedback": "Chose \\(12x\\). Swept the \\(6\\) in with the \\(x\\) terms after expanding, \\(2 + 6 + 4 = 12\\); the \\(6\\) counts no \\(x\\) and stays separate.",
        "misconceptionId": "G6-MULTIPLES:d2-C"
      },
      {
        "text": "\\(5x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(5x + 3\\). Removed the bracket without multiplying anything, leaving \\(x + 3 + 4x\\); the \\(2\\) multiplies both terms inside.",
        "misconceptionId": "G6-INCOMPLETE:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers expanding a bracket that holds a letter.",
    "forward": "Later in this chapter the same expanding step opens the bracket in an equation such as \\(2(x + 3) = 16\\).",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:d2-B",
        "description": "Chose \\(6x + 3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Expanded the bracket as \\(2x + 3\\), multiplying only the \\(x\\), then collected \\(2x + 4x\\) correctly; the \\(3\\) must be multiplied too, giving \\(6\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d2-C",
        "description": "Chose \\(12x\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Swept the \\(6\\) in with the \\(x\\) terms after expanding, \\(2 + 6 + 4 = 12\\); the \\(6\\) counts no \\(x\\) and stays separate.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d2-D",
        "description": "Chose \\(5x + 3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Removed the bracket without multiplying anything, leaving \\(x + 3 + 4x\\); the \\(2\\) multiplies both terms inside.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "C = \\(4n + 10\\) is the cost in ₹ of \\(n\\) tickets. Which is right?",
    "options": [
      {
        "text": "Each ticket costs ₹\\(4\\); \\(5\\) tickets cost ₹\\(20\\).",
        "correct": false,
        "feedback": "Chose Each ticket costs ₹\\(4\\); \\(5\\) tickets cost ₹\\(20\\). Left out the fixed ₹\\(10\\), so only \\(4 × 5 = 20\\) was counted; the \\(10\\) is added to the cost of the tickets, giving \\(30\\).",
        "misconceptionId": "G6-CONSTDROP:d3-A"
      },
      {
        "text": "Each ticket costs ₹\\(10\\); \\(5\\) tickets cost ₹\\(54\\).",
        "correct": false,
        "feedback": "Chose Each ticket costs ₹\\(10\\); \\(5\\) tickets cost ₹\\(54\\). Swapped the \\(4\\) and the \\(10\\), so \\(10 × 5 + 4 = 54\\); the number in front of \\(n\\) is the price of one ticket.",
        "misconceptionId": "G6-SWAP:d3-B"
      },
      {
        "text": "Each ticket costs ₹\\(4\\); \\(5\\) tickets cost ₹\\(70\\).",
        "correct": false,
        "feedback": "Chose Each ticket costs ₹\\(4\\); \\(5\\) tickets cost ₹\\(70\\). Added \\(4\\) and \\(10\\) before multiplying by \\(5\\), so \\((4 + 10) × 5 = 70\\); only the \\(4\\) is multiplied by \\(n\\), and the \\(10\\) is added once.",
        "misconceptionId": "G6-REARRANGE:d3-C"
      },
      {
        "text": "Each ticket costs ₹\\(4\\); \\(5\\) tickets cost ₹\\(30\\).",
        "correct": true,
        "feedback": "Correct. In \\(4n\\) each ticket adds ₹\\(4\\) and the \\(10\\) is a fixed amount, so for \\(5\\) tickets C = \\(4 × 5 + 10 = 30\\)."
      }
    ],
    "backward": "6Ps5, making a rule with letters, from earlier years, covers a letter standing for a number in a rule such as \\(2n + 5\\), extended here beyond that to reading the parts of a cost formula and using it.",
    "forward": "Chapter 11 states area and volume formulae, where every letter must be named before the formula is used.",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTDROP:d3-A",
        "description": "Chose Each ticket costs ₹\\(4\\); \\(5\\) tickets cost ₹\\(20\\).",
        "rootCause": "Constant Term Left Out of the Answer — Left out the fixed ₹\\(10\\), so only \\(4 × 5 = 20\\) was counted; the \\(10\\) is added to the cost of the tickets, giving \\(30\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-SWAP:d3-B",
        "description": "Chose Each ticket costs ₹\\(10\\); \\(5\\) tickets cost ₹\\(54\\).",
        "rootCause": "Values Swapped (Order Confused) — Swapped the \\(4\\) and the \\(10\\), so \\(10 × 5 + 4 = 54\\); the number in front of \\(n\\) is the price of one ticket.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-REARRANGE:d3-C",
        "description": "Chose Each ticket costs ₹\\(4\\); \\(5\\) tickets cost ₹\\(70\\).",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(4\\) and \\(10\\) before multiplying by \\(5\\), so \\((4 + 10) × 5 = 70\\); only the \\(4\\) is multiplied by \\(n\\), and the \\(10\\) is added once.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "A number doubled, plus \\(5\\), is \\(21\\). Which equation and solution fit?",
    "options": [
      {
        "text": "\\(x + 5 = 21\\), so \\(x = 16\\)",
        "correct": false,
        "feedback": "Chose \\(x + 5 = 21\\), so \\(x = 16\\). Left out the doubling, so \\(x + 5 = 21\\) gave \\(21 − 5 = 16\\); the number is doubled first, so \\(16\\) is the value of \\(2x\\) and not of \\(x\\).",
        "misconceptionId": "G6-CONSTDROP:d4-A"
      },
      {
        "text": "\\(2x − 5 = 21\\), so \\(x = 13\\)",
        "correct": false,
        "feedback": "Chose \\(2x − 5 = 21\\), so \\(x = 13\\). Built a subtraction where the words add \\(5\\), then solved that equation correctly: \\(2x = 21 + 5 = 26\\) and \\(x = 13\\); but \\(2 × 13 + 5\\) is \\(31\\).",
        "misconceptionId": "G6-OTHER:d4-B"
      },
      {
        "text": "\\(2x + 5 = 21\\), so \\(x = 8\\)",
        "correct": true,
        "feedback": "Correct. Doubling gives \\(2x\\) and adding \\(5\\) gives \\(2x + 5 = 21\\), so \\(2x = 21 − 5 = 16\\) and \\(x = 8\\)."
      },
      {
        "text": "\\(2x + 5 = 21\\), so \\(x = 18\\)",
        "correct": false,
        "feedback": "Chose \\(2x + 5 = 21\\), so \\(x = 18\\). Built the equation correctly and took the \\(5\\) away to reach \\(16\\), then added \\(2\\) instead of dividing by \\(2\\); \\(16 ÷ 2 = 8\\).",
        "misconceptionId": "G6-OPSWAP:d4-D"
      }
    ],
    "backward": "6Ps6 — making sense of and representing a word problem, from earlier years, extended here beyond representing it to solving the equation.",
    "forward": "Grade \\(6\\) Chapter 8 states rules for patterns using the same letter for a number.",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTDROP:d4-A",
        "description": "Chose \\(x + 5 = 21\\), so \\(x = 16\\)",
        "rootCause": "Constant Term Left Out of the Answer — Left out the doubling, so \\(x + 5 = 21\\) gave \\(21 − 5 = 16\\); the number is doubled first, so \\(16\\) is the value of \\(2x\\) and not of \\(x\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-OTHER:d4-B",
        "description": "Chose \\(2x − 5 = 21\\), so \\(x = 13\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Built a subtraction where the words add \\(5\\), then solved that equation correctly: \\(2x = 21 + 5 = 26\\) and \\(x = 13\\); but \\(2 × 13 + 5\\) is \\(31\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OPSWAP:d4-D",
        "description": "Chose \\(2x + 5 = 21\\), so \\(x = 18\\)",
        "rootCause": "Wrong Operation Substituted — Built the equation correctly and took the \\(5\\) away to reach \\(16\\), then added \\(2\\) instead of dividing by \\(2\\); \\(16 ÷ 2 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "Find the value of \\(3(n + 2) − n\\) when \\(n = 10\\).",
    "options": [
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Multiplied only the first term inside the bracket, \\(3 × 10 = 30\\), then added \\(2\\) and took off \\(10\\) to get \\(22\\); the bracket is worked out first, giving \\(36 − 10 = 26\\).",
        "misconceptionId": "G6-PARTIAL:d5-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Worked \\(3 × 12 = 36\\) and left the − \\(n\\) out; \\(n\\) is subtracted at the end, so the value is \\(36 − 10 = 26\\).",
        "misconceptionId": "G6-CONSTDROP:d5-B"
      },
      {
        "text": "\\(26\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(10 + 2 = 12\\), then \\(3 × 12 = 36\\), and \\(36 − 10 = 26\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Subtracted \\(n\\) inside the bracket first, \\(10 + 2 − 10 = 2\\), then multiplied by \\(3\\) to get \\(6\\); only the bracket's own terms are inside, so it is \\(36 − 10 = 26\\).",
        "misconceptionId": "G6-SCOPE:d5-D"
      }
    ],
    "backward": "6Nc22, the laws of arithmetic, from Stage 6, for the order of operations, extended here beyond numbers to an expression with a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:d5-A",
        "description": "Chose \\(22\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplied only the first term inside the bracket, \\(3 × 10 = 30\\), then added \\(2\\) and took off \\(10\\) to get \\(22\\); the bracket is worked out first, giving \\(36 − 10 = 26\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-CONSTDROP:d5-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Constant Term Left Out of the Answer — Worked \\(3 × 12 = 36\\) and left the − \\(n\\) out; \\(n\\) is subtracted at the end, so the value is \\(36 − 10 = 26\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-SCOPE:d5-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Bracket Scope Misjudged (What the Bracket Covers) — Subtracted \\(n\\) inside the bracket first, \\(10 + 2 − 10 = 2\\), then multiplied by \\(3\\) to get \\(6\\); only the bracket's own terms are inside, so it is \\(36 − 10 = 26\\).",
        "remediation": "A number outside a bracket multiplies every term inside; something added after the bracket is not multiplied. Decide what belongs inside before writing it."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "\\(3n + 6 = 69\\). Find the value of \\(2n\\).",
    "options": [
      {
        "text": "\\(42\\)",
        "correct": true,
        "feedback": "Correct. \\(3n = 69 − 6 = 63\\), so \\(n = 21\\) and \\(2n = 42\\)."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Stopped at the value of \\(n\\) and never doubled it, so \\(n = 21\\) was given as the answer; \\(2n = 2 × 21 = 42\\).",
        "misconceptionId": "G6-SOLVEEND:d6-B"
      },
      {
        "text": "\\(46\\)",
        "correct": false,
        "feedback": "Chose \\(46\\). Divided \\(69\\) by \\(3\\) and left the \\(6\\) alone, so \\(n\\) became \\(23\\) and \\(2 × 23 = 46\\); the \\(6\\) comes off first, giving \\(63\\).",
        "misconceptionId": "G6-CONSTDROP:d6-C"
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). Added the \\(6\\) instead of subtracting it, so \\(69 + 6 = 75\\), \\(n = 25\\) and \\(2 × 25 = 50\\); subtracting gives \\(n = 21\\).",
        "misconceptionId": "G6-OPSWAP:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEEND:d6-B",
        "description": "Chose \\(21\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Stopped at the value of \\(n\\) and never doubled it, so \\(n = 21\\) was given as the answer; \\(2n = 2 × 21 = 42\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-CONSTDROP:d6-C",
        "description": "Chose \\(46\\)",
        "rootCause": "Constant Term Left Out of the Answer — Divided \\(69\\) by \\(3\\) and left the \\(6\\) alone, so \\(n\\) became \\(23\\) and \\(2 × 23 = 46\\); the \\(6\\) comes off first, giving \\(63\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-OPSWAP:d6-D",
        "description": "Chose \\(50\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(6\\) instead of subtracting it, so \\(69 + 6 = 75\\), \\(n = 25\\) and \\(2 × 25 = 50\\); subtracting gives \\(n = 21\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "\\(n = 5\\). Write \\(3\\) times \\(n\\) the usual way, then find its value.",
    "options": [
      {
        "text": "\\(35\\), the two digits joined.",
        "correct": false,
        "feedback": "Chose \\(35\\), the two digits joined. Joined the \\(3\\) and the \\(5\\) into one number; the letter stands for \\(5\\), and \\(3n\\) means \\(3\\) times \\(n\\), which is \\(15\\).",
        "misconceptionId": "G6-WRONGOP:d7-A"
      },
      {
        "text": "\\(3n\\), which is \\(15\\).",
        "correct": true,
        "feedback": "Correct. A numeral in front of a letter, with no sign, means multiply, so \\(3\\) times \\(n\\) is \\(3n\\), and \\(3 × 5 = 15\\)."
      },
      {
        "text": "\\(3 + n\\), which is \\(8\\).",
        "correct": false,
        "feedback": "Chose \\(3 + n\\), which is \\(8\\). Added the two symbols because they sit side by side, so \\(3 + 5 = 8\\); side by side means multiply, so \\(3\\) times \\(n\\) is \\(3n\\).",
        "misconceptionId": "G6-NOTATION:d7-C"
      },
      {
        "text": "\\(3n\\), which is \\(8\\).",
        "correct": false,
        "feedback": "Chose \\(3n\\), which is \\(8\\). Wrote \\(3n\\) correctly but found its value by adding, so \\(3 + 5 = 8\\); \\(3n\\) means \\(3 × 5 = 15\\).",
        "misconceptionId": "G6-NOTATION:d7-D"
      }
    ],
    "backward": "6Nc22 from Stage 6 covers the commutative law over numbers, extended here beyond numbers to a product of a numeral and a letter, and its value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d7-A",
        "description": "Chose \\(35\\), the two digits joined.",
        "rootCause": "Wrong Operation Substituted — Joined the \\(3\\) and the \\(5\\) into one number; the letter stands for \\(5\\), and \\(3n\\) means \\(3\\) times \\(n\\), which is \\(15\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-NOTATION:d7-C",
        "description": "Chose \\(3 + n\\), which is \\(8\\).",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Added the two symbols because they sit side by side, so \\(3 + 5 = 8\\); side by side means multiply, so \\(3\\) times \\(n\\) is \\(3n\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G6-NOTATION:d7-D",
        "description": "Chose \\(3n\\), which is \\(8\\).",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Wrote \\(3n\\) correctly but found its value by adding, so \\(3 + 5 = 8\\); \\(3n\\) means \\(3 × 5 = 15\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Simplify \\(7x + 2y − 3x\\). Which line is first wrong? Line \\(1\\): \\(7x − 3x + 2y\\) Line \\(2\\): \\(4x + 2y\\) Line \\(3\\): \\(6xy\\)",
    "options": [
      {
        "text": "Line \\(1\\): \\(7x − 3x + 2y\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\): \\(7x − 3x + 2y\\). Read the reordering as the mistake because the terms moved; moving terms with their signs changes nothing, as \\(7x − 3x + 2y\\) is the same expression.",
        "misconceptionId": "G6-SIGN:d8-A"
      },
      {
        "text": "Line \\(2\\): \\(4x + 2y\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\): \\(4x + 2y\\). Judged the correct collection to be the error; \\(7x − 3x = 4x\\) is right, and \\(2y\\) is left alone because it is unlike.",
        "misconceptionId": "G6-LINEJUDGE:d8-B"
      },
      {
        "text": "No line is wrong",
        "correct": false,
        "feedback": "Chose No line is wrong. Accepted \\(4x + 2y\\) becoming \\(6xy\\), adding \\(4\\) and \\(2\\) across two different letters; only terms with the same letter may be collected.",
        "misconceptionId": "G6-ALWAYSTRUE:d8-C"
      },
      {
        "text": "Line \\(3\\): \\(6xy\\)",
        "correct": true,
        "feedback": "Correct. \\(4x\\) and \\(2y\\) are unlike, so they cannot be joined; the simplest form is \\(4x + 2y\\) and Line \\(3\\) is where it first goes wrong."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d8-A",
        "description": "Chose Line \\(1\\): \\(7x − 3x + 2y\\)",
        "rootCause": "Sign Error (Negative Numbers) — Read the reordering as the mistake because the terms moved; moving terms with their signs changes nothing, as \\(7x − 3x + 2y\\) is the same expression.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d8-B",
        "description": "Chose Line \\(2\\): \\(4x + 2y\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Judged the correct collection to be the error; \\(7x − 3x = 4x\\) is right, and \\(2y\\) is left alone because it is unlike.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:d8-C",
        "description": "Chose No line is wrong",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted \\(4x + 2y\\) becoming \\(6xy\\), adding \\(4\\) and \\(2\\) across two different letters; only terms with the same letter may be collected.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "A pen costs ₹\\(5\\) more than twice a pencil's. Which line is first wrong? Line \\(1\\): Let \\(p\\) be the cost of one pencil in rupees. Line \\(2\\): Five rupees more than \\(p\\) is \\(p + 5\\). Line \\(3\\): Twice that is \\(2(p + 5)\\). Line \\(4\\): So the pen costs \\(2p + 10\\) rupees.",
    "options": [
      {
        "text": "Line \\(1\\), choosing the letter",
        "correct": false,
        "feedback": "Chose Line \\(1\\), choosing the letter. Rejected the choice of letter; naming \\(p\\) for one pencil's cost is exactly what a letter is for, so Line \\(1\\) is sound.",
        "misconceptionId": "G6-LINEJUDGE:d9-A"
      },
      {
        "text": "Line \\(4\\), the pen's cost",
        "correct": false,
        "feedback": "Chose Line \\(4\\), the pen's cost. Checked the bracket and judged it wrong; at \\(p = 7\\), \\(2(p + 5)\\) gives \\(24\\) and \\(2p + 10\\) gives \\(24\\), so Line \\(4\\) follows from Line \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:d9-B"
      },
      {
        "text": "Line \\(3\\), the doubling",
        "correct": false,
        "feedback": "Chose Line \\(3\\), the doubling. Judged the doubling wrong; doubling \\(p + 5\\) really does give \\(2(p + 5)\\), so Line \\(3\\) follows from Line \\(2\\).",
        "misconceptionId": "G6-LINEJUDGE:d9-C"
      },
      {
        "text": "Line \\(2\\), the five rupees more",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) adds ₹\\(5\\) before doubling, but the pen is ₹\\(5\\) more than \\(2p\\), so the cost is \\(2p + 5\\)."
      }
    ],
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, covers representing this cost in symbols, extended here beyond writing the symbols to finding the first wrong line of a worked translation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d9-A",
        "description": "Chose Line \\(1\\), choosing the letter",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Rejected the choice of letter; naming \\(p\\) for one pencil's cost is exactly what a letter is for, so Line \\(1\\) is sound.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d9-B",
        "description": "Chose Line \\(4\\), the pen's cost",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Checked the bracket and judged it wrong; at \\(p = 7\\), \\(2(p + 5)\\) gives \\(24\\) and \\(2p + 10\\) gives \\(24\\), so Line \\(4\\) follows from Line \\(3\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d9-C",
        "description": "Chose Line \\(3\\), the doubling",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Judged the doubling wrong; doubling \\(p + 5\\) really does give \\(2(p + 5)\\), so Line \\(3\\) follows from Line \\(2\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which value is the root of \\(2n − 6 = 14\\), and why?",
    "options": [
      {
        "text": "\\(n = 4\\), because \\(14 − 6 = 8\\) and \\(8 ÷ 2 = 4\\).",
        "correct": false,
        "feedback": "Chose \\(n = 4\\), on \\(14 − 6 = 8\\) and \\(8 ÷ 2 = 4\\). Subtracted the \\(6\\) that the equation already subtracts; undoing − \\(6\\) adds it, so \\(14 + 6 = 20\\) and \\(20 ÷ 2 = 10\\).",
        "misconceptionId": "G6-REARRANGE:d10-A"
      },
      {
        "text": "\\(n = 13\\), because \\(14 ÷ 2 = 7\\) and \\(7 + 6 = 13\\).",
        "correct": false,
        "feedback": "Chose \\(n = 13\\), on \\(14 ÷ 2 = 7\\) and \\(7 + 6 = 13\\). Divided before undoing the \\(6\\), so the operations came in the wrong order; \\(2 × 13 − 6\\) is \\(20\\).",
        "misconceptionId": "G6-REARRANGE:d10-B"
      },
      {
        "text": "\\(n = 10\\), because \\(2 × 10 − 6 = 14\\).",
        "correct": true,
        "feedback": "Correct. \\(14 + 6 = 20\\) and \\(20 ÷ 2 = 10\\); testing gives \\(2 × 10 − 6 = 14\\)."
      },
      {
        "text": "\\(n = 20\\), because \\(20 − 6 = 14\\).",
        "correct": false,
        "feedback": "Chose \\(n = 20\\), on \\(20 − 6 = 14\\). Dropped the coefficient from the check, so the \\(2\\) was never used; \\(2 × 20 − 6\\) is \\(34\\).",
        "misconceptionId": "G6-DEGREE:d10-D"
      }
    ],
    "backward": "No Stage 6 source — the words solution and root are an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:d10-A",
        "description": "Chose \\(n = 4\\), because \\(14 − 6 = 8\\) and \\(8 ÷ 2 = 4\\).",
        "rootCause": "Inverse Operations Applied in Wrong Order — On \\(14 − 6 = 8\\) and \\(8 ÷ 2 = 4\\).",
        "remediation": "Subtracted the \\(6\\) that the equation already subtracts; undoing − \\(6\\) adds it, so \\(14 + 6 = 20\\) and \\(20 ÷ 2 = 10\\)."
      },
      {
        "misconceptionId": "G6-REARRANGE:d10-B",
        "description": "Chose \\(n = 13\\), because \\(14 ÷ 2 = 7\\) and \\(7 + 6 = 13\\).",
        "rootCause": "Inverse Operations Applied in Wrong Order — On \\(14 ÷ 2 = 7\\) and \\(7 + 6 = 13\\).",
        "remediation": "Divided before undoing the \\(6\\), so the operations came in the wrong order; \\(2 × 13 − 6\\) is \\(20\\)."
      },
      {
        "misconceptionId": "G6-DEGREE:d10-D",
        "description": "Chose \\(n = 20\\), because \\(20 − 6 = 14\\).",
        "rootCause": "Coefficient, Term or Degree Misread — On \\(20 − 6 = 14\\).",
        "remediation": "Dropped the coefficient from the check, so the \\(2\\) was never used; \\(2 × 20 − 6\\) is \\(34\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "\\(4n + 1\\) at \\(n = 10\\) and at \\(n = −3\\): what is the difference?",
    "options": [
      {
        "text": "\\(52\\)",
        "correct": true,
        "feedback": "Correct. At \\(n = 10\\) the value is \\(41\\), at \\(n = −3\\) it is \\(−12 + 1 = −11\\), and \\(41 − (−11) = 41 + 11 = 52\\)."
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). Worked out the first value, \\(40 + 1 = 41\\), and stopped there; the question asks for the difference, which is \\(41 − (−11) = 52\\).",
        "misconceptionId": "G6-WRONGQ:d11-B"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Treated the second value as \\(11\\) instead of \\(−11\\) and worked \\(41 − 11 = 30\\); taking away \\(−11\\) adds \\(11\\), so the difference is \\(52\\).",
        "misconceptionId": "G6-WRONGOP:d11-C"
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Dropped the minus sign before substituting and made the second value \\(4 × 3 + 1 = 13\\), then \\(41 − 13 = 28\\); at \\(n = −3\\) the value is \\(−11\\), so the difference is \\(52\\).",
        "misconceptionId": "G6-SIGN:d11-D"
      }
    ],
    "backward": "From Chapter 2 of this grade, where a negative number is subtracted.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d11-B",
        "description": "Chose \\(41\\)",
        "rootCause": "Wrong Value Reported — Worked out the first value, \\(40 + 1 = 41\\), and stopped there; the question asks for the difference, which is \\(41 − (−11) = 52\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-WRONGOP:d11-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Wrong Operation Substituted — Treated the second value as \\(11\\) instead of \\(−11\\) and worked \\(41 − 11 = 30\\); taking away \\(−11\\) adds \\(11\\), so the difference is \\(52\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SIGN:d11-D",
        "description": "Chose \\(28\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign before substituting and made the second value \\(4 × 3 + 1 = 13\\), then \\(41 − 13 = 28\\); at \\(n = −3\\) the value is \\(−11\\), so the difference is \\(52\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "After simplifying, how do \\(2(n + 3) + n\\) and \\(3n + 6\\) compare?",
    "options": [
      {
        "text": "They are never equal.",
        "correct": false,
        "feedback": "Chose They are never equal. Multiplied only the \\(n\\) by \\(2\\), so the left side became \\(3n + 3\\), always \\(3\\) less than \\(3n + 6\\); the bracket also multiplies the \\(3\\), giving \\(6\\).",
        "misconceptionId": "G6-WORDEXPR:d12-A"
      },
      {
        "text": "They are equal for every \\(n\\).",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(2n + 6\\) and adding \\(n\\) gives \\(3n + 6\\), the same as the right side; at \\(n = 4\\) both sides are \\(18\\)."
      },
      {
        "text": "They are equal only when \\(n = 0\\).",
        "correct": false,
        "feedback": "Chose They are equal only when \\(n = 0\\). Treated the claim as an equation and cancelled \\(3n + 6\\) from both sides, leaving \\(0 = 0\\), then read it as \\(n = 0\\); the sides match at every \\(n\\), and at \\(n = 4\\) both are \\(18\\).",
        "misconceptionId": "G6-REARRANGE:d12-C"
      },
      {
        "text": "They are equal only when \\(n = 1\\).",
        "correct": false,
        "feedback": "Chose They are equal only when \\(n = 1\\). Tested \\(n = 1\\), where both sides give \\(9\\), and stopped; at \\(n = 4\\) both sides give \\(18\\) as well.",
        "misconceptionId": "G6-REARRANGE:d12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding a bracket and then collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORDEXPR:d12-A",
        "description": "Chose They are never equal.",
        "rootCause": "Words Turned Into the Wrong Expression (Wording) — Multiplied only the \\(n\\) by \\(2\\), so the left side became \\(3n + 3\\), always \\(3\\) less than \\(3n + 6\\); the bracket also multiplies the \\(3\\), giving \\(6\\).",
        "remediation": "\"5 less than 3v\" starts from 3v: 3v − 5. \"More\" adds, \"less\" subtracts, \"double\" and \"twice\" multiply by 2, \"a third of\" divides by 3."
      },
      {
        "misconceptionId": "G6-REARRANGE:d12-C",
        "description": "Chose They are equal only when \\(n = 0\\).",
        "rootCause": "Inverse Operations Applied in Wrong Order — Treated the claim as an equation and cancelled \\(3n + 6\\) from both sides, leaving \\(0 = 0\\), then read it as \\(n = 0\\); the sides match at every \\(n\\), and at \\(n = 4\\) both are \\(18\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-REARRANGE:d12-D",
        "description": "Chose They are equal only when \\(n = 1\\).",
        "rootCause": "Inverse Operations Applied in Wrong Order — Tested \\(n = 1\\), where both sides give \\(9\\), and stopped; at \\(n = 4\\) both sides give \\(18\\) as well.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "\\(6x + 7 − 2y\\): how many terms, and its value at \\(x = 2\\), \\(y = 1\\)?",
    "options": [
      {
        "text": "\\(2\\) terms; value \\(17\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) terms; value \\(17\\). Grouped \\(7 − 2y\\) as one term, so the minus sign did not start a new term; the value \\(17\\) is right, but the signs split it into \\(3\\) terms.",
        "misconceptionId": "G6-SIGN:d13-A"
      },
      {
        "text": "\\(3\\) terms; value \\(15\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) terms; value \\(15\\). Gave \\(y\\) the value \\(2\\), which is the value of \\(x\\), so \\(2y\\) became \\(4\\) and \\(12 + 7 − 4 = 15\\); \\(y\\) is \\(1\\), so \\(2y\\) is \\(2\\).",
        "misconceptionId": "G6-OTHER:d13-B"
      },
      {
        "text": "\\(3\\) terms; value \\(17\\)",
        "correct": true,
        "feedback": "Correct. The signs split it into \\(6x\\); \\(7\\) and \\(−2y\\), which is \\(3\\) terms, and the value is \\(6 × 2 + 7 − 2 × 1 = 17\\)."
      },
      {
        "text": "\\(3\\) terms; value \\(21\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) terms; value \\(21\\). Added the last term instead of subtracting it, so \\(12 + 7 + 2 = 21\\); the sign in front of \\(2y\\) is minus, giving \\(12 + 7 − 2 = 17\\).",
        "misconceptionId": "G6-OPSWAP:d13-D"
      }
    ],
    "backward": "The word term has no Stage 6 source; extended here beyond 6Ps5's stating of a rule in letters to counting terms and finding a value.",
    "forward": "Chapter 8 writes a rule for a pattern using these same parts.",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d13-A",
        "description": "Chose \\(2\\) terms; value \\(17\\)",
        "rootCause": "Sign Error (Negative Numbers) — Grouped \\(7 − 2y\\) as one term, so the minus sign did not start a new term; the value \\(17\\) is right, but the signs split it into \\(3\\) terms.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OTHER:d13-B",
        "description": "Chose \\(3\\) terms; value \\(15\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave \\(y\\) the value \\(2\\), which is the value of \\(x\\), so \\(2y\\) became \\(4\\) and \\(12 + 7 − 4 = 15\\); \\(y\\) is \\(1\\), so \\(2y\\) is \\(2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OPSWAP:d13-D",
        "description": "Chose \\(3\\) terms; value \\(21\\)",
        "rootCause": "Wrong Operation Substituted — Added the last term instead of subtracting it, so \\(12 + 7 + 2 = 21\\); the sign in front of \\(2y\\) is minus, giving \\(12 + 7 − 2 = 17\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Simplify \\(2(x + 3) + 3(x + 1)\\).",
    "options": [
      {
        "text": "\\(5x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(5x + 4\\). Multiplied only the letter in each bracket, leaving \\(2x + 3 + 3x + 1\\); the constants must be multiplied as well, giving \\(6\\) and \\(3\\).",
        "misconceptionId": "G6-INCOMPLETE:d14-A"
      },
      {
        "text": "\\(5x + 9\\)",
        "correct": true,
        "feedback": "Correct. \\(2(x + 3) = 2x + 6\\) and \\(3(x + 1) = 3x + 3\\), so \\(5x\\) and \\(6 + 3 = 9\\) give \\(5x + 9\\)."
      },
      {
        "text": "\\(2x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(2x + 4\\). Dropped both brackets without multiplying, leaving \\(x + 3 + x + 1\\); each bracket must be multiplied out first.",
        "misconceptionId": "G6-INCOMPLETE:d14-C"
      },
      {
        "text": "\\(7x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(7x + 9\\). Added each multiplier to the \\(1\\) in front of \\(x\\) instead of multiplying, so \\(3x + 4x = 7x\\); multiplying gives \\(2x + 3x = 5x\\).",
        "misconceptionId": "G6-OPSWAP:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers expanding a bracket that holds a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d14-A",
        "description": "Chose \\(5x + 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the letter in each bracket, leaving \\(2x + 3 + 3x + 1\\); the constants must be multiplied as well, giving \\(6\\) and \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d14-C",
        "description": "Chose \\(2x + 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Dropped both brackets without multiplying, leaving \\(x + 3 + x + 1\\); each bracket must be multiplied out first.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:d14-D",
        "description": "Chose \\(7x + 9\\)",
        "rootCause": "Wrong Operation Substituted — Added each multiplier to the \\(1\\) in front of \\(x\\) instead of multiplying, so \\(3x + 4x = 7x\\); multiplying gives \\(2x + 3x = 5x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Is \\(100 − 8q\\) the change from ₹\\(100\\) for \\(8\\) pens at ₹\\(q\\) each?",
    "options": [
      {
        "text": "Yes, because \\(8\\) pens cost \\(8q\\) and the change is \\(100\\) minus that",
        "correct": true,
        "feedback": "Correct. \\(8\\) pens at ₹\\(q\\) each cost \\(8\\) lots of \\(q\\), which is \\(8q\\), and the change is what is left of the ₹\\(100\\), so \\(100 − 8q\\)."
      },
      {
        "text": "No, because it should be \\(8q − 100\\), the cost minus the ₹\\(100\\)",
        "correct": false,
        "feedback": "Chose No, because it should be \\(8q − 100\\), the cost minus the ₹\\(100\\). Took the ₹\\(100\\) away from the cost, which would show how much more is owed; the change is what is left of the ₹\\(100\\), so \\(100 − 8q\\).",
        "misconceptionId": "G6-SIGN:d15-B"
      },
      {
        "text": "No, because it should be \\(100 − 8 + q\\), as \\(8\\) pens cost \\(8 + q\\)",
        "correct": false,
        "feedback": "Chose No, because it should be \\(100 − 8 + q\\), as \\(8\\) pens cost \\(8 + q\\). Added the \\(8\\) and the \\(q\\) for the cost of the pens; \\(8\\) lots of \\(q\\) is \\(8q\\), so the cost is \\(8q\\).",
        "misconceptionId": "G6-OTHER:d15-C"
      },
      {
        "text": "No, because it should be \\(100 − q\\), as each pen costs \\(q\\)",
        "correct": false,
        "feedback": "Chose No, because it should be \\(100 − q\\), as each pen costs \\(q\\). Counted the cost of one pen only; \\(8\\) pens cost \\(8\\) times as much, which is \\(8q\\).",
        "misconceptionId": "G6-INCOMPLETE:d15-D"
      }
    ],
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, covers representing this cost in symbols.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d15-B",
        "description": "Chose No, because it should be \\(8q − 100\\), the cost minus the ₹\\(100\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took the ₹\\(100\\) away from the cost, which would show how much more is owed; the change is what is left of the ₹\\(100\\), so \\(100 − 8q\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OTHER:d15-C",
        "description": "Chose No, because it should be \\(100 − 8 + q\\), as \\(8\\) pens cost \\(8 + q\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the \\(8\\) and the \\(q\\) for the cost of the pens; \\(8\\) lots of \\(q\\) is \\(8q\\), so the cost is \\(8q\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d15-D",
        "description": "Chose No, because it should be \\(100 − q\\), as each pen costs \\(q\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted the cost of one pen only; \\(8\\) pens cost \\(8\\) times as much, which is \\(8q\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Write 'm is at most \\(12\\)' in symbols. Does \\(m = 3n\\) fit at \\(n = 4\\)?",
    "options": [
      {
        "text": "\\(m &gt; 12\\), and it does not fit.",
        "correct": false,
        "feedback": "Chose \\(m &gt; 12\\), and it does not fit. Turned the bound round and made it strict as well, leaving only values above \\(12\\); 'at most \\(12\\)' includes \\(12\\).",
        "misconceptionId": "G6-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(m &lt; 12\\), and it does not fit.",
        "correct": false,
        "feedback": "Chose \\(m &lt; 12\\), and it does not fit. Wrote a strict sign for 'at most', which shuts \\(12\\) out; 'at most \\(12\\)' lets m take the value \\(12\\), and \\(3 × 4 = 12\\).",
        "misconceptionId": "G6-SIGN:d16-B"
      },
      {
        "text": "\\(m ≥ 12\\), and it fits.",
        "correct": false,
        "feedback": "Chose \\(m ≥ 12\\), and it fits. Turned the bound round, so the statement allows every value above \\(12\\); 'at most' makes \\(12\\) the ceiling.",
        "misconceptionId": "G6-COUNTEREX:d16-C"
      },
      {
        "text": "\\(m ≤ 12\\), and it fits.",
        "correct": true,
        "feedback": "Correct. 'At most \\(12\\)' allows \\(12\\) itself, which is \\(m ≤ 12\\), and at \\(n = 4\\) the value \\(3 × 4 = 12\\) is not more than \\(12\\), so it fits."
      }
    ],
    "backward": "No Stage 6 source — writing a bound in symbols is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d16-A",
        "description": "Chose \\(m &gt; 12\\), and it does not fit.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Turned the bound round and made it strict as well, leaving only values above \\(12\\); 'at most \\(12\\)' includes \\(12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SIGN:d16-B",
        "description": "Chose \\(m &lt; 12\\), and it does not fit.",
        "rootCause": "Sign Error (Negative Numbers) — Wrote a strict sign for 'at most', which shuts \\(12\\) out; 'at most \\(12\\)' lets m take the value \\(12\\), and \\(3 × 4 = 12\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d16-C",
        "description": "Chose \\(m ≥ 12\\), and it fits.",
        "rootCause": "Claim Accepted Without Checking It — Turned the bound round, so the statement allows every value above \\(12\\); 'at most' makes \\(12\\) the ceiling.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "A learner substitutes \\(a = −3\\) into \\(20 − 4a\\). Which line is first wrong? Line \\(1\\): \\(20 − 4 × (−3)\\) Line \\(2\\): \\(20 − (−12)\\) Line \\(3\\): \\(20 − 12\\) Line \\(4\\): \\(8\\)",
    "options": [
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. Lines \\(1\\) and \\(2\\) are right, and \\(20 − (−12) = 20 + 12 = 32\\), so Line \\(3\\) is first wrong."
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Doubted the bracketed negative, but \\(4 × (−3) = −12\\) is right; the first wrong line is Line \\(3\\), because taking away \\(−12\\) adds \\(12\\), giving \\(32\\).",
        "misconceptionId": "G6-LINEJUDGE:d17-B"
      },
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Doubted the substitution itself, but \\(4a\\) with \\(a = −3\\) really is \\(4 × (−3)\\); the first wrong line is Line \\(3\\), where \\(20 − (−12)\\) was changed to \\(20 − 12\\).",
        "misconceptionId": "G6-LINEJUDGE:d17-C"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Checked only the last step, but \\(20 − 12 = 8\\) does follow Line \\(3\\); the error is one line earlier, so the true value is \\(32\\).",
        "misconceptionId": "G6-LINEJUDGE:d17-D"
      }
    ],
    "backward": "From Chapter 2 of this grade, where a negative number is subtracted.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d17-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the bracketed negative, but \\(4 × (−3) = −12\\) is right; the first wrong line is Line \\(3\\), because taking away \\(−12\\) adds \\(12\\), giving \\(32\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d17-C",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the substitution itself, but \\(4a\\) with \\(a = −3\\) really is \\(4 × (−3)\\); the first wrong line is Line \\(3\\), where \\(20 − (−12)\\) was changed to \\(20 − 12\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d17-D",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Checked only the last step, but \\(20 − 12 = 8\\) does follow Line \\(3\\); the error is one line earlier, so the true value is \\(32\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "True or false: \\(4(m + 2) − m = 3m + 2\\). Correct the right side if false.",
    "options": [
      {
        "text": "False; the right side is \\(3m + 6\\)",
        "correct": false,
        "feedback": "Chose False; the right side is \\(3m + 6\\). Added the \\(4\\) and the \\(2\\) instead of multiplying them, so the constant became \\(6\\) instead of \\(8\\); at \\(m = 1\\) that gives \\(9\\), not \\(11\\).",
        "misconceptionId": "G6-OPSWAP:d18-A"
      },
      {
        "text": "True; the bracket gives \\(4m + 2\\)",
        "correct": false,
        "feedback": "Chose True; the bracket gives \\(4m + 2\\). Multiplied only the m by \\(4\\) and left the \\(2\\), so the left side looked like \\(3m + 2\\); at \\(m = 1\\) the left side is really \\(11\\), not \\(5\\).",
        "misconceptionId": "G6-INCOMPLETE:d18-B"
      },
      {
        "text": "False; the right side is \\(5m + 8\\)",
        "correct": false,
        "feedback": "Chose False; the right side is \\(5m + 8\\). Added the m instead of subtracting it, so \\(4m + m = 5m\\); at \\(m = 1\\) that gives \\(13\\), not \\(11\\).",
        "misconceptionId": "G6-OPSWAP:d18-C"
      },
      {
        "text": "False; the right side is \\(3m + 8\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(4m + 8\\), and \\(4m − m\\) is 3m, so the left side is \\(3m + 8\\); at \\(m = 1\\) both \\(4 × 3 − 1 = 11\\) and \\(3 + 8 = 11\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d18-A",
        "description": "Chose False; the right side is \\(3m + 6\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) and the \\(2\\) instead of multiplying them, so the constant became \\(6\\) instead of \\(8\\); at \\(m = 1\\) that gives \\(9\\), not \\(11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d18-B",
        "description": "Chose True; the bracket gives \\(4m + 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the m by \\(4\\) and left the \\(2\\), so the left side looked like \\(3m + 2\\); at \\(m = 1\\) the left side is really \\(11\\), not \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:d18-C",
        "description": "Chose False; the right side is \\(5m + 8\\)",
        "rootCause": "Wrong Operation Substituted — Added the m instead of subtracting it, so \\(4m + m = 5m\\); at \\(m = 1\\) that gives \\(13\\), not \\(11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "Two terms, coefficient \\(5\\), constant \\(8\\). What is its value at \\(x = 3\\)?",
    "options": [
      {
        "text": "It is \\(29\\).",
        "correct": false,
        "feedback": "Chose It is \\(29\\). Swapped the coefficient and the constant, giving \\(8x + 5\\), which is \\(8 × 3 + 5 = 29\\); the coefficient is the \\(5\\) in front of the letter.",
        "misconceptionId": "G6-DEGREE:d19-A"
      },
      {
        "text": "It is \\(23\\).",
        "correct": true,
        "feedback": "Correct. The expression is \\(5x + 8\\), with \\(5\\) multiplying \\(x\\) and \\(8\\) holding no letter, so at \\(x = 3\\) it is \\(5 × 3 + 8 = 23\\)."
      },
      {
        "text": "It is \\(39\\).",
        "correct": false,
        "feedback": "Chose It is \\(39\\). Added \\(5\\) and \\(8\\) first and then multiplied by \\(3\\), so \\((5 + 8) × 3 = 39\\); only the coefficient multiplies \\(x\\), and the constant is added after.",
        "misconceptionId": "G6-MULTALL:d19-C"
      },
      {
        "text": "It is \\(13\\).",
        "correct": false,
        "feedback": "Chose It is \\(13\\). Never put \\(3\\) in for \\(x\\), so \\(5 + 8 = 13\\); the letter takes the value \\(3\\), giving \\(5 × 3 = 15\\) before the \\(8\\) is added.",
        "misconceptionId": "G6-TESTVALUE:d19-D"
      }
    ],
    "backward": "The words term, coefficient and constant have no Stage 6 source; extended here beyond 6Ps5's stating of a rule in letters to building from named parts and finding a value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DEGREE:d19-A",
        "description": "Chose It is \\(29\\).",
        "rootCause": "Coefficient, Term or Degree Misread — Swapped the coefficient and the constant, giving \\(8x + 5\\), which is \\(8 × 3 + 5 = 29\\); the coefficient is the \\(5\\) in front of the letter.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G6-MULTALL:d19-C",
        "description": "Chose It is \\(39\\).",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added \\(5\\) and \\(8\\) first and then multiplied by \\(3\\), so \\((5 + 8) × 3 = 39\\); only the coefficient multiplies \\(x\\), and the constant is added after.",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      },
      {
        "misconceptionId": "G6-TESTVALUE:d19-D",
        "description": "Chose It is \\(13\\).",
        "rootCause": "Expressions Called Equal Without Testing a Value — Never put \\(3\\) in for \\(x\\), so \\(5 + 8 = 13\\); the letter takes the value \\(3\\), giving \\(5 × 3 = 15\\) before the \\(8\\) is added.",
        "remediation": "Put a number in for the letter and work out both sides; if they differ for one value, the expressions are not equal."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Which number makes \\(3\\)(\\(x\\) + ☐) = \\(3x + 27\\) true?",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Subtracted the multiplier from \\(27\\) instead of dividing by it, \\(27 − 3 = 24\\); expanding \\(3(x + 24)\\) would give \\(3x + 72\\).",
        "misconceptionId": "G6-OPSWAP:d20-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Copied the multiplier into the blank; expanding \\(3(x + 3)\\) gives \\(3x + 9\\), not \\(3x + 27\\).",
        "misconceptionId": "G6-SOLVEORDER:d20-B"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Expanding gives \\(3x + 3\\) lots of the blank, so \\(3\\) × ☐ = \\(27\\) and the blank is \\(9\\)."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Added the multiplier to \\(27\\), \\(27 + 3 = 30\\); expanding \\(3(x + 30)\\) would give \\(3x + 90\\).",
        "misconceptionId": "G6-MULTALL:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers expanding a bracket that holds a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d20-A",
        "description": "Chose \\(24\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the multiplier from \\(27\\) instead of dividing by it, \\(27 − 3 = 24\\); expanding \\(3(x + 24)\\) would give \\(3x + 72\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SOLVEORDER:d20-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Equation Undone in the Wrong Order (Inverse Operation) — Copied the multiplier into the blank; expanding \\(3(x + 3)\\) gives \\(3x + 9\\), not \\(3x + 27\\).",
        "remediation": "Undo the last operation first: in 2x + 6 = 20 take away 6, then divide by 2. Check by putting the answer back in."
      },
      {
        "misconceptionId": "G6-MULTALL:d20-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Added Term Multiplied Too (Coefficient Only Multiplies Its Letter) — Added the multiplier to \\(27\\), \\(27 + 3 = 30\\); expanding \\(3(x + 30)\\) would give \\(3x + 90\\).",
        "remediation": "In 3n + 2 only n is multiplied by 3; the 2 is added afterwards. Work the product first, then add or subtract the constant."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "Which wording gives \\(3(y + 2)\\), not \\(3y + 2\\)?",
    "options": [
      {
        "text": "Two more than three times \\(y\\)",
        "correct": false,
        "feedback": "Chose Two more than three times \\(y\\). Trebled \\(y\\) first and added \\(2\\) after; that wording is \\(3y + 2\\), the expression the question rules out.",
        "misconceptionId": "G6-WRONGOP:d21-A"
      },
      {
        "text": "Three times two more than \\(y\\)",
        "correct": true,
        "feedback": "Correct. The bracket adds \\(2\\) to \\(y\\) first and then trebles, so \\(3(y + 2)\\) is three times two more than \\(y\\)."
      },
      {
        "text": "Three more than twice \\(y\\)",
        "correct": false,
        "feedback": "Chose Three more than twice \\(y\\). Doubled \\(y\\) and added \\(3\\), exchanging both numerals; that wording is \\(2y + 3\\).",
        "misconceptionId": "G6-DOUBLE:d21-C"
      },
      {
        "text": "Two times three more than \\(y\\)",
        "correct": false,
        "feedback": "Chose Two times three more than \\(y\\). Added \\(3\\) inside the bracket and doubled; that wording is \\(2(y + 3)\\), which comes to \\(2y + 6\\).",
        "misconceptionId": "G6-SCOPE:d21-D"
      }
    ],
    "backward": "6Ps6, making sense of and representing a word problem, from earlier years, covers using brackets to show the order of the calculations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d21-A",
        "description": "Chose Two more than three times \\(y\\)",
        "rootCause": "Wrong Operation Substituted — Trebled \\(y\\) first and added \\(2\\) after; that wording is \\(3y + 2\\), the expression the question rules out.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-DOUBLE:d21-C",
        "description": "Chose Three more than twice \\(y\\)",
        "rootCause": "Number Counted Twice or Left Out — Doubled \\(y\\) and added \\(3\\), exchanging both numerals; that wording is \\(2y + 3\\).",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G6-SCOPE:d21-D",
        "description": "Chose Two times three more than \\(y\\)",
        "rootCause": "Bracket Scope Misjudged (What the Bracket Covers) — Added \\(3\\) inside the bracket and doubled; that wording is \\(2(y + 3)\\), which comes to \\(2y + 6\\).",
        "remediation": "A number outside a bracket multiplies every term inside; something added after the bracket is not multiplied. Decide what belongs inside before writing it."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which first step solves \\(4x − 12 = 16\\), and what is the root?",
    "options": [
      {
        "text": "Add \\(12\\) to both sides; \\(x = 7\\).",
        "correct": true,
        "feedback": "Correct. Adding \\(12\\) to both sides gives \\(4x = 28\\), then \\(28 ÷ 4 = 7\\); check \\(4 × 7 − 12 = 16\\)."
      },
      {
        "text": "Divide the R.H.S by \\(4\\) first; \\(x = 16\\).",
        "correct": false,
        "feedback": "Chose Divide the R.H.S by \\(4\\) first; \\(x = 16\\). Divided only the R.H.S and left \\(4x\\) alone: \\(16 ÷ 4 = 4\\) and \\(4 + 12 = 16\\), but \\(4 × 16 − 12\\) is \\(52\\).",
        "misconceptionId": "G6-CONSTDROP:d22-B"
      },
      {
        "text": "Subtract \\(12\\) from both sides; \\(x = 1\\).",
        "correct": false,
        "feedback": "Chose Subtract \\(12\\) from both sides; \\(x = 1\\). Took \\(12\\) off the R.H.S where undoing − \\(12\\) adds it: \\(16 − 12 = 4\\) and \\(4 ÷ 4 = 1\\), and \\(4 × 1 − 12\\) is \\(−8\\).",
        "misconceptionId": "G6-REARRANGE:d22-C"
      },
      {
        "text": "Subtract \\(16\\) from both sides; \\(x = −1\\).",
        "correct": false,
        "feedback": "Chose Subtract \\(16\\) from both sides; \\(x = −1\\). Moved the R.H.S instead of the constant: \\(12 − 16 = −4\\) and \\(−4 ÷ 4 = −1\\), and \\(4 × (−1) − 12\\) is \\(−16\\).",
        "misconceptionId": "G6-WRONGOP:d22-D"
      }
    ],
    "backward": "No Stage 6 source — solving by inverse operations is an extension here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTDROP:d22-B",
        "description": "Chose Divide the R.H.S by \\(4\\) first; \\(x = 16\\).",
        "rootCause": "Constant Term Left Out of the Answer — Divided only the R.H.S and left \\(4x\\) alone: \\(16 ÷ 4 = 4\\) and \\(4 + 12 = 16\\), but \\(4 × 16 − 12\\) is \\(52\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-REARRANGE:d22-C",
        "description": "Chose Subtract \\(12\\) from both sides; \\(x = 1\\).",
        "rootCause": "Inverse Operations Applied in Wrong Order — Took \\(12\\) off the R.H.S where undoing − \\(12\\) adds it: \\(16 − 12 = 4\\) and \\(4 ÷ 4 = 1\\), and \\(4 × 1 − 12\\) is \\(−8\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-WRONGOP:d22-D",
        "description": "Chose Subtract \\(16\\) from both sides; \\(x = −1\\).",
        "rootCause": "Wrong Operation Substituted — Moved the R.H.S instead of the constant: \\(12 − 16 = −4\\) and \\(−4 ÷ 4 = −1\\), and \\(4 × (−1) − 12\\) is \\(−16\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "\\(4n + 8\\) gives \\(40\\). Which \\(n\\) was substituted?",
    "options": [
      {
        "text": "\\(n = 10\\)",
        "correct": false,
        "feedback": "Chose \\(n = 10\\). Divided \\(40\\) by \\(4\\) and ignored the + \\(8\\); testing it gives \\(4 × 10 + 8 = 48\\), not \\(40\\), while \\(n = 8\\) gives \\(40\\).",
        "misconceptionId": "G6-DIVLINE:d23-A"
      },
      {
        "text": "\\(n = 12\\)",
        "correct": false,
        "feedback": "Chose \\(n = 12\\). Added the \\(8\\) before dividing, \\(48 ÷ 4 = 12\\); testing it gives \\(4 × 12 + 8 = 56\\), not \\(40\\), while \\(n = 8\\) gives \\(40\\).",
        "misconceptionId": "G6-REARRANGE:d23-B"
      },
      {
        "text": "\\(n = 8\\)",
        "correct": true,
        "feedback": "Correct. Testing \\(n = 8\\) gives \\(4 × 8 + 8 = 32 + 8 = 40\\), so \\(n = 8\\) is the value substituted."
      },
      {
        "text": "\\(n = 28\\)",
        "correct": false,
        "feedback": "Chose \\(n = 28\\). Took the \\(8\\) off and then the \\(4\\) off as well, \\(40 − 8 − 4 = 28\\), as though the coefficient were added; testing \\(n = 28\\) gives \\(120\\), while \\(n = 8\\) gives \\(40\\).",
        "misconceptionId": "G6-DEGREE:d23-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers putting a number into an expression.",
    "forward": "Later in this chapter the same value is found by inverse operations instead of testing.",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVLINE:d23-A",
        "description": "Chose \\(n = 10\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(40\\) by \\(4\\) and ignored the + \\(8\\); testing it gives \\(4 × 10 + 8 = 48\\), not \\(40\\), while \\(n = 8\\) gives \\(40\\).",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-REARRANGE:d23-B",
        "description": "Chose \\(n = 12\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added the \\(8\\) before dividing, \\(48 ÷ 4 = 12\\); testing it gives \\(4 × 12 + 8 = 56\\), not \\(40\\), while \\(n = 8\\) gives \\(40\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-DEGREE:d23-D",
        "description": "Chose \\(n = 28\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Took the \\(8\\) off and then the \\(4\\) off as well, \\(40 − 8 − 4 = 28\\), as though the coefficient were added; testing \\(n = 28\\) gives \\(120\\), while \\(n = 8\\) gives \\(40\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Solve \\(3\\)(z + \\(4\\)) + z = \\(36\\).",
    "options": [
      {
        "text": "z = \\(8\\)",
        "correct": false,
        "feedback": "Chose z = \\(8\\). Multiplied only the z by \\(3\\) and left the \\(4\\), so 3z + \\(4\\) + z = \\(36\\) gives 4z = \\(32\\) and z = \\(8\\); the \\(4\\) is multiplied too, giving \\(12\\).",
        "misconceptionId": "G6-INCOMPLETE:d24-A"
      },
      {
        "text": "z = \\(9\\)",
        "correct": false,
        "feedback": "Chose z = \\(9\\). Divided \\(36\\) by the \\(4\\) lots of z and never took the \\(12\\) off, so \\(36 ÷ 4 = 9\\); the \\(12\\) comes off first.",
        "misconceptionId": "G6-CONSTDROP:d24-B"
      },
      {
        "text": "z = \\(24\\)",
        "correct": false,
        "feedback": "Chose z = \\(24\\). Subtracted the \\(12\\) correctly but never divided by the \\(4\\), so \\(36 − 12 = 24\\) was given as the answer; dividing gives \\(24 ÷ 4 = 6\\).",
        "misconceptionId": "G6-SOLVEEND:d24-C"
      },
      {
        "text": "z = \\(6\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives 3z + \\(12\\), so 4z + \\(12 = 36\\), then 4z = \\(36 − 12 = 24\\) and z = \\(24 ÷ 4 = 6\\). (fw: Chapter 8 writes rules such as 4z + \\(12\\) for patterns.)"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d24-A",
        "description": "Chose z = \\(8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the z by \\(3\\) and left the \\(4\\), so 3z + \\(4\\) + z = \\(36\\) gives 4z = \\(32\\) and z = \\(8\\); the \\(4\\) is multiplied too, giving \\(12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-CONSTDROP:d24-B",
        "description": "Chose z = \\(9\\)",
        "rootCause": "Constant Term Left Out of the Answer — Divided \\(36\\) by the \\(4\\) lots of z and never took the \\(12\\) off, so \\(36 ÷ 4 = 9\\); the \\(12\\) comes off first.",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-SOLVEEND:d24-C",
        "description": "Chose z = \\(24\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Subtracted the \\(12\\) correctly but never divided by the \\(4\\), so \\(36 − 12 = 24\\) was given as the answer; dividing gives \\(24 ÷ 4 = 6\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "Which expression has \\(3\\) terms, constant \\(9\\) and two letters?",
    "options": [
      {
        "text": "\\(4a + 9b − 2\\)",
        "correct": false,
        "feedback": "Chose \\(4a + 9b − 2\\). Read the \\(9\\) as the constant although it multiplies b; the constant here is \\(−2\\), so this expression does not match.",
        "misconceptionId": "G6-WRONGOP:r1-A"
      },
      {
        "text": "\\(4a + 9\\)",
        "correct": false,
        "feedback": "Chose \\(4a + 9\\). Counted the \\(4\\) as a term of its own to reach three terms; \\(4a\\) is one term, so this expression has \\(2\\) terms and one letter.",
        "misconceptionId": "G6-DEGREE:r1-B"
      },
      {
        "text": "\\(4a + 9 − 2a\\)",
        "correct": false,
        "feedback": "Chose \\(4a + 9 − 2a\\). Counted a twice over as two letters because it appears in two terms; a is one letter, so this expression uses one.",
        "misconceptionId": "G6-DEGREE:r1-C"
      },
      {
        "text": "\\(4a + 9 − b\\)",
        "correct": true,
        "feedback": "Correct. Its three terms are \\(4a\\); \\(9\\) and −b, the \\(9\\) holds no letter, and a and b are two different letters."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching an expression to a count and a named part.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r1-A",
        "description": "Chose \\(4a + 9b − 2\\)",
        "rootCause": "Wrong Operation Substituted — Read the \\(9\\) as the constant although it multiplies b; the constant here is \\(−2\\), so this expression does not match.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-DEGREE:r1-B",
        "description": "Chose \\(4a + 9\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Counted the \\(4\\) as a term of its own to reach three terms; \\(4a\\) is one term, so this expression has \\(2\\) terms and one letter.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G6-DEGREE:r1-C",
        "description": "Chose \\(4a + 9 − 2a\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Counted a twice over as two letters because it appears in two terms; a is one letter, so this expression uses one.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Expanding ☐\\((x + 3)\\) gave \\(6x + 18\\). Find the multiplier.",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Collected \\(6x\\) and \\(18\\) into one number, \\(6 + 18 = 24\\), although \\(6x\\) counts lots of \\(x\\) and \\(18\\) does not.",
        "misconceptionId": "G6-OTHER:r2-A"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. The multiplier times \\(x\\) gives \\(6x\\), so it is \\(6\\), and \\(6 × 3 = 18\\) confirms it."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Subtracted the \\(6\\) from the \\(18\\); the \\(18\\) comes from the multiplier times \\(3\\), and \\(18 ÷ 3 = 6\\).",
        "misconceptionId": "G6-WRONGOP:r2-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Read the number inside the bracket as the multiplier; \\(3(x + 3)\\) expands to \\(3x + 9\\), not \\(6x + 18\\).",
        "misconceptionId": "G6-SCOPE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing number in \\(3\\)(\\(x\\) + ☐) = \\(3x + 27\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r2-A",
        "description": "Chose \\(24\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Collected \\(6x\\) and \\(18\\) into one number, \\(6 + 18 = 24\\), although \\(6x\\) counts lots of \\(x\\) and \\(18\\) does not.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-WRONGOP:r2-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the \\(6\\) from the \\(18\\); the \\(18\\) comes from the multiplier times \\(3\\), and \\(18 ÷ 3 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SCOPE:r2-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Bracket Scope Misjudged (What the Bracket Covers) — Read the number inside the bracket as the multiplier; \\(3(x + 3)\\) expands to \\(3x + 9\\), not \\(6x + 18\\).",
        "remediation": "A number outside a bracket multiplies every term inside; something added after the bracket is not multiplied. Decide what belongs inside before writing it."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "A total cost is \\(4(m − 3)\\) rupees. Which situation gives it?",
    "options": [
      {
        "text": "Four items each ₹m, plus ₹\\(3\\)",
        "correct": false,
        "feedback": "Chose Four items each ₹m, plus ₹\\(3\\). Added ₹\\(3\\) instead of taking it off; that total is \\(4m + 3\\), which is ₹\\(15\\) more.",
        "misconceptionId": "G6-WRONGOP:r3-A"
      },
      {
        "text": "Four items each ₹m, with ₹\\(3\\) off the total",
        "correct": false,
        "feedback": "Chose Four items each ₹m, with ₹\\(3\\) off the total. Took ₹\\(3\\) off once instead of off each item; that total is \\(4m − 3\\), which is ₹\\(9\\) more.",
        "misconceptionId": "G6-WRONGOP:r3-B"
      },
      {
        "text": "Four items each ₹\\(3\\) less than ₹m",
        "correct": true,
        "feedback": "Correct. Each of the four items costs ₹\\(3\\) less than ₹m, so the total is \\(4(m − 3)\\), which comes to \\(4m − 12\\)."
      },
      {
        "text": "One item at ₹m, with ₹\\(3\\) off four times",
        "correct": false,
        "feedback": "Chose One item at ₹m, with ₹\\(3\\) off four times. Multiplied only the ₹\\(3\\) by four; that total is \\(m − 12\\), one item's price less ₹\\(12\\).",
        "misconceptionId": "G6-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling two expressions apart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r3-A",
        "description": "Chose Four items each ₹m, plus ₹\\(3\\)",
        "rootCause": "Wrong Operation Substituted — Added ₹\\(3\\) instead of taking it off; that total is \\(4m + 3\\), which is ₹\\(15\\) more.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:r3-B",
        "description": "Chose Four items each ₹m, with ₹\\(3\\) off the total",
        "rootCause": "Wrong Operation Substituted — Took ₹\\(3\\) off once instead of off each item; that total is \\(4m − 3\\), which is ₹\\(9\\) more.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-D",
        "description": "Chose One item at ₹m, with ₹\\(3\\) off four times",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the ₹\\(3\\) by four; that total is \\(m − 12\\), one item's price less ₹\\(12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "For \\(3x + 9 = 24\\), which step comes first, and what is the root?",
    "options": [
      {
        "text": "Subtract \\(9\\) from both sides; \\(x = 5\\).",
        "correct": true,
        "feedback": "Correct. Subtracting \\(9\\) from both sides gives \\(3x = 15\\), then \\(15 ÷ 3 = 5\\); check \\(3 × 5 + 9 = 24\\)."
      },
      {
        "text": "Divide the R.H.S by \\(3\\) first; \\(x = −1\\).",
        "correct": false,
        "feedback": "Chose Divide the R.H.S by \\(3\\) first; \\(x = −1\\). Divided only the R.H.S and left \\(3x\\) alone: \\(24 ÷ 3 = 8\\) and \\(8 − 9 = −1\\), and \\(3 × (−1) + 9\\) is \\(6\\).",
        "misconceptionId": "G6-CONSTDROP:r4-B"
      },
      {
        "text": "Add \\(9\\) to both sides; \\(x = 11\\).",
        "correct": false,
        "feedback": "Chose Add \\(9\\) to both sides; \\(x = 11\\). Added \\(9\\) where undoing + \\(9\\) subtracts it: \\(24 + 9 = 33\\) and \\(33 ÷ 3 = 11\\), and \\(3 × 11 + 9\\) is \\(42\\).",
        "misconceptionId": "G6-REARRANGE:r4-C"
      },
      {
        "text": "Multiply both sides by \\(3\\); \\(x = 45\\).",
        "correct": false,
        "feedback": "Chose Multiply both sides by \\(3\\); \\(x = 45\\). Undid the product by multiplying instead of dividing: \\(15 × 3 = 45\\), and \\(3 × 45 + 9\\) is \\(144\\).",
        "misconceptionId": "G6-OPSWAP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the first step in a two-step equation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTDROP:r4-B",
        "description": "Chose Divide the R.H.S by \\(3\\) first; \\(x = −1\\).",
        "rootCause": "Constant Term Left Out of the Answer — Divided only the R.H.S and left \\(3x\\) alone: \\(24 ÷ 3 = 8\\) and \\(8 − 9 = −1\\), and \\(3 × (−1) + 9\\) is \\(6\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-REARRANGE:r4-C",
        "description": "Chose Add \\(9\\) to both sides; \\(x = 11\\).",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(9\\) where undoing + \\(9\\) subtracts it: \\(24 + 9 = 33\\) and \\(33 ÷ 3 = 11\\), and \\(3 × 11 + 9\\) is \\(42\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-OPSWAP:r4-D",
        "description": "Chose Multiply both sides by \\(3\\); \\(x = 45\\).",
        "rootCause": "Wrong Operation Substituted — Undid the product by multiplying instead of dividing: \\(15 × 3 = 45\\), and \\(3 × 45 + 9\\) is \\(144\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "\\(3n + 6\\): \\(n = 1\\) gives \\(9\\); \\(n = 4\\) gives \\(18\\). Which \\(n\\) gives \\(36\\)?",
    "options": [
      {
        "text": "\\(n = 10\\)",
        "correct": true,
        "feedback": "Correct. Testing \\(n = 10\\) gives \\(3 × 10 + 6 = 30 + 6 = 36\\), so \\(n = 10\\) is the input."
      },
      {
        "text": "\\(n = 5\\)",
        "correct": false,
        "feedback": "Chose \\(n = 5\\). Took the \\(6\\) off and then divided by \\(6\\) instead of by the coefficient \\(3\\), \\(30 ÷ 6 = 5\\); testing it gives \\(21\\), while \\(n = 10\\) gives \\(36\\).",
        "misconceptionId": "G6-DIVLINE:r5-B"
      },
      {
        "text": "\\(n = 12\\)",
        "correct": false,
        "feedback": "Chose \\(n = 12\\). Divided \\(36\\) by \\(3\\) and ignored the + \\(6\\); testing it gives \\(3 × 12 + 6 = 42\\), not \\(36\\), while \\(n = 10\\) gives \\(36\\).",
        "misconceptionId": "G6-DIVLINE:r5-C"
      },
      {
        "text": "\\(n = 27\\)",
        "correct": false,
        "feedback": "Chose \\(n = 27\\). Took the \\(6\\) off and then subtracted the coefficient instead of dividing, \\(30 − 3 = 27\\); testing it gives \\(87\\), while \\(n = 10\\) gives \\(36\\).",
        "misconceptionId": "G6-OPSWAP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which \\(n\\) gives \\(40\\) in \\(4n + 8\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DIVLINE:r5-B",
        "description": "Chose \\(n = 5\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Took the \\(6\\) off and then divided by \\(6\\) instead of by the coefficient \\(3\\), \\(30 ÷ 6 = 5\\); testing it gives \\(21\\), while \\(n = 10\\) gives \\(36\\).",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-DIVLINE:r5-C",
        "description": "Chose \\(n = 12\\)",
        "rootCause": "Division Expression Written the Wrong Way Up — Divided \\(36\\) by \\(3\\) and ignored the + \\(6\\); testing it gives \\(3 × 12 + 6 = 42\\), not \\(36\\), while \\(n = 10\\) gives \\(36\\).",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-OPSWAP:r5-D",
        "description": "Chose \\(n = 27\\)",
        "rootCause": "Wrong Operation Substituted — Took the \\(6\\) off and then subtracted the coefficient instead of dividing, \\(30 − 3 = 27\\); testing it gives \\(87\\), while \\(n = 10\\) gives \\(36\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Solve \\(3t + 2(t + 5) = 40\\).",
    "options": [
      {
        "text": "\\(t = 7\\)",
        "correct": false,
        "feedback": "Chose \\(t = 7\\). Multiplied only the t by \\(2\\) and left the \\(5\\), so \\(5t + 5 = 40\\) gives \\(5t = 35\\) and \\(t = 7\\); the \\(5\\) is multiplied too, giving \\(10\\).",
        "misconceptionId": "G6-INCOMPLETE:r6-A"
      },
      {
        "text": "\\(t = 6\\)",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(2t + 10\\), so \\(5t + 10 = 40\\), then \\(5t = 40 − 10 = 30\\) and \\(t = 30 ÷ 5 = 6\\)."
      },
      {
        "text": "\\(t = 15\\)",
        "correct": false,
        "feedback": "Chose \\(t = 15\\). Ignored the \\(3t\\) when collecting, so \\(2t + 10 = 40\\) gives \\(2t = 30\\) and \\(t = 15\\); the \\(3t\\) joins the \\(2t\\) to make \\(5t\\).",
        "misconceptionId": "G6-INCOMPLETE:r6-C"
      },
      {
        "text": "\\(t = 10\\)",
        "correct": false,
        "feedback": "Chose \\(t = 10\\). Added the \\(10\\) to the total instead of taking it off, so \\(40 + 10 = 50\\) and \\(50 ÷ 5 = 10\\); subtracting gives \\(30 ÷ 5 = 6\\).",
        "misconceptionId": "G6-WRONGOP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding, collecting and solving.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r6-A",
        "description": "Chose \\(t = 7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the t by \\(2\\) and left the \\(5\\), so \\(5t + 5 = 40\\) gives \\(5t = 35\\) and \\(t = 7\\); the \\(5\\) is multiplied too, giving \\(10\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r6-C",
        "description": "Chose \\(t = 15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the \\(3t\\) when collecting, so \\(2t + 10 = 40\\) gives \\(2t = 30\\) and \\(t = 15\\); the \\(3t\\) joins the \\(2t\\) to make \\(5t\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:r6-D",
        "description": "Chose \\(t = 10\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(10\\) to the total instead of taking it off, so \\(40 + 10 = 50\\) and \\(50 ÷ 5 = 10\\); subtracting gives \\(30 ÷ 5 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Letters, terms and notation",
    "question": "Which statement about writing a number divided by \\(6\\) is right?",
    "options": [
      {
        "text": "\\(6n\\) is right; writing the two side by side shows the division.",
        "correct": false,
        "feedback": "Chose \\(6n\\). Wrote the numeral and the letter side by side, which shows a product and not a division; a number divided by \\(6\\) is \\(\\frac{n}{6}\\).",
        "misconceptionId": "G6-NOTATION:r7-A"
      },
      {
        "text": "\\(\\frac{6}{n}\\) is right; the number you divide by is written first.",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{n}\\) is right; the number you divide by is written first. Placed the \\(6\\) above the line because it is the number you divide by; the number being divided goes above, giving \\(\\frac{n}{6}\\).",
        "misconceptionId": "G6-DIVLINE:r7-B"
      },
      {
        "text": "\\(\\frac{n}{6}\\) is right; \\(\\frac{6}{n}\\) divides the other way.",
        "correct": true,
        "feedback": "Correct. The number being divided goes above the line, so a number divided by \\(6\\) is \\(\\frac{n}{6}\\), while \\(\\frac{6}{n}\\) divides \\(6\\) by that number."
      },
      {
        "text": "Both \\(\\frac{n}{6}\\) and \\(\\frac{6}{n}\\) are right; order does not matter in a division.",
        "correct": false,
        "feedback": "Chose Both \\(\\frac{n}{6}\\) and \\(\\frac{6}{n}\\) are right; order does not matter in a division. Applied the commutative law to a division; \\(12 ÷ 3\\) is \\(4\\) while \\(3 ÷ 12\\) is not \\(4\\), so order does matter and only \\(\\frac{n}{6}\\) is right.",
        "misconceptionId": "G6-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging how a product is written.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NOTATION:r7-A",
        "description": "Chose \\(6n\\) is right; writing the two side by side shows the division.",
        "rootCause": "Letter Term Misread (3n Read as 3 + n) — Wrote the numeral and the letter side by side, which shows a product and not a division; a number divided by \\(6\\) is \\(\\frac{n}{6}\\).",
        "remediation": "3n means 3 × n, n² means n × n and pq means p × q. Write the multiplication sign in before substituting."
      },
      {
        "misconceptionId": "G6-DIVLINE:r7-B",
        "description": "Chose \\(\\frac{6}{n}\\) is right; the number you divide by is written first.",
        "rootCause": "Division Expression Written the Wrong Way Up — Placed the \\(6\\) above the line because it is the number you divide by; the number being divided goes above, giving \\(\\frac{n}{6}\\).",
        "remediation": "n/4 shares n into 4 parts: the quantity being shared goes above the line. More of something costs more, so a price per item multiplies."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r7-D",
        "description": "Chose Both \\(\\frac{n}{6}\\) and \\(\\frac{6}{n}\\) are right; order does not matter in a division.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Applied the commutative law to a division; \\(12 ÷ 3\\) is \\(4\\) while \\(3 ÷ 12\\) is not \\(4\\), so order does matter and only \\(\\frac{n}{6}\\) is right.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Collecting like terms and expanding brackets",
    "question": "Simplify \\(4(m + 2) + 3m\\). Which line is first wrong? Line \\(1\\): \\(4m + 2 + 3m\\) Line \\(2\\): \\(4m + 3m + 2\\) Line \\(3\\): \\(7m + 2\\)",
    "options": [
      {
        "text": "No line is wrong",
        "correct": false,
        "feedback": "Chose No line is wrong. Accepted \\(4(m + 2)\\) as \\(4m + 2\\), multiplying only the first term; \\(4 × 2 = 8\\), so the bracket gives \\(4m + 8\\).",
        "misconceptionId": "G6-PARTIAL:r8-A"
      },
      {
        "text": "Line \\(2\\): \\(4m + 3m + 2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\): \\(4m + 3m + 2\\). Took the reordering for the error because the \\(2\\) moved to the end; terms may be written in any order with their signs.",
        "misconceptionId": "G6-SIGN:r8-B"
      },
      {
        "text": "Line \\(3\\): \\(7m + 2\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\): \\(7m + 2\\). Blamed the last line because the answer is wrong, but \\(4m + 3m = 7m\\) follows correctly from Line \\(1\\); the mistake is earlier.",
        "misconceptionId": "G6-LINEJUDGE:r8-C"
      },
      {
        "text": "Line \\(1\\): \\(4m + 2 + 3m\\)",
        "correct": true,
        "feedback": "Correct. The \\(4\\) multiplies both terms in the bracket, so Line \\(1\\) should read \\(4m + 8 + 3m\\); the answer is \\(7m + 8\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in \\(7x + 2y − 3x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:r8-A",
        "description": "Chose No line is wrong",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Accepted \\(4(m + 2)\\) as \\(4m + 2\\), multiplying only the first term; \\(4 × 2 = 8\\), so the bracket gives \\(4m + 8\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-SIGN:r8-B",
        "description": "Chose Line \\(2\\): \\(4m + 3m + 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took the reordering for the error because the \\(2\\) moved to the end; terms may be written in any order with their signs.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r8-C",
        "description": "Chose Line \\(3\\): \\(7m + 2\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the last line because the answer is wrong, but \\(4m + 3m = 7m\\) follows correctly from Line \\(1\\); the mistake is earlier.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Building expressions and formulae from words",
    "question": "A teacher gives \\(6\\) pencils to each of \\(p\\) students. Which line is first wrong? Line \\(1\\): Let \\(p\\) be the number of students. Line \\(2\\): Each student is given \\(6\\) pencils. Line \\(3\\): The total number of pencils is \\(p + 6\\). Line \\(4\\): So \\(10\\) students need \\(16\\) pencils.",
    "options": [
      {
        "text": "Line \\(3\\), the total in symbols",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) adds \\(6\\) to \\(p\\) instead of taking \\(6\\) \\(p\\) times over, so the total is \\(6p\\)."
      },
      {
        "text": "Line \\(2\\), the pencils per student",
        "correct": false,
        "feedback": "Chose Line \\(2\\), the pencils per student. Judged the restatement wrong; the question does give each student \\(6\\) pencils, so Line \\(2\\) repeats it correctly.",
        "misconceptionId": "G6-LINEJUDGE:r9-B"
      },
      {
        "text": "Line \\(1\\), naming the letter",
        "correct": false,
        "feedback": "Chose Line \\(1\\), naming the letter. Rejected the letter as a count of students; naming \\(p\\) for the number of students is correct, so Line \\(1\\) is sound.",
        "misconceptionId": "G6-LINEJUDGE:r9-C"
      },
      {
        "text": "Line \\(4\\), the count for \\(10\\) students",
        "correct": false,
        "feedback": "Chose Line \\(4\\), the count for \\(10\\) students. Checked the arithmetic and judged it wrong; \\(10 + 6 = 16\\), so Line \\(4\\) follows from Line \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a cost built line by line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:r9-B",
        "description": "Chose Line \\(2\\), the pencils per student",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Judged the restatement wrong; the question does give each student \\(6\\) pencils, so Line \\(2\\) repeats it correctly.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r9-C",
        "description": "Chose Line \\(1\\), naming the letter",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Rejected the letter as a count of students; naming \\(p\\) for the number of students is correct, so Line \\(1\\) is sound.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r9-D",
        "description": "Chose Line \\(4\\), the count for \\(10\\) students",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Checked the arithmetic and judged it wrong; \\(10 + 6 = 16\\), so Line \\(4\\) follows from Line \\(3\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Equations and inequalities",
    "question": "Which candidate makes both sides of \\(5p + 2 = 17\\) equal, and why?",
    "options": [
      {
        "text": "\\(p = 19\\), because \\(17 + 2 = 19\\).",
        "correct": false,
        "feedback": "Chose \\(p = 19\\), on \\(17 + 2 = 19\\). Added the \\(2\\) that the equation already adds, and never divided by \\(5\\); undoing + \\(2\\) subtracts it, so \\(17 − 2 = 15\\) and \\(15 ÷ 5 = 3\\).",
        "misconceptionId": "G6-REARRANGE:r10-A"
      },
      {
        "text": "\\(p = 10\\), because \\(5 + 10 + 2 = 17\\).",
        "correct": false,
        "feedback": "Chose \\(p = 10\\), on \\(5 + 10 + 2 = 17\\). Added the coefficient to the candidate instead of multiplying by it; \\(5p\\) with \\(p = 10\\) is \\(50\\), so that L.H.S is \\(52\\).",
        "misconceptionId": "G6-OPSWAP:r10-B"
      },
      {
        "text": "\\(p = 3\\), because \\(5 × 3 + 2 = 17\\).",
        "correct": true,
        "feedback": "Correct. \\(17 − 2 = 15\\) and \\(15 ÷ 5 = 3\\); testing gives \\(5 × 3 + 2 = 17\\)."
      },
      {
        "text": "\\(p = 7\\), because \\(5 + 2 = 7\\).",
        "correct": false,
        "feedback": "Chose \\(p = 7\\), on \\(5 + 2 = 7\\). Added the two numbers standing in the equation and read the total as the root; \\(5 × 7 + 2\\) is \\(37\\).",
        "misconceptionId": "G6-TESTVALUE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing candidates in a two-step equation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:r10-A",
        "description": "Chose \\(p = 19\\), because \\(17 + 2 = 19\\).",
        "rootCause": "Inverse Operations Applied in Wrong Order — On \\(17 + 2 = 19\\).",
        "remediation": "Added the \\(2\\) that the equation already adds, and never divided by \\(5\\); undoing + \\(2\\) subtracts it, so \\(17 − 2 = 15\\) and \\(15 ÷ 5 = 3\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r10-B",
        "description": "Chose \\(p = 10\\), because \\(5 + 10 + 2 = 17\\).",
        "rootCause": "Wrong Operation Substituted — On \\(5 + 10 + 2 = 17\\).",
        "remediation": "Added the coefficient to the candidate instead of multiplying by it; \\(5p\\) with \\(p = 10\\) is \\(50\\), so that L.H.S is \\(52\\)."
      },
      {
        "misconceptionId": "G6-TESTVALUE:r10-D",
        "description": "Chose \\(p = 7\\), because \\(5 + 2 = 7\\).",
        "rootCause": "Expressions Called Equal Without Testing a Value — On \\(5 + 2 = 7\\).",
        "remediation": "Added the two numbers standing in the equation and read the total as the root; \\(5 × 7 + 2\\) is \\(37\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Substituting and using formulae",
    "question": "\\(7n − 4\\) at \\(n = 5\\) is how much larger than at \\(n = −3\\)?",
    "options": [
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Left the − \\(4\\) out of the first value and worked \\(35 − (−25) = 60\\); at \\(n = 5\\) the value is \\(31\\), so the answer is \\(31 + 25 = 56\\).",
        "misconceptionId": "G6-CONSTDROP:r11-A"
      },
      {
        "text": "\\(56\\)",
        "correct": true,
        "feedback": "Correct. At \\(n = 5\\) the value is \\(35 − 4 = 31\\), at \\(n = −3\\) it is \\(−21 − 4 = −25\\), and \\(31 − (−25) = 56\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Treated the second value as \\(25\\) instead of \\(−25\\) and worked \\(31 − 25 = 6\\); taking away \\(−25\\) adds \\(25\\), so the answer is \\(56\\).",
        "misconceptionId": "G6-WRONGOP:r11-C"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Found the difference between the two inputs, \\(5 − (−3) = 8\\), instead of between the two values; the values are \\(31\\) and \\(−25\\), so the answer is \\(56\\).",
        "misconceptionId": "G6-WRONGOP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the difference between two values of \\(4n + 1\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTDROP:r11-A",
        "description": "Chose \\(60\\)",
        "rootCause": "Constant Term Left Out of the Answer — Left the − \\(4\\) out of the first value and worked \\(35 − (−25) = 60\\); at \\(n = 5\\) the value is \\(31\\), so the answer is \\(31 + 25 = 56\\).",
        "remediation": "A term with no letter still belongs in the value or the expression: 3n − 2 at n = 4 is 12 − 2 = 10, and 6p − 2p + 3 is 4p + 3."
      },
      {
        "misconceptionId": "G6-WRONGOP:r11-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Operation Substituted — Treated the second value as \\(25\\) instead of \\(−25\\) and worked \\(31 − 25 = 6\\); taking away \\(−25\\) adds \\(25\\), so the answer is \\(56\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:r11-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Operation Substituted — Found the difference between the two inputs, \\(5 − (−3) = 8\\), instead of between the two values; the values are \\(31\\) and \\(−25\\), so the answer is \\(56\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "After simplifying, how do \\(3(m + 2) + m\\) and \\(4m + 2\\) compare?",
    "options": [
      {
        "text": "They are equal for every m.",
        "correct": false,
        "feedback": "Chose They are equal for every m. Multiplied only the m by \\(3\\), so the left side became \\(4m + 2\\), the same as the right; the bracket also multiplies the \\(2\\), giving \\(4m + 6\\).",
        "misconceptionId": "G6-INCOMPLETE:r12-A"
      },
      {
        "text": "They are equal only when \\(m = 2\\).",
        "correct": false,
        "feedback": "Chose They are equal only when \\(m = 2\\). Took the printed \\(2\\) as the value of m; at \\(m = 2\\) the sides are \\(14\\) and \\(10\\), which differ.",
        "misconceptionId": "G6-INCOMPLETE:r12-B"
      },
      {
        "text": "They are equal only when \\(m = 4\\).",
        "correct": false,
        "feedback": "Chose They are equal only when \\(m = 4\\). Took the gap between \\(6\\) and \\(2\\) as the value of m; at \\(m = 4\\) the sides are \\(22\\) and \\(18\\), which differ.",
        "misconceptionId": "G6-RULE:r12-C"
      },
      {
        "text": "They are never equal; the left is always \\(4\\) more.",
        "correct": true,
        "feedback": "Correct. The bracket gives \\(3m + 6\\) and adding m gives \\(4m + 6\\), which is always \\(4\\) more than \\(4m + 2\\); at \\(m = 2\\) the sides are \\(14\\) and \\(10\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding a bracket and then collecting like terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r12-A",
        "description": "Chose They are equal for every m.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the m by \\(3\\), so the left side became \\(4m + 2\\), the same as the right; the bracket also multiplies the \\(2\\), giving \\(4m + 6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r12-B",
        "description": "Chose They are equal only when \\(m = 2\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the printed \\(2\\) as the value of m; at \\(m = 2\\) the sides are \\(14\\) and \\(10\\), which differ.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-RULE:r12-C",
        "description": "Chose They are equal only when \\(m = 4\\).",
        "rootCause": "Sequence Rule Misread — Took the gap between \\(6\\) and \\(2\\) as the value of m; at \\(m = 4\\) the sides are \\(22\\) and \\(18\\), which differ.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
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
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Letters, terms and notation, building expressions and formulae from words, substituting into formulae, collecting like terms and expanding brackets, equations and inequalities, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back to a missing number, deciding which method is better, finding the first wrong step in a worked solution, and checking an answer another way. Many questions join two ideas, so write your working before you choose. It is untimed. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
